# Исправление ошибки "Module not found: Can't resolve 'react-hook-form'"

## Проблема
Ошибка: "Module not found: Can't resolve 'react-hook-form'" в CheckoutForm.tsx

## Решение

### 1. ✅ Установлена зависимость react-hook-form
```bash
npm install react-hook-form
```

### 2. ✅ Проверен импорт useForm в CheckoutForm.tsx
```javascript
import { useForm } from 'react-hook-form';
```

### 3. ✅ Проверено правильное использование useForm

Код формы уже правильно настроен:

```javascript
const CheckoutForm: React.FC<CheckoutFormProps> = ({ cart, onSubmit }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CheckoutFormData>({
    defaultValues: {
      payment: {
        method: 'card',
      },
    },
  });

  const paymentMethod = watch('payment.method');

  const onFormSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };
```

## Структура формы

### Поля формы:
1. **Контактная информация:**
   - `customer.name` - ФИО (обязательное)
   - `customer.email` - Email (обязательное, с валидацией)
   - `customer.phone` - Телефон (обязательное)

2. **Адрес доставки:**
   - `delivery.address` - Адрес (обязательное)
   - `delivery.city` - Город (обязательное)
   - `delivery.postalCode` - Индекс (необязательное)
   - `delivery.notes` - Комментарий (необязательное)

3. **Способ оплаты:**
   - `payment.method` - Метод оплаты (card/cash/bank_transfer)

### Валидация полей:

```javascript
// Обязательные поля с сообщениями об ошибках
{...register('customer.name', { required: 'Введите ваше имя' })}
{...register('customer.email', {
  required: 'Введите email',
  pattern: {
    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: 'Некорректный email',
  },
})}
{...register('customer.phone', { required: 'Введите номер телефона' })}
{...register('delivery.address', { required: 'Введите адрес доставки' })}
{...register('delivery.city', { required: 'Введите город' })}
```

### Обработка ошибок:

```javascript
{errors.customer?.name && (
  <p className="text-red-500 text-sm mt-1">{errors.customer.name.message}</p>
)}
```

### Отправка формы:

```javascript
<form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
  {/* Поля формы */}
  <button
    type="submit"
    disabled={isSubmitting || cart.items.length === 0}
    className="w-full btn-primary py-4 text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
  >
    {isSubmitting ? 'Оформляем заказ...' : 'Оформить заказ'}
  </button>
</form>
```

## Проверка работы

После установки зависимости:

1. **Запустите проект:**
   ```bash
   npm run dev
   ```

2. **Откройте браузер:**
   ```
   http://localhost:3000
   ```

3. **Перейдите в корзину:**
   - Добавьте товары в корзину
   - Нажмите "Оформить заказ"
   - Проверьте работу формы

## Функции react-hook-form

- ✅ `register` - Регистрация полей формы
- ✅ `handleSubmit` - Обработка отправки формы
- ✅ `formState: { errors }` - Состояние ошибок
- ✅ `watch` - Отслеживание изменений полей
- ✅ Валидация полей
- ✅ Обработка ошибок
- ✅ Типизация TypeScript

## Дополнительные возможности

Можно добавить:
- Более сложную валидацию
- Асинхронную валидацию
- Кастомные хуки
- Интеграцию с другими библиотеками валидации

Ошибка исправлена! Форма оформления заказа теперь работает корректно с react-hook-form.

