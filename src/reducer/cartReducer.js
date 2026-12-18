export const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      // TASK: Check if action.payload already exists in state.cart.
      // If yes: map through cart, find that item, and increase its quantity by 1.
      // If no: add the new item to the cart array with quantity: 1.
      // REMEMBER: NEVER mutate state directly. Use spread/map/filter.
      // Return: { ...state, cart: newCartArray }
      let updatedCart;
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        updatedCart = state.cart.map((item) => {
          if (item.id === action.payload.id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      } else {
        updatedCart = [...state.cart, { ...action.payload, quantity: 1 }];
      }
      return { ...state, cart: updatedCart };
    }

    case 'INCREASE': {
      // TASK: Find the item with action.payload (productId).
      // Increase its quantity by 1.
      // Return new state.
      let updatedCart;
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        updatedCart = state.cart.map((item) => {
          if (item.id === existingItem.id) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          } else {
            return item;
          }
        });
      }
      return { ...state, cart: updatedCart };
    }

    case 'DECREASE': {
      // TASK: Find the item. Decrease quantity by 1.
      // IMPORTANT: If quantity becomes 0, should you keep it or remove it?
      // (For now, keep it at 1. Do not let it go below 1).
      let updatedCart;
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        updatedCart = state.cart.map((item) => {
          if (item.id === existingItem.id && existingItem.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          } else {
            return item;
          }
        });
      }
      return { ...state, cart: updatedCart };
    }

    case 'REMOVE_ITEM': {
      // TASK: Filter out the item with the matching productId entirely.
      // Return new state.
      let updatedCart = state.cart.filter(
        (item) => item.id !== action.payload.id
      );
      return { ...state, cart: updatedCart };
    }

    case 'TOGGLE_DISCOUNT': {
      // TASK: Just flip the boolean. state.discountActive = !state.discountActive
      let updatedState = { ...state, discountActive: !state.discountActive };
      return updatedState;
    }

    case 'CLEAR_CART': {
      return { cart: [], discountActive: false };
    }

    default:
      return state;
  }
};
