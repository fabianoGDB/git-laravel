# Guia Completo — MySQL para Laravel 10

Configuração completa do MySQL para uso com Laravel 10 e a Simply Component Library.

---

## 1. Criar o Banco de Dados

### Via terminal MySQL

```sql
CREATE DATABASE meu_projeto
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

### Via linha de comando

```bash
mysql -u root -p -e "CREATE DATABASE meu_projeto CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

---

## 2. Configurar o .env

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=meu_projeto
DB_USERNAME=root
DB_PASSWORD=sua_senha
```

> **Dica:** Em concurso, o banco e credenciais geralmente são fornecidos. Basta substituir os valores.

---

## 3. Verificar config/database.php

Confirme que as configurações do MySQL estão corretas:

```php
'mysql' => [
    'driver' => 'mysql',
    'url' => env('DATABASE_URL'),
    'host' => env('DB_HOST', '127.0.0.1'),
    'port' => env('DB_PORT', '3306'),
    'database' => env('DB_DATABASE', 'forge'),
    'username' => env('DB_USERNAME', 'forge'),
    'password' => env('DB_PASSWORD', ''),
    'unix_socket' => env('DB_SOCKET', ''),
    'charset' => 'utf8mb4',
    'collation' => 'utf8mb4_unicode_ci',
    'prefix' => '',
    'prefix_indexes' => true,
    'strict' => true,
    'engine' => null,
],
```

**Importante:** Mantenha `charset` como `utf8mb4` e `collation` como `utf8mb4_unicode_ci` para suporte completo a caracteres especiais e emojis.

---

## 4. Testar Conexão

```bash
php artisan db
```

Se conectar, a configuração está correta. Se der erro, verifique:
- O serviço MySQL está rodando?
- As credenciais estão corretas?
- O banco existe?

---

## 5. Boas Práticas de Migrations

### Foreign Keys com cascade

```php
$table->foreignId('user_id')->constrained()->cascadeOnDelete();
```

Isso cria a FK com `ON DELETE CASCADE` — quando o usuário é excluído, os registros relacionados são removidos automaticamente.

### Índices para campos de busca

```php
$table->string('name');
$table->index('name'); // Melhora performance de buscas

$table->boolean('active')->default(true);
$table->index('active'); // Melhora filtros por status
```

### Valores padrão

```php
$table->boolean('active')->default(true);
$table->decimal('price', 10, 2)->default(0);
$table->integer('quantity')->default(0);
```

### Nullable apenas quando necessário

```php
$table->text('description')->nullable(); // Opcional
$table->string('name'); // Obrigatório (NOT NULL por padrão)
```

### Timestamps

```php
$table->timestamps(); // created_at e updated_at
```

Sempre use `timestamps()`. O Laravel gerencia automaticamente.

---

## 6. Migration de Referência (snippet scl-migration-full)

```php
Schema::create('produtos', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('email')->unique();
    $table->text('description')->nullable();
    $table->decimal('price', 10, 2)->default(0);
    $table->integer('quantity')->default(0);
    $table->boolean('active')->default(true);
    $table->foreignId('user_id')->constrained()->cascadeOnDelete();
    $table->timestamps();

    // Índices para busca
    $table->index('name');
    $table->index('active');
});
```

---

## 7. Comandos Úteis

```bash
# Rodar migrations
php artisan migrate

# Rodar migrations + seeders
php artisan migrate --seed

# Recriar tudo do zero (CUIDADO: apaga dados!)
php artisan migrate:fresh --seed

# Ver status das migrations
php artisan migrate:status

# Rollback da última migration
php artisan migrate:rollback
```

---

## 8. Tipos de Dados Comuns

| Tipo Laravel | Tipo MySQL | Uso |
|-------------|-----------|-----|
| `string('campo')` | VARCHAR(255) | Textos curtos |
| `string('campo', 100)` | VARCHAR(100) | Textos com limite |
| `text('campo')` | TEXT | Textos longos |
| `integer('campo')` | INT | Números inteiros |
| `decimal('campo', 10, 2)` | DECIMAL(10,2) | Valores monetários |
| `boolean('campo')` | TINYINT(1) | Verdadeiro/falso |
| `date('campo')` | DATE | Datas |
| `datetime('campo')` | DATETIME | Data e hora |
| `foreignId('campo')` | BIGINT UNSIGNED | Chave estrangeira |
| `enum('campo', [...])` | ENUM | Lista de valores |
| `json('campo')` | JSON | Dados estruturados |

---

## 9. Checklist Rápido

- [ ] Banco criado com utf8mb4
- [ ] .env configurado
- [ ] `php artisan migrate` sem erros
- [ ] `php artisan migrate --seed` popula dados
- [ ] Conexão testada com `php artisan db`
