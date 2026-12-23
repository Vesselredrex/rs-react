import { useCartStore } from '../store/useCartStore';

export function resetState() {
  localStorage.clear();
  useCartStore.setState({ items: [] });
  delete document.documentElement.dataset.theme;
}
