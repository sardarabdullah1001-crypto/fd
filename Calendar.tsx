/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'brownies' | 'cookies';
  description: string;
  tags: string[];
  image?: string;
  chefNotes?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  deliveryType: 'delivery' | 'pickup';
  address?: string;
  preOrderDate: string;
  timeSlot: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'cod' | 'bank_transfer';
  status: 'received' | 'preparing' | 'baking' | 'ready';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  itemBought: string;
}
