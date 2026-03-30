export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export type CartAction =
  | { type: "add"; item: CartItem }
  | { type: "remove"; id: number }
  | { type: "increment"; id: number }
  | { type: "decrement"; id: number }
  | { type: "clear" };

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "add": {
      const existing = state.find((item) => item.id === action.item.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.item.id
            ? { ...item, qty: item.qty + action.item.qty }
            : item
        );
      }
      return [...state, action.item];
    }
    case "remove": {
      return state.filter((item) => item.id !== action.id);
    }
    case "increment": {
      return state.map((item) =>
        item.id === action.id ? { ...item, qty: item.qty + 1 } : item
      );
    }
    case "decrement": {
      return state
        .map((item) =>
          item.id === action.id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0);
    }
    case "clear": {
      return [];
    }
    default:
      return state;
  }
}
