using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations.Schema;


namespace GoalTrackerApi.Models
{
   public class User
{
    public int Id { get; set; }
    public string Username { get; set; }
    public string Email { get; set; }
    
    [NotMapped]  // não grava na bd
    public string Password { get; set; }
    
    public string PasswordHash { get; set; }
}


}