import { create } from "zustand";
import { persist } from "zustand/middleware";


//Items in the cart
export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  quantity: number;
}

//To define how our zustand store will look like
interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
    //The information willl still remian even if we refresh the page
    //It will be stored in local storage
  persist(
    (set) => ({
        //Start items with an empty array then add items
      items: [],
      addItem: (item) =>
        set((state) => {
            //Check if the item already exists in the cart
          const existing = state.items.find((i) => i.id === item.id);

          if (existing) {
            return {
                //If it exists, just increase the quantity
              items: state.items.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }

          return { items: [...state.items, item] };
        }),

      removeItem: (id) =>
        set((state) => {
          return {
            items: state.items
              .map((item) =>
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item
              )
              .filter((item) => item.quantity > 0),
          };
        }),
      clearCart: () =>
        set(() => {
          return { items: [] };
        }),
    }),
    //Name of the key in local storage
    { name: "cart" }
  )
);