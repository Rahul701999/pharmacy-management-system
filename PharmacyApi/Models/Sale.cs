using System.Text.Json.Serialization;

namespace PharmacyApi.Models
{
    public class Sale
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }
        [JsonPropertyName("medicineId")]
        public int MedicineId { get; set; }
        [JsonPropertyName("medicineName")]
        public string MedicineName { get; set; } = string.Empty;
        [JsonPropertyName("quantitySold")]
        public int QuantitySold { get; set; }
        [JsonPropertyName("unitPrice")]
        public decimal UnitPrice { get; set; }
        [JsonPropertyName("totalAmount")]
        public decimal TotalAmount { get; set; }
        [JsonPropertyName("saleDate")]
        public DateTime SaleDate { get; set; } = DateTime.UtcNow;
    }
}
