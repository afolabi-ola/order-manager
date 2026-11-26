import { initialOrders } from '../data/orders';

export const initialState = {
  orders: initialOrders,
  selectedOrderId: initialOrders[0]?.id,
  error: null,
};

export function reducer(state, action) {
  state.error = null; // Reset error on every action

  switch (action.type) {
    case 'CREATE_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders],
        selectedOrderId: action.payload.id,
      };

    case 'SELECT_ORDER':
      return { ...state, selectedOrderId: action.payload };

    case 'PROCESS_ORDER': {
      const orderToProcess = state.orders?.find(
        (order) => order.id === action.payload,
      );

      if (!orderToProcess || orderToProcess.status !== 'pending') {
        return { ...state, error: 'Only pending orders can be processed.' };
      }

      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload
            ? { ...order, status: 'processing' }
            : order,
        ),
      };
    }

    case 'CANCEL_ORDER': {
      const orderToCancel = state.orders?.find(
        (order) => order.id === action.payload,
      );

      if (!orderToCancel || orderToCancel.status === 'completed') {
        return { ...state, error: 'Completed orders cannot be cancelled.' };
      }

      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload
            ? { ...order, status: 'cancelled' }
            : order,
        ),
      };
    }

    case 'COMPLETE_ORDER': {
      const orderToComplete = state.orders?.find(
        (order) => order.id === action.payload,
      );

      if (!orderToComplete || orderToComplete.status !== 'processing') {
        return { ...state, error: 'Only processing orders can be completed.' };
      }

      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload
            ? { ...order, status: 'completed' }
            : order,
        ),
      };
    }

    case 'MARK_AS_PAID': {
      const orderToMarkAsPaid = state.orders?.find(
        (order) => order.id === action.payload,
      );

      if (
        !orderToMarkAsPaid ||
        orderToMarkAsPaid.status === 'pending' ||
        orderToMarkAsPaid.status === 'cancelled'
      ) {
        return {
          ...state,
          error: 'Only processing and completed orders can be marked as paid.',
        };
      }

      if (!orderToMarkAsPaid || orderToMarkAsPaid.paymentStatus === 'paid') {
        return { ...state, error: 'Order is already marked as paid.' };
      }

      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload
            ? { ...order, paymentStatus: 'paid' }
            : order,
        ),
      };
    }
    default:
      return state;
  }
}
