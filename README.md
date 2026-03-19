# Simply Component Library

**Kit de sobrevivência Laravel 10 para concursos e provas práticas.**

Extensão VS Code completa com snippets prontos para uso, CSS próprio leve e funcional, e documentação detalhada. Projetada para o cenário onde o desenvolvedor tem **no máximo 3 horas** para entregar uma aplicação Laravel 10 completa e funcional.

---

## 📦 O que está incluído

| Recurso | Quantidade | Descrição |
|---------|-----------|-----------|
| Snippets Blade | 24 | Layout, navbar, tabelas, forms, campos, auth, badges |
| Snippets PHP | 10 | Model, controller, requests, policy, middleware, routes, migration, seeder |
| Snippets JS | 2 | Confirm delete, auto-close alerts |
| Snippets CSS | 2 | Custom vars, custom component |
| Assets CSS | 4 arquivos | Reset, layout, components, utilities |
| Assets JS | 1 arquivo | Funções prontas para interação |
| Documentação | 6 arquivos | README, docs interativos, tutoriais, blueprints |

**Total: 38 snippets + 5 assets + documentação completa**

---

## 🚀 Instalação

### 1. Empacotar a extensão

```bash
# Instalar vsce (se não tiver)
npm install -g @vscode/vsce

# Na pasta da extensão
cd simply-component-library
vsce package
```

### 2. Instalar no VS Code

```bash
code --install-extension simply-component-library-1.0.0.vsix
```

Ou: VS Code → Extensions → "..." → "Install from VSIX..."

### 3. Copiar assets para o projeto Laravel

Copie os arquivos CSS e JS para a pasta `public/` do seu projeto Laravel:

```bash
# Na raiz do projeto Laravel
cp -r /caminho/extensao/assets/css/* public/css/
cp -r /caminho/extensao/assets/js/* public/js/
```

---

## 📝 Como usar snippets no VS Code

1. Abra um arquivo Blade (`.blade.php`), PHP (`.php`), JS (`.js`) ou CSS (`.css`)
2. Digite o prefixo do snippet (ex: `scl-layout`)
3. Pressione `Tab` para expandir
4. Use `Tab` para navegar entre os campos editáveis
5. Preencha os valores e pronto!

---

## 🧩 Catálogo Completo de Snippets

### Blade (24 snippets)

| Prefixo | Descrição |
|---------|-----------|
| `scl-layout` | Layout base com @include de navbar/footer, @yield('content'), assets CSS/JS |
| `scl-navbar` | Navbar com logo, links, @auth com nome e logout, @guest com login |
| `scl-footer` | Footer padrão com texto e ano dinâmico |
| `scl-page-header` | Header de página com título e botão de ação |
| `scl-dashboard` | Grid de 4 stat cards com ícone, label e valor dinâmico |
| `scl-card` | Card com header, body e footer |
| `scl-table` | Tabela com @forelse, thead, tbody, empty state e coluna de ações |
| `scl-filter` | Filtro com input de busca, select dinâmico, botão filtrar e limpar |
| `scl-pagination` | Paginação com $items->links() e contador de registros |
| `scl-form-create` | Formulário de criação com card, @csrf, grid e botões |
| `scl-form-edit` | Formulário de edição com card, @csrf, @method('PUT') e botões |
| `scl-field-text` | Campo input text com label, old(), @error, is-invalid |
| `scl-field-email` | Campo input email com label, old(), @error |
| `scl-field-password` | Campo input password com label, @error |
| `scl-field-number` | Campo input number com label, old(), @error |
| `scl-field-textarea` | Textarea com label, old(), @error |
| `scl-field-select` | Select com label, @foreach, old() selecionado, @error |
| `scl-field-date` | Campo input date com label, old(), @error |
| `scl-alert` | Alertas flash session('success') e session('error') com fechar |
| `scl-badge` | Badge de status com @if/@elseif/@else para cores |
| `scl-can-edit` | Botão editar protegido com @can('update', $model) |
| `scl-can-delete` | Form de exclusão com @can('delete', $model) e confirmação JS |
| `scl-auth-check` | Bloco @auth e @guest para exibição condicional |
| `scl-empty-state` | Linha de tabela com colspan e "Nenhum registro encontrado" |

### PHP (10 snippets)

| Prefixo | Descrição |
|---------|-----------|
| `scl-model` | Model com $fillable, $casts, relacionamentos, scopeSearch e scopeActive |
| `scl-controller-full` | Controller CRUD com filtros, paginação, withQueryString e authorize() |
| `scl-request-store` | FormRequest para store com authorize() e rules() |
| `scl-request-update` | FormRequest para update com Rule::unique ignore |
| `scl-policy` | Policy: viewAny, view, create, update, delete (admin/dono) |
| `scl-middleware-admin` | Middleware AdminOnly que verifica is_admin |
| `scl-routes-full` | Grupo de rotas auth e admin com Route::resource |
| `scl-migration-full` | Migration com campos comuns e índices |
| `scl-seeder-basic` | Seeder com admin e usuário comum |
| `scl-dashboard-controller` | DashboardController com contagens e últimos registros |

### JavaScript (2 snippets)

| Prefixo | Descrição |
|---------|-----------|
| `scl-confirm-delete` | Função sclConfirmDelete com confirm() e submit() |
| `scl-alert-auto-close` | Auto-fechar alertas com setTimeout |

### CSS (2 snippets)

| Prefixo | Descrição |
|---------|-----------|
| `scl-custom-vars` | Variáveis CSS customizáveis (cores, fontes, espaçamentos) |
| `scl-custom-component` | Estrutura base para criar componente customizado |

---

## ⚡ Guia Rápido para Concurso (3 horas)

### Fase 1: Setup (15 min)

```bash
composer create-project laravel/laravel meu-projeto "10.*"
cd meu-projeto
composer require laravel/breeze --dev
php artisan breeze:install blade
npm install && npm run build
```

Configurar `.env` (banco, APP_NAME, etc.)

Copiar assets CSS/JS para `public/`.

### Fase 2: Estrutura Base (15 min)

1. Criar `resources/views/layouts/app.blade.php` → snippet `scl-layout`
2. Criar `resources/views/layouts/_navbar.blade.php` → snippet `scl-navbar`
3. Criar `resources/views/layouts/_footer.blade.php` → snippet `scl-footer`
4. Criar `resources/views/layouts/_alert.blade.php` → snippet `scl-alert`

### Fase 3: Banco de Dados (20 min)

1. Migration `add_is_admin_to_users_table` (adicionar campo `is_admin` boolean)
2. Para cada recurso: `php artisan make:migration` → snippet `scl-migration-full`
3. Seeder → snippet `scl-seeder-basic`
4. `php artisan migrate --seed`

### Fase 4: Backend (30 min por CRUD)

Para cada recurso:
1. Model → snippet `scl-model`
2. Controller → snippet `scl-controller-full`
3. StoreRequest → snippet `scl-request-store`
4. UpdateRequest → snippet `scl-request-update`
5. Policy → snippet `scl-policy`
6. Registrar policy no `AuthServiceProvider`

### Fase 5: Frontend (20 min por CRUD)

Para cada recurso:
1. `index.blade.php` → snippets `scl-page-header` + `scl-filter` + `scl-table` + `scl-pagination`
2. `create.blade.php` → snippet `scl-form-create` + campos (`scl-field-*`)
3. `edit.blade.php` → snippet `scl-form-edit` + campos (`scl-field-*`)

### Fase 6: Rotas e Middleware (10 min)

1. Middleware AdminOnly → snippet `scl-middleware-admin`
2. Registrar middleware no `Kernel.php`
3. Rotas → snippet `scl-routes-full`

### Fase 7: Dashboard (15 min)

1. DashboardController → snippet `scl-dashboard-controller`
2. View dashboard → snippet `scl-dashboard`

### Fase 8: Testes (15 min)

```bash
php artisan serve
```

Testar: login, CRUD, filtros, paginação, permissões.

---

## 📚 Documentação Adicional

- **Documentação Interativa**: Comando `SCL: Abrir Documentação` no VS Code
- **Tutorial CRUD Genérico**: `docs/examples/crud-generico.md`
- **Guia MySQL**: `docs/examples/mysql.md`
- **Guia Oracle**: `docs/examples/oracle.md`
- **Blueprints de Telas**: `docs/examples/blueprints.md`

---

## 🎯 Regras da Extensão

✅ Tudo que foi criado funciona imediatamente  
✅ Tudo que existe está documentado  
✅ Tudo que está documentado existe  
✅ Foco em Laravel 10 com Blade  
✅ CSS próprio, leve e funcional  
✅ Snippets geram código pronto para uso  
❌ NÃO usa Vue, React, Livewire, Alpine ou Tailwind  
❌ NÃO tem snippets redundantes ou decorativos  

---

## 📁 Estrutura da Extensão

```
simply-component-library/
├── package.json
├── extension.js
├── README.md
├── CHANGELOG.md
├── snippets/
│   ├── blade.code-snippets    (24 snippets)
│   ├── php.code-snippets      (10 snippets)
│   ├── js.code-snippets       (2 snippets)
│   ├── css.code-snippets      (2 snippets)
│   └── html.code-snippets     (1 snippet)
├── assets/
│   ├── css/
│   │   ├── scl-reset.css
│   │   ├── scl-layout.css
│   │   ├── scl-components.css
│   │   └── scl-utilities.css
│   └── js/
│       └── scl-main.js
└── docs/
    ├── index.html
    └── examples/
        ├── crud-generico.md
        ├── mysql.md
        ├── oracle.md
        └── blueprints.md
```

---

## 📄 Licença

MIT © fabianogdb
