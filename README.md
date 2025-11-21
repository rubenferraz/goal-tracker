# Goal Tracker — Gestão Inteligente de Metas

O **Goal Tracker** é uma aplicação completa (Backend em .NET + Frontend em Angular) focada em **criar, gerir e visualizar metas pessoais** com gráficos dinâmicos, categorias personalizáveis e acompanhamento de progresso.

Inclui:
- Autenticação segura (JWT + sessão tipo EncPass)
- Encriptação RSA da password antes do envio
- Criação de metas com título, categoria, descrição, cor e valor
- Atualização de progresso e animação de celebração quando concluída
- Histórico completo de metas finalizadas
- Categorias personalizadas por utilizador
- Dashboard com gráficos (doughnut, bar, radar, line)
- Interface moderna, responsiva e animada

---

# 🧱 Estrutura do Projeto


---

# 🚀 Como correr o BACKEND (.NET 8)

 1. Abrir a pasta do backend

```bash
cd GoalTrackerApidotnet

restore

dotnet ef database update

dotnet run

# 🚀 Como correr o FRONTEND

cd goal-tracker-frontend

npm install

ng serve





