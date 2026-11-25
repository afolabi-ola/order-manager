export const initialOrders = [
  {
    id: "ORD-1048",
    customer: "Amara Okafor",
    email: "amara.okafor@example.com",
    date: "Nov 24, 2026",
    status: "pending",
    paymentStatus: "unpaid",
    paymentMethod: "Bank transfer",
    items: [
      { id: 1, name: "Classic Linen Shirt", quantity: 2, price: 18500 },
      { id: 2, name: "Everyday Tote Bag", quantity: 1, price: 9500 },
    ],
  },
  {
    id: "ORD-1047",
    customer: "Daniel Adeyemi",
    email: "daniel.adeyemi@example.com",
    date: "Nov 23, 2026",
    status: "processing",
    paymentStatus: "paid",
    paymentMethod: "Card",
    items: [
      { id: 1, name: "Minimal Leather Wallet", quantity: 1, price: 22000 },
      { id: 2, name: "Classic Leather Belt", quantity: 1, price: 16000 },
    ],
  },
  {
    id: "ORD-1046",
    customer: "Zainab Bello",
    email: "zainab.bello@example.com",
    date: "Nov 23, 2026",
    status: "completed",
    paymentStatus: "paid",
    paymentMethod: "Bank transfer",
    items: [
      { id: 1, name: "Everyday Tote Bag", quantity: 2, price: 9500 },
    ],
  },
  {
    id: "ORD-1045",
    customer: "Tunde Bakare",
    email: "tunde.bakare@example.com",
    date: "Nov 22, 2026",
    status: "cancelled",
    paymentStatus: "unpaid",
    paymentMethod: "Cash on delivery",
    items: [
      { id: 1, name: "Classic Linen Shirt", quantity: 1, price: 18500 },
    ],
  },
  {
    id: "ORD-1044",
    customer: "Ifeoma Nwosu",
    email: "ifeoma.nwosu@example.com",
    date: "Nov 21, 2026",
    status: "pending",
    paymentStatus: "unpaid",
    paymentMethod: "Card",
    items: [
      { id: 1, name: "Minimal Leather Wallet", quantity: 1, price: 22000 },
      { id: 2, name: "Everyday Tote Bag", quantity: 1, price: 9500 },
      { id: 3, name: "Classic Leather Belt", quantity: 1, price: 16000 },
    ],
  },
  {
    id: "ORD-1043",
    customer: "Emeka Obi",
    email: "emeka.obi@example.com",
    date: "Nov 20, 2026",
    status: "processing",
    paymentStatus: "paid",
    paymentMethod: "Card",
    items: [
      { id: 1, name: "Classic Linen Shirt", quantity: 1, price: 18500 },
    ],
  },
];

export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export const getOrderTotal = (order) =>
  order.items.reduce((total, item) => total + item.price * item.quantity, 0);
