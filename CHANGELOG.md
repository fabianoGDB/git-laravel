# Changelog

Todas as mudanças notáveis desta extensão serão documentadas neste arquivo.

## [1.0.0] - 2026-03-19

### 🎉 Lançamento Inicial

#### Snippets Blade (24)
- `scl-layout` — Layout base completo com navbar, footer e assets
- `scl-navbar` — Navbar com logo, links, @auth/@guest
- `scl-footer` — Footer com ano dinâmico
- `scl-page-header` — Header de página com título e botão de ação
- `scl-dashboard` — Grid de 4 stat cards para dashboard
- `scl-card` — Card com header, body e footer
- `scl-table` — Tabela completa com @forelse e empty state
- `scl-filter` — Formulário de filtro com busca e select
- `scl-pagination` — Paginação com contador de registros
- `scl-form-create` — Formulário de criação completo
- `scl-form-edit` — Formulário de edição completo
- `scl-field-text` — Campo input text com validação
- `scl-field-email` — Campo input email com validação
- `scl-field-password` — Campo input password com validação
- `scl-field-number` — Campo input number com validação
- `scl-field-textarea` — Textarea com validação
- `scl-field-select` — Select com opções dinâmicas e validação
- `scl-field-date` — Campo input date com validação
- `scl-alert` — Alertas flash session com botão fechar
- `scl-badge` — Badge de status com cores condicionais
- `scl-can-edit` — Botão editar protegido com @can
- `scl-can-delete` — Form de exclusão protegido com @can
- `scl-auth-check` — Bloco @auth/@guest
- `scl-empty-state` — Linha de tabela vazia

#### Snippets PHP (10)
- `scl-model` — Model completo com fillable, casts, relacionamentos e scopes
- `scl-controller-full` — Controller CRUD com filtros, paginação e authorize
- `scl-request-store` — FormRequest para store
- `scl-request-update` — FormRequest para update com unique ignore
- `scl-policy` — Policy completa com lógica admin/dono
- `scl-middleware-admin` — Middleware AdminOnly
- `scl-routes-full` — Grupo de rotas auth e admin
- `scl-migration-full` — Migration com campos comuns
- `scl-seeder-basic` — Seeder com admin e usuário comum
- `scl-dashboard-controller` — DashboardController com contagens

#### Snippets JS (2)
- `scl-confirm-delete` — Confirmação antes de deletar
- `scl-alert-auto-close` — Auto-fechar alertas

#### Snippets CSS (2)
- `scl-custom-vars` — Variáveis CSS customizáveis
- `scl-custom-component` — Estrutura base para componente

#### Assets CSS
- `scl-reset.css` — Reset e tipografia base
- `scl-layout.css` — Navbar, footer, container, grid
- `scl-components.css` — Botões, cards, tabelas, forms, badges, alertas, modal
- `scl-utilities.css` — Flex, gap, margin, padding, texto, display

#### Assets JS
- `scl-main.js` — Confirm delete, fechar alerta, auto-close, toggle mobile

#### Documentação
- README.md completo
- Documentação interativa (docs/index.html) com 7 abas
- Tutorial CRUD genérico passo a passo (20+ passos)
- Guia MySQL para Laravel 10
- Guia Oracle para Laravel 10
- Blueprints de telas
