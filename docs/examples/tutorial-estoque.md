# 📦 Tutorial Completo: Sistema de Controle de Estoque com Simply Component Library

> **Versão:** 1.0.0 | **Laravel:** 10.x | **Tempo estimado:** 45–60 minutos

---

## 📋 Sumário

1. [O que vamos criar](#o-que-vamos-criar)
2. [Funcionalidades da aplicação](#funcionalidades)
3. [Pré-requisitos](#pre-requisitos)
4. [Passo a Passo Completo](#passo-a-passo)
5. [Mockups das Telas](#mockups)
6. [Como Testar](#como-testar)
7. [Próximos Passos](#proximos-passos)

---

## O que vamos criar

Um sistema completo de **Controle de Estoque** com:

- Cadastro de produtos (nome, código, quantidade, preço, categoria, status)
- Dashboard com estatísticas em tempo real
- Listagem com filtros (busca, categoria, estoque baixo)
- Paginação inteligente
- Formulários de criação e edição
- Autorização (admin pode tudo, usuário só visualiza)
- Alertas de estoque baixo

### Snippets Utilizados

| Categoria | Snippets |
|-----------|----------|
| **Layout** | `scl-layout`, `scl-navbar`, `scl-footer` |
| **Dashboard** | `scl-dashboard`, `scl-dashboard-controller`, `scl-card` |
| **Tabela** | `scl-table`, `scl-filter`, `scl-pagination`, `scl-badge` |
| **Formulários** | `scl-form-create`, `scl-form-edit`, `scl-field-text`, `scl-field-number`, `scl-field-select` |
| **Backend** | `scl-model`, `scl-controller-full`, `scl-request-store`, `scl-request-update` |
| **Segurança** | `scl-policy`, `scl-middleware-admin`, `scl-can-edit`, `scl-can-delete` |
| **Infraestrutura** | `scl-migration-full`, `scl-seeder-basic`, `scl-routes-full` |
| **Feedback** | `scl-alert` |

---

## Funcionalidades

```
┌─────────────────────────────────────────────────┐
│              CONTROLE DE ESTOQUE                │
├─────────────────────────────────────────────────┤
│                                                 │
│  ✅ Dashboard com 4 cards estatísticos          │
│  ✅ Listagem de produtos com filtros            │
│  ✅ Busca por nome e código                     │
│  ✅ Filtro por categoria                        │
│  ✅ Filtro de estoque baixo                     │
│  ✅ Paginação (15 por página)                   │
│  ✅ Formulário de cadastro                      │
│  ✅ Formulário de edição                        │
│  ✅ Exclusão com confirmação                    │
│  ✅ Badge de status (ativo/inativo)             │
│  ✅ Badge de estoque (baixo/normal)             │
│  ✅ Policy: admin edita/exclui, user visualiza  │
│  ✅ Middleware admin para rotas restritas        │
│  ✅ Alertas flash de sucesso/erro               │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## Pré-requisitos

- PHP 8.1+
- Composer
- MySQL 8.0+
- Node.js 18+ (para Breeze)
- VS Code com a extensão **Simply Component Library** instalada

---

## Passo a Passo

---

### Passo 1 — Criar Projeto Laravel 10

**Objetivo:** Criar o projeto Laravel base.

```bash
composer create-project laravel/laravel:^10.0 estoque-app
cd estoque-app
```

**Resultado esperado:** Pasta `estoque-app/` criada com a estrutura Laravel padrão.

---

### Passo 2 — Configurar Banco de Dados

**Objetivo:** Configurar a conexão com MySQL.

**Arquivo:** `.env`

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=estoque_db
DB_USERNAME=root
DB_PASSWORD=sua_senha
```

Criar o banco:

```bash
mysql -u root -p -e "CREATE DATABASE estoque_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

**Resultado esperado:** Banco `estoque_db` criado e `.env` configurado.

---

### Passo 3 — Instalar Laravel Breeze

**Objetivo:** Adicionar autenticação pronta (login, registro, logout).

```bash
composer require laravel/breeze --dev
php artisan breeze:install blade
npm install && npm run build
```

**Resultado esperado:** Sistema de login/registro funcionando com views Blade.

---

### Passo 4 — Copiar Assets CSS/JS da SCL

**Objetivo:** Copiar os arquivos CSS e JS da extensão para o projeto.

```bash
# No diretório da extensão ou do projeto, copiar:
cp -r /caminho/para/simply-component-library/assets/css/* public/css/
cp -r /caminho/para/simply-component-library/assets/js/* public/js/
```

Arquivos copiados:

```
public/
├── css/
│   ├── scl-reset.css
│   ├── scl-layout.css
│   ├── scl-components.css
│   └── scl-utilities.css
└── js/
    └── scl-main.js
```

**Resultado esperado:** 4 arquivos CSS e 1 JS na pasta `public/`.

---

### Passo 5 — Criar Layout Base

**Objetivo:** Criar o layout principal da aplicação.

**Snippet:** `scl-layout` → Digitar no VS Code e pressionar `Tab`

**Arquivo:** `resources/views/layouts/app.blade.php`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Controle de Estoque')</title>
    <link rel="stylesheet" href="{{ asset('css/scl-reset.css') }}">
    <link rel="stylesheet" href="{{ asset('css/scl-layout.css') }}">
    <link rel="stylesheet" href="{{ asset('css/scl-components.css') }}">
    <link rel="stylesheet" href="{{ asset('css/scl-utilities.css') }}">
    @stack('styles')
</head>
<body>
    @include('layouts._navbar')

    <main class="scl-main">
        <div class="container">
            @include('layouts._alert')
            @yield('content')
        </div>
    </main>

    @include('layouts._footer')

    <script src="{{ asset('js/scl-main.js') }}"></script>
    @stack('scripts')
</body>
</html>
```

**Resultado esperado:** Layout base criado com navbar, conteúdo, footer e assets carregados.

---

### Passo 6 — Criar Navbar

**Objetivo:** Criar a barra de navegação superior fixa.

**Snippet:** `scl-navbar`

**Arquivo:** `resources/views/layouts/_navbar.blade.php`

```html
<nav class="scl-navbar">
    <div class="container d-flex justify-between align-center">
        <a href="{{ url('/') }}" class="scl-navbar-brand">📦 Estoque</a>

        <button class="scl-menu-toggle" onclick="sclToggleMenu()">&#9776;</button>

        <ul class="scl-navbar-nav" id="sclNavMenu">
            <li><a href="{{ route('dashboard') }}">Home</a></li>
            <li><a href="{{ route('produtos.index') }}">Produtos</a></li>
        </ul>

        <div class="scl-navbar-auth">
            @auth
                <span class="text-sm">{{ Auth::user()->name }}</span>
                <form method="POST" action="{{ route('logout') }}" style="display:inline;">
                    @csrf
                    <button type="submit" class="btn btn-outline btn-sm">Sair</button>
                </form>
            @endauth
            @guest
                <a href="{{ route('login') }}" class="btn btn-primary btn-sm">Login</a>
            @endguest
        </div>
    </div>
</nav>
```

**Resultado esperado:** Navbar fixa no topo com logo, links de navegação e área de auth.

---

### Passo 7 — Criar Footer

**Objetivo:** Criar o rodapé fixo da aplicação.

**Snippet:** `scl-footer`

**Arquivo:** `resources/views/layouts/_footer.blade.php`

```html
<footer class="scl-footer">
    <div class="container text-center">
        <p>&copy; {{ date('Y') }} Controle de Estoque. Todos os direitos reservados.</p>
    </div>
</footer>
```

**Resultado esperado:** Footer fixo no rodapé com copyright e ano dinâmico.

---

### Passo 8 — Criar Partial de Alertas

**Objetivo:** Criar o partial para exibir mensagens flash de sucesso/erro.

**Snippet:** `scl-alert`

**Arquivo:** `resources/views/layouts/_alert.blade.php`

```html
@if(session('success'))
    <div class="alert alert-success" id="sclAlert">
        <span>{{ session('success') }}</span>
        <button type="button" class="alert-close" onclick="sclFecharAlerta(this)">&times;</button>
    </div>
@endif

@if(session('error'))
    <div class="alert alert-danger" id="sclAlertError">
        <span>{{ session('error') }}</span>
        <button type="button" class="alert-close" onclick="sclFecharAlerta(this)">&times;</button>
    </div>
@endif
```

**Resultado esperado:** Alertas automáticos que fecham sozinhos após 4 segundos.

---

### Passo 9 — Adicionar Campo `is_admin` na Migration de Users

**Objetivo:** Permitir diferenciar usuários admin de usuários comuns.

**Arquivo:** `database/migrations/2014_10_12_000000_create_users_table.php`

Adicionar o campo `is_admin` após `password`:

```php
$table->boolean('is_admin')->default(false);
```

**Migration completa (trecho relevante):**

```php
Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('email')->unique();
    $table->timestamp('email_verified_at')->nullable();
    $table->string('password');
    $table->boolean('is_admin')->default(false);  // ← ADICIONAR
    $table->rememberToken();
    $table->timestamps();
});
```

**Resultado esperado:** Tabela `users` terá o campo `is_admin` (boolean).

---

### Passo 10 — Criar Migration de Produtos

**Objetivo:** Criar a tabela de produtos no banco de dados.

**Snippet:** `scl-migration-full` → Adaptar para o contexto de estoque

```bash
php artisan make:migration create_produtos_table
```

**Arquivo:** `database/migrations/xxxx_xx_xx_create_produtos_table.php`

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('produtos', function (Blueprint $table) {
            $table->id();
            $table->string('nome');
            $table->string('codigo')->unique();
            $table->text('descricao')->nullable();
            $table->decimal('preco', 10, 2)->default(0);
            $table->integer('quantidade')->default(0);
            $table->string('categoria')->default('geral');
            $table->boolean('ativo')->default(true);
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamps();

            // Índices para busca
            $table->index('nome');
            $table->index('categoria');
            $table->index('ativo');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('produtos');
    }
};
```

**Resultado esperado:** Migration pronta com campos: nome, código, descrição, preço, quantidade, categoria, ativo, user_id.

---

### Passo 11 — Criar Model Produto

**Objetivo:** Criar o model Eloquent com fillable, casts, scopes e relacionamentos.

**Snippet:** `scl-model` → Adaptar para Produto

```bash
php artisan make:model Produto
```

**Arquivo:** `app/Models/Produto.php`

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produto extends Model
{
    use HasFactory;

    protected $fillable = [
        'nome',
        'codigo',
        'descricao',
        'preco',
        'quantidade',
        'categoria',
        'ativo',
        'user_id',
    ];

    protected $casts = [
        'ativo' => 'boolean',
        'preco' => 'decimal:2',
    ];

    // ── Relacionamentos ──

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // ── Scopes ──

    public function scopeSearch($query, $term)
    {
        if ($term) {
            return $query->where('nome', 'like', "%{$term}%")
                         ->orWhere('codigo', 'like', "%{$term}%");
        }
        return $query;
    }

    public function scopeActive($query)
    {
        return $query->where('ativo', true);
    }

    public function scopeEstoqueBaixo($query, $limite = 10)
    {
        return $query->where('quantidade', '<=', $limite);
    }

    public function scopeCategoria($query, $categoria)
    {
        if ($categoria) {
            return $query->where('categoria', $categoria);
        }
        return $query;
    }
}
```

**Resultado esperado:** Model com fillable completo, casts, relacionamento com User, e scopes de busca/filtro.

---

### Passo 12 — Criar Controller ProdutoController

**Objetivo:** Criar o controller CRUD completo com filtros e paginação.

**Snippet:** `scl-controller-full` → Adaptar para Produto

```bash
php artisan make:controller ProdutoController
```

**Arquivo:** `app/Http/Controllers/ProdutoController.php`

```php
<?php

namespace App\Http\Controllers;

use App\Models\Produto;
use App\Http\Requests\StoreProdutoRequest;
use App\Http\Requests\UpdateProdutoRequest;
use Illuminate\Http\Request;

class ProdutoController extends Controller
{
    public function index(Request $request)
    {
        $query = Produto::query();

        // Filtro de busca
        if ($request->filled('search')) {
            $query->search($request->search);
        }

        // Filtro de categoria
        if ($request->filled('categoria')) {
            $query->categoria($request->categoria);
        }

        // Filtro de estoque baixo
        if ($request->filled('estoque_baixo')) {
            $query->estoqueBaixo(10);
        }

        // Filtro de status
        if ($request->filled('status')) {
            $query->where('ativo', $request->status);
        }

        // Ordenação
        $sortBy = $request->get('sort_by', 'created_at');
        $sortDir = $request->get('sort_dir', 'desc');
        $query->orderBy($sortBy, $sortDir);

        $produtos = $query->paginate(15)->withQueryString();

        // Categorias para o filtro select
        $categorias = Produto::select('categoria')
            ->distinct()
            ->orderBy('categoria')
            ->pluck('categoria');

        return view('produtos.index', compact('produtos', 'categorias'));
    }

    public function create()
    {
        return view('produtos.create');
    }

    public function store(StoreProdutoRequest $request)
    {
        $this->authorize('create', Produto::class);

        $data = $request->validated();
        $data['user_id'] = auth()->id();

        Produto::create($data);

        return redirect()->route('produtos.index')
            ->with('success', 'Produto criado com sucesso!');
    }

    public function show(Produto $produto)
    {
        $this->authorize('view', $produto);

        return view('produtos.show', compact('produto'));
    }

    public function edit(Produto $produto)
    {
        $this->authorize('update', $produto);

        return view('produtos.edit', compact('produto'));
    }

    public function update(UpdateProdutoRequest $request, Produto $produto)
    {
        $this->authorize('update', $produto);

        $produto->update($request->validated());

        return redirect()->route('produtos.index')
            ->with('success', 'Produto atualizado com sucesso!');
    }

    public function destroy(Produto $produto)
    {
        $this->authorize('delete', $produto);

        $produto->delete();

        return redirect()->route('produtos.index')
            ->with('success', 'Produto excluído com sucesso!');
    }
}
```

**Resultado esperado:** Controller completo com index (filtros + paginação), create, store, show, edit, update, destroy.

---

### Passo 13 — Criar FormRequest Store

**Objetivo:** Criar a validação do formulário de criação.

**Snippet:** `scl-request-store` → Adaptar para Produto

```bash
php artisan make:request StoreProdutoRequest
```

**Arquivo:** `app/Http/Requests/StoreProdutoRequest.php`

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProdutoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nome' => ['required', 'string', 'max:255'],
            'codigo' => ['required', 'string', 'max:50', 'unique:produtos,codigo'],
            'descricao' => ['nullable', 'string'],
            'preco' => ['required', 'numeric', 'min:0'],
            'quantidade' => ['required', 'integer', 'min:0'],
            'categoria' => ['required', 'string', 'max:100'],
            'ativo' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nome.required' => 'O campo nome é obrigatório.',
            'codigo.required' => 'O campo código é obrigatório.',
            'codigo.unique' => 'Este código já está cadastrado.',
            'preco.required' => 'O campo preço é obrigatório.',
            'preco.min' => 'O preço não pode ser negativo.',
            'quantidade.required' => 'O campo quantidade é obrigatório.',
            'quantidade.min' => 'A quantidade não pode ser negativa.',
            'categoria.required' => 'O campo categoria é obrigatório.',
        ];
    }
}
```

**Resultado esperado:** Validação completa para criação de produto.

---

### Passo 14 — Criar FormRequest Update

**Objetivo:** Criar a validação do formulário de edição (com `ignore` no unique).

**Snippet:** `scl-request-update` → Adaptar para Produto

```bash
php artisan make:request UpdateProdutoRequest
```

**Arquivo:** `app/Http/Requests/UpdateProdutoRequest.php`

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProdutoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nome' => ['required', 'string', 'max:255'],
            'codigo' => ['required', 'string', 'max:50', Rule::unique('produtos', 'codigo')->ignore($this->produto)],
            'descricao' => ['nullable', 'string'],
            'preco' => ['required', 'numeric', 'min:0'],
            'quantidade' => ['required', 'integer', 'min:0'],
            'categoria' => ['required', 'string', 'max:100'],
            'ativo' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nome.required' => 'O campo nome é obrigatório.',
            'codigo.required' => 'O campo código é obrigatório.',
            'codigo.unique' => 'Este código já está cadastrado.',
            'preco.required' => 'O campo preço é obrigatório.',
            'quantidade.required' => 'O campo quantidade é obrigatório.',
            'categoria.required' => 'O campo categoria é obrigatório.',
        ];
    }
}
```

**Resultado esperado:** Validação para atualização com `Rule::unique()->ignore()` no campo código.

---

### Passo 15 — Criar Policy ProdutoPolicy

**Objetivo:** Definir autorização — admin pode tudo, usuário comum só visualiza.

**Snippet:** `scl-policy` → Adaptar para Produto

```bash
php artisan make:policy ProdutoPolicy --model=Produto
```

**Arquivo:** `app/Policies/ProdutoPolicy.php`

```php
<?php

namespace App\Policies;

use App\Models\Produto;
use App\Models\User;

class ProdutoPolicy
{
    /**
     * Qualquer usuário autenticado pode listar.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Qualquer usuário autenticado pode ver.
     */
    public function view(User $user, Produto $produto): bool
    {
        return true;
    }

    /**
     * Apenas admin pode criar.
     */
    public function create(User $user): bool
    {
        return $user->is_admin;
    }

    /**
     * Apenas admin pode editar.
     */
    public function update(User $user, Produto $produto): bool
    {
        return $user->is_admin;
    }

    /**
     * Apenas admin pode excluir.
     */
    public function delete(User $user, Produto $produto): bool
    {
        return $user->is_admin;
    }
}
```

**Resultado esperado:** Policy onde admin pode criar/editar/excluir, e todos podem listar/ver.

---

### Passo 16 — Criar Middleware AdminOnly

**Objetivo:** Criar middleware que bloqueia acesso de não-admins a rotas restritas.

**Snippet:** `scl-middleware-admin`

```bash
php artisan make:middleware AdminOnly
```

**Arquivo:** `app/Http/Middleware/AdminOnly.php`

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminOnly
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!auth()->check() || !auth()->user()->is_admin) {
            return redirect()->route('dashboard')
                ->with('error', 'Acesso restrito a administradores.');
        }

        return $next($request);
    }
}
```

**Resultado esperado:** Middleware que verifica `is_admin` e redireciona se não for admin.

---

### Passo 17 — Registrar Policy e Middleware

**Objetivo:** Registrar a policy e o middleware no Laravel.

#### 17a) Registrar Policy

**Arquivo:** `app/Providers/AuthServiceProvider.php`

```php
<?php

namespace App\Providers;

use App\Models\Produto;
use App\Policies\ProdutoPolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        Produto::class => ProdutoPolicy::class,
    ];

    public function boot(): void
    {
        $this->registerPolicies();
    }
}
```

#### 17b) Registrar Middleware

**Arquivo:** `app/Http/Kernel.php`

Adicionar no array `$middlewareAliases`:

```php
protected $middlewareAliases = [
    // ... middlewares existentes
    'admin' => \App\Http\Middleware\AdminOnly::class,
];
```

**Resultado esperado:** Policy vinculada ao model Produto e middleware `admin` disponível nas rotas.

---

### Passo 18 — Configurar Rotas

**Objetivo:** Definir todas as rotas da aplicação.

**Snippet:** `scl-routes-full` → Adaptar para Estoque

**Arquivo:** `routes/web.php`

```php
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProdutoController;

/*
|--------------------------------------------------------------------------
| Rotas Públicas
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return redirect()->route('login');
});

/*
|--------------------------------------------------------------------------
| Rotas Autenticadas
|--------------------------------------------------------------------------
*/
Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::resource('produtos', ProdutoController::class);
});

require __DIR__.'/auth.php';
```

**Resultado esperado:** Rotas de dashboard e CRUD de produtos protegidas por autenticação.

---

### Passo 19 — Criar DashboardController

**Objetivo:** Criar o controller do dashboard com estatísticas.

**Snippet:** `scl-dashboard-controller` → Adaptar para Produto

```bash
php artisan make:controller DashboardController
```

**Arquivo:** `app/Http/Controllers/DashboardController.php`

```php
<?php

namespace App\Http\Controllers;

use App\Models\Produto;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        $totalProdutos = Produto::count();
        $totalAtivos = Produto::where('ativo', true)->count();
        $totalEstoqueBaixo = Produto::where('quantidade', '<=', 10)->count();
        $totalRecentes = Produto::where('created_at', '>=', now()->subDays(7))->count();

        $latestProdutos = Produto::latest()->take(5)->get();

        // Valor total do estoque
        $valorTotalEstoque = Produto::where('ativo', true)
            ->selectRaw('SUM(preco * quantidade) as total')
            ->value('total') ?? 0;

        return view('dashboard', compact(
            'totalProdutos',
            'totalAtivos',
            'totalEstoqueBaixo',
            'totalRecentes',
            'latestProdutos',
            'valorTotalEstoque'
        ));
    }
}
```

**Resultado esperado:** Controller que retorna estatísticas e últimos produtos para o dashboard.

---

### Passo 20 — Criar View Dashboard

**Objetivo:** Criar a tela de dashboard com stat cards e últimos produtos.

**Snippets:** `scl-dashboard` + `scl-card`

**Arquivo:** `resources/views/dashboard.blade.php`

```html
@extends('layouts.app')
@section('title', 'Dashboard')

@section('content')
<div class="d-flex justify-between align-center mb-3">
    <h1>Dashboard</h1>
</div>

{{-- Stat Cards - snippet scl-dashboard --}}
<div class="scl-stats-grid">
    <div class="scl-stat-card">
        <div class="scl-stat-icon">📦</div>
        <div class="scl-stat-info">
            <span class="scl-stat-value">{{ $totalProdutos }}</span>
            <span class="scl-stat-label">Total Produtos</span>
        </div>
    </div>

    <div class="scl-stat-card">
        <div class="scl-stat-icon">✅</div>
        <div class="scl-stat-info">
            <span class="scl-stat-value">{{ $totalAtivos }}</span>
            <span class="scl-stat-label">Ativos</span>
        </div>
    </div>

    <div class="scl-stat-card">
        <div class="scl-stat-icon">⚠️</div>
        <div class="scl-stat-info">
            <span class="scl-stat-value">{{ $totalEstoqueBaixo }}</span>
            <span class="scl-stat-label">Estoque Baixo</span>
        </div>
    </div>

    <div class="scl-stat-card">
        <div class="scl-stat-icon">🆕</div>
        <div class="scl-stat-info">
            <span class="scl-stat-value">{{ $totalRecentes }}</span>
            <span class="scl-stat-label">Últimos 7 dias</span>
        </div>
    </div>
</div>

{{-- Card com últimos produtos - snippet scl-card --}}
<div class="card mt-3">
    <div class="card-header">
        <h3>Últimos Produtos Cadastrados</h3>
    </div>
    <div class="card-body">
        <div class="table-responsive">
            <table class="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Nome</th>
                        <th>Quantidade</th>
                        <th>Preço</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    @forelse($latestProdutos as $produto)
                        <tr>
                            <td>{{ $produto->codigo }}</td>
                            <td>{{ $produto->nome }}</td>
                            <td>
                                @if($produto->quantidade <= 10)
                                    <span class="badge badge-danger">{{ $produto->quantidade }}</span>
                                @else
                                    <span class="badge badge-success">{{ $produto->quantidade }}</span>
                                @endif
                            </td>
                            <td>R$ {{ number_format($produto->preco, 2, ',', '.') }}</td>
                            <td>
                                @if($produto->ativo)
                                    <span class="badge badge-success">Ativo</span>
                                @else
                                    <span class="badge badge-danger">Inativo</span>
                                @endif
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="5" class="text-center text-muted">Nenhum produto cadastrado.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
    <div class="card-footer">
        <a href="{{ route('produtos.index') }}" class="btn btn-primary btn-sm">Ver Todos</a>
        <span class="text-sm text-muted ml-2">Valor total em estoque: R$ {{ number_format($valorTotalEstoque, 2, ',', '.') }}</span>
    </div>
</div>
@endsection
```

**Resultado esperado:** Dashboard com 4 stat cards e tabela dos últimos 5 produtos.

---

### Passo 21 — Criar View Index (Listagem de Produtos)

**Objetivo:** Criar a listagem com filtros, tabela, badges e paginação.

**Snippets:** `scl-page-header` + `scl-filter` + `scl-table` + `scl-badge` + `scl-pagination` + `scl-can-edit` + `scl-can-delete`

**Arquivo:** `resources/views/produtos/index.blade.php`

```html
@extends('layouts.app')
@section('title', 'Produtos')

@section('content')
{{-- Header - snippet scl-page-header --}}
<div class="d-flex justify-between align-center mb-3">
    <h1>Produtos</h1>
    @can('create', App\Models\Produto::class)
        <a href="{{ route('produtos.create') }}" class="btn btn-primary">+ Novo Produto</a>
    @endcan
</div>

{{-- Filtros - snippet scl-filter (adaptado) --}}
<form method="GET" action="{{ route('produtos.index') }}" class="card mb-3">
    <div class="card-body">
        <div class="d-flex gap-2 align-center">
            <input type="text" name="search" class="form-control" placeholder="Buscar por nome ou código..." value="{{ request('search') }}">

            <select name="categoria" class="form-control">
                <option value="">Todas as Categorias</option>
                @foreach($categorias as $cat)
                    <option value="{{ $cat }}" {{ request('categoria') == $cat ? 'selected' : '' }}>{{ $cat }}</option>
                @endforeach
            </select>

            <select name="status" class="form-control">
                <option value="">Todos</option>
                <option value="1" {{ request('status') == '1' ? 'selected' : '' }}>Ativo</option>
                <option value="0" {{ request('status') == '0' ? 'selected' : '' }}>Inativo</option>
            </select>

            <label class="d-flex align-center gap-1" style="white-space: nowrap;">
                <input type="checkbox" name="estoque_baixo" value="1" {{ request('estoque_baixo') ? 'checked' : '' }}>
                Estoque Baixo
            </label>

            <button type="submit" class="btn btn-primary">Filtrar</button>
            <a href="{{ route('produtos.index') }}" class="btn btn-outline">Limpar</a>
        </div>
    </div>
</form>

{{-- Tabela - snippet scl-table (adaptado) --}}
<div class="table-responsive">
    <table class="table table-striped table-hover">
        <thead>
            <tr>
                <th>#</th>
                <th>Código</th>
                <th>Nome</th>
                <th>Categoria</th>
                <th>Quantidade</th>
                <th>Preço</th>
                <th>Status</th>
                <th>Ações</th>
            </tr>
        </thead>
        <tbody>
            @forelse($produtos as $produto)
                <tr>
                    <td>{{ $produto->id }}</td>
                    <td><strong>{{ $produto->codigo }}</strong></td>
                    <td>{{ $produto->nome }}</td>
                    <td><span class="badge badge-info">{{ $produto->categoria }}</span></td>
                    <td>
                        @if($produto->quantidade <= 10)
                            <span class="badge badge-danger">{{ $produto->quantidade }} ⚠️</span>
                        @elseif($produto->quantidade <= 30)
                            <span class="badge badge-warning">{{ $produto->quantidade }}</span>
                        @else
                            <span class="badge badge-success">{{ $produto->quantidade }}</span>
                        @endif
                    </td>
                    <td>R$ {{ number_format($produto->preco, 2, ',', '.') }}</td>
                    <td>
                        @if($produto->ativo)
                            <span class="badge badge-success">Ativo</span>
                        @else
                            <span class="badge badge-danger">Inativo</span>
                        @endif
                    </td>
                    <td class="d-flex gap-1">
                        {{-- snippet scl-can-edit --}}
                        @can('update', $produto)
                            <a href="{{ route('produtos.edit', $produto) }}" class="btn btn-sm btn-secondary">Editar</a>
                        @endcan

                        {{-- snippet scl-can-delete --}}
                        @can('delete', $produto)
                            <form action="{{ route('produtos.destroy', $produto) }}" method="POST" id="delete-form-{{ $produto->id }}" style="display:inline;">
                                @csrf
                                @method('DELETE')
                                <button type="button" class="btn btn-sm btn-danger" onclick="sclConfirmDelete('delete-form-{{ $produto->id }}', '{{ $produto->nome }}')">Excluir</button>
                            </form>
                        @endcan
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="8" class="text-center text-muted">Nenhum produto encontrado.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
</div>

{{-- Paginação - snippet scl-pagination --}}
@if($produtos->hasPages())
    <div class="d-flex justify-between align-center mt-3">
        <span class="text-sm text-muted">
            Mostrando {{ $produtos->firstItem() }} a {{ $produtos->lastItem() }} de {{ $produtos->total() }} registros
        </span>
        <div class="pagination">
            {{ $produtos->withQueryString()->links() }}
        </div>
    </div>
@endif
@endsection
```

**Resultado esperado:** Listagem completa com busca, filtros, badges coloridos, e paginação.

---

### Passo 22 — Criar View Create (Formulário de Cadastro)

**Objetivo:** Criar o formulário de cadastro de produto.

**Snippets:** `scl-form-create` + `scl-field-text` + `scl-field-number` + `scl-field-select`

**Arquivo:** `resources/views/produtos/create.blade.php`

```html
@extends('layouts.app')
@section('title', 'Criar Produto')

@section('content')
<div class="d-flex justify-between align-center mb-3">
    <h1>Criar Produto</h1>
</div>

<div class="card">
    <div class="card-body">
        <form method="POST" action="{{ route('produtos.store') }}">
            @csrf

            <div class="form-grid">
                {{-- snippet scl-field-text → nome --}}
                <div class="form-group">
                    <label for="nome" class="form-label">Nome <span class="required">*</span></label>
                    <input type="text" name="nome" id="nome" class="form-control @error('nome') is-invalid @enderror" value="{{ old('nome') }}" required>
                    @error('nome')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-text → codigo --}}
                <div class="form-group">
                    <label for="codigo" class="form-label">Código <span class="required">*</span></label>
                    <input type="text" name="codigo" id="codigo" class="form-control @error('codigo') is-invalid @enderror" value="{{ old('codigo') }}" required>
                    @error('codigo')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-number → preco --}}
                <div class="form-group">
                    <label for="preco" class="form-label">Preço <span class="required">*</span></label>
                    <input type="number" name="preco" id="preco" class="form-control @error('preco') is-invalid @enderror" value="{{ old('preco') }}" min="0" step="0.01" required>
                    @error('preco')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-number → quantidade --}}
                <div class="form-group">
                    <label for="quantidade" class="form-label">Quantidade <span class="required">*</span></label>
                    <input type="number" name="quantidade" id="quantidade" class="form-control @error('quantidade') is-invalid @enderror" value="{{ old('quantidade') }}" min="0" step="1" required>
                    @error('quantidade')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-select → categoria --}}
                <div class="form-group">
                    <label for="categoria" class="form-label">Categoria <span class="required">*</span></label>
                    <select name="categoria" id="categoria" class="form-control @error('categoria') is-invalid @enderror" required>
                        <option value="">Selecione...</option>
                        <option value="eletronicos" {{ old('categoria') == 'eletronicos' ? 'selected' : '' }}>Eletrônicos</option>
                        <option value="roupas" {{ old('categoria') == 'roupas' ? 'selected' : '' }}>Roupas</option>
                        <option value="alimentos" {{ old('categoria') == 'alimentos' ? 'selected' : '' }}>Alimentos</option>
                        <option value="moveis" {{ old('categoria') == 'moveis' ? 'selected' : '' }}>Móveis</option>
                        <option value="ferramentas" {{ old('categoria') == 'ferramentas' ? 'selected' : '' }}>Ferramentas</option>
                        <option value="geral" {{ old('categoria') == 'geral' ? 'selected' : '' }}>Geral</option>
                    </select>
                    @error('categoria')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- campo ativo --}}
                <div class="form-group">
                    <label for="ativo" class="form-label">Status</label>
                    <select name="ativo" id="ativo" class="form-control">
                        <option value="1" {{ old('ativo', '1') == '1' ? 'selected' : '' }}>Ativo</option>
                        <option value="0" {{ old('ativo') == '0' ? 'selected' : '' }}>Inativo</option>
                    </select>
                </div>
            </div>

            {{-- snippet scl-field-textarea → descricao --}}
            <div class="form-group mt-2">
                <label for="descricao" class="form-label">Descrição</label>
                <textarea name="descricao" id="descricao" class="form-control @error('descricao') is-invalid @enderror" rows="4">{{ old('descricao') }}</textarea>
                @error('descricao')
                    <span class="invalid-feedback">{{ $message }}</span>
                @enderror
            </div>

            <div class="d-flex gap-2 mt-3">
                <button type="submit" class="btn btn-primary">Salvar</button>
                <a href="{{ route('produtos.index') }}" class="btn btn-outline">Cancelar</a>
            </div>
        </form>
    </div>
</div>
@endsection
```

**Resultado esperado:** Formulário com campos nome, código, preço, quantidade, categoria, status e descrição, com validação visual.

---

### Passo 23 — Criar View Edit (Formulário de Edição)

**Objetivo:** Criar o formulário de edição de produto.

**Snippets:** `scl-form-edit` + `scl-field-text` + `scl-field-number` + `scl-field-select`

**Arquivo:** `resources/views/produtos/edit.blade.php`

```html
@extends('layouts.app')
@section('title', 'Editar Produto')

@section('content')
<div class="d-flex justify-between align-center mb-3">
    <h1>Editar Produto</h1>
</div>

<div class="card">
    <div class="card-body">
        <form method="POST" action="{{ route('produtos.update', $produto) }}">
            @csrf
            @method('PUT')

            <div class="form-grid">
                {{-- snippet scl-field-text → nome --}}
                <div class="form-group">
                    <label for="nome" class="form-label">Nome <span class="required">*</span></label>
                    <input type="text" name="nome" id="nome" class="form-control @error('nome') is-invalid @enderror" value="{{ old('nome', $produto->nome) }}" required>
                    @error('nome')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-text → codigo --}}
                <div class="form-group">
                    <label for="codigo" class="form-label">Código <span class="required">*</span></label>
                    <input type="text" name="codigo" id="codigo" class="form-control @error('codigo') is-invalid @enderror" value="{{ old('codigo', $produto->codigo) }}" required>
                    @error('codigo')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-number → preco --}}
                <div class="form-group">
                    <label for="preco" class="form-label">Preço <span class="required">*</span></label>
                    <input type="number" name="preco" id="preco" class="form-control @error('preco') is-invalid @enderror" value="{{ old('preco', $produto->preco) }}" min="0" step="0.01" required>
                    @error('preco')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-number → quantidade --}}
                <div class="form-group">
                    <label for="quantidade" class="form-label">Quantidade <span class="required">*</span></label>
                    <input type="number" name="quantidade" id="quantidade" class="form-control @error('quantidade') is-invalid @enderror" value="{{ old('quantidade', $produto->quantidade) }}" min="0" step="1" required>
                    @error('quantidade')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- snippet scl-field-select → categoria --}}
                <div class="form-group">
                    <label for="categoria" class="form-label">Categoria <span class="required">*</span></label>
                    <select name="categoria" id="categoria" class="form-control @error('categoria') is-invalid @enderror" required>
                        <option value="">Selecione...</option>
                        <option value="eletronicos" {{ old('categoria', $produto->categoria) == 'eletronicos' ? 'selected' : '' }}>Eletrônicos</option>
                        <option value="roupas" {{ old('categoria', $produto->categoria) == 'roupas' ? 'selected' : '' }}>Roupas</option>
                        <option value="alimentos" {{ old('categoria', $produto->categoria) == 'alimentos' ? 'selected' : '' }}>Alimentos</option>
                        <option value="moveis" {{ old('categoria', $produto->categoria) == 'moveis' ? 'selected' : '' }}>Móveis</option>
                        <option value="ferramentas" {{ old('categoria', $produto->categoria) == 'ferramentas' ? 'selected' : '' }}>Ferramentas</option>
                        <option value="geral" {{ old('categoria', $produto->categoria) == 'geral' ? 'selected' : '' }}>Geral</option>
                    </select>
                    @error('categoria')
                        <span class="invalid-feedback">{{ $message }}</span>
                    @enderror
                </div>

                {{-- campo ativo --}}
                <div class="form-group">
                    <label for="ativo" class="form-label">Status</label>
                    <select name="ativo" id="ativo" class="form-control">
                        <option value="1" {{ old('ativo', $produto->ativo) == '1' ? 'selected' : '' }}>Ativo</option>
                        <option value="0" {{ old('ativo', $produto->ativo) == '0' ? 'selected' : '' }}>Inativo</option>
                    </select>
                </div>
            </div>

            {{-- snippet scl-field-textarea → descricao --}}
            <div class="form-group mt-2">
                <label for="descricao" class="form-label">Descrição</label>
                <textarea name="descricao" id="descricao" class="form-control @error('descricao') is-invalid @enderror" rows="4">{{ old('descricao', $produto->descricao) }}</textarea>
                @error('descricao')
                    <span class="invalid-feedback">{{ $message }}</span>
                @enderror
            </div>

            <div class="d-flex gap-2 mt-3">
                <button type="submit" class="btn btn-primary">Atualizar</button>
                <a href="{{ route('produtos.index') }}" class="btn btn-outline">Cancelar</a>
            </div>
        </form>
    </div>
</div>
@endsection
```

**Resultado esperado:** Formulário de edição com dados preenchidos via `old()` + `$produto->campo`.

---

### Passo 24 — Criar Seeder

**Objetivo:** Popular o banco com admin, usuário comum e produtos de exemplo.

**Snippet:** `scl-seeder-basic` → Estender com produtos

**Arquivo:** `database/seeders/DatabaseSeeder.php`

```php
<?php

namespace Database\Seeders;

use App\Models\Produto;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Criar administrador
        $admin = User::create([
            'name' => 'Administrador',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'is_admin' => true,
        ]);

        // Criar usuário comum
        User::create([
            'name' => 'Usuário Teste',
            'email' => 'user@example.com',
            'password' => Hash::make('password'),
            'is_admin' => false,
        ]);

        // Criar produtos de exemplo
        $produtos = [
            ['nome' => 'Notebook Dell Inspiron', 'codigo' => 'NTBK-001', 'descricao' => 'Notebook 15.6" i5 8GB RAM', 'preco' => 3499.90, 'quantidade' => 25, 'categoria' => 'eletronicos', 'ativo' => true],
            ['nome' => 'Mouse Logitech MX', 'codigo' => 'MSE-002', 'descricao' => 'Mouse wireless ergonômico', 'preco' => 299.90, 'quantidade' => 50, 'categoria' => 'eletronicos', 'ativo' => true],
            ['nome' => 'Teclado Mecânico', 'codigo' => 'TEC-003', 'descricao' => 'Teclado mecânico RGB', 'preco' => 449.90, 'quantidade' => 8, 'categoria' => 'eletronicos', 'ativo' => true],
            ['nome' => 'Camiseta Polo', 'codigo' => 'CMS-004', 'descricao' => 'Camiseta polo algodão', 'preco' => 89.90, 'quantidade' => 120, 'categoria' => 'roupas', 'ativo' => true],
            ['nome' => 'Calça Jeans', 'codigo' => 'CLJ-005', 'descricao' => 'Calça jeans slim fit', 'preco' => 159.90, 'quantidade' => 45, 'categoria' => 'roupas', 'ativo' => true],
            ['nome' => 'Café Premium 500g', 'codigo' => 'CFE-006', 'descricao' => 'Café torrado e moído premium', 'preco' => 32.90, 'quantidade' => 200, 'categoria' => 'alimentos', 'ativo' => true],
            ['nome' => 'Arroz Integral 5kg', 'codigo' => 'ARZ-007', 'descricao' => 'Arroz integral tipo 1', 'preco' => 24.50, 'quantidade' => 3, 'categoria' => 'alimentos', 'ativo' => true],
            ['nome' => 'Mesa de Escritório', 'codigo' => 'MSA-008', 'descricao' => 'Mesa em MDF 120x60cm', 'preco' => 599.90, 'quantidade' => 12, 'categoria' => 'moveis', 'ativo' => true],
            ['nome' => 'Cadeira Gamer', 'codigo' => 'CDR-009', 'descricao' => 'Cadeira gamer reclinável', 'preco' => 1299.90, 'quantidade' => 5, 'categoria' => 'moveis', 'ativo' => false],
            ['nome' => 'Furadeira 600W', 'codigo' => 'FRD-010', 'descricao' => 'Furadeira de impacto 600W', 'preco' => 189.90, 'quantidade' => 18, 'categoria' => 'ferramentas', 'ativo' => true],
            ['nome' => 'Kit Chaves Philips', 'codigo' => 'CHV-011', 'descricao' => 'Kit com 10 chaves philips', 'preco' => 49.90, 'quantidade' => 2, 'categoria' => 'ferramentas', 'ativo' => true],
            ['nome' => 'Monitor 24"', 'codigo' => 'MNT-012', 'descricao' => 'Monitor Full HD 24 polegadas', 'preco' => 899.90, 'quantidade' => 0, 'categoria' => 'eletronicos', 'ativo' => false],
        ];

        foreach ($produtos as $produto) {
            Produto::create(array_merge($produto, ['user_id' => $admin->id]));
        }
    }
}
```

**Resultado esperado:** 2 usuários (admin + comum) e 12 produtos de exemplo no banco.

---

### Passo 25 — Rodar Migrations e Seeders

**Objetivo:** Aplicar tudo no banco de dados.

```bash
php artisan migrate:fresh --seed
```

**Resultado esperado:**

```
Dropping all tables ...
Migration table created successfully.
Migrating: 2014_10_12_000000_create_users_table
Migrated:  2014_10_12_000000_create_users_table
...
Migrating: xxxx_xx_xx_create_produtos_table
Migrated:  xxxx_xx_xx_create_produtos_table
Seeding: Database\Seeders\DatabaseSeeder
Seeded:  Database\Seeders\DatabaseSeeder
```

---

### Passo 26 — Testar a Aplicação

**Objetivo:** Verificar se tudo funciona.

```bash
php artisan serve
```

Acessar `http://localhost:8000` no navegador.

**Checklist de testes:**

| Teste | URL / Ação | Resultado Esperado |
|-------|-----------|-------------------|
| Login admin | `/login` → admin@example.com / password | Redireciona para dashboard |
| Dashboard | `/dashboard` | 4 stat cards + tabela últimos produtos |
| Listagem | `/produtos` | Tabela com 12 produtos, filtros, paginação |
| Buscar | Digitar "Notebook" no filtro | Mostra apenas "Notebook Dell Inspiron" |
| Filtrar categoria | Selecionar "eletronicos" | Mostra 3 produtos eletrônicos |
| Estoque baixo | Marcar checkbox | Mostra produtos com quantidade ≤ 10 |
| Criar | Clicar "+ Novo Produto" | Formulário de criação |
| Validação | Enviar formulário vazio | Mensagens de erro aparecem |
| Salvar | Preencher e enviar | Alerta "Produto criado com sucesso!" |
| Editar | Clicar "Editar" em um produto | Formulário com dados preenchidos |
| Atualizar | Alterar e enviar | Alerta "Produto atualizado com sucesso!" |
| Excluir | Clicar "Excluir" | Confirmação JS → remove o produto |
| Login user | `/login` → user@example.com / password | Dashboard OK, mas SEM botões Editar/Excluir |
| Logout | Clicar "Sair" | Redireciona para login |

---

## Mockups

### Layout Base (Todas as Páginas)

```
┌─────────────────────────────────────────────────────────────┐
│  📦 Estoque          Home  Produtos       Admin  [Sair]    │  ← scl-navbar (fixo)
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ✅ Produto criado com sucesso!               [×]    │   │  ← scl-alert
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│                    @yield('content')                        │  ← scl-main > container
│                                                             │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Controle de Estoque. Todos os direitos reservados. │  ← scl-footer (fixo)
└─────────────────────────────────────────────────────────────┘
```

---

### Dashboard

```
┌─────────────────────────────────────────────────────────────┐
│  📦 Estoque          Home  Produtos       Admin  [Sair]    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Dashboard                                                  │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  📦       │  │  ✅       │  │  ⚠️       │  │  🆕       │   │
│  │   12      │  │   10      │  │    4      │  │    3      │   │
│  │  Total    │  │  Ativos   │  │ Estoque   │  │ Últimos   │   │
│  │ Produtos  │  │           │  │  Baixo    │  │  7 dias   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │  ← scl-stats-grid
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Últimos Produtos Cadastrados                       │   │  ← card-header
│  ├─────────────────────────────────────────────────────┤   │
│  │ Código   │ Nome              │ Qtd  │ Preço   │ St  │   │
│  │──────────┼───────────────────┼──────┼─────────┼─────│   │
│  │ MNT-012  │ Monitor 24"       │ [0]  │ 899,90  │ 🔴  │   │
│  │ CHV-011  │ Kit Chaves        │ [2]  │  49,90  │ 🟢  │   │
│  │ FRD-010  │ Furadeira 600W    │ [18] │ 189,90  │ 🟢  │   │
│  │ CDR-009  │ Cadeira Gamer     │ [5]  │ 1299,90 │ 🔴  │   │
│  │ MSA-008  │ Mesa Escritório   │ [12] │ 599,90  │ 🟢  │   │
│  ├─────────────────────────────────────────────────────┤   │
│  │  [Ver Todos]  Valor total: R$ 125.432,50            │   │  ← card-footer
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Controle de Estoque. Todos os direitos reservados. │
└─────────────────────────────────────────────────────────────┘
```

---

### Listagem de Produtos

```
┌─────────────────────────────────────────────────────────────┐
│  📦 Estoque          Home  Produtos       Admin  [Sair]    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Produtos                               [+ Novo Produto]   │  ← page-header
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ [Buscar nome ou código...] [▼ Categoria] [▼ Status] │   │
│  │ ☐ Estoque Baixo            [Filtrar]  [Limpar]      │   │  ← scl-filter
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ # │ Código  │ Nome           │ Cat.  │Qtd│ Preço │St│A│ │
│  │───┼─────────┼────────────────┼───────┼───┼───────┼──┼─│ │
│  │ 1 │ NTBK-001│ Notebook Dell  │🔵elec │🟢25│3499,90│🟢│E D│ │
│  │ 2 │ MSE-002 │ Mouse Logitech │🔵elec │🟢50│ 299,90│🟢│E D│ │
│  │ 3 │ TEC-003 │ Teclado Mecân. │🔵elec │🔴 8│ 449,90│🟢│E D│ │
│  │ 4 │ CMS-004 │ Camiseta Polo  │🔵roup │🟢120│ 89,90│🟢│E D│ │
│  │ 5 │ CLJ-005 │ Calça Jeans    │🔵roup │🟢45│ 159,90│🟢│E D│ │
│  │...│ ...     │ ...            │ ...   │...│  ...  │..│   │ │
│  └─────────────────────────────────────────────────────┘   │  ← scl-table
│                                                             │
│  Mostrando 1 a 12 de 12 registros        [< 1  2  3 >]    │  ← scl-pagination
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Controle de Estoque. Todos os direitos reservados. │
└─────────────────────────────────────────────────────────────┘

Legenda: E = Editar | D = Excluir | 🟢 = Ativo/Normal | 🔴 = Inativo/Baixo | 🔵 = Badge info
```

---

### Formulário de Cadastro

```
┌─────────────────────────────────────────────────────────────┐
│  📦 Estoque          Home  Produtos       Admin  [Sair]    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Criar Produto                                              │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐   │   │
│  │  │ Nome *              │ │ Código *             │   │   │
│  │  │ [                 ] │ │ [                 ]  │   │   │  ← form-grid
│  │  └─────────────────────┘ └─────────────────────┘   │   │
│  │                                                     │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐   │   │
│  │  │ Preço *             │ │ Quantidade *         │   │   │
│  │  │ [            0.00 ] │ │ [               0 ]  │   │   │
│  │  └─────────────────────┘ └─────────────────────┘   │   │
│  │                                                     │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐   │   │
│  │  │ Categoria *         │ │ Status              │   │   │
│  │  │ [▼ Selecione...   ] │ │ [▼ Ativo          ] │   │   │
│  │  └─────────────────────┘ └─────────────────────┘   │   │
│  │                                                     │   │
│  │  ┌───────────────────────────────────────────────┐ │   │
│  │  │ Descrição                                     │ │   │
│  │  │ [                                           ] │ │   │
│  │  │ [                                           ] │ │   │
│  │  │ [                                           ] │ │   │
│  │  └───────────────────────────────────────────────┘ │   │
│  │                                                     │   │
│  │  [Salvar]  [Cancelar]                               │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │  ← card
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Controle de Estoque. Todos os direitos reservados. │
└─────────────────────────────────────────────────────────────┘
```

---

### Formulário de Edição

```
┌─────────────────────────────────────────────────────────────┐
│  📦 Estoque          Home  Produtos       Admin  [Sair]    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Editar Produto                                             │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐   │   │
│  │  │ Nome *              │ │ Código *             │   │   │
│  │  │ [Notebook Dell    ] │ │ [NTBK-001         ] │   │   │
│  │  └─────────────────────┘ └─────────────────────┘   │   │
│  │                                                     │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐   │   │
│  │  │ Preço *             │ │ Quantidade *         │   │   │
│  │  │ [         3499.90 ] │ │ [              25 ]  │   │   │
│  │  └─────────────────────┘ └─────────────────────┘   │   │
│  │                                                     │   │
│  │  ┌─────────────────────┐ ┌─────────────────────┐   │   │
│  │  │ Categoria *         │ │ Status              │   │   │
│  │  │ [▼ Eletrônicos    ] │ │ [▼ Ativo          ] │   │   │
│  │  └─────────────────────┘ └─────────────────────┘   │   │
│  │                                                     │   │
│  │  ┌───────────────────────────────────────────────┐ │   │
│  │  │ Descrição                                     │ │   │
│  │  │ [Notebook 15.6" i5 8GB RAM                  ] │ │   │
│  │  │ [                                           ] │ │   │
│  │  └───────────────────────────────────────────────┘ │   │
│  │                                                     │   │
│  │  [Atualizar]  [Cancelar]                            │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Controle de Estoque. Todos os direitos reservados. │
└─────────────────────────────────────────────────────────────┘

Diferença do Create:
  - <form> tem @method('PUT')
  - Campos preenchidos com old('campo', $produto->campo)
  - Botão diz "Atualizar" em vez de "Salvar"
```

---

### Validação com Erro (Exemplo)

```
┌───────────────────────────────────────────────┐
│ Nome *                                        │
│ [                                           ] │  ← form-control + is-invalid
│ ⚠ O campo nome é obrigatório.                │  ← invalid-feedback (vermelho)
└───────────────────────────────────────────────┘

┌───────────────────────────────────────────────┐
│ Código *                                      │
│ [NTBK-001                                   ] │  ← form-control + is-invalid
│ ⚠ Este código já está cadastrado.             │  ← invalid-feedback
└───────────────────────────────────────────────┘
```

---

## Mapa de Snippets por Arquivo

| Arquivo | Snippets Usados |
|---------|----------------|
| `layouts/app.blade.php` | `scl-layout` |
| `layouts/_navbar.blade.php` | `scl-navbar` |
| `layouts/_footer.blade.php` | `scl-footer` |
| `layouts/_alert.blade.php` | `scl-alert` |
| `dashboard.blade.php` | `scl-dashboard`, `scl-card`, `scl-badge` |
| `produtos/index.blade.php` | `scl-page-header`, `scl-filter`, `scl-table`, `scl-badge`, `scl-pagination`, `scl-can-edit`, `scl-can-delete` |
| `produtos/create.blade.php` | `scl-form-create`, `scl-field-text`, `scl-field-number`, `scl-field-select` |
| `produtos/edit.blade.php` | `scl-form-edit`, `scl-field-text`, `scl-field-number`, `scl-field-select` |
| `Produto.php` (Model) | `scl-model` |
| `ProdutoController.php` | `scl-controller-full` |
| `DashboardController.php` | `scl-dashboard-controller` |
| `StoreProdutoRequest.php` | `scl-request-store` |
| `UpdateProdutoRequest.php` | `scl-request-update` |
| `ProdutoPolicy.php` | `scl-policy` |
| `AdminOnly.php` | `scl-middleware-admin` |
| `web.php` (Rotas) | `scl-routes-full` |
| `create_produtos_table` | `scl-migration-full` |
| `DatabaseSeeder.php` | `scl-seeder-basic` |

**Total: 26 snippets utilizados** dos 38 disponíveis.

---

## Como Testar

### Credenciais de Acesso

| Perfil | E-mail | Senha | Permissões |
|--------|--------|-------|------------|
| **Admin** | `admin@example.com` | `password` | CRUD completo (criar, editar, excluir) |
| **Usuário** | `user@example.com` | `password` | Apenas visualizar (listar, ver detalhes) |

### Comandos Úteis

```bash
# Rodar aplicação
php artisan serve

# Resetar banco (limpa tudo e recria)
php artisan migrate:fresh --seed

# Ver rotas registradas
php artisan route:list

# Limpar cache
php artisan cache:clear
php artisan config:clear
php artisan view:clear
```

---

## Próximos Passos

Após concluir o tutorial, você pode expandir a aplicação com:

1. **Relatórios de Estoque** — Criar view com gráficos simples usando `scl-card`
2. **Categorias como Tabela** — Trocar o campo `string` por um `foreignId` com tabela de categorias
3. **Movimentações** — Criar tabela de entradas/saídas com histórico
4. **Exportação** — Botão para exportar CSV da listagem
5. **Notificações** — E-mail automático quando estoque ficar abaixo de 5 unidades
6. **Upload de Foto** — Campo de imagem no produto

### Tempo Economizado com SCL

| Sem SCL | Com SCL | Economia |
|---------|---------|----------|
| ~3 horas | ~45 min | **~75%** |

> **Dica:** Em provas práticas de concurso, a SCL pode ser a diferença entre entregar a aplicação completa ou não. Foque em adaptar os snippets ao contexto do enunciado, não em escrever código do zero.

---

## Estrutura Final do Projeto

```
estoque-app/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── DashboardController.php    ← scl-dashboard-controller
│   │   │   └── ProdutoController.php      ← scl-controller-full
│   │   ├── Middleware/
│   │   │   └── AdminOnly.php              ← scl-middleware-admin
│   │   └── Requests/
│   │       ├── StoreProdutoRequest.php    ← scl-request-store
│   │       └── UpdateProdutoRequest.php   ← scl-request-update
│   ├── Models/
│   │   └── Produto.php                    ← scl-model
│   └── Policies/
│       └── ProdutoPolicy.php              ← scl-policy
├── database/
│   ├── migrations/
│   │   └── xxxx_create_produtos_table.php ← scl-migration-full
│   └── seeders/
│       └── DatabaseSeeder.php             ← scl-seeder-basic
├── public/
│   ├── css/
│   │   ├── scl-reset.css
│   │   ├── scl-layout.css
│   │   ├── scl-components.css
│   │   └── scl-utilities.css
│   └── js/
│       └── scl-main.js
├── resources/views/
│   ├── layouts/
│   │   ├── app.blade.php                  ← scl-layout
│   │   ├── _navbar.blade.php              ← scl-navbar
│   │   ├── _footer.blade.php              ← scl-footer
│   │   └── _alert.blade.php               ← scl-alert
│   ├── dashboard.blade.php                ← scl-dashboard + scl-card
│   └── produtos/
│       ├── index.blade.php                ← scl-filter + scl-table + scl-pagination
│       ├── create.blade.php               ← scl-form-create + scl-field-*
│       └── edit.blade.php                 ← scl-form-edit + scl-field-*
└── routes/
    └── web.php                            ← scl-routes-full
```

---

> **Simply Component Library** — Kit de sobrevivência para Laravel. Do zero ao deploy em menos de 1 hora. 🚀
