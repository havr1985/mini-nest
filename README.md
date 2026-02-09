# Mini-Nest Framework

Мінімальна реалізація архітектури NestJS для глибокого розуміння "під капотом".

## Що реалізовано

| Модуль | Опис |
|--------|------|
| **DI Container** | IoC контейнер з singleton cache, circular dependency detection, підтримка токенів |
| **Decorators** | `@Injectable`, `@Inject`, `@Controller`, `@Module`, `@Get/Post/Put/Patch/Delete`, `@Param/@Query/@Body`, `@UseGuards`, `@UsePipes`, `@UseInterceptors`, `@UseFilters`, `@SetMetadata`, `@Catch` |
| **Guards** | Авторизація та контроль доступу з `CanActivate` інтерфейсом |
| **Pipes** | Трансформація та валідація даних (ParseIntPipe, ZodValidationPipe) |
| **Interceptors** | Before/after логіка навколо handler (logging, transform) |
| **Filters** | Exception handling з `@Catch` декоратором |
| **Modules** | Модульна система з imports/exports |

### Request Pipeline

```
Request → Pipes → Guards → Interceptors (before) → Handler → Interceptors (after) → Response
                                                      ↓
                                              Exception Filters
```

## Технічні деталі

### Interceptors через Promise

На відміну від NestJS (який використовує RxJS Observable), тут interceptors реалізовані через Promise-based ланцюжок

Це дозволяє кожному interceptor виконати код до та після handler

## Запуск

```bash
# Встановити залежності
npm install

# Запустити в dev режимі
npm run dev

# Або зібрати та запустити
npm run build
npm start

```

## Тестування API

### Публічні endpoints

```bash
# Отримати всіх користувачів
curl http://localhost:3010/users

# Отримати користувача по ID
curl http://localhost:3010/users/1

# Невалідний ID (тест ParseIntPipe)
curl http://localhost:3010/users/abc
# → 400: "abc" is not a valid integer

# Неіснуючий користувач
curl http://localhost:3010/users/999
# → 404: User not found
```

### Захищені endpoints (потрібен токен)

```bash
# Без токена — 403 Forbidden
curl -X POST http://localhost:3010/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@test.com"}'

# З токеном — успіх
curl -X POST http://localhost:3010/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer any-token" \
  -d '{"name":"Bob","email":"bob@test.com"}'

# Невалідні дані (тест ZodValidationPipe)
curl -X POST http://localhost:3010/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer any-token" \
  -d '{"name":"A","email":"invalid"}'
# → 400: validation errors
```

### Role-based endpoints (потрібен токен + роль)

```bash
# PUT без ролі — 403
curl -X PUT http://localhost:3010/users/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token" \
  -d '{"name":"Updated"}'

# PUT з роллю admin — успіх
curl -X PUT http://localhost:3010/users/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token" \
  -H "x-role: admin" \
  -d '{"name":"Updated"}'

# DELETE (тільки admin/superadmin)
curl -X DELETE http://localhost:3010/users/2 \
  -H "Authorization: Bearer token" \
  -H "x-role: admin"
```

## Використані технології

- **TypeScript** — decorators, generics, interfaces
- **Reflect Metadata API** — зберігання метаданих декораторів
- **Express** — HTTP сервер та middleware
- **Zod** — валідація даних

### Створено як навчальний проєкт для глибокого розуміння архітектури NestJS.