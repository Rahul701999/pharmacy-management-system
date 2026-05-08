using PharmacyApi.Models;
using System.Text.Json;

namespace PharmacyApi.Services
{
    public interface IMedicineService
    {
        Task<List<Medicine>> GetAllMedicinesAsync();
        Task<Medicine?> GetMedicineByIdAsync(int id);
        Task<Medicine> AddMedicineAsync(Medicine medicine);
        Task<Medicine> UpdateMedicineAsync(int id, Medicine medicine);
        Task<bool> DeleteMedicineAsync(int id);
        Task<List<Medicine>> SearchMedicinesByNameAsync(string name);
    }

    public class MedicineService : IMedicineService
    {
        private readonly string _dataFilePath;
        private readonly ILogger<MedicineService> _logger;

        public MedicineService(ILogger<MedicineService> logger)
        {
            _logger = logger;
            var dataPath = Path.Combine(AppContext.BaseDirectory, "data");
            if (!Directory.Exists(dataPath))
            {
                Directory.CreateDirectory(dataPath);
            }
            _dataFilePath = Path.Combine(dataPath, "medicines.json");
            
            // Initialize file if it doesn't exist
            if (!File.Exists(_dataFilePath))
            {
                File.WriteAllText(_dataFilePath, "[]");
            }
        }

        public async Task<List<Medicine>> GetAllMedicinesAsync()
        {
            try
            {
                var json = File.ReadAllText(_dataFilePath);
                var medicines = JsonSerializer.Deserialize<List<Medicine>>(json) ?? new List<Medicine>();
                return await Task.FromResult(medicines.OrderBy(m => m.Id).ToList());
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error reading medicines from file");
                return new List<Medicine>();
            }
        }

        public async Task<Medicine?> GetMedicineByIdAsync(int id)
        {
            var medicines = await GetAllMedicinesAsync();
            return medicines.FirstOrDefault(m => m.Id == id);
        }

        public async Task<Medicine> AddMedicineAsync(Medicine medicine)
        {
            try
            {
                var medicines = JsonSerializer.Deserialize<List<Medicine>>(File.ReadAllText(_dataFilePath)) ?? new List<Medicine>();
                
                medicine.Id = medicines.Count > 0 ? medicines.Max(m => m.Id) + 1 : 1;
                medicine.CreatedAt = DateTime.UtcNow;
                
                medicines.Add(medicine);
                
                var options = new JsonSerializerOptions { WriteIndented = true };
                File.WriteAllText(_dataFilePath, JsonSerializer.Serialize(medicines, options));
                
                return await Task.FromResult(medicine);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error adding medicine");
                throw;
            }
        }

        public async Task<Medicine> UpdateMedicineAsync(int id, Medicine medicine)
        {
            try
            {
                var medicines = JsonSerializer.Deserialize<List<Medicine>>(File.ReadAllText(_dataFilePath)) ?? new List<Medicine>();
                var index = medicines.FindIndex(m => m.Id == id);
                
                if (index == -1)
                    throw new KeyNotFoundException($"Medicine with id {id} not found");
                
                medicine.Id = id;
                medicine.CreatedAt = medicines[index].CreatedAt;
                medicines[index] = medicine;
                
                var options = new JsonSerializerOptions { WriteIndented = true };
                File.WriteAllText(_dataFilePath, JsonSerializer.Serialize(medicines, options));
                
                return await Task.FromResult(medicine);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating medicine");
                throw;
            }
        }

        public async Task<bool> DeleteMedicineAsync(int id)
        {
            try
            {
                var medicines = JsonSerializer.Deserialize<List<Medicine>>(File.ReadAllText(_dataFilePath)) ?? new List<Medicine>();
                var medicine = medicines.FirstOrDefault(m => m.Id == id);
                
                if (medicine == null)
                    return false;
                
                medicines.Remove(medicine);
                
                var options = new JsonSerializerOptions { WriteIndented = true };
                File.WriteAllText(_dataFilePath, JsonSerializer.Serialize(medicines, options));
                
                return await Task.FromResult(true);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting medicine");
                throw;
            }
        }

        public async Task<List<Medicine>> SearchMedicinesByNameAsync(string name)
        {
            var medicines = await GetAllMedicinesAsync();
            return medicines.Where(m => m.FullName.Contains(name, StringComparison.OrdinalIgnoreCase)).ToList();
        }
    }
}
