# Blueprints — Diagramas de Telas

Representações visuais de como montar cada tipo de tela usando os snippets da Simply Component Library.

---

## 1. Layout Base

```
┌──────────────────────────────────────────────────────┐
│  NAVBAR                                              │
│  [Logo]         [Home] [Produtos] [Categorias]       │ ← scl-navbar
│                              [João ▾] [Sair]         │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────┐        │
│  │            .scl-main                      │        │
│  │                                           │        │
│  │  ┌─────────────────────────────────┐     │        │
│  │  │     .container                   │     │        │ ← scl-layout
│  │  │                                  │     │        │
│  │  │     @yield('content')            │     │        │
│  │  │                                  │     │        │
│  │  └─────────────────────────────────┘     │        │
│  │                                           │        │
│  └──────────────────────────────────────────┘        │
│                                                      │
├──────────────────────────────────────────────────────┤
│  FOOTER  © 2026 Minha Aplicação.                     │ ← scl-footer
└──────────────────────────────────────────────────────┘
```

### Arquivos necessários

| Arquivo | Snippet |
|---------|---------|
| `layouts/app.blade.php` | `scl-layout` |
| `layouts/_navbar.blade.php` | `scl-navbar` |
| `layouts/_footer.blade.php` | `scl-footer` |
| `layouts/_alert.blade.php` | `scl-alert` |

### Estrutura de pastas

```
resources/views/
├── layouts/
│   ├── app.blade.php        ← scl-layout
│   ├── _navbar.blade.php    ← scl-navbar
│   ├── _footer.blade.php    ← scl-footer
│   └── _alert.blade.php     ← scl-alert
├── dashboard.blade.php
└── produtos/
    ├── index.blade.php
    ├── create.blade.php
    └── edit.blade.php
```

---

## 2. Dashboard

```
┌──────────────────────────────────────────────────────┐
│  @section('title', 'Dashboard')                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌──────┐│
│  │ 📦 Total  │ │ ✅ Ativos  │ │ 👥 Users  │ │📊 Rec││ ← scl-dashboard
│  │    120    │ │     98    │ │     45    │ │  12  ││   (4 stat cards)
│  └───────────┘ └───────────┘ └───────────┘ └──────┘│
│                                                      │
│  ┌──────────────────────────────────────────────┐    │
│  │  CARD: Últimos Registros                      │    │ ← scl-card
│  │  ┌──────────────────────────────────────┐     │    │
│  │  │  # │ Nome    │ Status │ Criado em    │     │    │ ← scl-table
│  │  │────│─────────│────────│──────────────│     │    │   (simplificada)
│  │  │  1 │ Prod A  │ ✅Ativo │ 19/03/2026   │     │    │
│  │  │  2 │ Prod B  │ ❌Inat. │ 18/03/2026   │     │    │
│  │  └──────────────────────────────────────┘     │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
└──────────────────────────────────────────────────────┘
```

### Código da view (dashboard.blade.php)

```blade
@extends('layouts.app')
@section('title', 'Dashboard')

@section('content')
    <h1 class="mb-3">Dashboard</h1>

    <!-- Stat Cards → scl-dashboard -->
    <div class="scl-stats-grid">
        <!-- 4 stat cards aqui -->
    </div>

    <!-- Últimos Registros → scl-card + tabela simples -->
    <div class="card">
        <div class="card-header"><h3>Últimos Registros</h3></div>
        <div class="card-body">
            <table class="table table-hover">
                <!-- Cabeçalho e dados -->
            </table>
        </div>
    </div>
@endsection
```

### Backend (DashboardController → scl-dashboard-controller)

```php
public function index()
{
    $totalItems = Produto::count();
    $totalActive = Produto::where('active', true)->count();
    $totalUsers = User::count();
    $totalRecent = Produto::where('created_at', '>=', now()->subDays(7))->count();
    $latestItems = Produto::latest()->take(5)->get();

    return view('dashboard', compact(
        'totalItems', 'totalActive', 'totalUsers', 'totalRecent', 'latestItems'
    ));
}
```

---

## 3. Listagem com Filtro + Tabela + Paginação

```
┌──────────────────────────────────────────────────────┐
│  [Produtos]                       [+ Novo Produto]   │ ← scl-page-header
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐    │
│  │  CARD FILTRO                                  │    │ ← scl-filter
│  │  [🔍 Buscar...    ] [Status ▾] [Filtrar]     │    │
│  │                               [Limpar]       │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  ┌──────────────────────────────────────────────┐    │
│  │  TABELA                                       │    │ ← scl-table
│  │  ┌──────────────────────────────────────┐     │    │
│  │  │  #  │ Nome    │ Email  │ St.  │ Ações│     │    │
│  │  │─────│─────────│────────│──────│──────│     │    │
│  │  │  1  │ João    │ j@...  │ ✅   │ E  X │     │    │ ← @can('update')
│  │  │  2  │ Maria   │ m@...  │ ❌   │ E  X │     │    │   @can('delete')
│  │  │  3  │ Pedro   │ p@...  │ ✅   │ E  X │     │    │
│  │  │     │ Nenhum registro encontrado.    │     │    │ ← @empty
│  │  └──────────────────────────────────────┘     │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  Mostrando 1 a 15 de 45 registros  [< 1 2 3 >]     │ ← scl-pagination
│                                                      │
└──────────────────────────────────────────────────────┘
```

### Código da view (index.blade.php)

```blade
@extends('layouts.app')
@section('title', 'Produtos')

@section('content')
    <!-- scl-page-header -->
    <div class="d-flex justify-between align-center mb-3">
        <h1>Produtos</h1>
        <a href="{{ route('produtos.create') }}" class="btn btn-primary">+ Novo Produto</a>
    </div>

    <!-- scl-filter -->
    <form method="GET" action="{{ route('produtos.index') }}" class="card mb-3">
        <div class="card-body">
            <div class="d-flex gap-2 align-center">
                <input type="text" name="search" class="form-control" placeholder="Buscar..." value="{{ request('search') }}">
                <select name="status" class="form-control">
                    <option value="">Todos</option>
                    <option value="1" {{ request('status') == '1' ? 'selected' : '' }}>Ativo</option>
                    <option value="0" {{ request('status') == '0' ? 'selected' : '' }}>Inativo</option>
                </select>
                <button type="submit" class="btn btn-primary">Filtrar</button>
                <a href="{{ route('produtos.index') }}" class="btn btn-outline">Limpar</a>
            </div>
        </div>
    </form>

    <!-- scl-table -->
    <div class="table-responsive">
        <table class="table table-striped table-hover">
            <!-- thead + tbody com @forelse -->
        </table>
    </div>

    <!-- scl-pagination -->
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

---

## 4. Formulário Create/Edit

```
┌──────────────────────────────────────────────────────┐
│  [Criar Produto] ou [Editar Produto]                 │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐    │
│  │  CARD                                         │    │ ← scl-form-create
│  │                                               │    │   ou scl-form-edit
│  │  ┌──────────────────┬───────────────────┐     │    │
│  │  │  Nome *           │  Email *          │     │    │ ← .form-grid
│  │  │  [______________] │ [______________]  │     │    │   (2 colunas)
│  │  │  ❌ Campo obrig.  │                   │     │    │ ← @error
│  │  ├──────────────────┼───────────────────┤     │    │
│  │  │  Preço *          │  Quantidade *     │     │    │ ← scl-field-number
│  │  │  [______________] │ [______________]  │     │    │
│  │  ├──────────────────┼───────────────────┤     │    │
│  │  │  Categoria *      │  Data *           │     │    │ ← scl-field-select
│  │  │  [Selecione... ▾] │ [__/__/____]     │     │    │   scl-field-date
│  │  ├──────────────────┴───────────────────┤     │    │
│  │  │  Descrição                            │     │    │ ← scl-field-textarea
│  │  │  [________________________________]  │     │    │   (colspan full)
│  │  │  [________________________________]  │     │    │
│  │  ├──────────────────────────────────────┤     │    │
│  │  │  [Salvar]  [Cancelar]               │     │    │
│  │  └──────────────────────────────────────┘     │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
└──────────────────────────────────────────────────────┘
```

### Diferença entre Create e Edit

| Aspecto | Create | Edit |
|---------|--------|------|
| Snippet | `scl-form-create` | `scl-form-edit` |
| Action | `route('items.store')` | `route('items.update', $item)` |
| Method | POST + @csrf | POST + @csrf + @method('PUT') |
| Campos | `old('campo')` | `old('campo', $item->campo)` |
| Botão | "Salvar" | "Atualizar" |

### Campos disponíveis

| Snippet | Tipo | Ideal para |
|---------|------|-----------|
| `scl-field-text` | text | Nomes, títulos |
| `scl-field-email` | email | E-mails |
| `scl-field-password` | password | Senhas |
| `scl-field-number` | number | Preços, quantidades |
| `scl-field-textarea` | textarea | Descrições longas |
| `scl-field-select` | select | Categorias, status |
| `scl-field-date` | date | Datas |

### Dica: Campo full-width

Para um campo ocupar 2 colunas no grid (como a descrição):

```html
<div class="form-group" style="grid-column: 1 / -1;">
    <!-- scl-field-textarea aqui -->
</div>
```

---

## Resumo Visual — Snippets por Tela

| Tela | Snippets Usados |
|------|----------------|
| **Layout** | `scl-layout` + `scl-navbar` + `scl-footer` + `scl-alert` |
| **Dashboard** | `scl-dashboard` + `scl-card` + `scl-table` (simples) |
| **Listagem** | `scl-page-header` + `scl-filter` + `scl-table` + `scl-pagination` |
| **Formulário** | `scl-form-create` ou `scl-form-edit` + `scl-field-*` |
