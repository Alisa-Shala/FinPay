
using FinPay.Api.Data;
using FinPay.Api.DTOs;
using FinPay.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FinPay.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public PaymentsController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/payments
    [HttpGet]
    public async Task<IActionResult> GetPayments()
    {
        var payments = await _context.Payments
            .AsNoTracking()
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new
            {
                p.Id,
                p.MerchantId,
                p.Amount,
                p.Currency,
                p.Description,
                p.Status,
                p.Reference,
                p.CreatedAt,
                p.UpdatedAt
            })
            .ToListAsync();

        return Ok(payments);
    }

    // GET: api/payments/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetPayment(Guid id)
    {
        if (id == Guid.Empty)
            return BadRequest(new { message = "Invalid payment ID." });

        var payment = await _context.Payments
            .AsNoTracking()
            .Where(p => p.Id == id)
            .Select(p => new
            {
                p.Id,
                p.MerchantId,
                p.Amount,
                p.Currency,
                p.Description,
                p.Status,
                p.Reference,
                p.CreatedAt,
                p.UpdatedAt
            })
            .FirstOrDefaultAsync();

        if (payment == null)
            return NotFound(new { message = "Payment not found." });

        return Ok(payment);
    }

    // POST: api/payments
    [HttpPost]
    public async Task<IActionResult> CreatePayment(
        [FromBody] CreatePaymentDto request)
    {
        if (request.MerchantId == Guid.Empty)
            return BadRequest(new { message = "Invalid merchant ID." });

        var merchant = await _context.Merchants
            .FirstOrDefaultAsync(m => m.Id == request.MerchantId);

        if (merchant == null)
            return NotFound(new { message = "Merchant not found." });

        // Check if merchant is active
        if (!merchant.IsActive)
            return BadRequest(new { message = "Merchant is inactive." });

        // Check if merchant is verified
        if (!merchant.IsVerified)
            return BadRequest(new { message = "Merchant is not verified." });

        // Create payment
        var payment = new Payment
        {
            MerchantId = request.MerchantId,
            Amount = request.Amount,
            Currency = request.Currency.ToUpperInvariant(),
            Description = request.Description?.Trim(),
            Reference = $"FP-{Guid.NewGuid():N}"[..15]
        };

        _context.Payments.Add(payment);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetPayment),
            new { id = payment.Id },
            new
            {
                payment.Id,
                payment.MerchantId,
                payment.Amount,
                payment.Currency,
                payment.Description,
                payment.Status,
                payment.Reference,
                payment.CreatedAt,
                payment.UpdatedAt
            }
        );
    }
}
