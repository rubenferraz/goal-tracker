using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using GoalTrackerApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;



namespace GoalTrackerApi.Models
{
    public class GoalContext : IdentityDbContext<ApplicationUser>
{
    public GoalContext(DbContextOptions<GoalContext> options) : base(options) { }

    public DbSet<Goal> Goals { get; set; }

    public DbSet<Category> Categories { get; set; }

    public DbSet<SessionToken> SessionTokens { get; set; }


}
}

