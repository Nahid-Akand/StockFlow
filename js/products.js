
document.addEventListener("DOMContentLoaded", () => {
  Storage.initialize();

  renderProducts();

  document.getElementById("addProductBtn")
    .addEventListener("click", openAddModal);
      document.getElementById("importProductsCSV")
    .addEventListener("click", () => {
      document.getElementById("productCSVFile").click();
    });

  document.getElementById("productCSVFile")
    .addEventListener("change", handleProductsCSVImport);

  document.getElementById("closeModal")
    .addEventListener("click", closeProductModal);

  document.getElementById("cancelModal")
    .addEventListener("click", closeProductModal);

  document.getElementById("productForm")
    .addEventListener("submit", handleProductSubmit);

  document.getElementById("productSearch")
    .addEventListener("input", renderProducts);

  document.getElementById("categoryFilter")
    .addEventListener("change", renderProducts);

  document.getElementById("sortProducts")
    .addEventListener("change", renderProducts);

  // Close modal when clicking outside
  document.getElementById("productModal")
    .addEventListener("click", (event) => {
      if (event.target.id === "productModal") {
        closeProductModal();
      }
    });
});


// HTML escaping for safe product display
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


// Render products
function renderProducts() {
  const products = Storage.getProducts();

  const search = document.getElementById("productSearch")
    .value.toLowerCase().trim();

  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortProducts").value;

  let filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.sku.toLowerCase().includes(search);

    const matchesCategory =
      !category || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  switch (sort) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;

    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;

    case "stock-low":
      filteredProducts.sort((a, b) => a.stock - b.stock);
      break;

    case "stock-high":
      filteredProducts.sort((a, b) => b.stock - a.stock);
      break;

    case "newest":
    default:
      filteredProducts.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
  }

  // Summary statistics
  document.getElementById("productCount").textContent =
    products.length;

  document.getElementById("productLowStock").textContent =
    products.filter(p => p.stock > 0 &&
      p.stock <= p.lowStockThreshold).length;

  document.getElementById("productOutOfStock").textContent =
    products.filter(p => p.stock === 0).length;

  document.getElementById("productResultCount").textContent =
    `Showing ${filteredProducts.length} of ${products.length} products`;

  const tbody = document.getElementById("productTableBody");

  if (filteredProducts.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">
          No products found. Try another search.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filteredProducts.map(product => {
    const status = Utils.getStockStatus(product);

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
              ${escapeHTML(product.name.charAt(0).toUpperCase())}
            </div>
            <strong>${escapeHTML(product.name)}</strong>
          </div>
        </td>

        <td>${escapeHTML(product.sku)}</td>

        <td>${escapeHTML(product.category)}</td>

        <td>${Utils.formatCurrency(product.price)}</td>

        <td>${product.stock}</td>

        <td>
          <span class="status-badge ${statusClass}">
            ${status}
          </span>
        </td>

        <td>
          <div class="action-buttons">

            <button class="action-btn edit-btn"
              data-action="edit" data-id="${escapeHTML(product.id)}"
              aria-label="Edit ${escapeHTML(product.name)}"
              title="Edit">
              <i data-lucide="pencil"></i>
            </button>

            <button class="action-btn delete-btn"
              data-action="delete" data-id="${escapeHTML(product.id)}"
              aria-label="Delete ${escapeHTML(product.name)}"
              title="Delete">
              <i data-lucide="trash-2"></i>
            </button>

          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Event delegation for edit and delete
  if (window.lucide) {
    lucide.createIcons();
  }
}


// Open add product modal
function openAddModal() {
  document.getElementById("productForm").reset();
  document.getElementById("productId").value = "";

  document.getElementById("modalTitle").textContent =
    "Add New Product";

  document.getElementById("saveProductBtn").textContent =
    "Save Product";

  document.getElementById("productModal").classList.add("show");
}


// Close modal
function closeProductModal() {
  document.getElementById("productModal").classList.remove("show");
}


// Handle add and edit
function handleProductSubmit(event) {
  event.preventDefault();

  const id = document.getElementById("productId").value;

  const name = document.getElementById("productName")
    .value.trim();

  const sku = document.getElementById("productSku")
    .value.trim().toUpperCase();

  const category = document.getElementById("productCategory").value;

  const price = Number(
    document.getElementById("productPrice").value
  );

  const stock = Number(
    document.getElementById("productStock").value
  );

  const lowStockThreshold = Number(
    document.getElementById("productThreshold").value
  );

  // Validation
  if (!name || !sku || !category) {
    Utils.showMessage("Please complete all required fields.", "error");
    return;
  }

  if (!Number.isFinite(price) || price <= 0) {
    Utils.showMessage("Price must be greater than zero.", "error");
    return;
  }

  if (!Number.isSafeInteger(stock) || stock < 0) {
    Utils.showMessage("Stock must be a non-negative whole number.", "error");
    return;
  }

  if (!Number.isSafeInteger(lowStockThreshold) ||
      lowStockThreshold < 0) {
    Utils.showMessage("Threshold must be a non-negative whole number.", "error");
    return;
  }

  const products = Storage.getProducts();

  // Unique SKU validation
  const duplicateSku = products.some(product =>
    product.sku.toLowerCase() === sku.toLowerCase() &&
    product.id !== id
  );

  if (duplicateSku) {
    Utils.showMessage("This SKU already exists.", "error");
    return;
  }

  if (id) {
    updateProduct(products, id, {
      name,
      sku,
      category,
      price,
      stock,
      lowStockThreshold
    });
  } else {
    addProduct(products, {
      name,
      sku,
      category,
      price,
      stock,
      lowStockThreshold
    });
  }
}


// Add product
function addProduct(products, productData) {
  const newProduct = {
    id: Utils.generateId("P"),
    ...productData,
    createdAt: new Date().toISOString()
  };

  const updatedProducts = [...products, newProduct];

  if (!Storage.saveProducts(updatedProducts)) {
    Utils.showMessage("Unable to save product.", "error");
    return;
  }

  recordProductActivity(
    `Created product: ${newProduct.name}`
  );

  closeProductModal();
  renderProducts();

  Utils.showMessage("Product added successfully!");
}


// Update product
function updateProduct(products, id, productData) {
  const existingProduct = products.find(p => p.id === id);

  if (!existingProduct) {
    Utils.showMessage("Product not found.", "error");
    return;
  }

  // Stock changes must go through Inventory Management.
  if (productData.stock !== existingProduct.stock) {
    Utils.showMessage(
      "Please use Inventory Management to change stock.",
      "error"
    );
    return;
  }

  const updatedProducts = products.map(product =>
    product.id === id
      ? { ...product, ...productData }
      : product
  );

  if (!Storage.saveProducts(updatedProducts)) {
    Utils.showMessage("Unable to update product.", "error");
    return;
  }

  recordProductActivity(
    `Updated product: ${productData.name}`
  );

  closeProductModal();
  renderProducts();

  Utils.showMessage("Product updated successfully!");
}


// Edit and delete event delegation
document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "edit") {
    editProduct(id);
  }

  if (action === "delete") {
    deleteProduct(id);
  }
});


// Edit product
function editProduct(id) {
  const product = Storage.getProducts()
    .find(p => p.id === id);

  if (!product) return;

  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productSku").value = product.sku;
  document.getElementById("productCategory").value = product.category;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productStock").value = product.stock;
  document.getElementById("productThreshold").value =
    product.lowStockThreshold;

  document.getElementById("modalTitle").textContent =
    "Edit Product";

  document.getElementById("saveProductBtn").textContent =
    "Update Product";

  document.getElementById("productModal").classList.add("show");
}


// Delete product
function deleteProduct(id) {
  const products = Storage.getProducts();

  const product = products.find(p => p.id === id);

  if (!product) return;

  // Protect products referenced by existing orders.
  const isUsedInOrders = Storage.getOrders().some(order =>
    order.items.some(item => item.productId === id)
  );

  if (isUsedInOrders) {
    Utils.showMessage(
      "This product is linked to an order and cannot be deleted.",
      "error"
    );
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to delete "${product.name}"?`
  );

  if (!confirmed) return;

  const updatedProducts = products.filter(p => p.id !== id);

  if (!Storage.saveProducts(updatedProducts)) {
    Utils.showMessage("Unable to delete product.", "error");
    return;
  }

  recordProductActivity(
    `Deleted product: ${product.name}`
  );

  renderProducts();

  Utils.showMessage("Product deleted successfully!");
}


// Record activity
function recordProductActivity(description) {
  const activities = Storage.getActivities();

  activities.unshift({
    id: Utils.generateId("ACT"),
    description,
    timestamp: new Date().toISOString()
  });

  if (!Storage.saveActivities(activities)) {
    console.error("Unable to save activity log.");
  }
}


// Import products from CSV


async function handleProductsCSVImport(event) {
  const file = event.target.files[0];

  if (!file) return;

  try {
    // Validate file extension
    if (!file.name.toLowerCase().endsWith(".csv")) {
      Utils.showMessage(
        "Please select a valid CSV file.",
        "error"
      );
      return;
    }

    Utils.showMessage("Reading CSV file...", "info");

    const csvText = await file.text();

    if (!csvText.trim()) {
      Utils.showMessage("The CSV file is empty.", "error");
      return;
    }

    const rows = parseCSV(csvText);

    if (rows.length < 2) {
      Utils.showMessage(
        "No product data found in the CSV.",
        "error"
      );
      return;
    }

    const normalizeHeader = value =>
      value
        .replace(/^\uFEFF/, "")
        .trim()
        .toLowerCase()
        .replace(/[\s_-]/g, "");

    const headers = rows[0].map(normalizeHeader);

    const requiredHeaders = [
      "name",
      "sku",
      "category",
      "price",
      "stock",
      "lowstockthreshold"
    ];

    const missingHeaders = requiredHeaders.filter(
      header => !headers.includes(header)
    );

    if (missingHeaders.length > 0) {
      Utils.showMessage(
        `Missing CSV columns: ${missingHeaders.join(", ")}`,
        "error"
      );
      return;
    }

    const columnIndex = {};

    headers.forEach((header, index) => {
      columnIndex[header] = index;
    });

    const products = Storage.getProducts();

    const existingSKUs = new Set(
      products.map(product => product.sku.toUpperCase())
    );

    const importedProducts = [];
    const importedSKUs = new Set();

    let skipped = 0;

    rows.slice(1).forEach(row => {
      if (row.every(value => !value.trim())) return;

      const name = row[columnIndex.name]?.trim();
      const sku = row[columnIndex.sku]?.trim().toUpperCase();
      const category = row[columnIndex.category]?.trim();
      const price = Number(row[columnIndex.price]);
      const stock = Number(row[columnIndex.stock]);

      const lowStockThreshold =
        Number(row[columnIndex.lowstockthreshold]);

      const validProduct =
        name &&
        sku &&
        category &&
        Number.isFinite(price) &&
        price > 0 &&
        Number.isSafeInteger(stock) &&
        stock >= 0 &&
        Number.isSafeInteger(lowStockThreshold) &&
        lowStockThreshold >= 0;

      if (!validProduct) {
        skipped++;
        return;
      }

      if (existingSKUs.has(sku) || importedSKUs.has(sku)) {
        skipped++;
        return;
      }

      importedSKUs.add(sku);

      importedProducts.push({
        id: Utils.generateId("P"),
        name,
        sku,
        category,
        price,
        stock,
        lowStockThreshold,
        createdAt: new Date().toISOString()
      });
    });

    if (importedProducts.length === 0) {
      Utils.showMessage(
        "No valid new products to import. Check your CSV data.",
        skipped > 0 ? "warning" : "error"
      );
      return;
    }

    const updatedProducts = [
      ...products,
      ...importedProducts
    ];

    if (!Storage.saveProducts(updatedProducts)) {
      Utils.showMessage(
        "Unable to save imported products.",
        "error"
      );
      return;
    }

    recordProductActivity(
      `Imported ${importedProducts.length} products from CSV`
    );

    renderProducts();

    Utils.showMessage(
      `${importedProducts.length} products imported successfully.`,
      "success"
    );

    if (skipped > 0) {
      Utils.showMessage(
        `${skipped} rows were skipped because of invalid data or duplicate SKUs.`,
        "warning"
      );
    }

  } catch (error) {
    console.error("CSV import error:", error);

    Utils.showMessage(
      "Unable to read the CSV file. Please check its format.",
      "error"
    );
  } finally {
    event.target.value = "";
  }
}


// Parse CSV while supporting quoted values and commas

function parseCSV(text) {
  // Remove UTF-8 BOM and empty lines at the beginning/end
  text = text.replace(/^\uFEFF/, "").trim();

  // Detect comma, semicolon, or tab delimiter
  const firstLine = text.split(/\r?\n/)[0];

  const delimiters = [",", ";", "\t"];

  const delimiter = delimiters.reduce((best, current) =>
    firstLine.split(current).length >
    firstLine.split(best).length
      ? current
      : best
  );

  const rows = [];
  let row = [];
  let value = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' && insideQuotes && nextChar === '"') {
      value += '"';
      i++;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === delimiter && !insideQuotes) {
      row.push(value.trim());
      value = "";
    } else if (
      (char === "\n" || char === "\r") &&
      !insideQuotes
    ) {
      if (char === "\r" && nextChar === "\n") i++;

      row.push(value.trim());
      rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  if (value.length > 0 || row.length > 0) {
    row.push(value.trim());
    rows.push(row);
  }

  return rows;
}
