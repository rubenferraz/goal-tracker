import { Component, AfterViewInit, inject, signal } from '@angular/core';
import { Chart, registerables } from 'chart.js';

import { GoalsService } from '../../services/goals.service';

Chart.register(...registerables);

@Component({
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css']
})
export class StatsComponent implements AfterViewInit {

  private goalsService = inject(GoalsService);

  completed = signal(0);   // concluídas = histórico + API
  active = signal(0);      // ativas = API

  ngAfterViewInit() {
    this.loadStats();

    // Atualiza sempre que o localStorage muda (outra aba OU no mesmo código)
    window.addEventListener("storage", () => {
      this.loadStats();
    });
  }

  // ------------------------------------------------------------
  // Carregar estatísticas = API + Histórico LocalStorage
  // ------------------------------------------------------------
  loadStats() {
    this.goalsService.getGoals().subscribe((goals: any[]) => {

      // -------------------------------
      // 1) Concluídas da API
      // -------------------------------
      const completedFromApi = goals.filter(g => g.progress >= g.value).length;

      // -------------------------------
      // 2) Concluídas do histórico
      // -------------------------------
      const finishedHistory = JSON.parse(localStorage.getItem("finishedGoals") || "[]");
      const completedFromHistory = finishedHistory.length;

      // -------------------------------
      // 3) Total concluídas
      // -------------------------------
      this.completed.set(completedFromApi + completedFromHistory);

      // -------------------------------
      // 4) Ativas (da API)
      // -------------------------------
      const activeCount = goals.filter(g => g.progress < g.value).length;
      this.active.set(activeCount);

      // 🔥 Construir gráficos
      this.buildDoughnut();

      // -------------------------------
      // 5) Bar chart (metas por categoria)
      // -------------------------------
      const grouped: Record<string, number> = {};
      goals.forEach(g => {
        const cat = g.category || 'Sem categoria';
        if (!grouped[cat]) grouped[cat] = 0;
        grouped[cat]++;
      });

      const categories = Object.keys(grouped);
      const values = Object.values(grouped);

      this.buildBarChart(categories, values);

      // -------------------------------
      // 6) Line chart (metas criadas por dia)
      // -------------------------------
      const dateGroups: Record<string, number> = {};

      goals.forEach(g => {
        if (!g.createdAt) return;

        const d = new Date(g.createdAt)
          .toISOString()
          .substring(0, 10);

        if (!dateGroups[d]) dateGroups[d] = 0;
        dateGroups[d]++;
      });

      const dates = Object.keys(dateGroups).sort();
      const countByDate = dates.map(d => dateGroups[d]);

      this.buildLineChart(dates, countByDate);
    });
  }

  // ------------------------------------------------------------
  // 🔵 Doughnut Chart
  // ------------------------------------------------------------
  buildDoughnut() {
    const canvas = document.getElementById("doughnutChart") as HTMLCanvasElement;
    if (!canvas) return;

    new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Concluídas', 'Ativas'],
        datasets: [{
          data: [this.completed(), this.active()],
          backgroundColor: ['#4CAF50', '#8B5CF6'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#fff' }
          }
        }
      }
    });
  }

  // ------------------------------------------------------------
  // 📊 Bar Chart
  // ------------------------------------------------------------
  buildBarChart(categories: string[], values: number[]) {
    new Chart("barChart", {
      type: 'bar',
      data: {
        labels: categories,
        datasets: [{
          label: 'Metas por categoria',
          data: values,
          backgroundColor: '#8B5CF6',
          borderRadius: 8
        }]
      },
      options: {
        scales: {
          x: { ticks: { color: '#fff' } },
          y: {
            ticks: { color: '#fff', stepSize: 1 },
            beginAtZero: true
          }
        },
        plugins: {
          legend: { labels: { color: '#fff' } }
        }
      }
    });
  }

  // ------------------------------------------------------------
  // 📈 Line Chart
  // ------------------------------------------------------------
  buildLineChart(labels: string[], values: number[]) {
    new Chart("lineChart", {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Metas criadas por dia',
          data: values,
          fill: false,
          borderColor: '#4FC3F7',
          borderWidth: 3,
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#4FC3F7'
        }]
      },
      options: {
        plugins: {
          legend: { labels: { color: '#fff' } }
        },
        scales: {
          x: { ticks: { color: '#fff' } },
          y: { ticks: { color: '#fff' }, beginAtZero: true }
        }
      }
    });
  }

}
