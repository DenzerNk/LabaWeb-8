# Модель каталогу вудок
| Поле | Тип | Опис | Приклад |
|---|---|---|---|
| `id` | `string` | ID позиції | `"flimsy-rod"` |
| `title` | `string` | Назва | `"Flimsy Rod"` |
| `category` | `string` | Код категорії | `"starter"` |
| `categoryLabel` | `string` | Назва категорії | `"Початкові"` |
| `price` | `number` | Ціна | `2000` |
| `addedAt` | `string` | Дата (`РРРР-ММ-ДД`) | `"2024-02-15"` |
| `description` | `string` | Короткий опис | `"Надійна вуглецева вудка..."` |
| `fullDescription` | `string` | Повний опис (Лаб 8) | `"Композитна вудка середнього рівня..."` |
| `inStock` | `boolean` | Наявність | `true` |
| `image` | `string` | Зображення | `"images/Carbon_Rod.webp"` |
| `imageAlt` | `string` | Alt-текст (Лаб 8) | `"Вуглецева вудка Carbon Rod"` |
| `variants` | `Array<Object>` | Модифікації (Лаб 8) | `[{ name: "Базова", lureSpeed: 25, luckBonus: 10, maxWeightKg: 600 }]` |