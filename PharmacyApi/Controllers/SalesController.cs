using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SalesController : ControllerBase
    {
        private readonly ISaleService _saleService;
        private readonly IMedicineService _medicineService;
        private readonly ILogger<SalesController> _logger;

        public SalesController(ISaleService saleService, IMedicineService medicineService, ILogger<SalesController> logger)
        {
            _saleService = saleService;
            _medicineService = medicineService;
            _logger = logger;
        }

        [HttpGet]
        public async Task<ActionResult<List<Sale>>> GetAllSales()
        {
            try
            {
                var sales = await _saleService.GetAllSalesAsync();
                return Ok(sales);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching sales");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("medicine/{medicineId}")]
        public async Task<ActionResult<List<Sale>>> GetSalesByMedicineId(int medicineId)
        {
            try
            {
                var sales = await _saleService.GetSalesByMedicineIdAsync(medicineId);
                return Ok(sales);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error fetching sales for medicine {medicineId}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPost]
        public async Task<ActionResult<Sale>> RecordSale([FromBody] Sale sale)
        {
            try
            {
                if (sale.MedicineId <= 0)
                    return BadRequest("Valid medicine ID is required");

                // Verify medicine exists
                var medicine = await _medicineService.GetMedicineByIdAsync(sale.MedicineId);
                if (medicine == null)
                    return BadRequest("Medicine not found");

                // Update medicine quantity
                medicine.Quantity -= sale.QuantitySold;
                await _medicineService.UpdateMedicineAsync(sale.MedicineId, medicine);

                // Record the sale
                var recordedSale = await _saleService.RecordSaleAsync(sale);
                return CreatedAtAction(nameof(GetAllSales), recordedSale);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error recording sale");
                return StatusCode(500, "Internal server error");
            }
        }
    }
}
