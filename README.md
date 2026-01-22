# Rajin Company - Internal ERP System

This project is a comprehensive, internal Enterprise Resource Planning (ERP) system designed for **Rajin Company**, a fictional franchise-based business. Built using Next.js, Firebase, and Genkit, this application serves as a central hub for managing all operational aspects of the company, from production to business development.

The system is designed with a role-based access control (RBAC) architecture, providing specific dashboards and functionalities for each division within the company.

## Tech Stack

*   **Framework:** Next.js with App Router
*   **UI:** React, ShadCN UI, Tailwind CSS
*   **Authentication & Database:** Firebase (Authentication & Firestore)
*   **Generative AI:** Google's Genkit
*   **Styling:** Tailwind CSS with HSL variables for theming.
*   **Deployment:** Firebase App Hosting

## Key Features & Divisions

The application is modularized into several key divisions, each with its own dedicated dashboard and set of tools:

### 1. Master Admin
The central control panel for the entire system.
*   **Global Oversight:** View high-level statistics on revenue, customers, and production.
*   **Order Approval:** Review and approve pre-orders submitted by franchise partners.
*   **User Management:** Add, edit, and manage user accounts and their roles across the system.
*   **Activity Log:** Monitor recent activities from all divisions.
*   **System Settings:** Configure company details, roles, and notification preferences.

### 2. Produksi (Production)
Manages the entire production lifecycle.
*   **Production Monitoring:** Track the real-time status of all production batches.
*   **Output Recording:** Log finished goods into the system, complete with batch numbers and expiry dates.
*   **Material Purchasing:** Record the purchase of raw materials.
*   **Supplier Management:** Manage a list of raw material suppliers.
*   **AI-Powered Planning:** Generate automatic production plans (MRP-Lite) based on sales data and incoming orders.

### 3. Logistik (Logistics)
Handles the shipping and delivery of finished products.
*   **Shipping Queue:** View products that are ready to be shipped.
*   **Delivery Management:** Track the status of all outgoing deliveries, from "In Transit" to "Delivered".
*   **Document Generation:** Create and manage delivery documents (Surat Jalan).

### 4. Bisdev (Business Development)
Focuses on expanding the franchise network.
*   **Sales Analysis:** Rank outlet performance based on weekly sales.
*   **Outlet Management:** Manage data for all active and inactive franchise outlets.
*   **Partner Pipeline:** Track the progress of potential new franchise partners, from "Prospect" to "Deal".
*   **Contract Management:** A dedicated module to upload, track, and manage legal partnership documents.
*   **Market Research:** Store and manage market survey documents.

### 5. Admin Penjualan (Sales Admin)
Facilitates the pre-order process for franchise partners.
*   **Pre-Order Creation:** A detailed form for partners to create and submit pre-orders for products.
*   **Order History:** View a complete history of past orders, including their status.
*   **Document Printing:** Generate invoices for completed orders.

### 6. Finance
Manages the company's financial health.
*   **Financial Summary:** A high-level overview of revenue, expenses, and net income.
*   **Funding Request Approval:** Review and approve funding requests submitted by other divisions.
*   **Transaction History:** A detailed log of all incoming and outgoing funds.
*   **Budget Control:** Track departmental budgets against actual spending.

### 7. IT (POS Management)
Manages the Point-of-Sale (POS) system configurations for all outlets.
*   **Menu Management:** Flexibly manage menus for each outlet individually, including activating/deactivating items and setting custom prices.
*   **Outlet Management:** Monitor the connection status of all POS terminals.
*   **Employee Access:** Manage POS access for cashiers and supervisors.
*   **Voucher & Payment Config:** Configure discount vouchers and accepted payment methods.

### 8. Warehouse, Quality Control, & Trainer
Specialized roles to support the core operations:
*   **Warehouse:** Manages inventory levels for both raw materials and finished goods.
*   **Quality Control (QC):** Inspects finished production batches before they are stored or shipped.
*   **Trainer:** Manages training schedules for new and existing outlets.

## Getting Started

1.  Clone the repository.
2.  Install dependencies: `npm install`
3.  Run the development server: `npm run dev`
4.  Open [http://localhost:9002](http://localhost:9002) to access the login page.
5.  Select a user role to explore the corresponding dashboard and features.
