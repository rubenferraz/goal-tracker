import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { GoalsComponent } from './components/goals/goals.component';
import { AuthGuard } from './auth/auth.guard';
import { AddGoalComponent } from './components/add-goal/add-goal.component';
import { LandingComponent } from './landing/landing.component';
import { HistoryComponent } from './components/history/history.component';



export const routes: Routes = [
  { path: '', component: LandingComponent }, 
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'goals', component: GoalsComponent, canActivate: [AuthGuard] },
  { path: 'add-goal', component: AddGoalComponent, canActivate: [AuthGuard] },
  { path: 'history', component: HistoryComponent, canActivate: [AuthGuard] }, // ✔ NOVO

  
];
