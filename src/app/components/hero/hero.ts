import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: [] // Adicione o caminho do seu CSS se necessário
})
export class HeroComponent {
  nome = 'Pedro Gusmão';
  cargo = 'IT Analyst';
  empresa = 'Shipay (B3)';

  // Certifique-se de que o objeto 'React' não tenha ícone para usar o SVG do HTML
  stacks = [
    {
      categoria: 'Development Core',
      items: [
        { nome: 'Java', icon: 'bi-cup-hot', cor: 'text-orange-500' },
        { nome: 'Angular', icon: 'bi-patch-check-fill', cor: 'text-red-500' },
        { nome: 'React', icon: '', cor: '' },
        { nome: 'Node.js', icon: 'bi-hexagon-fill', cor: 'text-green-500' },
        { nome: 'Python', icon: 'bi-code-square', cor: 'text-yellow-500' },
        { nome: 'TypeScript', icon: 'bi-filetype-ts', cor: 'text-blue-500' }
      ]
    },
    {
      categoria: 'Cloud & Infrastructure',
      items: [
        { nome: 'GCP', icon: 'bi-clouds-fill', cor: 'text-blue-400' },
        { nome: 'Intune', icon: 'bi-microsoft', cor: 'text-blue-400' },
        { nome: 'Google Admin', icon: 'bi-shield-lock-fill', cor: 'text-blue-600' },
        { nome: 'AppScript', icon: 'bi-braces-asterisk', cor: 'text-green-600' },
        { nome: 'GitHub', icon: 'bi-github', cor: 'text-white' }
      ]
    },
    {
      categoria: 'Data & Analytics',
      items: [
        { nome: 'Looker Studio', icon: 'bi-pie-chart-fill', cor: 'text-purple-500' },
        { nome: 'PowerQuery', icon: 'bi-lightning-fill', cor: 'text-yellow-600' },
        { nome: 'Excel', icon: 'bi-file-earmark-spreadsheet-fill', cor: 'text-green-700' }
      ]
    }
  ];

  scrollToAbout(): void {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
