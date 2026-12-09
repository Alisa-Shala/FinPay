
using System.ComponentModel.DataAnnotations;

namespace FinPay.Api.DTOs;

public class CreatePaymentDto
{
    [Required]
    public Guid MerchantId { get; set; }

    [Range(typeof(decimal), "0.01", "999999999")]
    public decimal Amount { get; set; }

    [Required]
    [RegularExpression("^(EUR|USD|GBP)$",
        ErrorMessage = "Supported currencies are EUR, USD and GBP.")]
    public string Currency { get; set; } = "EUR";

    [MaxLength(250)]
    public string? Description { get; set; }
}
