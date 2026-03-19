# Tutorial CRUD Genérico — Passo a Passo Completo

Tutorial reutilizável para criar **qualquer CRUD** em Laravel 10 usando a Simply Component Library.

> **Cenário:** Vamos criar um CRUD de "Produtos" como exemplo. Substitua "Produto" pelo nome do seu recurso.

---

## Passo 1 — Criar o Projeto Laravel 10

**Objetivo:** Inicializar o projeto Laravel.

```bash
composer create-project laravel/laravel meu-projeto "10.*"
cd meu-projeto
```

**Resultado:** Projeto Laravel 10 criado e pronto.

---

## Passo 2 — Configurar o .env

**Objetivo:** Configurar banco de dados e informações da aplicação.

**Arquivo:** `.env`

```env
APP_NAME="Meu Projeto"
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=meu_projeto
DB_USERNAME=root
DB_PASSWORD=sua_senha
```

**Resultado:** Aplicação configurada para acessar o banco de dados.

---

## Passo 3 — Instalar Laravel Breeze

**Objetivo:** Adicionar autenticação (login, registro, logout).

```bash
composer require laravel/breeze --dev
php artisan breeze:install blade
npm install && npm run build
```

**Resultado:** Autenticação funcional com login, registro e logout.

---

## Passo 4 — Copiar Assets CSS/JS

**Objetivo:** Disponibilizar os arquivos CSS e JS da extensão no projeto.

```bash
# Copiar da pasta da extensão para public/
cp assets/css/scl-reset.css public/css/
cp assets/css/scl-layout.css public/css/
cp assets/css/scl-components.css public/css/
cp assets/css/scl-utilities.css public/css/
cp assets/js/scl-main.js public/js/
```

**Resultado:** Assets disponíveis via `{{ asset('css/scl-reset.css') }}` etc.

---

## Passo 5 — Criar Layout Base

**Objetivo:** Criar o layout principal que todas as páginas usarão.

**Snippet:** `scl-layout`  
**Arquivo:** `resources/views/layouts/app.blade.php`

Abra o arquivo, digite `scl-layout` e pressione `Tab`. Ajuste o nome da aplicação.

**Resultado:** Layout com navbar, footer, assets e @yield('content').

---

## Passo 6 — Criar Navbar

**Snippet:** `scl-navbar`  
**Arquivo:** `resources/views/layouts/_navbar.blade.php`

Digite `scl-navbar`, pressione `Tab`. Ajuste os links de navegação.

**Resultado:** Navbar com logo, links, autenticação.

---

## Passo 7 — Criar Footer

**Snippet:** `scl-footer`  
**Arquivo:** `resources/views/layouts/_footer.blade.php`

Digite `scl-footer`, pressione `Tab`.

**Resultado:** Footer com ano dinâmico.

---

## Passo 8 — Criar Componente de Alertas

**Snippet:** `scl-alert`  
**Arquivo:** `resources/views/layouts/_alert.blade.php`

Digite `scl-alert`, pressione `Tab`.

**Resultado:** Alertas de sucesso e erro com auto-close.

---

## Passo 9 — Migration: Adicionar is_admin na tabela users

**Objetivo:** Permitir controle de administrador.

```bash
php artisan make:migration add_is_admin_to_users_table --table=users
```

**Arquivo:** `database/migrations/xxxx_add_is_admin_to_users_table.php`

```php
public function up(): void
{
    Schema::table('users', function (Blueprint $table) {
        $table->boolean('is_admin')->default(false)->after('email');
    });
}

public function down(): void
{
    Schema::table('users', function (Blueprint $table) {
        $table->dropColumn('is_admin');
    });
}
```

**Resultado:** Tabela users com campo is_admin.

---

## Passo 10 — Migration do Recurso

**Snippet:** `scl-migration-full`

```bash
php artisan make:migration create_produtos_table
```

**Arquivo:** A migration criada.

Digite `scl-migration-full`, pressione `Tab`. Ajuste nome da tabela e campos.

**Resultado:** Migration com campos, índices e foreign keys.

---

## Passo 11 — Criar Model

**Snippet:** `scl-model`

```bash
php artisan make:model Produto
```

**Arquivo:** `app/Models/Produto.php`

Apague o conteúdo gerado. Digite `scl-model`, pressione `Tab`. Ajuste:
- Nome da classe: `Produto`
- $fillable: seus campos
- Relacionamentos
- Scopes de busca

**Resultado:** Model completo com fillable, casts, relacionamentos e scopes.

---

## Passo 12 — Criar Controller

**Snippet:** `scl-controller-full`

```bash
php artisan make:controller ProdutoController
```

**Arquivo:** `app/Http/Controllers/ProdutoController.php`

Apague o conteúdo gerado. Digite `scl-controller-full`, pressione `Tab`. Ajuste:
- Nome: `Produto`
- Variável plural: `produtos`
- Variável singular: `produto`

**Resultado:** Controller CRUD com filtros, paginação, authorize().

---

## Passo 13 — Criar StoreRequest

**Snippet:** `scl-request-store`

```bash
php artisan make:request StoreProdutoRequest
```

**Arquivo:** `app/Http/Requests/StoreProdutoRequest.php`

Apague o conteúdo. Digite `scl-request-store`, ajuste campos e regras.

**Resultado:** FormRequest com validação para criação.

---

## Passo 14 — Criar UpdateRequest

**Snippet:** `scl-request-update`

```bash
php artisan make:request UpdateProdutoRequest
```

**Arquivo:** `app/Http/Requests/UpdateProdutoRequest.php`

Apague o conteúdo. Digite `scl-request-update`, ajuste campos. Note o `Rule::unique()->ignore()`.

**Resultado:** FormRequest com validação para edição (unique com ignore).

---

## Passo 15 — Criar Policy

**Snippet:** `scl-policy`

```bash
php artisan make:policy ProdutoPolicy --model=Produto
```

**Arquivo:** `app/Policies/ProdutoPolicy.php`

Apague o conteúdo. Digite `scl-policy`, ajuste nome do model.

**Registrar no AuthServiceProvider:**

```php
// app/Providers/AuthServiceProvider.php
protected $policies = [
    Produto::class => ProdutoPolicy::class,
];
```

**Resultado:** Autorização com lógica admin/dono.

---

## Passo 16 — Criar Middleware AdminOnly

**Snippet:** `scl-middleware-admin`

```bash
php artisan make:middleware AdminOnly
```

**Arquivo:** `app/Http/Middleware/AdminOnly.php`

Apague o conteúdo. Digite `scl-middleware-admin`, pressione `Tab`.

**Registrar no Kernel.php:**

```php
// app/Http/Kernel.php
protected $middlewareAliases = [
    // ... outros
    'admin' => \App\Http\Middleware\AdminOnly::class,
];
```

**Resultado:** Middleware que bloqueia acesso de não-admins.

---

## Passo 17 — Definir Rotas

**Snippet:** `scl-routes-full`

**Arquivo:** `routes/web.php`

Digite `scl-routes-full`, ajuste nomes de controllers e recursos.

**Resultado:** Rotas organizadas por perfil (auth e admin).

---

## Passo 18 — View Index (Listagem)

**Arquivo:** `resources/views/produtos/index.blade.php`

```blade
@extends('layouts.app')
@section('title', 'Produtos')

@section('content')
```

Dentro do `@section('content')`, use os snippets nesta ordem:

1. `scl-page-header` — título e botão "Novo Produto"
2. `scl-filter` — formulário de filtro
3. `scl-table` — tabela com dados
4. `scl-pagination` — paginação

```blade
@endsection
```

**Resultado:** Página de listagem completa com filtro, tabela e paginação.

---

## Passo 19 — View Create

**Snippet:** `scl-form-create`

**Arquivo:** `resources/views/produtos/create.blade.php`

Digite `scl-form-create`. Dentro do `form-grid`, adicione campos:

- `scl-field-text` para nome
- `scl-field-email` para email
- `scl-field-number` para preço/quantidade
- `scl-field-select` para categoria
- `scl-field-textarea` para descrição

**Resultado:** Formulário de criação funcional.

---

## Passo 20 — View Edit

**Snippet:** `scl-form-edit`

**Arquivo:** `resources/views/produtos/edit.blade.php`

Mesma estrutura do create, mas com `scl-form-edit` (inclui `@method('PUT')`).
Os campos `scl-field-*` já usam `old('campo', $item->campo ?? '')` para preencher valores.

**Resultado:** Formulário de edição com valores preenchidos.

---

## Passo 21 — Criar Seeder

**Snippet:** `scl-seeder-basic`

**Arquivo:** `database/seeders/DatabaseSeeder.php`

Digite `scl-seeder-basic`. Cria admin e usuário comum.

**Resultado:** Dados iniciais para testar.

---

## Passo 22 — Rodar Migrations e Seed

```bash
php artisan migrate --seed
```

**Resultado:** Banco de dados criado e populado.

---

## Passo 23 — Testar

```bash
php artisan serve
```

Acesse `http://localhost:8000` e teste:

- [ ] Login com admin@example.com / password
- [ ] Login com user@example.com / password
- [ ] Criar registro
- [ ] Editar registro
- [ ] Excluir registro
- [ ] Filtrar por busca
- [ ] Filtrar por status
- [ ] Paginação funciona
- [ ] Admin pode ver tudo
- [ ] Usuário comum só edita/exclui o próprio
- [ ] Alertas de sucesso aparecem
- [ ] Alertas fecham automaticamente

---

## Resumo — Snippets Usados

| Passo | Snippet | Arquivo |
|-------|---------|---------|
| 5 | `scl-layout` | layouts/app.blade.php |
| 6 | `scl-navbar` | layouts/_navbar.blade.php |
| 7 | `scl-footer` | layouts/_footer.blade.php |
| 8 | `scl-alert` | layouts/_alert.blade.php |
| 10 | `scl-migration-full` | migration |
| 11 | `scl-model` | Model |
| 12 | `scl-controller-full` | Controller |
| 13 | `scl-request-store` | StoreRequest |
| 14 | `scl-request-update` | UpdateRequest |
| 15 | `scl-policy` | Policy |
| 16 | `scl-middleware-admin` | Middleware |
| 17 | `scl-routes-full` | routes/web.php |
| 18 | `scl-page-header` + `scl-filter` + `scl-table` + `scl-pagination` | index.blade.php |
| 19 | `scl-form-create` + `scl-field-*` | create.blade.php |
| 20 | `scl-form-edit` + `scl-field-*` | edit.blade.php |
| 21 | `scl-seeder-basic` | DatabaseSeeder |

**Total: 17 snippets diferentes para um CRUD completo.**
