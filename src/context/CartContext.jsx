import { createContext, useContext, useMemo, useState } from 'react';
import { LOCATIONS, MENU_ITEMS, TRAY_ASSETS } from '../data/hotpressData';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([
    {
      cartKey: 'burger:double',
      id: 'double',
      category: 'Burgers',
      name: 'THE DOUBLE',
      subtitle: 'Single burger',
      unitPrice: 11.0,
      savings: 0,
      image: MENU_ITEMS.Burgers[0].image,
      quantity: 1,
    },
  ]);
  const [fulfillment, setFulfillment] = useState('pickup');
  const [selectedKitchenId, setSelectedKitchenId] = useState(LOCATIONS[0].id);
  const [pickupSlot, setPickupSlot] = useState('ASAP · 6 min');

  const addItem = (item) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === item.cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === item.cartKey
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const addBurgerTray = (burger, shakeName = 'Vanilla shake') => {
    const trayPrice = burger.price + TRAY_ASSETS.addOnPrice;
    addItem({
      cartKey: `tray:${burger.id}:${shakeName}`,
      id: `tray-${burger.id}`,
      category: 'Trays',
      name: `${burger.name} TRAY`,
      subtitle: `Fries + ${shakeName}`,
      unitPrice: trayPrice,
      savings: 2.5,
      image: burger.image,
    });
  };

  const updateQuantity = (cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const count = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce(
      (sum, entry) => sum + entry.unitPrice * entry.quantity,
      0
    );
    const savings = items.reduce(
      (sum, entry) => sum + (entry.savings || 0) * entry.quantity,
      0
    );
    const deliveryFee =
      fulfillment === 'delivery' && subtotal > 0 && subtotal < 25 ? 2.0 : 0;
    const total = subtotal + deliveryFee;
    return { count, subtotal, savings, deliveryFee, total };
  }, [items, fulfillment]);

  const selectedKitchen =
    LOCATIONS.find((loc) => loc.id === selectedKitchenId) || LOCATIONS[0];

  return (
    <CartContext.Provider
      value={{
        items,
        fulfillment,
        setFulfillment,
        selectedKitchenId,
        setSelectedKitchenId,
        selectedKitchen,
        pickupSlot,
        setPickupSlot,
        addItem,
        addBurgerTray,
        updateQuantity,
        clearCart,
        totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
