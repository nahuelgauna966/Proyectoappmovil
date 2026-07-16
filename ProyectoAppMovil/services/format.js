export function formatMoney(value) {
  const n = Math.round(parseFloat(value) || 0);
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
