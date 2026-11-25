import StatusBadge from './StatusBadge';
import { formatCurrency, getOrderTotal } from '../data/orders';

function OrderDetails({
  order,
  onProcessOrder,
  onCancelOrder,
  onCompleteOrder,
  onMarkAsPaid,
}) {
  if (!order) {
    return (
      <section className='panel details-panel empty-details'>
        <p>Select an order to see its details.</p>
      </section>
    );
  }

  return (
    <section className='panel details-panel'>
      <div className='panel-heading details-heading'>
        <div>
          <p className='eyebrow'>ORDER DETAILS</p>
          <h2>{order.id}</h2>
          <p>Placed on {order.date}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className='detail-section'>
        <h3>Customer</h3>
        <div className='customer-info'>
          <span className='customer-avatar'>
            {order.customer
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')}
          </span>
          <div>
            <strong>{order.customer}</strong>
            <span>{order.email}</span>
          </div>
        </div>
      </div>

      <div className='detail-section'>
        <h3>Items ordered</h3>
        <div className='item-list'>
          {order.items.map((item) => (
            <div className='item-row' key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>Qty: {item.quantity}</span>
              </div>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className='detail-section payment-section'>
        <h3>Payment</h3>
        <div className='payment-row'>
          <span>Payment method</span>
          <strong>{order.paymentMethod}</strong>
        </div>
        <div className='payment-row'>
          <span>Payment status</span>
          <StatusBadge status={order.paymentStatus} />
        </div>
        <div className='total-row'>
          <span>Order total</span>
          <strong>{formatCurrency(getOrderTotal(order))}</strong>
        </div>
      </div>

      <div className='actions-preview'>
        <h3>Order actions</h3>

        <div className='action-buttons'>
          {order.status === 'pending' && (
            <button
              className='action-button primary'
              type='button'
              onClick={() => onProcessOrder(order.id)}
            >
              Process order
            </button>
          )}

          {(order.status === 'processing' ||
            (order.status === 'completed' &&
              order.paymentStatus !== 'paid')) && (
            <button
              className='action-button secondary'
              type='button'
              onClick={() => onMarkAsPaid(order.id)}
            >
              Mark as paid
            </button>
          )}

          {order.status === 'processing' && (
            <button
              className='action-button primary'
              onClick={() => onCompleteOrder(order.id)}
            >
              Complete order
            </button>
          )}

          {(order.status === 'pending' || order.status === 'processing') && (
            <button
              className='action-button danger'
              type='button'
              onClick={() => onCancelOrder(order.id)}
            >
              Cancel order
            </button>
          )}

          {(order.status === 'completed' || order.status === 'cancelled') && (
            <p>No futher actions required.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default OrderDetails;
