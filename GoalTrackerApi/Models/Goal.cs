using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace GoalTrackerApi.Models
{
    public class Goal
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;

    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int Value { get; set; }

    public string Category { get; set; } = "Sem categoria";
        public string Color { get; set; } = "#4a6cff"; // padrão azul
    
    // progresso da meta (0 a 100)
    public int Progress { get; set; } = 0;

    // meta concluída automaticamente se Progress == 100
    public bool Completed { get; set; } = false;

    //  ajuda para estatísticas e histórico
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsFinished { get; set; } = false;

    public DateTime? FinishedAt { get; set; }


}
}

