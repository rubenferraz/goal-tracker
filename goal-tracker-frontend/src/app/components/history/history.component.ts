import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf, NgFor, CommonModule, DatePipe, KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    CommonModule,
    DatePipe,
    KeyValuePipe
  ],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {

  finishedGoals: any[] = [];
  groupedCategories: Record<string, any[]> = {};
  opened: string | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadFinishedGoals();
  }

  goBack() {
    this.router.navigate(['/goals']);
  }

  loadFinishedGoals() {
    const list = JSON.parse(localStorage.getItem("finishedGoals") || "[]");

    this.finishedGoals = list;

    this.groupedCategories = list.reduce((acc: Record<string, any[]>, goal: any) => {
      if (!acc[goal.category]) acc[goal.category] = [];
      acc[goal.category].push(goal);
      return acc;
    }, {});
  }

  toggle(category: string) {
    this.opened = this.opened === category ? null : category;
  }

  delete(id: number) {
    this.finishedGoals = this.finishedGoals.filter(g => g.id !== id);

    localStorage.setItem("finishedGoals", JSON.stringify(this.finishedGoals));

    this.loadFinishedGoals();
  }
}
