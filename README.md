## Censo Hospitalar – Monitoração de Pacientes Internados

Aplicação full stack para registro diário da quantidade de pacientes internados em postos de um hospital.

- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Java, Spring Boot, Spring Security
- **Banco de dados**: PostgreSQL
- **Autenticação**: Firebase Authentication com JWT enviado para o backend
- **Infra**: Docker, docker-compose, manifests Kubernetes, GitHub Actions para CI/CD

### Funcionalidades

- **Formulários**:
  - Criar formulários com perguntas abertas curtas.
  - Listar e editar formulários existentes.
- **Respostas diárias**:
  - Listar formulários disponíveis para resposta.
  - Registrar respostas diariamente, incluindo quantitativo de pacientes.
- **Dashboard**:
  - Gráfico simples com quantitativo de pacientes por dia/formulário (estrutura preparada para evolução).

### Estrutura de pastas

- `frontend/` – Aplicação React + TS + Tailwind.
- `backend/` – API Spring Boot (REST) com integração Firebase.
- `k8s/` – Manifests Kubernetes (Deployments, Services).
- `.github/workflows/` – Pipelines GitHub Actions para build/deploy.
- `docker-compose.yml` – Subir stack completa localmente (frontend, backend, PostgreSQL).

### Fluxo de autenticação

1. O usuário faz login no frontend usando Firebase Authentication.
2. O frontend obtém o **ID Token** do Firebase.
3. Em cada requisição à API, o frontend envia `Authorization: Bearer <firebase_id_token>`.
4. O backend valida o token via SDK Admin do Firebase e popula o contexto de segurança do Spring.

