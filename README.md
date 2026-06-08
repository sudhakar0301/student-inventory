# Student Commerce Platform

This repository uses the following requirement specification as the primary project brief.

## Project Overview

Develop a comprehensive e-commerce platform focused on student-related products and services.
The platform supports customer management, student profile management, product catalog management,
order processing, payment integration, vendor management, invoicing, and administrative operations.

## Core Requirement Specification

### 1. Website Modules

#### 1.1 Landing Page
- Modern responsive design
- Hero banner and promotional sections
- Featured products
- Category navigation
- Student-focused product recommendations
- Testimonials and trust indicators
- Call-to-action sections
- Search functionality
- Footer with company information, policies, and contact details

#### 1.2 Product Catalog and Product Detail

Product Listing Page:
- Product categories and subcategories
- Product filters
- Search functionality
- Sorting options
- Pagination

Product Detail Page:
- Product images gallery
- Product description
- Product specifications
- Pricing information
- Stock availability
- Suggested and related products
- Add to Cart
- Buy Now
- Reviews and ratings

### 2. Customer Management

#### 2.1 Customer Registration and Login
- User registration
- Email and OTP verification
- Login and logout
- Password reset
- Profile management

Customer Profile:
- Personal information
- Contact details
- Address management
- Order history
- Saved products and wishlist

### 3. Student Profile Management

Customers can create and manage multiple student profiles.

Student Profile Fields:
- Student Name
- Class and Grade
- School Name
- Age
- Gender
- Height
- Weight

Features:
- Multiple student profiles per customer account
- Edit and delete student profiles
- Product recommendations based on student profile attributes
- Student-specific order tracking

### 4. Shopping Cart Flow

Features:
- Add products to cart
- Update product quantities
- Remove products
- Save for later
- Cart summary
- Tax calculation
- Shipping calculation
- Coupon application

Cart Workflow:
1. Add Product
2. View Cart
3. Update Quantity
4. Apply Coupon
5. Proceed to Checkout

### 5. Checkout Flow

Checkout Steps:
1. Customer Information
2. Shipping Address
3. Billing Address
4. Order Review
5. Payment Selection
6. Order Confirmation

Features:
- Guest checkout
- Registered customer checkout
- Shipping method selection
- Tax calculation
- Order summary

### 6. Payment System

Payment Engine Integration:
- Credit Cards
- Debit Cards
- UPI
- Net Banking
- Wallets
- Cash on Delivery

Features:
- Secure payment processing
- Payment gateway integration
- Payment success and failure handling
- Refund management
- Transaction logging
- Payment status tracking

Payment Flow:
1. Checkout
2. Select Payment Method
3. Redirect to Payment Gateway
4. Payment Authorization
5. Payment Confirmation
6. Order Creation
7. Invoice Generation

### 7. Order Management

Customer Side:
- Order placement
- Order tracking
- Order history
- Invoice download
- Return requests

Admin Side:
- View all orders
- Update order status
- Manage returns and refunds
- Shipment tracking

### 8. Suggested Product Engine

Recommendation logic based on:
- Student profile
- Age
- Class
- Height
- Weight
- Purchase history
- Product categories

Features:
- Related products
- Frequently bought together
- Personalized recommendations

### 9. Theme and UI Requirements

Theme 1: Student Profile Section
- Child-friendly
- Colorful and engaging
- Cartoon-style illustrations
- Simple navigation
- Gamified experience

Applies to:
- Student profile creation
- Student dashboard
- Student recommendation pages

Theme 2: Main Website
- Premium appearance
- Golden and white color scheme
- Modern e-commerce layout
- Professional branding

Applies to:
- Landing page
- Product pages
- Checkout pages
- Customer account pages
- Administrative interfaces

### 10. Admin Portal

Profile Management:
- View customer profiles
- Manage customer accounts
- View student profiles
- Edit profile information

Order Management:
- View all orders
- Update order statuses
- Manage returns and refunds
- Generate reports

Dashboard:
- Sales analytics
- Customer analytics
- Order analytics
- Product performance

### 11. Management Portal

Product Management:
- Add products
- Edit products
- Delete products
- Bulk upload products
- Inventory management

Order Management:
- View orders
- Process orders
- Update fulfillment status
- Shipment management

Reports:
- Product reports
- Sales reports
- Vendor reports
- Inventory reports

### 12. In-House Order Entry Module

Offline Order Punching Features:
- Create orders manually
- Customer lookup and creation
- Student profile selection
- Product selection
- Order submission
- Payment recording

Use Cases:
- Phone orders
- Walk-in orders
- Sales representative orders
- Offline transactions

### 13. Invoicing System

Features:
- Automatic invoice generation
- GST and tax compliant invoices
- PDF invoice download
- Email invoice delivery
- Credit notes
- Refund invoices

Invoice Contents:
- Customer details
- Student details
- Order details
- Tax breakdown
- Payment information

### 14. Vendor Management

Vendor Profile Details:
- Vendor Name
- Contact Information
- Address
- Tax Details
- Banking Information

Vendor Functions:
- Vendor onboarding
- Vendor approval workflow
- Product association
- Purchase management
- Performance tracking

Vendor Dashboard:
- Product listing management
- Inventory visibility
- Order visibility
- Vendor reports

### 15. Security and Compliance

Requirements:
- Role-based access control
- Secure authentication
- Encrypted data storage
- Payment security compliance
- Audit logs
- Activity tracking

Roles:
1. Customer
2. Student
3. Vendor
4. Management User
5. Administrator
6. Super Administrator

### 16. Reporting and Analytics

Reports:
- Sales Reports
- Order Reports
- Customer Reports
- Student Reports
- Vendor Reports
- Inventory Reports
- Revenue Reports

Dashboard Metrics:
- Total Orders
- Total Revenue
- Active Customers
- Active Students
- Top Products
- Vendor Performance

## Platform and Tech Direction

- Stack: React + Node.js
- Desktop web is the current implementation focus
- Architecture should remain compatible with both Android and iOS clients using the same backend APIs

## Local Run Commands

1. Install dependencies
  npm install
2. Start full stack (API + Web)
  npm run dev
3. Open
  http://localhost:5173

## Workspace Support

- VS Code tasks: .vscode/tasks.json
- VS Code launch configs: .vscode/launch.json
- Environment templates:
  - apps/api/.env.example
  - apps/web/.env.example

## Production Deployment (One Platform, One URL)

This project is prepared for single-service deployment where Node serves both API and built React frontend.

### Recommended Host
- Render (single web service)

### Files used
- render.yaml
- apps/api/src/index.js serves apps/web/dist in production

### Deploy Steps
1. Push this repository to GitHub.
2. In Render, create a new Blueprint (or Web Service) from the repository.
3. Use these commands if asked manually:
  - Build: npm install --include=dev ; npm run build
  - Start: npm start
4. After deployment, use one URL:
  - Frontend: /
  - API: /api/v1/*

### Demo Validation
1. Open / and verify landing page loads.
2. Open /api/v1/health and verify API health response.
3. Test catalog, cart, checkout, admin, management, vendor, and reports modules.

