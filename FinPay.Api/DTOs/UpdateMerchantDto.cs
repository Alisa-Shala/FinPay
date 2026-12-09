
using System.ComponentModel.DataAnnotations;

namespace FinPay.Api.DTOs;

public class UpdateMerchantDto
{
    [Required]
    [MaxLength(150)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(255)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(30)]
    public string? PhoneNumber { get; set; }
}
