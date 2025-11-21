import { Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';  // Para o roteamento, se necessário

@Component({
  selector: 'app-root',
  standalone: true,  // Marcando o componente como standalone
  imports: [HttpClientModule, RouterOutlet],  // Adicionando os módulos necessários
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'GoalTrackerFrontend';
}
