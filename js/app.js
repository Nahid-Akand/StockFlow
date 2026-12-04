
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

// Dashboard statistics
function renderDashboard() {
  const products = Storage.getProducts();
  const orders = Storage.getOrders();

  const totalProducts = products.length;
  const totalOrders = orders.length;

  const totalRevenue = orders
    .filter(order => order.status === "Completed")
    .reduce((total, order) => total + order.totalAmount, 0);

  const lowStockProducts = products.filter(
    product => product.stock > 0 &&
      product.stock <= product.lowStockThreshold
  );

  setDashboardValue("totalProducts", totalProducts);
  setDashboardValue("totalOrders", totalOrders);
  setDashboardValue(
    "totalRevenue",
    Utils.formatCurrency(totalRevenue)
  );
  setDashboardValue("lowStock", lowStockProducts.length);
}

function setDashboardValue(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}
