
document.addEventListener("DOMContentLoaded", () => {
  Storage.initialize();

  renderInventory();
  renderStockHistory();

  document.getElementById("inventorySearch")
    .addEventListener("input", renderInventory);

  document.getElementById("inventoryStatus")
    .addEventListener("change", renderInventory);

  document.getElementById("stockForm")
    .addEventListener("submit", handleStockAdjustment);

  document.getElementById("thresholdForm")
    .addEventListener("submit", handleThresholdUpdate);

  document.getElementById("closeStockModal")
    .addEventListener("click", closeStockModal);

  document.getElementById("cancelStockModal")
    .addEventListener("click", closeStockModal);

  document.getElementById("closeThresholdModal")
    .addEventListener("click", closeThresholdModal);

  document.getElementById("cancelThresholdModal")
    .addEventListener("click", closeThresholdModal);

  ["stockModal", "thresholdModal"].forEach(id => {
    document.getElementById(id).addEventListener("click", event => {
      if (event.target.id === id) {
        document.getElementById(id).classList.remove("show");
      }
    });
  });
});


// Safe HTML output
function inventoryEscape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


// Inventory status
function getInventoryStatus(product) {
  return Utils.getStockStatus(product);
}


// Render inventory
function renderInventory() {
  const products = Storage.getProducts();

  const search = document.getElementById("inventorySearch")
    .value.toLowerCase().trim();

  const selectedStatus =
    document.getElementById("inventoryStatus").value;

  const lowStock = products.filter(p =>
    p.stock > 0 && p.stock <= p.lowStockThreshold
  );

  const outOfStock = products.filter(p => p.stock === 0);

  const inStock = products.filter(p =>
    p.stock > p.lowStockThreshold
  );

  document.getElementById("inventoryTotal").textContent =
    products.length;

  document.getElementById("inventoryInStock").textContent =
    inStock.length;

  document.getElementById("inventoryLowStock").textContent =
    lowStock.length;

  document.getElementById("inventoryOutStock").textContent =
    outOfStock.length;

  // Low-stock and out-of-stock alerts
  const alerts = document.getElementById("inventoryAlerts");

  const attentionProducts = [...lowStock, ...outOfStock];

  if (attentionProducts.length > 0) {
    alerts.innerHTML = `
      <div class="inventory-alert">
        <i data-lucide="alert-triangle"></i>
        <div>
          <strong>Inventory Attention Required</strong>
          <p>
            ${lowStock.length} low-stock and
            ${outOfStock.length} out-of-stock products
            need attention.
          </p>
        </div>
      </div>
    `;
  } else {
    alerts.innerHTML = "";
  }

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.sku.toLowerCase().includes(search);

    const matchesStatus =
      !selectedStatus ||
      getInventoryStatus(product) === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const tbody = document.getElementById("inventoryTableBody");

  document.getElementById("inventoryResultCount").textContent =
    `Showing ${filtered.length} of ${products.length} products`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-state">
          No inventory records found.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(product => {
    const status = getInventoryStatus(product);

    const statusClass = {
      "In Stock": "status-success",
      "Low Stock": "status-warning",
      "Out of Stock": "status-danger"
    }[status];

    return `
      <tr>
        <td>
          <div class="product-name-cell">
            <div class="product-avatar">
              ${inventoryEscape(product.name.charAt(0).toUpperCase())}
            </div>
            <strong>${inventoryEscape(product.name)}</strong>
          </div>
        </td>

        <td>${inventoryEscape(product.sku)}</td>

        <td>
          <strong>${product.stock}</strong>
        </td>

        <td>${product.lowStockThreshold}</td>

        <td>
          <span class="status-badge ${statusClass}">
            ${status}
          </span>
        </td>

        <td>
          <div class="action-buttons">

            <button
              class="action-btn edit-btn"
              data-inventory-action="adjust"
              data-id="${inventoryEscape(product.id)}"
              title="Adjust Stock"
              aria-label="Adjust stock">
             <i data-lucide="plus"></i>
            </button>

            <button
              class="action-btn threshold-btn"
              data-inventory-action="threshold"
              data-id="${inventoryEscape(product.id)}"
              title="Update Threshold"
              aria-label="Update threshold">
              <i data-lucide="settings-2"></i>
            </button>

          </div>
        </td>
      </tr>
    `;
  }).join("");

  if (window.lucide) {
    lucide.createIcons();
  }
}


// Open stock modal
function openStockModal(id) {
  const product = Storage.getProducts()
    .find(p => p.id === id);

  if (!product) return;

  document.getElementById("stockForm").reset();

  document.getElementById("adjustProductId").value = id;

  document.getElementById("adjustProductName").textContent =
    product.name;

  document.getElementById("currentStock").value = product.stock;

  document.getElementById("stockModal").classList.add("show");
}


// Close stock modal
function closeStockModal() {
  document.getElementById("stockModal").classList.remove("show");
}


// Handle stock adjustment
function handleStockAdjustment(event) {
  event.preventDefault();

  const id = document.getElementById("adjustProductId").value;

  const type = document.getElementById("adjustmentType").value;

  const quantity = Number(
    document.getElementById("adjustQuantity").value
  );

  const reason = document.getElementById("adjustReason").value;

  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    Utils.showMessage(
      "Quantity must be a positive whole number.",
      "error"
    );
    return;
  }

  if (!reason) {
    Utils.showMessage("Please select a reason.", "error");
    return;
  }

  const products = Storage.getProducts();

  const product = products.find(p => p.id === id);

  if (!product) {
    Utils.showMessage("Product not found.", "error");
    return;
  }

  const previousStock = product.stock;

  const newStock = type === "increase"
    ? previousStock + quantity
    : previousStock - quantity;

  if (!Number.isSafeInteger(newStock) || newStock < 0) {
   Utils.showMessage(
  `Cannot decrease stock by ${quantity}. Only ${previousStock} units are available.`,
  "error"
);
    return;
  }

  const actionName = type === "increase" ? "increased" : "decreased";

  const confirmed = confirm(
    `Are you sure you want to ${type} stock by ${quantity} for ${product.name}?`
  );

  if (!confirmed) return;

  // Update product stock
  const updatedProducts = products.map(item =>
    item.id === id
      ? { ...item, stock: newStock }
      : item
  );

  if (!Storage.saveProducts(updatedProducts)) {
    Utils.showMessage("Unable to update stock.", "error");
    return;
  }

  // Save stock history
  const history = Storage.getStockHistory();

  history.unshift({
    id: Utils.generateId("STK"),
    productId: product.id,
    productName: product.name,
    type,
    quantity,
    previousStock,
    newStock,
    reason,
    timestamp: new Date().toISOString()
  });

  const historySaved = Storage.saveStockHistory(history);

  // Save activity log
  const activities = Storage.getActivities();

  activities.unshift({
    id: Utils.generateId("ACT"),
    description:
      `Stock ${actionName} for ${product.name}: ${previousStock} → ${newStock}`,
    timestamp: new Date().toISOString()
  });

  const activitySaved = Storage.saveActivities(activities);

  closeStockModal();

  renderInventory();
  renderStockHistory();

  if (!historySaved || !activitySaved) {
    Utils.showMessage(
      "Stock updated, but history or activity could not be saved. Check browser storage.",
      "error"
    );
    return;
  }

  Utils.showMessage(
  `Stock ${actionName} successfully! ${product.name} stock is now ${newStock}.`,
  "success"
);
}


// Open threshold modal
function openThresholdModal(id) {
  const product = Storage.getProducts()
    .find(p => p.id === id);

  if (!product) return;

document.getElementById("thresholdProductId").value = id;

  document.getElementById("thresholdProductName").textContent =
    product.name;

  document.getElementById("newThreshold").value =
    product.lowStockThreshold;

  document.getElementById("thresholdModal").classList.add("show");
}


// Close threshold modal
function closeThresholdModal() {
  document.getElementById("thresholdModal").classList.remove("show");
}


// Update threshold
function handleThresholdUpdate(event) {
  event.preventDefault();

  const id = document.getElementById("thresholdProductId").value;

  const threshold = Number(
    document.getElementById("newThreshold").value
  );

  if (!Number.isSafeInteger(threshold) || threshold < 0) {
    Utils.showMessage(
      "Threshold must be a non-negative whole number.",
      "error"
    );
    return;
  }

  const products = Storage.getProducts();

  const product = products.find(p => p.id === id);

  if (!product) {
    Utils.showMessage("Product not found.", "error");
    return;
  }

  const previousThreshold = product.lowStockThreshold;

  const updatedProducts = products.map(item =>
    item.id === id
      ? { ...item, lowStockThreshold: threshold }
      : item
  );

  if (!Storage.saveProducts(updatedProducts)) {
    Utils.showMessage("Unable to update threshold.", "error");
    return;
  }

  const activities = Storage.getActivities();

  activities.unshift({
    id: Utils.generateId("ACT"),
    description:
      `Updated low-stock threshold for ${product.name}: ${previousThreshold} → ${threshold}`,
    timestamp: new Date().toISOString()
  });

  const activitySaved = Storage.saveActivities(activities);

  closeThresholdModal();
  renderInventory();

  if (!activitySaved) {
    Utils.showMessage(
      "Threshold updated, but activity log could not be saved.",
      "error"
    );
    return;
  }

  Utils.showMessage(
  `Low-stock threshold for ${product.name} updated to ${threshold}.`,
  "success"
);
}


// Event delegation
document.addEventListener("click", event => {
  const button = event.target.closest("[data-inventory-action]");

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.inventoryAction;

  if (action === "adjust") {
    openStockModal(id);
  }

  if (action === "threshold") {
    openThresholdModal(id);
  }
});


// Render adjustment history
function renderStockHistory() {
  const history = Storage.getStockHistory();

  const tbody = document.getElementById("stockHistoryBody");

  if (history.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">
          No stock adjustments yet.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = history.map(item => `
    <tr>
      <td>${Utils.formatDate(item.timestamp)}</td>

      <td>${inventoryEscape(item.productName)}</td>

      <td>
        <span class="status-badge ${
          item.type === "increase"
            ? "status-success"
            : "status-warning"
        }">
          ${item.type === "increase" ? "Increase" : "Decrease"}
        </span>
      </td>

      <td>${item.quantity}</td>

      <td>${item.previousStock}</td>

      <td>${item.newStock}</td>

      <td>${inventoryEscape(item.reason)}</td>
    </tr>
  `).join("");
}
