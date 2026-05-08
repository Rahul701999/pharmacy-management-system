using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicinesController : ControllerBase
    {
        private readonly IMedicineService _medicineService;
        private readonly ILogger<MedicinesController> _logger;

        public MedicinesController(IMedicineService medicineService, ILogger<MedicinesController> logger)
        {
            _medicineService = medicineService;
            _logger = logger;
        }

        [HttpGet]
        public async Task<ActionResult<List<Medicine>>> GetAllMedicines()
        {
            try
            {
                var medicines = await _medicineService.GetAllMedicinesAsync();
                return Ok(medicines);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching medicines");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Medicine>> GetMedicineById(int id)
        {
            try
            {
                var medicine = await _medicineService.GetMedicineByIdAsync(id);
                if (medicine == null)
                    return NotFound();
                return Ok(medicine);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error fetching medicine {id}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("search/{name}")]
        public async Task<ActionResult<List<Medicine>>> SearchMedicines(string name)
        {
            try
            {
                var medicines = await _medicineService.SearchMedicinesByNameAsync(name);
                return Ok(medicines);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error searching medicines for '{name}'");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPost]
        public async Task<ActionResult<Medicine>> AddMedicine([FromBody] Medicine medicine)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(medicine.FullName))
                    return BadRequest("Medicine name is required");

                var createdMedicine = await _medicineService.AddMedicineAsync(medicine);
                return CreatedAtAction(nameof(GetMedicineById), new { id = createdMedicine.Id }, createdMedicine);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error adding medicine");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Medicine>> UpdateMedicine(int id, [FromBody] Medicine medicine)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(medicine.FullName))
                    return BadRequest("Medicine name is required");

                var updatedMedicine = await _medicineService.UpdateMedicineAsync(id, medicine);
                return Ok(updatedMedicine);
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error updating medicine {id}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteMedicine(int id)
        {
            try
            {
                var result = await _medicineService.DeleteMedicineAsync(id);
                if (!result)
                    return NotFound();
                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error deleting medicine {id}");
                return StatusCode(500, "Internal server error");
            }
        }
    }
}
