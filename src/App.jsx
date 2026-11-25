import { useReducer, useState } from 'react';
import DashboardStats from './components/DashboardStats';
import OrderList from './components/OrderList';
import OrderDetails from './components/OrderDetails';
import CreateOrderModal from './components/CreateOrderModal';
import { initialOrders } from './data/orders';
import toast, { Toaster } from 'react-hot-toast';

const initialState = {
  orders: initialOrders,
  selectedOrderId: initialOrders[0]?.id,
  error: null,
};

function reducer(state, action) {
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

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { orders, selectedOrderId, error } = state;

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  function handleCreateOrder(newOrder) {
    dispatch({ type: 'CREATE_ORDER', payload: newOrder });
    setIsCreateModalOpen(false);
  }

  const handleSelectOrder = (orderId) => {
    console.log({ orderId });
    dispatch({ type: 'SELECT_ORDER', payload: orderId });
  };

  const handleProcessOrder = (orderId) => {
    console.log({ orderId });
    dispatch({ type: 'PROCESS_ORDER', payload: orderId });
  };

  const handleCancelOrder = (orderId) => {
    console.log({ orderId });
    dispatch({ type: 'CANCEL_ORDER', payload: orderId });
  };

  const handleCompleteOrder = (orderId) => {
    console.log({ orderId });
    dispatch({ type: 'COMPLETE_ORDER', payload: orderId });
  };

  const handleMarkAsPaid = (orderId) => {
    console.log({ orderId });
    dispatch({ type: 'MARK_AS_PAID', payload: orderId });
  };

  if (error) {
    toast.error(error);
  }

  return (
    <>
      <Toaster position='top-right' />
      <main className='app-shell'>
        <aside className='sidebar'>
          <div className='brand'>
            <span className='brand-mark'>O</span>
            <span>Orderly</span>
          </div>

          <div className='workspace-label'>WORKSPACE</div>
          <nav className='side-nav' aria-label='Main navigation'>
            <a className='nav-link active' href='#orders'>
              <span>▦</span> Orders
            </a>
            <a
              className='nav-link muted'
              href='#products'
              onClick={(event) => event.preventDefault()}
            >
              <span>◇</span> Products
            </a>
            <a
              className='nav-link muted'
              href='#customers'
              onClick={(event) => event.preventDefault()}
            >
              <span>♙</span> Customers
            </a>
          </nav>

          <div className='sidebar-bottom'>
            <div className='profile-avatar'>AD</div>
            <div className='profile-copy'>
              <strong>Admin Demo</strong>
              <span>Store administrator</span>
            </div>
            <span className='profile-menu'>···</span>
          </div>
        </aside>

        <div className='main-content'>
          <header className='topbar'>
            <div className='breadcrumb'>
              Workspace <span>/</span> Orders
            </div>
            <div className='topbar-right'>
              <span className='demo-label'>
                <span /> Demo data
              </span>
              <div className='topbar-avatar'>AD</div>
            </div>
          </header>

          <div className='page-content' id='orders'>
            <section className='page-intro'>
              <div>
                <p className='eyebrow'>OVERVIEW</p>
                <h1>Orders</h1>
                <p className='page-description'>
                  Manage and keep track of your customer orders.
                </p>
              </div>
              <button
                className='create-order-button'
                type='button'
                onClick={() => setIsCreateModalOpen(true)}
              >
                <span>＋</span> Create order
              </button>
            </section>

            <DashboardStats orders={orders} />

            <div className='content-grid'>
              <OrderList
                orders={orders}
                selectedOrderId={selectedOrderId}
                onSelectOrder={handleSelectOrder}
              />
              <OrderDetails
                order={selectedOrder}
                onProcessOrder={handleProcessOrder}
                onCancelOrder={handleCancelOrder}
                onCompleteOrder={handleCompleteOrder}
                onMarkAsPaid={handleMarkAsPaid}
              />
            </div>

            <footer className='page-footer'>
              <span>Orderly dashboard · Learning project</span>
              <span>Sample data only</span>
            </footer>
          </div>
        </div>

        {isCreateModalOpen && (
          <CreateOrderModal
            onClose={() => setIsCreateModalOpen(false)}
            onCreateOrder={handleCreateOrder}
            nextOrderNumber={1049 + orders.length - initialOrders.length}
          />
        )}
      </main>
    </>
  );
}

export default App;
