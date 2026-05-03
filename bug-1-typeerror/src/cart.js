const PROMOS = { SAVE10: 0.10, SAVE20: 0.20 };

function applyDiscount(code, total) {
  return total * (1 - PROMOS[code]);
}

function lineTotal(item) {
  const base = item.price * item.qty;
  return applyDiscount(item.promo.code, base);
}

function cartTotal(items) {
  return items.reduce((s, i) => s + lineTotal(i), 0);
}

const cart = [
  { price: 10, qty: 2, promo: { code: "SAVE10" } },
  { price: 5, qty: 1 },
];

console.log(cartTotal(cart));
