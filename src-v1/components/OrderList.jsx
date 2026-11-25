import StatusBadge from "./StatusBadge";
import { formatCurrency, getOrderTotal } from "../data/orders";

function OrderList({ orders, selectedOrderId, onSelectOrder }) {
  return (
    <section className="panel orders-panel">
      <div className="panel-heading">
        <div>
          <h2>Recent orders</h2>
          <p>Select an order to view its details.</p>
        </div>
        <span className="order-count">{orders.length} orders</span>
      </div>

      <div className="order-list">
        {orders.map((order) => (
          <button
            className={`order-row ${selectedOrderId === order.id ? "selected" : ""}`}
            key={order.id}
            onClick={() => onSelectOrder(order.id)}
            type="button"
          >
            <span className="order-avatar">{order.customer.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
            <span className="order-main">
              <span className="order-customer">{order.customer}</span>
              <span className="order-meta">{order.id} · {order.date}</span>
            </span>
            <span className="order-amount">{formatCurrency(getOrderTotal(order))}</span>
            <StatusBadge status={order.status} />
            <span className="row-chevron">›</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default OrderList;
