# Guia Completo e Honesto — Oracle para Laravel 10

Configuração do Oracle como banco de dados para Laravel 10. Este guia é **honesto** sobre as limitações e diferenças.

> **⚠️ Recomendação:** Se você tem escolha, use MySQL. Oracle com Laravel exige cuidados extras que consomem tempo precioso em cenário de concurso.

---

## 1. Pacote Necessário

```bash
composer require yajra/laravel-oci8
```

**Pré-requisito:** O Oracle Instant Client deve estar instalado no servidor/máquina. A extensão PHP `oci8` precisa estar habilitada.

### Verificar se oci8 está disponível

```bash
php -m | grep oci8
```

Se não aparecer, será necessário instalar o Oracle Instant Client e habilitar a extensão.

---

## 2. Configurar o .env

```env
DB_CONNECTION=oracle
DB_HOST=127.0.0.1
DB_PORT=1521
DB_DATABASE=XE
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
DB_SERVICE_NAME=XE
```

> **Nota:** `DB_DATABASE` e `DB_SERVICE_NAME` podem variar conforme a instalação Oracle. Em concurso, essas informações serão fornecidas.

---

## 3. Configurar config/database.php

Adicione a conexão Oracle:

```php
'oracle' => [
    'driver'         => 'oracle',
    'tns'            => env('DB_TNS', ''),
    'host'           => env('DB_HOST', '127.0.0.1'),
    'port'           => env('DB_PORT', '1521'),
    'database'       => env('DB_DATABASE', 'XE'),
    'service_name'   => env('DB_SERVICE_NAME', 'XE'),
    'username'       => env('DB_USERNAME', ''),
    'password'       => env('DB_PASSWORD', ''),
    'charset'        => 'AL32UTF8',
    'prefix'         => '',
    'prefix_schema'  => env('DB_SCHEMA_PREFIX', ''),
    'edition'        => env('DB_EDITION', 'ora$base'),
    'server_version' => env('DB_SERVER_VERSION', '11g'),
],
```

---

## 4. Diferenças CRÍTICAS nas Migrations

### ❌ ENUM não existe no Oracle

**MySQL:**
```php
$table->enum('status', ['active', 'inactive', 'pending']);
```

**Oracle — use string + validação:**
```php
$table->string('status', 20)->default('active');
```

E no FormRequest:
```php
'status' => ['required', 'in:active,inactive,pending'],
```

### ❌ Nomes limitados a 30 caracteres

O Oracle limita nomes de tabelas e colunas a **30 caracteres** (Oracle 12c e anteriores).

**Evite:**
```php
$table->string('product_category_description_long'); // 38 chars - ERRO!
```

**Use:**
```php
$table->string('prod_cat_desc'); // OK
```

### ⚠️ Case Sensitivity

Oracle trata nomes de tabelas e colunas como **MAIÚSCULAS** por padrão. O pacote oci8 gerencia isso, mas tenha cuidado com queries raw.

### ⚠️ Boolean

Oracle armazena boolean como `NUMBER(1)`. Funciona com `$casts`, mas cuidado:

```php
// No Model
protected $casts = [
    'active' => 'boolean',
];

// Na migration - funciona igual
$table->boolean('active')->default(true);
```

### ⚠️ Text / CLOB

O tipo `text()` é mapeado para `CLOB` no Oracle.

**Limitações:**
- Não pode ser usado em `ORDER BY` diretamente
- Não pode ser usado em `GROUP BY`
- Não pode ser comparado com `=` (use `LIKE` ou `DBMS_LOB.COMPARE`)

### ⚠️ Auto Increment / Sequences

O Oracle usa sequences para auto increment. O pacote oci8 gerencia automaticamente:

```php
$table->id(); // Funciona - cria sequence automaticamente
```

---

## 5. Tipos de Dados — Equivalências

| Laravel Migration | MySQL | Oracle |
|------------------|-------|--------|
| `id()` | BIGINT UNSIGNED AUTO_INCREMENT | NUMBER + SEQUENCE |
| `string('campo')` | VARCHAR(255) | VARCHAR2(255) |
| `string('campo', 100)` | VARCHAR(100) | VARCHAR2(100) |
| `text('campo')` | TEXT | CLOB |
| `integer('campo')` | INT | NUMBER(10) |
| `bigInteger('campo')` | BIGINT | NUMBER(19) |
| `decimal('campo', 10, 2)` | DECIMAL(10,2) | NUMBER(10,2) |
| `boolean('campo')` | TINYINT(1) | NUMBER(1) |
| `date('campo')` | DATE | DATE |
| `datetime('campo')` | DATETIME | TIMESTAMP |
| `timestamp('campo')` | TIMESTAMP | TIMESTAMP |
| `foreignId('campo')` | BIGINT UNSIGNED | NUMBER(19) |
| `enum(...)` | ENUM | ❌ NÃO SUPORTADO |
| `json('campo')` | JSON | CLOB |

---

## 6. Cuidados com paginate()

### Problema

`paginate()` pode falhar com subqueries complexas no Oracle, especialmente com JOINs e subselects.

### Solução

Use `simplePaginate()` se encontrar erros:

```php
// Em vez de:
$items = Item::query()->paginate(15);

// Use:
$items = Item::query()->simplePaginate(15);
```

A diferença é que `simplePaginate()` não calcula o total — exibe apenas "Anterior" e "Próximo".

### Na view, ajuste a paginação:

```blade
{{-- Para simplePaginate(), use: --}}
{{ $items->withQueryString()->links() }}

{{-- NÃO use $items->total() ou $items->lastItem() com simplePaginate --}}
```

---

## 7. Foreign Keys no Oracle

```php
// Funciona igual ao MySQL
$table->foreignId('user_id')->constrained()->cascadeOnDelete();

// Mas atenção: nome da constraint limitado a 30 chars
// Se o nome gerado for muito longo, defina manualmente:
$table->foreign('user_id', 'fk_prod_user')
      ->references('id')
      ->on('users')
      ->cascadeOnDelete();
```

---

## 8. Observações Práticas para CRUDs

1. **Testar migrations cedo:** Rode `php artisan migrate` logo no início para detectar problemas Oracle.

2. **Evitar queries raw:** Use sempre o Eloquent. Queries raw podem ter problemas de case sensitivity.

3. **Timestamps:** Funcionam normalmente com Oracle. O pacote oci8 gerencia a conversão.

4. **Seeders:** Funcionam normalmente. Mas se usar `DB::table()->insert()` com muitos registros, faça em lotes menores.

5. **Busca com LIKE:** Funciona, mas é case-sensitive por padrão no Oracle:
   ```php
   // Para busca case-insensitive:
   $query->whereRaw("UPPER(name) LIKE UPPER(?)", ["%{$term}%"]);
   ```

---

## 9. Checklist Oracle

- [ ] Oracle Instant Client instalado
- [ ] Extensão oci8 habilitada (`php -m | grep oci8`)
- [ ] Pacote yajra/laravel-oci8 instalado
- [ ] .env configurado com credenciais Oracle
- [ ] config/database.php com conexão oracle
- [ ] Nenhum ENUM nas migrations (usar string + validação)
- [ ] Nomes de tabelas/colunas com menos de 30 chars
- [ ] Testado `php artisan migrate` sem erros
- [ ] Paginação funcionando (usar simplePaginate se necessário)

---

## 10. Resumo Honesto

| Aspecto | MySQL | Oracle |
|---------|-------|--------|
| Setup | Simples | Complexo |
| Migrations | Funciona tudo | Sem ENUM, nomes limitados |
| Paginação | Funciona sempre | Pode precisar de simplePaginate |
| Performance | Boa | Boa (mas queries complexas podem dar problema) |
| Recomendado para concurso? | ✅ Sim | ⚠️ Só se obrigatório |

**Se o concurso permitir escolha: use MySQL.**
