import { formatCurrency, getOrderTotal } from "../data/orders";

function DashboardStats({ orders }) {
  const stats = [
    {
      label: "Total orders",
      value: orders.length,
      detail: "All orders received",
      icon: "▤",
      tone: "purple",
    },
    {
      label: "Pending",
      value: orders.filter((order) => order.status === "pending").length,
      detail: "Awaiting processing",
      icon: "◷",
      tone: "amber",
    },
    {
      label: "Processing",
      value: orders.filter((order) => order.status === "processing").length,
      detail: "Currently being prepared",
      icon: "↗",
      tone: "blue",
    },
    {
      label: "Completed",
      value: orders.filter((order) => order.status === "completed").length,
      detail: "Successfully fulfilled",
      icon: "✓",
      tone: "green",
    },
  ];

  const revenue = orders
    .filter((order) => order.status === "completed" && order.paymentStatus === "paid")
    .reduce((total, order) => total + getOrderTotal(order), 0);

  return (
    <>
      <div className="stats-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.tone}`}>{stat.icon}</div>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-detail">{stat.detail}</p>
          </article>
        ))}
      </div>
      <div className="revenue-strip">
        <div>
          <span className="revenue-label">Completed paid orders</span>
          <strong>{formatCurrency(revenue)}</strong>
        </div>
        <span className="revenue-caption">Revenue from completed orders</span>
      </div>
    </>
  );
}

export default DashboardStats;
