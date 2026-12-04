# AI Usage Documentation

## Project Name
**StockFlow – Inventory & Order Management System**

## AI Tool Used
ChatGPT (OpenAI)

## 1. Purpose of AI Assistance

ChatGPT was used as a development assistant throughout the StockFlow project for planning, learning, coding assistance, debugging, testing guidance, and documentation.

## 2. Meaningful Prompts Used

The following are examples of prompts used during development:

1. "Help me plan a functional Inventory and Order Management System using HTML, CSS, and vanilla JavaScript."
2. "Help me implement LocalStorage to store products, orders, activities, and stock history."
3. "Fix the CSV import issue showing missing required columns."
4. "Help me implement order creation with stock deduction and prevent orders when stock is insufficient."
5. "Improve the order details modal and fix its event-handling behavior."
6. "Review my dashboard and implement Recent Orders and Top Selling Products."

## 3. Examples of AI-Generated Code Used

AI assistance was used to develop and improve several parts of the application, including:

- LocalStorage initialization and data management.
- Product search, filtering, sorting, and validation logic.
- CSV product import and export functionality.
- Inventory adjustment and stock validation logic.
- Order creation, stock deduction, cancellation, and stock restoration.
- Dashboard statistics, Recent Orders, and Top Selling Products.
- Responsive CSS and modal styling.

## 4. Modifications Made to AI-Generated Code

AI-generated suggestions were reviewed and adapted during development.

Examples:

- Updated CSV header handling to support normalized column names.
- Corrected an unsupported Lucide icon name by replacing it with a valid icon.
- Changed the modal outside-click handling to use the correct CSS class.
- Improved event delegation for the order status save button.
- Adjusted dashboard rendering to use the actual StockFlow data structure.
- Added HTML escaping before displaying dynamic customer and product information.

## 5. Testing of AI-Generated Code

The application was tested locally in the browser using Live Server.

Testing included:

- Creating, editing, searching, and deleting products.
- Importing and exporting product CSV files.
- Increasing and decreasing inventory quantities.
- Checking low-stock and out-of-stock conditions.
- Creating orders and verifying stock deduction.
- Updating order statuses.
- Cancelling orders and checking stock restoration.
- Checking activity log entries.
- Verifying dashboard statistics and sales information.
- Testing dark mode and mobile responsiveness.
- Checking the browser console for JavaScript errors.

## 6. Incorrect AI Suggestion and How It Was Handled

During development, an AI suggestion used the Lucide icon name `plus-minus`, which was not supported in the project's icon setup.

The icon was replaced with a valid `plus` icon after testing revealed the issue.

This demonstrates that AI-generated suggestions were reviewed rather than accepted without verification.

## 7. Human Contribution

The developer was responsible for:

- Planning and organizing the project.
- Creating and managing the application files.
- Integrating and adapting code suggestions.
- Running and testing the application.
- Identifying problems and verifying fixes.
- Managing Git commits and GitHub deployment.

## 8. Transparency Statement

ChatGPT was used as a supporting tool for learning, planning, development assistance, and debugging. The developer reviewed, modified, integrated, and tested the final implementation and remains responsible for the submitted project.