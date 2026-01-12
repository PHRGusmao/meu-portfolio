import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html'
})
export class ProjectsComponent {
  projects = [
    {
      id: 'intune',
      titulo: 'Gestão de Dispositivos (MDM/MAM)',
      subtitulo: 'Intune + Apple Business Manager',
      resumo: 'Ecossistema completo de Onboarding/Offboarding automatizado para Windows e macOS.',
      tags: ['Intune', 'Security', 'LAPS', 'Automation'],
      detalhes: 'Configuração de ambiente Windows/Mac com registro ABM, LAPS para gestão de senhas locais, BitLocker/FileVault para criptografia e regras de segurança personalizadas por perfil de usuário.',
      entregas: [
        'Onboarding e Offboarding 100% automatizados',
        'Configuração Zero-Touch com Apple Business Manager',
        'Cofre de chaves e conformidade de segurança (LAPS/Bitlocker)',
        'Instalações e rotinas de scripts personalizadas'
      ],
      icon: 'bi-shield-lock-fill',
      cor: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'integra',
      titulo: 'Integra IGS',
      subtitulo: 'Digitalização & Inteligência de Dados',
      resumo: 'Transformação digital completa: eliminando o uso de papel e automatizando a análise de dados preventivos.',
      tags: ['Low Code', 'Python', 'PowerQuery', 'MySQL', 'JavaScript'],
      detalhes: 'Desenvolvido para substituir milhares de fichas físicas por um ecossistema digital. Além da gestão operacional, implementei rotinas em Python e PowerQuery para análise de dados preventivos, garantindo rastreabilidade total de insumos e otimização de relatórios estratégicos.',
      entregas: [
        'Digitalização de milhares de fichas de atendimento (Paperless)',
        'Rastreabilidade total de equipamentos e insumos médicos',
        'Análise de dados preventivos com Python e PowerQuery',
        'Otimização de relatórios gerenciais e operacionais',
        'Gestão de protocolos médicos de alta disponibilidade'
      ],
      icon: 'bi-heart-pulse-fill',
      cor: 'from-red-600 to-orange-600'
    },
    {
      id: 'portal',
      titulo: 'Portal do Colaborador (Micro-ERP)',
      subtitulo: 'SaaS Interno & Governança Operacional',
      resumo: 'Ecossistema centralizado para gestão de compras, reembolsos, faturamento e controle de ativos.',
      tags: ['GCP', 'AppScript', 'Intune API', 'Google Workspace', 'Firebase'],
      detalhes: 'Desenvolvi um Micro-ERP SaaS focado na automação de ponta a ponta: desde fluxos financeiros de compras e reembolsos com aprovações multinível, até o controle de inventário de lockers e kits de onboarding. Implementei um sistema de presença inteligente que valida o regime híbrido cruzando dados de rede, IPs do Google Workspace e telemetria do Intune.',
      entregas: [
        'Fluxo completo de Compras e Reembolsos com notificações via e-mail',
        'Módulo de Faturamento automatizado integrado ao workflow financeiro',
        'Gestão de Inventário (Lockers, Kits de Onboarding e Itens de TI)',
        'Controle de Presença Híbrida via validação de IP e vínculo Intune/GCP',
        'Intranet de comunicação e central de serviços de RH integrada'
      ],
      icon: 'bi-briefcase-fill',
      cor: 'from-green-600 to-teal-600'
    },
    {
      id: 'organograma',
      titulo: 'Organograma Dinâmico',
      subtitulo: 'Google Workspace Integration',
      resumo: 'Visualização em tempo real da estrutura organizacional via API.',
      tags: ['Google Workspace', 'API', 'JavaScript'],
      detalhes: 'Solução que elimina a manutenção manual de organogramas, lendo os dados diretamente do diretório do Google Workspace.',
      entregas: [
        'Sincronização automática com Google Directory',
        'Visualização hierárquica em tempo real',
        'Filtros de busca por departamento e cargo',
        'Redução do trabalho administrativo de atualização'
      ],
      icon: 'bi-diagram-3-fill',
      cor: 'from-purple-600 to-pink-600'
    },
    {
      id: 'assinaturas',
      titulo: 'Assinaturas Dinâmicas',
      subtitulo: 'Automação de Branding & Identidade',
      resumo: 'Sistema de autoatendimento para padronização de assinaturas de e-mail via Google Workspace API.',
      tags: ['GCP', 'AppScript', 'Google Workspace', 'HTML/CSS'],
      detalhes: 'Desenvolvi uma solução que elimina a necessidade de templates manuais. Através de uma interface web integrada ao Google Workspace e AppScript, o sistema consome a API de diretório para buscar a foto e os dados do colaborador, gerando e aplicando automaticamente a assinatura em HTML/CSS direto na conta do usuário.',
      entregas: [
        'Padronização automática de branding em 100% dos e-mails',
        'Interface de autoatendimento (Single-Click Setup)',
        'Integração com Google Directory para busca de fotos e cargos',
        'Eliminação de templates manuais e erros de formatação pelo usuário',
        'Deploy escalável via Google AppScript e GCP'
      ],
      icon: 'bi-envelope-check-fill',
      cor: 'from-orange-500 to-yellow-500'
    },
    {
      id: 'eventos',
      titulo: 'Gerenciador de Eventos Fullstack',
      subtitulo: 'Desafio Técnico de Engenharia',
      resumo: 'Plataforma completa de eventos com arquitetura desacoplada e foco em performance.',
      tags: ['Angular', 'Node.js', 'Express', 'API Rest'],
      detalhes: 'Projeto desenvolvido para um processo seletivo de alto nível, demonstrando domínio em comunicação assíncrona, gerenciamento de estado no frontend com Angular e construção de um backend robusto em Node.js com Express.',
      entregas: [
        'Arquitetura Fullstack escalável (Frontend & Backend)',
        'Integração fluida com APIs REST personalizadas',
        'Interface reativa e componentização avançada em Angular',
        'Sistema de gerenciamento de inscrições e autenticação'
      ],
      icon: 'bi-calendar-event-fill',
      cor: 'from-cyan-600 to-blue-700'
    },
    {
      id: 'sgds',
      titulo: 'TCC - SGDS (Ecossistema de Saúde)',
      subtitulo: 'Multiplataforma: Desktop, Web & API',
      resumo: 'Sistema robusto de gerenciamento de saúde focado na otimização de filas e triagem inteligente.',
      tags: ['Spring Boot', 'JavaFX', 'MySQL', 'REST API', 'Bootstrap'],
      detalhes: 'Arquitetura completa de missão crítica: desenvolvi uma API RESTful em Java com Spring Boot que centraliza as regras de negócio. O ecossistema conta com uma aplicação Desktop em JavaFX para uso administrativo e um portal Web responsivo (Bootstrap/JS) para interação dos usuários, todos integrados a um banco MySQL.',
      entregas: [
        'API RESTful robusta com Spring Boot e Java 17+',
        'Interface Desktop performática desenvolvida em JavaFX',
        'Portal Web responsivo com Bootstrap, HTML5 e JS',
        'Persistência de dados e consultas otimizadas em MySQL',
        'Algoritmos de triagem para redução do tempo de espera'
      ],
      icon: 'bi-hospital-fill',
      cor: 'from-blue-700 to-purple-800'
    }
  ];

  selectedProject: any = null;

  openProject(project: any) {
    this.selectedProject = project;
  }

  closeProject() {
    this.selectedProject = null;
  }
}
