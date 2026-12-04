# StockFlow – Inventory & Order Management System

StockFlow is a responsive Inventory and Order Management System designed for a fictional e-commerce business. It helps administrators manage products, monitor stock levels, process customer orders, and track daily activities through a simple dashboard.

## Features

### Dashboard
- Overview of total products, orders, and inventory.
- Order status summaries.
- Revenue tracking based on completed orders.

### Product Management
- Add, edit, and delete products.
- Search and organize products.
- Import and export products using CSV files.

### Inventory Management
- Increase and decrease product stock.
- Set low-stock thresholds.
- View stock history.
- Monitor low-stock products.

### Order Management
- Create and manage customer orders.
- Automatically deduct stock when an order is created.
- Update order statuses.
- Cancel pending orders and restore stock.
- View detailed order information.

### Activity Log
- Track product activities.
- Monitor inventory adjustments.
- Record order creation, updates, and cancellations.

### Additional Features
- Light and dark themes.
- Responsive multipage layout.
- LocalStorage-based data persistence.

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard%202026-12-04%20at%207.00.15 PM.png)

### Products
![Products](screenshots/products%202026-12-04%20at%207.00.20 PM.png)

### Inventory
![Inventory](screenshots/inventory%202026-12-04%20at%207.00.23 PM.png)

### Orders
![Orders](screenshots/orders%202026-12-04%20at%207.00.26 PM.png)

### Activity Log
![Activity Log](screenshots/orders%202026-12-04%20at%207.00.29 PM.png)





## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- Browser LocalStorage
- CSV Import and Export
- Lucide Icons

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
└── js/
    ├── storage.js
    ├── utils.js
    ├── app.js
    ├── products.js
    ├── inventory.js
    ├── orders.js
    └── activity.js
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder in VS Code.

3. Run `index.html` using the Live Server extension.

4. Explore the dashboard and manage products, inventory, and orders.

## Data Storage

StockFlow uses browser LocalStorage to save application data. Data is stored locally in the browser and is not synchronized between different devices or browsers.

## Future Improvements

- Backend API integration.
- Database integration.
- User authentication and role-based access.
- Cloud-based data storage.

## Author

**Nahid Akand**

- GitHub: https://github.com/Nahid-Akand
- Portfolio: https://nahid-portfolio-xi.vercel.app/

---

*StockFlow is a learning project built to demonstrate frontend development, CRUD operations, inventory management, and order processing.*
