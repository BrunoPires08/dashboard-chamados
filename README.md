# 🖥️ Dashboard de Chamados T.I

Dashboard web para gestão e visualização de chamados de suporte técnico, desenvolvido como projeto de portfólio com base em experiência real de operação de T.I.

![Dashboard Preview](https://img.shields.io/badge/status-em_desenvolvimento-yellow)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 📋 Sobre o projeto

Este projeto simula o painel de controle de uma central de serviços de T.I, inspirado na operação real de uma empresa com +200 colaboradores e mais de 6.700 tickets registrados.

**Contexto real:** como Supervisor de T.I, gerencio uma equipe de 6 pessoas e utilizo ferramentas como Movidesk para controle de chamados, INVGATE para inventário e Ubiquiti para infraestrutura de rede.

---

## ✨ Funcionalidades

- 📊 **KPIs em tempo real** — total de tickets, em aberto, resolvidos hoje, fora do SLA e críticos
- 🔍 **Busca dinâmica** — por número, assunto ou cliente
- 🎛️ **Filtros combinados** — status, urgência e agente responsável
- 📋 **Tabela ordenável** — clique em qualquer coluna para ordenar
- 🚦 **Indicadores visuais** — badges coloridos por urgência e status
- ⏰ **SLA em tempo real** — indicação visual de "no prazo" ou "atrasado"
- 🌙 **Tema escuro** — interface moderna, responsiva e acessível

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização, animações, responsividade |
| JavaScript Vanilla | Lógica de filtros, ordenação e renderização |
| Google Fonts (Syne + DM Sans) | Tipografia |

Sem frameworks, sem dependências externas — 100% JavaScript puro.

---

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/dashboard-chamados.git

# Entre na pasta
cd dashboard-chamados

# Abra no navegador
# Opção 1: abra o index.html diretamente
# Opção 2: use uma extensão como Live Server no VS Code
```

---

## 📁 Estrutura do projeto

```
dashboard-chamados/
├── index.html      # Estrutura HTML da aplicação
├── style.css       # Estilos, tema escuro e responsividade
├── script.js       # Lógica de filtros, ordenação e KPIs
├── dados.js        # Dataset de tickets (simulado)
└── README.md       # Documentação
```

---

## 🔮 Próximas features planejadas

- [ ] Integração com API real via SAP B1 Service Layer
- [ ] Gráfico de tickets por dia (Chart.js)
- [ ] Exportação para CSV/Excel
- [ ] Filtro por período de datas
- [ ] Visualização Kanban por agente
- [ ] Backend em Python/FastAPI + banco de dados

---

## 👨‍💻 Sobre o autor

**Bruno Angelo Pires Cardoso**  
Supervisor de T.I | Especialista SAP B1 | Desenvolvedor Fullstack

- 🏢 Subgerente do projeto de implementação SAP B1 na Teksea (concluído em 31/12/2025)
- 💰 Responsável por redução de R$ 50.000+ em custos anuais de T.I
- 🖥️ Gestão de infraestrutura Ubiquiti, Movidesk e INVGATE
- 📚 Estudando Engenharia de Software — Uniasselvi

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white)](https://linkedin.com/in/SEU_PERFIL)
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/SEU_USUARIO)

---

> *"O que fiz até hoje foi abaixando a cabeça e trabalhando. Agora quero conhecimento."*
