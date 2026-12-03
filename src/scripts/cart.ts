// Front-end only cart, stored in localStorage. Nothing is sent to a server.
import { productById, type Product } from '../data/products';

const KEY = 'td-quote-cart-v1';
const MAX_QTY = 9999;

export type Cart = Record<string, number>;
export type CartLine = { product: Product; qty: number; subtotal: number };

export const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });

export function getCart(): Cart {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (!raw || typeof raw !== 'object') return {};
    const clean: Cart = {};
    for (const [id, qty] of Object.entries(raw)) {
      const n = Math.floor(Number(qty));
      if (productById.has(id) && n > 0) clean[id] = Math.min(n, MAX_QTY);
    }
    return clean;
  } catch {
    return {};
  }
}

function save(cart: Cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent('cart:change'));
}

export function setQty(id: string, qty: number) {
  const cart = getCart();
  const n = Math.floor(qty);
  if (!Number.isFinite(n) || n <= 0) delete cart[id];
  else cart[id] = Math.min(n, MAX_QTY);
  save(cart);
}

export function addItem(id: string, qty = 1) {
  setQty(id, (getCart()[id] || 0) + qty);
}

export function removeItem(id: string) {
  setQty(id, 0);
}

export function clearCart() {
  save({});
}

export function getLines(cart = getCart()): CartLine[] {
  return Object.entries(cart).flatMap(([id, qty]) => {
    const product = productById.get(id);
    return product ? [{ product, qty, subtotal: product.price * qty }] : [];
  });
}

export function getTotals(cart = getCart()) {
  const lines = getLines(cart);
  return {
    lines,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.subtotal, 0),
  };
}

/** Call fn now and whenever the cart changes (this tab or another). */
export function onCartChange(fn: () => void) {
  fn();
  window.addEventListener('cart:change', fn);
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) fn();
  });
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export const icons = {
  minus: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',
  plus: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
  trash: '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
};

/** Quantity stepper markup for a cart line. */
export function stepperHtml({ product: p, qty }: CartLine) {
  const name = escapeHtml(p.name);
  return `<div class="stepper" role="group" aria-label="Quantity for ${name}">
      <button type="button" class="stepper-btn" data-action="dec" data-id="${p.id}" aria-label="Decrease ${name}">${icons.minus}</button>
      <input class="stepper-input" type="number" inputmode="numeric" min="1" max="${MAX_QTY}" value="${qty}" data-action="set" data-id="${p.id}" aria-label="Quantity of ${name}" />
      <button type="button" class="stepper-btn" data-action="inc" data-id="${p.id}" aria-label="Increase ${name}">${icons.plus}</button>
    </div>`;
}

/** Remove button markup for a cart line. */
export function removeBtnHtml({ product: p }: CartLine) {
  return `<button type="button" class="icon-btn danger" data-action="remove" data-id="${p.id}" aria-label="Remove ${escapeHtml(p.name)}">${icons.trash}</button>`;
}

/** Stepper + remove button (used in the review drawer). */
export function lineControls(line: CartLine) {
  return stepperHtml(line) + removeBtnHtml(line);
}

/** Wire the controls produced by lineControls() inside a container. */
export function bindLineControls(container: HTMLElement) {
  container.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-action]');
    if (!btn) return;
    const id = btn.dataset.id!;
    const current = getCart()[id] || 0;
    if (btn.dataset.action === 'inc') setQty(id, current + 1);
    if (btn.dataset.action === 'dec') setQty(id, Math.max(1, current - 1));
    if (btn.dataset.action === 'remove') removeItem(id);
  });
  container.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    if (input.dataset.action !== 'set') return;
    const n = Math.floor(Number(input.value));
    setQty(input.dataset.id!, Number.isFinite(n) && n >= 1 ? n : 1);
  });
}
