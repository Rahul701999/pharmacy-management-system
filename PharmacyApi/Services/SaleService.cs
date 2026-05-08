using PharmacyApi.Models;
using System.Text.Json;

namespace PharmacyApi.Services
{
    public interface ISaleService
    {
        Task<List<Sale>> GetAllSalesAsync();
        Task<Sale> RecordSaleAsync(Sale sale);
        Task<List<Sale>> GetSalesByMedicineIdAsync(int medicineId);
    }

    public class SaleService : ISaleService
    {
        private readonly string _dataFilePath;
        private readonly ILogger<SaleService> _logger;

        public SaleService(ILogger<SaleService> logger)
        {
            _logger = logger;
            var dataPath = Path.Combine(AppContext.BaseDirectory, "data");
            if (!Directory.Exists(dataPath))
            {
                Directory.CreateDirectory(dataPath);
            }
            _dataFilePath = Path.Combine(dataPath, "sales.json");
            
            // Initialize file if it doesn't exist
            if (!File.Exists(_dataFilePath))
            {
                File.WriteAllText(_dataFilePath, "[]");
            }
        }

        public async Task<List<Sale>> GetAllSalesAsync()
        {
            try
            {
                var json = File.ReadAllText(_dataFilePath);
                var sales = JsonSerializer.Deserialize<List<Sale>>(json) ?? new List<Sale>();
                return await Task.FromResult(sales.OrderByDescending(s => s.SaleDate).ToList());
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error reading sales from file");
                return new List<Sale>();
            }
        }

        public async Task<Sale> RecordSaleAsync(Sale sale)
        {
            try
            {
                var sales = JsonSerializer.Deserialize<List<Sale>>(File.ReadAllText(_dataFilePath)) ?? new List<Sale>();
                
                sale.Id = sales.Count > 0 ? sales.Max(s => s.Id) + 1 : 1;
                sale.SaleDate = DateTime.UtcNow;
                
                sales.Add(sale);
                
                var options = new JsonSerializerOptions { WriteIndented = true };
                File.WriteAllText(_dataFilePath, JsonSerializer.Serialize(sales, options));
                
                return await Task.FromResult(sale);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error recording sale");
                throw;
            }
        }

        public async Task<List<Sale>> GetSalesByMedicineIdAsync(int medicineId)
        {
            var sales = await GetAllSalesAsync();
            return sales.Where(s => s.MedicineId == medicineId).ToList();
        }
    }
}
