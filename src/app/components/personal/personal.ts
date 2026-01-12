import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './personal.html'
})
export class PersonalComponent {
  hobbies = [
    {
      nome: 'Música & Violão',
      descricao: 'Onde encontro meu foco e criatividade fora das telas.',
      icon: 'bi-music-note-beamed',
      cor: 'bg-pink-500/10 text-pink-500'
    },
    {
      nome: 'Sétima Arte',
      descricao: 'Entusiasta de cinema, analiso narrativas e fotografia.',
      icon: 'bi-camera-reels',
      cor: 'bg-blue-500/10 text-blue-500'
    },
    {
      nome: 'Cultura & Museus',
      descricao: 'Explorar museus e parques é minha fonte de repertório histórico.',
      icon: 'bi-bank',
      cor: 'bg-amber-500/10 text-amber-500'
    },
    {
      nome: 'Gastronomia',
      descricao: 'Cozinhar é, para mim, outra forma de engenharia e precisão.',
      icon: 'bi-egg-fried',
      cor: 'bg-orange-500/10 text-orange-500'
    }
  ];
  voluntariado = {
    titulo: 'Bombeiro Instrutor Voluntário',
    publico: 'Crianças e Jovens',
    frequência: 'Finais de Semana',
    descricao: 'Dedico parte do meu tempo transmitindo valores de prevenção, primeiros socorros e cidadania para a próxima geração.'
  };
}
