import { useState } from 'react';
import DashboardStats from './components/DashboardStats';
import OrderList from './components/OrderList';
import OrderDetails from './components/OrderDetails';
import CreateOrderModal from './components/CreateOrderModal';
import { initialOrders } from './data/orders';

function App() {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState(initialOrders[0]?.id);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  function handleCreateOrder(newOrder) {
    setOrders((currentOrders) => [newOrder, ...currentOrders]);
    setSelectedOrderId(newOrder.id);
    setIsCreateModalOpen(false);
  }

  return (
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
              onSelectOrder={setSelectedOrderId}
            />
            <OrderDetails order={selectedOrder} />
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
  );
}

export default App;
