import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

import { GoalsService } from '../../services/goals.service';
import { CategoriesService } from '../../services/categories.service';

@Component({
  selector: 'app-add-goal',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './add-goal.component.html',
  styleUrls: ['./add-goal.component.css'],
})
export class AddGoalComponent {

  private goalsService = inject(GoalsService);
  private categoriesService = inject(CategoriesService);
  private router = inject(Router);

  title = signal('');
  description = signal('');
  category = signal('');
  color = signal('#4a6cff');
  value = signal(1);

  categories = signal<any[]>([]);

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoriesService.getCategories().subscribe({
      next: (cats: any[]) => {
        if (!Array.isArray(cats)) {
          this.categories.set([]);
          return;
        }

        this.categories.set(cats);

        if (cats.length > 0) {
          this.category.set(cats[0].name);
        }
      },
      error: () => {
        alert('Erro ao carregar categorias');
        this.categories.set([]);
      }
    });
  }

  goBack() {
    this.router.navigate(['/goals']);
  }

  save() {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
      return;
    }

    if (!this.title().trim()) {
      alert('Título é obrigatório');
      return;
    }

    if (!this.category().trim()) {
      alert('Seleciona uma categoria');
      return;
    }

    const goal = {
      title: this.title(),
      description: this.description(),
      category: this.category(),
      color: this.color(),
      value: this.value(),
    };

    this.goalsService.createGoal(goal).subscribe({
      next: () => this.router.navigate(['/goals']),
      error: () => alert('Erro ao criar meta!')
    });
  }
}
