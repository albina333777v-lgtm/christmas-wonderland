/*
 * Оформление заказа — ДЕМО.
 * Сейчас заказ никуда не отправляется: функция только «ждёт» и возвращает номер.
 * Для подключения настоящего приёма заказов замените тело submitOrder на запрос к вашему серверу/CRM,
 * например: return fetch('/api/orders', { method: 'POST', body: JSON.stringify(order) }).then(r => r.json())
 */
import type { CartLine } from '../store/context'
import { SHOP, formatPrice } from '../data/catalog'

export interface OrderForm {
  name: string
  phone: string
  address: string
  date: string
  comment: string
}

export interface Order extends OrderForm {
  lines: CartLine[]
  total: number
}

export const FREE_DELIVERY_FROM = 5000
export const DELIVERY_PRICE = 300

export async function submitOrder(order: Order): Promise<{ id: string }> {
  await new Promise((r) => setTimeout(r, 900))
  void order
  return { id: `CW-${String(Date.now()).slice(-6)}` }
}

/** Текст заказа для отправки в WhatsApp (запасной вариант, пока нет бэкенда). */
export function whatsappOrderLink(order: Order, id: string) {
  const lines = order.lines.map((l) => `• ${l.name} × ${l.qty} — ${formatPrice(l.price * l.qty)}`).join('\n')
  const text = `Заказ ${id}\n${lines}\nИтого: ${formatPrice(order.total)}\n\n${order.name}, ${order.phone}\n${order.address}${
    order.date ? `\nДата: ${order.date}` : ''
  }${order.comment ? `\n${order.comment}` : ''}`
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`
}
