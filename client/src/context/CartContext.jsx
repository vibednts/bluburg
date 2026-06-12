import { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'bluburg-cart';

function cartReducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return action.payload;

    case 'ADD_ITEM': {
      const { burger, addons = [], quantity = 1 } = action.payload;
      const addonsKey = addons.map((a) => a.id).sort().join(',');
      const existing = state.find(
        (item) => item.burgerId === burger.id && item.addonsKey === addonsKey
      );

      if (existing) {
        return state.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...state,
        {
          id: `${burger.id}-${Date.now()}`,
          burgerId: burger.id,
          name: burger.name,
          image: burger.image,
          basePrice: burger.price,
          addons,
          addonsKey,
          quantity,
        },
      ];
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state.filter((item) => item.id !== id);
      return state.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload);

    case 'CLEAR':
      return [];

    default:
      return state;
  }
}

function getItemPrice(item) {
  const addonsTotal = item.addons.reduce((sum, a) => sum + a.price, 0);
  return (item.basePrice + addonsTotal) * item.quantity;
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) dispatch({ type: 'LOAD', payload: JSON.parse(saved) });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addItem = (burger, addons = [], quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { burger, addons, quantity } });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const removeItem = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const clearCart = () => dispatch({ type: 'CLEAR' });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + getItemPrice(item), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
        totalPrice,
        getItemPrice,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
