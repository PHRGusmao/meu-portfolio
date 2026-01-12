import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html'
})
export class AboutComponent {
  jornada = [
    {
      periodo: 'A Base',
      titulo: 'Bombeiro Civil',
      descricao: 'Atuação na linha de frente em emergências. Aqui forjei minha disciplina, controle emocional sob pressão e o senso de urgência que hoje aplico em sistemas críticos.',
      icon: 'bi-fire',
      cor: 'text-red-500'
    },
    {
      periodo: 'O Salto',
      titulo: 'Programador @ IGS',
      descricao: 'Unindo os dois mundos: desenvolvi o "Integra IGS", um sistema para emergências médicas, transformando protocolos de saúde em software eficiente.',
      icon: 'bi-heart-pulse',
      cor: 'text-green-500'
    },
    {
      periodo: 'Atualidade',
      titulo: 'IT Analyst @ Shipay (B3)',
      descricao: 'Focado em análise de sistemas e infraestrutura em um dos maiores players financeiros. A prontidão do bombeiro agora garante a estabilidade de operações Shipay (B3).',
      icon: 'bi-shield-check',
      cor: 'text-blue-500'
    }
  ];
}
