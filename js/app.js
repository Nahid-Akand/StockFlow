
document.addEventListener("DOMContentLoaded", () => {
  Storage.initialize();

  initializeTheme();
  renderDashboard();

  if (window.lucide) {
    lucide.createIcons();
  }
});

// Theme management
function initializeTheme() {
  const savedTheme = localStorage.getItem("stockflow_theme") || "light";

  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeToggle = document.getElementById("themeToggle");

  if (!themeToggle) return;

  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("stockflow_theme", newTheme);

    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#themeToggle i");

  if (!icon) return;

  icon.setAttribute(
    "data-lucide",
    theme === "dark" ? "sun" : "moon"
  );

  if (window.lucide) {
    lucide.createIcons();
  }
}

// Safely escape dynamic text before inserting HTML.
function escapeDashboardText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}


// Update dashboard statistic values
function setDashboardValue(id, value) {
  const element = document.getElementById(id);

  if (!element) return;

  element.textContent = value;
}



// Dashboard statistics and sections
function renderDashboard() {
  const products = Storage.getProducts();
  const orders = Storage.getOrders();


console.log("Products:", products);
console.log("Orders:", orders);
console.log("Recent Orders element:", document.getElementById("recentOrders"));
console.log("Top Products element:", document.getElementById("topProducts"));


  const totalProducts = products.length;
  const totalOrders = orders.length;

  const totalRevenue = orders
    .filter(order => order.status === "Completed")
    .reduce((total, order) => total + (Number(order.totalAmount) || 0), 0);

  const lowStockProducts = products.filter(
    product =>
      Number(product.stock) > 0 &&
      Number(product.stock) <= Number(product.lowStockThreshold)
  );

  setDashboardValue("totalProducts", totalProducts);
  setDashboardValue("totalOrders", totalOrders);
  setDashboardValue(
    "totalRevenue",
    Utils.formatCurrency(totalRevenue)
  );
  setDashboardValue("lowStock", lowStockProducts.length);

  renderRecentOrders(orders);
  renderTopProducts(orders, products);
}

// Recent Orders
function renderRecentOrders(orders) {
  const container = document.getElementById("recentOrders");

  if (!container) return;

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (!recentOrders.length) {
    container.innerHTML = `
      <p class="empty-state">No orders have been placed yet.</p>
    `;
    return;
  }

  const statusClasses = {
    Pending: "warning",
    Processing: "info",
    Completed: "success",
    Cancelled: "danger",
  };

  container.innerHTML = recentOrders.map(order => {
    const statusClass = statusClasses[order.status] || "secondary";

    const orderDate = order.createdAt
      ? Utils.formatDate(order.createdAt)
      : "Date unavailable";

    return `
      <div class="dashboard-list-item">
        <div class="dashboard-item-info">
          <strong>${escapeDashboardText(order.customerName || "Unknown customer")}</strong>
          <span>
            ${escapeDashboardText(order.id)} · ${orderDate}
          </span>
        </div>

        <div class="dashboard-item-right">
          <strong>${Utils.formatCurrency(Number(order.totalAmount) || 0)}</strong>
          <span class="status-badge ${statusClass}">
            ${escapeDashboardText(order.status || "Unknown")}
          </span>
        </div>
      </div>
    `;
  }).join("");
}

// Top Selling Products

function renderTopProducts(orders, products) {
  const container = document.getElementById("topProducts");

  if (!container) return;

  const productSales = {};

  // Count all non-cancelled orders
  orders
    .filter(order => order.status !== "Cancelled")
    .forEach(order => {
      (order.items || []).forEach(item => {
        const productId = item.productId;
        const quantity = Number(item.quantity) || 0;

        if (!productId || quantity <= 0) return;

        productSales[productId] =
          (productSales[productId] || 0) + quantity;
      });
    });

  const topProducts = Object.entries(productSales)
    .map(([productId, quantity]) => {
      const product = products.find(
        item => item.id === productId
      );

      if (!product) return null;

      return {
        name: product.name,
        sku: product.sku,
        quantity
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  if (!topProducts.length) {
    container.innerHTML = `
      <p class="empty-state">No product sales yet.</p>
    `;
    return;
  }

  container.innerHTML = topProducts.map((product, index) => `
    <div class="dashboard-list-item">
      <div class="dashboard-product-info">
        <span class="dashboard-product-rank">${index + 1}</span>

        <div class="dashboard-item-info">
          <strong>${escapeDashboardText(product.name)}</strong>
          <span>SKU: ${escapeDashboardText(product.sku || "N/A")}</span>
        </div>
      </div>

      <strong class="dashboard-sales-count">
        ${product.quantity} sold
      </strong>
    </div>
  `).join("");
}
