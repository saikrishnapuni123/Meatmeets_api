export function generateOrderNumber() {
  return `MM-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;
}
