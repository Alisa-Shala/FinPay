
using FinPay.Api.Data;
using FinPay.Api.DTOs;
using FinPay.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FinPay.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MerchantsController : ControllerBase
{
    private readonly AppDbContext _context;

    public MerchantsController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/merchants
    [HttpGet]
    public async Task<IActionResult> GetMerchants()
    {
        var merchants = await _context.Merchants
            .AsNoTracking()
            .Select(m => new
            {
                m.Id,
                m.Name,
                m.Email,
                m.PhoneNumber,
                m.IsVerified,
                m.IsActive,
                m.CreatedAt
            })
            .ToListAsync();

        return Ok(merchants);
    }

    // GET: api/merchants/{id}
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetMerchant(Guid id)
    {
        if (id == Guid.Empty)
            return BadRequest(new { message = "Invalid merchant ID." });

        var merchant = await _context.Merchants
            .AsNoTracking()
            .Where(m => m.Id == id)
            .Select(m => new
            {
                m.Id,
                m.Name,
                m.Email,
                m.PhoneNumber,
                m.IsVerified,
                m.IsActive,
                m.CreatedAt
            })
            .FirstOrDefaultAsync();

        if (merchant == null)
            return NotFound(new { message = "Merchant not found." });

        return Ok(merchant);
    }

    // POST: api/merchants
    [HttpPost]
    public async Task<IActionResult> CreateMerchant(
        [FromBody] CreateMerchantDto request)
    {
        var email = request.Email.Trim();

        var emailExists = await _context.Merchants
            .AnyAsync(m => m.Email.ToLower() == email.ToLower());

        if (emailExists)
            return Conflict(new { message = "Email already exists." });

        var merchant = new Merchant
        {
            Name = request.Name.Trim(),
            Email = email,
            PhoneNumber = request.PhoneNumber?.Trim(),
            IsVerified = false,
            IsActive = true
        };

        _context.Merchants.Add(merchant);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetMerchant),
            new { id = merchant.Id },
            new
            {
                merchant.Id,
                merchant.Name,
                merchant.Email,
                merchant.PhoneNumber,
                merchant.IsVerified,
                merchant.IsActive,
                merchant.CreatedAt
            });
    }

    // PUT: api/merchants/{id}
    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateMerchant(
        Guid id,
        [FromBody] UpdateMerchantDto request)
    {
        var merchant = await _context.Merchants.FindAsync(id);

        if (merchant == null)
            return NotFound(new { message = "Merchant not found." });

        var email = request.Email.Trim();

        var emailExists = await _context.Merchants
            .AnyAsync(m => m.Id != id &&
                           m.Email.ToLower() == email.ToLower());

        if (emailExists)
            return Conflict(new { message = "Email already exists." });

        merchant.Name = request.Name.Trim();
        merchant.Email = email;
        merchant.PhoneNumber = request.PhoneNumber?.Trim();

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/merchants/{id}
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteMerchant(Guid id)
    {
        var merchant = await _context.Merchants.FindAsync(id);

        if (merchant == null)
            return NotFound(new { message = "Merchant not found." });

        _context.Merchants.Remove(merchant);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}
