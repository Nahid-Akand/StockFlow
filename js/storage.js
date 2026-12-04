
const STORAGE_KEYS = {
  PRODUCTS: "stockflow_products",
  ORDERS: "stockflow_orders",
  ACTIVITIES: "stockflow_activities",
  STOCK_HISTORY: "stockflow_stock_history",
};

// Initial demo products
const initialProducts = [
  {
    id: "P001",
    name: "Wireless Mouse",
    sku: "ELEC-001",
    category: "Electronics",
    price: 850,
    stock: 45,
    lowStockThreshold: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: "P002",
    name: "Mechanical Keyboard",
    sku: "ELEC-002",
    category: "Electronics",
    price: 2500,
    stock: 8,
    lowStockThreshold: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: "P003",
    name: "Office Chair",
    sku: "FURN-001",
    category: "Furniture",
    price: 5500,
    stock: 15,
    lowStockThreshold: 5,
    createdAt: new Date().toISOString(),
  },
  {
    id: "P004",
    name: "USB-C Cable",
    sku: "ELEC-003",
    category: "Electronics",
    price: 350,
    stock: 4,
    lowStockThreshold: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: "P005",
    name: "Notebook",
    sku: "STAT-001",
    category: "Stationery",
    price: 120,
    stock: 100,
    lowStockThreshold: 20,
    createdAt: new Date().toISOString(),
  },
];

// Initial demo orders
const initialOrders = [
  {
    id: "ORD001",
    customerName: "Rahim Ahmed",
    items: [
      { productId: "P001", quantity: 2, price: 850 },
      { productId: "P005", quantity: 3, price: 120 },
    ],
    totalAmount: 2060,
    status: "Completed",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    stockRestored: false,
  },
  {
    id: "ORD002",
    customerName: "Karim Hasan",
    items: [
      { productId: "P003", quantity: 1, price: 5500 },
    ],
    totalAmount: 5500,
    status: "Pending",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    stockRestored: false,
  },
];

// Generic storage functions
const Storage = {
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Storage read error:", error);
      return null;
    }
  },

  set(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Storage write error:", error);
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  initialize() {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      this.set(STORAGE_KEYS.PRODUCTS, initialProducts);
    }

    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      this.set(STORAGE_KEYS.ORDERS, initialOrders);
    }

    if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
      this.set(STORAGE_KEYS.ACTIVITIES, []);
    }

    if (!localStorage.getItem(STORAGE_KEYS.STOCK_HISTORY)) {
      this.set(STORAGE_KEYS.STOCK_HISTORY, []);
    }
  },

  getProducts() {
    return this.get(STORAGE_KEYS.PRODUCTS) || [];
  },

  saveProducts(products) {
    return this.set(STORAGE_KEYS.PRODUCTS, products);
  },

  getOrders() {
    return this.get(STORAGE_KEYS.ORDERS) || [];
  },

  saveOrders(orders) {
    return this.set(STORAGE_KEYS.ORDERS, orders);
  },

  getActivities() {
    return this.get(STORAGE_KEYS.ACTIVITIES) || [];
  },

  saveActivities(activities) {
    return this.set(STORAGE_KEYS.ACTIVITIES, activities);
  },

  getStockHistory() {
    return this.get(STORAGE_KEYS.STOCK_HISTORY) || [];
  },

  saveStockHistory(history) {
    return this.set(STORAGE_KEYS.STOCK_HISTORY, history);
  },
};
