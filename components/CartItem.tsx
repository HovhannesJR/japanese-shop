import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const { t } = useTranslation('common');
  const { product, quantity } = item;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0) {
      onUpdateQuantity(product.id, newQuantity);
    }
  };

  const handleRemove = () => {
    onRemoveItem(product.id);
  };

  const totalPrice = product.price * quantity;

  return (
    <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
      {/* Product Image */}
      <Link href={`/product/${product.id}`} className="flex-shrink-0">
        <div className="w-20 h-20 relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-lg"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-medium text-japanese-black hover:text-japanese-red transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <p className="text-sm text-gray-600 mt-1">
          {formatPrice(product.price)} {t('cart.perItem')}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(quantity - 1)}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          disabled={quantity <= 1}
        >
          <Minus size={16} />
        </button>
        <span className="w-12 text-center font-medium">{quantity}</span>
        <button
          onClick={() => handleQuantityChange(quantity + 1)}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Total Price */}
      <div className="text-right">
        <p className="font-semibold text-japanese-black">
          {formatPrice(totalPrice)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
        aria-label={t('cart.removeItem')}
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;

