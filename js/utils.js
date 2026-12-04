
const Utils = {
  generateId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 7)}`;
  },

  formatCurrency(amount) {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 0,
    }).format(amount);
  },

  formatDate(date) {
    return new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  },

  getStockStatus(product) {
    if (product.stock === 0) {
      return "Out of Stock";
    }

    if (product.stock <= product.lowStockThreshold) {
      return "Low Stock";
    }

    return "In Stock";
  },

  showMessage(message, type = "success") {
    alert(`${type.toUpperCase()}: ${message}`);
  },
};
