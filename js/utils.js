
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
    const allowedTypes = ["success", "error", "warning", "info"];

    if (!allowedTypes.includes(type)) {
      type = "info";
    }

    let container = document.getElementById("toastContainer");

    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      container.setAttribute("aria-atomic", "false");
      document.body.appendChild(container);
    }

    const icons = {
      success: "check-circle",
      error: "alert-circle",
      warning: "alert-triangle",
      info: "info",
    };

    const titles = {
      success: "Success",
      error: "Error",
      warning: "Warning",
      info: "Information",
    };

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", icons[type]);
    icon.className = "toast-icon";

    const content = document.createElement("div");
    content.className = "toast-content";

    const title = document.createElement("strong");
    title.textContent = titles[type];

    const description = document.createElement("p");
    description.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.className = "toast-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close notification");

    const closeIcon = document.createElement("i");
    closeIcon.setAttribute("data-lucide", "x");

    closeButton.appendChild(closeIcon);
    content.append(title, description);
    toast.append(icon, content, closeButton);
    container.appendChild(toast);

    if (window.lucide) {
      lucide.createIcons();
    }

    let timeout;

    const removeToast = () => {
      clearTimeout(timeout);

      toast.classList.add("toast-removing");

      toast.addEventListener("transitionend", () => {
        toast.remove();
      }, { once: true });

      // Fallback if the transition event does not fire.
      setTimeout(() => toast.remove(), 400);
    };

    closeButton.addEventListener("click", removeToast);

    timeout = setTimeout(removeToast, 3500);
  },
};
