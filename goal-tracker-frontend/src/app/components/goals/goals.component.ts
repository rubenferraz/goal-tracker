import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatsComponent } from "../stats/stats.component";

import { GoalsService } from '../../services/goals.service';
import { CategoriesService } from '../../services/categories.service';

import { Chart, registerables } from 'chart.js';
import confetti from 'canvas-confetti';

Chart.register(...registerables);

@Component({
  selector: 'app-goals',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, StatsComponent, RouterLink],
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.css']
})
export class GoalsComponent {

  private goalsService = inject(GoalsService);
  private categoriesService = inject(CategoriesService);
  private router = inject(Router);

  goals = signal<any[]>([]);
  originalGoals = signal<any[]>([]);
  categories = signal<any[]>([]);

  editing = false;
  editData: any = {};

  creatingCategory = false;
  newCategory = { name: '' };

  doughnutChart: any;
  barChart: any;
  radarChart: any;

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  ngOnInit() {
    this.loadGoals();
    this.loadCategories();

    window.addEventListener("storage", () => {
      this.updateCharts();
    });
  }

  loadGoals() {
    this.goalsService.getGoals().subscribe({
      next: (data: any[]) => {
        const list = Array.isArray(data) ? data : [];
        this.goals.set(list);
        this.originalGoals.set(list);
        this.updateCharts();
      },
      error: () => alert('Erro ao carregar metas')
    });
  }

  loadCategories() {
    this.categoriesService.getCategories().subscribe({
      next: (cats: any[]) => {
        this.categories.set(Array.isArray(cats) ? cats : []);
      },
      error: () => alert("Erro ao carregar categorias")
    });
  }

  openCategoryModal() {
    this.creatingCategory = true;
  }

  closeCategoryModal() {
    this.creatingCategory = false;
    this.newCategory = { name: '' };
  }

  saveCategory() {
    if (!this.newCategory.name.trim()) return;

    this.categoriesService.createCategory(this.newCategory.name).subscribe({
      next: () => {
        this.loadCategories();
        this.closeCategoryModal();
      },
      error: () => alert("Erro ao criar categoria")
    });
  }

  goToAdd() {
    this.router.navigate(['/add-goal']);
  }

  deleteGoal(id: number) {
    this.goalsService.deleteGoal(id).subscribe({
      next: () => {
        const updated = this.originalGoals().filter(g => g.id !== id);
        this.originalGoals.set(updated);
        this.goals.set(updated);
        this.updateCharts();
      }
    });
  }

  updateProgress(goal: any) {
    this.goalsService.updateProgress(goal.id, goal.progress).subscribe({
      next: () => {

        if (goal.progress >= goal.value) {
          this.finishGoal(goal);
          return;
        }

        const updated = this.originalGoals().map(g =>
          g.id === goal.id ? { ...g, progress: goal.progress } : g
        );

        this.originalGoals.set(updated);
        this.goals.set(updated);
        this.updateCharts();
      }
    });
  }

  finishGoal(goal: any) {
    this.launchConfetti();

    const finished = { ...goal, finishedAt: new Date() };
    const history = JSON.parse(localStorage.getItem("finishedGoals") || "[]");
    history.push(finished);
    localStorage.setItem("finishedGoals", JSON.stringify(history));

    window.dispatchEvent(new Event("storage"));

    goal.removing = true;

    setTimeout(() => {
      this.goals.set(this.goals().filter(g => g.id !== goal.id));
      this.originalGoals.set(this.originalGoals().filter(g => g.id !== goal.id));
      this.updateCharts();
    }, 500);
  }

  launchConfetti() {
    confetti({
      particleCount: 140,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366F1', '#8B5CF6', '#EC4899'],
    });
  }

  openEdit(goal: any) {
    this.editing = true;
    this.editData = { ...goal };
  }

  closeEdit() {
    this.editing = false;
  }

  saveEdit() {
    this.goalsService.updateGoal(this.editData.id, this.editData).subscribe({
      next: () => {
        const updated = this.originalGoals().map(g =>
          g.id === this.editData.id ? this.editData : g
        );

        this.originalGoals.set(updated);
        this.goals.set(updated);
        this.editing = false;
        this.updateCharts();
      },
      error: () => alert("Erro ao atualizar meta")
    });
  }

  get totalMetas() { return this.goals().length; }
  get totalValor() { return this.goals().reduce((s, g) => s + g.value, 0); }
  get totalProgresso() { return this.goals().reduce((s, g) => s + (g.progress || 0), 0); }
  get totalMaximo() { return this.goals().reduce((s, g) => s + (g.value || 0), 0); }

  filter(e: any) {
    const cat = e.target.value;
    const all = this.originalGoals();
    this.goals.set(!cat ? all : all.filter(g => g.category === cat));
  }

  getFinishedGoals() {
    return JSON.parse(localStorage.getItem("finishedGoals") || "[]");
  }

  updateCharts() {
    this.createDoughnutChart();
    this.createBarChart();
    this.createRadarChart();
  }

  createDoughnutChart() {
    const active = this.originalGoals().length;
    const completed = this.getFinishedGoals().length;

    if (this.doughnutChart) this.doughnutChart.destroy();

    const canvas = document.getElementById('chart-doughnut') as HTMLCanvasElement;
    if (!canvas) return;

    this.doughnutChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Concluídas', 'Ativas'],
        datasets: [
          {
            data: [completed, active],
            backgroundColor: ['#4ade80', '#60a5fa']
          }
        ]
      },
      options: {
        responsive: true,
        cutout: '55%',
        plugins: {
          legend: { labels: { color: 'white' } }
        }
      }
    });
  }

  createBarChart() {
    if (this.barChart) this.barChart.destroy();

    const labels = this.categories().map(c => c.name);
    const counts = labels.map(cat =>
      this.originalGoals().filter(g => g.category === cat).length
    );

    const canvas = document.getElementById('chart-bar') as HTMLCanvasElement;
    if (!canvas) return;

    this.barChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Metas por categoria',
          data: counts,
          backgroundColor: '#6366f1'
        }]
      },
      options: { responsive: true }
    });
  }

  createRadarChart() {
    if (this.radarChart) this.radarChart.destroy();

    const categories: Record<string, number[]> = {};

    this.originalGoals().forEach(goal => {
      if (!categories[goal.category]) categories[goal.category] = [];
      categories[goal.category].push((goal.progress / goal.value) * 100);
    });

    const labels = Object.keys(categories);
    const avg = labels.map(cat => {
      const list = categories[cat];
      return list.reduce((a, b) => a + b, 0) / list.length;
    });

    const canvas = document.getElementById('radarChart') as HTMLCanvasElement;
    if (!canvas) return;

    this.radarChart = new Chart(canvas, {
      type: "radar",
      data: {
        labels,
        datasets: [{
          label: "Progresso Médio (%)",
          data: avg,
          borderColor: "rgba(99,102,241,0.9)",
          backgroundColor: "rgba(99,102,241,0.25)",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        scales: { r: { suggestedMin: 0, suggestedMax: 100 } }
      }
    });
  }
}
