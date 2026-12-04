# StockFlow – Inventory & Order Management System

StockFlow is a responsive, browser-based Inventory and Order Management System built for a fictional e-commerce business. It helps administrators manage products, monitor stock, process customer orders, and track business activities through a dashboard.

## Live Demo

[View StockFlow Live](https://nahid-akand.github.io/StockFlow/)

## Features

### Dashboard
- Overview of total products, orders, revenue, and low-stock products.
- Recent orders.
- Top-selling products based on completed orders.

### Product Management
- Add, edit, and delete products.
- Search and filter products.
- Sort products by price and stock.
- Validate product information and unique SKUs.
- Import and export products using CSV files.

### Inventory Management
- Increase and decrease product stock.
- Set low-stock thresholds.
- Monitor low-stock and out-of-stock products.
- View stock adjustment history.
- Prevent negative stock quantities.

### Order Management
- Create customer orders with multiple products.
- Automatically deduct stock when orders are created.
- Prevent orders when available stock is insufficient.
- Search and filter orders.
- View detailed order information.
- Update order statuses.
- Cancel eligible orders and restore stock.

### Activity Log
- Track product activities.
- Monitor inventory adjustments.
- Record order creation, status changes, and cancellations.

### Additional Features
- Light and dark themes.
- Responsive multipage layout.
- LocalStorage-based data persistence.
- CSV product import and export.

## Screenshots

### Dashboard
![StockFlow Dashboard](screenshots/dashboard%202026-12-04%20at%207.00.15 PM.png)

### Products
![Product Management](screenshots/products%202026-12-04%20at%207.00.20 PM.png)

### Inventory
![Inventory Management](screenshots/inventory%202026-12-04%20at%207.00.23 PM.png)

### Orders
![Order Management](screenshots/orders%202026-12-04%20at%207.00.26 PM.png)

### Activity Log
![Activity Log](screenshots/orders%202026-12-04%20at%207.00.29 PM.png)

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Browser LocalStorage
- CSV Import and Export
- Lucide Icons
- Git and GitHub

## Project Structure

```text
StockFlow/
├── index.html
├── products.html
├── inventory.html
├── orders.html
├── activity.html
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── storage.js
│   ├── utils.js
│   ├── app.js
│   ├── products.js
│   ├── inventory.js
│   ├── orders.js
│   └── activity.js
├── screenshots/
├── README.md
├── AI_USAGE.md
└── .gitignore
```

## Getting Started

### Requirements
- A modern web browser.
- Visual Studio Code.
- Live Server extension.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Nahid-Akand/StockFlow.git
```

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension if you haven't already.

4. Right-click `index.html` and select **Open with Live Server**.

5. Open the local URL provided by Live Server.

## Data Storage

StockFlow uses browser LocalStorage to save products, orders, activities, and inventory history.

Data is stored locally in the browser. It is not synchronized between different browsers or devices.

## Future Improvements

- Backend API integration.
- Database integration.
- User authentication and role-based access.
- Cloud-based data storage.

## Author

**Nahid Akand**

- GitHub: [Nahid-Akand](https://github.com/Nahid-Akand)
- Portfolio: [nahid-portfolio-xi.vercel.app](https://nahid-portfolio-xi.vercel.app/)

---

*StockFlow is a learning project demonstrating frontend development, CRUD operations, inventory management, and order processing.*