using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using GoalTrackerApi.Models;
using Microsoft.EntityFrameworkCore;

public interface ICategoryService
{
    Task<Category?> CreateCategory(string userId, string name);
    Task<List<Category>> GetCategories(string userId);
    Task<bool> DeleteCategory(string userId, int id);
}

public class CategoryService : ICategoryService
{
    private readonly GoalContext _context;

    public CategoryService(GoalContext context)
    {
        _context = context;
    }

    public async Task<Category?> CreateCategory(string userId, string name)
    {
        var category = new Category
        {
            UserId = userId,
            Name = name
        };

        _context.Categories.Add(category);
        await _context.SaveChangesAsync();
        return category;
    }

    public async Task<List<Category>> GetCategories(string userId)
    {
        return await _context.Categories
            .Where(c => c.UserId == userId)
            .ToListAsync();
    }

    public async Task<bool> DeleteCategory(string userId, int id)
    {
        var cat = await _context.Categories
            .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);

        if (cat == null) return false;

        _context.Categories.Remove(cat);
        await _context.SaveChangesAsync();
        return true;
    }
}
