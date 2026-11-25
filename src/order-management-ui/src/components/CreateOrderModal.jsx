import { useState } from "react";
import { formatCurrency } from "../data/orders";

const products = [
  { id: "linen-shirt", name: "Classic Linen Shirt", price: 18500 },
  { id: "tote-bag", name: "Everyday Tote Bag", price: 9500 },
  { id: "wallet", name: "Minimal Leather Wallet", price: 22000 },
  { id: "belt", name: "Classic Leather Belt", price: 16000 },
];

function CreateOrderModal({ onClose, onCreateOrder, nextOrderNumber }) {
  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [productId, setProductId] = useState(products[0].id);
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("Card");

  const selectedProduct = products.find((product) => product.id === productId);
  const total = selectedProduct.price * Number(quantity || 0);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedCustomer = customer.trim();
    const trimmedEmail = email.trim();

    if (!trimmedCustomer || !trimmedEmail || Number(quantity) < 1) return;

    const newOrder = {
      id: `ORD-${nextOrderNumber}`,
      customer: trimmedCustomer,
      email: trimmedEmail,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "pending",
      paymentStatus: "unpaid",
      paymentMethod,
      items: [
        {
          id: 1,
          name: selectedProduct.name,
          quantity: Number(quantity),
          price: selectedProduct.price,
        },
      ],
    };

    onCreateOrder(newOrder);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="create-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-order-title"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">NEW ORDER</p>
            <h2 id="create-order-title">Create an order</h2>
            <p>Add customer and item details to create a new order.</p>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="customer-name">Customer name</label>
            <input
              id="customer-name"
              value={customer}
              onChange={(event) => setCustomer(event.target.value)}
              placeholder="e.g. Ada Okonkwo"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="customer-email">Email address</label>
            <input
              id="customer-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="customer@example.com"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="order-product">Product</label>
              <select
                id="order-product"
                value={productId}
                onChange={(event) => setProductId(event.target.value)}
              >
                {products.map((product) => (
                  <option value={product.id} key={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field quantity-field">
              <label htmlFor="order-quantity">Quantity</label>
              <input
                id="order-quantity"
                type="number"
                min="1"
                max="20"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="payment-method">Payment method</label>
            <select
              id="payment-method"
              value={paymentMethod}
              onChange={(event) => setPaymentMethod(event.target.value)}
            >
              <option>Card</option>
              <option>Bank transfer</option>
              <option>Cash on delivery</option>
            </select>
          </div>

          <div className="order-total-preview">
            <span>Order total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <div className="modal-actions">
            <button className="modal-cancel" type="button" onClick={onClose}>Cancel</button>
            <button className="modal-submit" type="submit">Create order</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default CreateOrderModal;
