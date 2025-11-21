using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GoalTrackerApi.DTOs
{
    public class CreateGoalDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int Value { get; set; }
        public string Category { get; set; } = "Sem categoria";
        public string Color { get; set; } = "#4a6cff";
    }
}