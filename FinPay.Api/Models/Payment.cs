
using System.ComponentModel.DataAnnotations;
using FinPay.Api.Models.Enums;

namespace FinPay.Api.Models;

public class Payment
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required]
    public Guid MerchantId { get; set; }

    public Merchant Merchant { get; set; } = null!;

    [Range(typeof(decimal), "0.01", "999999999")]
    public decimal Amount { get; set; }

    [Required]
    [StringLength(3, MinimumLength = 3)]
    public string Currency { get; set; } = "EUR";

    [MaxLength(250)]
    public string? Description { get; set; }

    public PaymentStatus Status { get; set; } = PaymentStatus.Pending;

    [Required]
    [MaxLength(100)]
    public string Reference { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }
}
