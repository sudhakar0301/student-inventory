import cors from 'cors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, getNextId } from './data/store.js';

const app = express();
const port = 4000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDistPath = path.resolve(__dirname, '../../web/dist');

app.use(cors());
app.use(express.json());

app.get('/api/v1/health', (_, res) => {
    res.json({ ok: true, service: 'student-commerce-api' });
});

app.post('/api/v1/auth/register', (req, res) => {
    const { name, email, phone } = req.body;
    const customer = {
        id: getNextId('c', db.customers),
        name,
        email,
        phone: phone || '',
        addresses: [],
        wishlist: [],
        verified: false,
    };
    db.customers.push(customer);
    res.status(201).json({ customer, token: 'demo-token' });
});

app.post('/api/v1/auth/request-otp', (req, res) => {
    const { email } = req.body;
    const customer = db.customers.find((item) => item.email === email);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    const session = {
        id: getNextId('otp', db.otpSessions),
        email,
        otp: '123456',
        createdAt: new Date().toISOString(),
    };
    db.otpSessions.push(session);
    return res.json({ sessionId: session.id, demoOtp: session.otp });
});

app.post('/api/v1/auth/verify-otp', (req, res) => {
    const { sessionId, otp } = req.body;
    const session = db.otpSessions.find((item) => item.id === sessionId);
    if (!session || session.otp !== otp) {
        return res.status(400).json({ message: 'Invalid OTP' });
    }
    const customer = db.customers.find((item) => item.email === session.email);
    if (customer) {
        customer.verified = true;
    }
    return res.json({ verified: true });
});

app.post('/api/v1/auth/reset-password', (req, res) => {
    const { email } = req.body;
    const customer = db.customers.find((item) => item.email === email);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    return res.json({ message: 'Password reset link sent (demo).' });
});

app.post('/api/v1/auth/login', (req, res) => {
    const { email } = req.body;
    const customer = db.customers.find((item) => item.email === email);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    return res.json({ customer, token: 'demo-token' });
});

app.get('/api/v1/customers/:customerId', (req, res) => {
    const customer = db.customers.find((item) => item.id === req.params.customerId);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    return res.json(customer);
});

app.get('/api/v1/customers', (_, res) => {
    return res.json(db.customers);
});

app.put('/api/v1/customers/:customerId', (req, res) => {
    const index = db.customers.findIndex((item) => item.id === req.params.customerId);
    if (index < 0) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    db.customers[index] = { ...db.customers[index], ...req.body };
    return res.json(db.customers[index]);
});

app.get('/api/v1/wishlist/:customerId', (req, res) => {
    const customer = db.customers.find((item) => item.id === req.params.customerId);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    const products = customer.wishlist
        .map((id) => db.products.find((item) => item.id === id))
        .filter(Boolean);
    return res.json(products);
});

app.post('/api/v1/wishlist/add', (req, res) => {
    const { customerId, productId } = req.body;
    const customer = db.customers.find((item) => item.id === customerId);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    if (!customer.wishlist.includes(productId)) {
        customer.wishlist.push(productId);
    }
    return res.status(201).json(customer.wishlist);
});

app.delete('/api/v1/wishlist/remove/:customerId/:productId', (req, res) => {
    const customer = db.customers.find((item) => item.id === req.params.customerId);
    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }
    customer.wishlist = customer.wishlist.filter((id) => id !== req.params.productId);
    return res.status(204).send();
});

app.get('/api/v1/students/:customerId', (req, res) => {
    const students = db.students.filter((item) => item.customerId === req.params.customerId);
    res.json(students);
});

app.get('/api/v1/students', (_, res) => {
    return res.json(db.students);
});

app.post('/api/v1/students', (req, res) => {
    const student = {
        ...req.body,
        id: getNextId('s', db.students),
    };
    db.students.push(student);
    res.status(201).json(student);
});

app.put('/api/v1/students/:studentId', (req, res) => {
    const index = db.students.findIndex((item) => item.id === req.params.studentId);
    if (index < 0) {
        return res.status(404).json({ message: 'Student not found' });
    }
    db.students[index] = { ...db.students[index], ...req.body };
    return res.json(db.students[index]);
});

app.delete('/api/v1/students/:studentId', (req, res) => {
    const index = db.students.findIndex((item) => item.id === req.params.studentId);
    if (index < 0) {
        return res.status(404).json({ message: 'Student not found' });
    }
    db.students.splice(index, 1);
    return res.status(204).send();
});

app.get('/api/v1/products', (req, res) => {
    const { q, category, subcategory, sort, page = 1, pageSize = 6 } = req.query;
    let result = [...db.products];

    if (q) {
        const query = q.toLowerCase();
        result = result.filter((item) => item.name.toLowerCase().includes(query));
    }

    if (category) {
        result = result.filter((item) => item.category === category);
    }

    if (subcategory) {
        result = result.filter((item) => item.subcategory === subcategory);
    }

    if (sort === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    }

    if (sort === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    }

    const pageNum = Number(page) || 1;
    const pageLimit = Number(pageSize) || 6;
    const start = (pageNum - 1) * pageLimit;
    const paginated = result.slice(start, start + pageLimit);

    res.json({
        total: result.length,
        page: pageNum,
        pageSize: pageLimit,
        items: paginated,
    });
});

app.get('/api/v1/products/:productId', (req, res) => {
    const product = db.products.find((item) => item.id === req.params.productId);
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    const related = db.products.filter(
        (item) => item.category === product.category && item.id !== product.id,
    );

    const frequentlyBoughtTogether = db.products.filter((item) => item.id !== product.id).slice(0, 2);
    return res.json({ ...product, related, frequentlyBoughtTogether });
});

app.post('/api/v1/products', (req, res) => {
    const product = {
        id: getNextId('p', db.products),
        reviews: [],
        images: req.body.images || [],
        specifications: req.body.specifications || [],
        ...req.body,
    };
    db.products.push(product);
    return res.status(201).json(product);
});

app.put('/api/v1/products/:productId', (req, res) => {
    const index = db.products.findIndex((item) => item.id === req.params.productId);
    if (index < 0) {
        return res.status(404).json({ message: 'Product not found' });
    }
    db.products[index] = { ...db.products[index], ...req.body };
    return res.json(db.products[index]);
});

app.delete('/api/v1/products/:productId', (req, res) => {
    db.products = db.products.filter((item) => item.id !== req.params.productId);
    return res.status(204).send();
});

app.get('/api/v1/recommendations/:studentId', (req, res) => {
    const student = db.students.find((item) => item.id === req.params.studentId);
    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const recommended = db.products.filter((item) => {
        if (student.classGrade <= '5') {
            return item.category !== 'Nutrition';
        }
        return true;
    });

    return res.json({ student, recommended });
});

app.get('/api/v1/cart/:customerId', (req, res) => {
    const items = db.cart.items.map((line) => {
        const product = db.products.find((item) => item.id === line.productId);
        return {
            ...line,
            product,
            lineTotal: product.price * line.quantity,
        };
    });

    const savedForLater = db.cart.savedForLater.map((line) => {
        const product = db.products.find((item) => item.id === line.productId);
        return {
            ...line,
            product,
        };
    });

    const subtotal = items.reduce((sum, line) => sum + line.lineTotal, 0);
    const tax = Math.round(subtotal * 0.05);
    const shipping = subtotal > 1500 ? 0 : 99;
    const discount = db.cart.coupon === 'SAVE10' ? Math.round(subtotal * 0.1) : 0;

    res.json({
        customerId: req.params.customerId,
        items,
        savedForLater,
        subtotal,
        tax,
        shipping,
        discount,
        total: subtotal + tax + shipping - discount,
    });
});

app.post('/api/v1/cart/add', (req, res) => {
    const { productId, quantity = 1 } = req.body;
    const existing = db.cart.items.find((line) => line.productId === productId);

    if (existing) {
        existing.quantity += quantity;
    } else {
        db.cart.items.push({ productId, quantity });
    }

    res.status(201).json(db.cart);
});

app.put('/api/v1/cart/update', (req, res) => {
    const { productId, quantity } = req.body;
    const line = db.cart.items.find((item) => item.productId === productId);

    if (!line) {
        return res.status(404).json({ message: 'Cart item not found' });
    }

    line.quantity = quantity;
    return res.json(db.cart);
});

app.delete('/api/v1/cart/remove/:productId', (req, res) => {
    db.cart.items = db.cart.items.filter((item) => item.productId !== req.params.productId);
    res.status(204).send();
});

app.post('/api/v1/cart/save-for-later', (req, res) => {
    const { productId } = req.body;
    const line = db.cart.items.find((item) => item.productId === productId);
    if (!line) {
        return res.status(404).json({ message: 'Cart item not found' });
    }
    db.cart.items = db.cart.items.filter((item) => item.productId !== productId);
    const exists = db.cart.savedForLater.find((item) => item.productId === productId);
    if (!exists) {
        db.cart.savedForLater.push(line);
    }
    return res.json(db.cart);
});

app.post('/api/v1/cart/move-to-cart', (req, res) => {
    const { productId } = req.body;
    const line = db.cart.savedForLater.find((item) => item.productId === productId);
    if (!line) {
        return res.status(404).json({ message: 'Saved item not found' });
    }
    db.cart.savedForLater = db.cart.savedForLater.filter((item) => item.productId !== productId);
    const existing = db.cart.items.find((item) => item.productId === productId);
    if (existing) {
        existing.quantity += line.quantity;
    } else {
        db.cart.items.push(line);
    }
    return res.json(db.cart);
});

app.post('/api/v1/cart/coupon', (req, res) => {
    db.cart.coupon = req.body.code;
    res.json({ coupon: db.cart.coupon });
});

app.post('/api/v1/payments/authorize', (req, res) => {
    const { method, amount, shouldFail = false } = req.body;
    const transaction = {
        id: getNextId('txn', db.transactions),
        method,
        amount,
        status: shouldFail ? 'FAILED' : 'SUCCESS',
        createdAt: new Date().toISOString(),
    };
    db.transactions.push(transaction);
    res.status(201).json(transaction);
});

app.post('/api/v1/payments/refund', (req, res) => {
    const refund = {
        id: getNextId('rf', db.refunds),
        transactionId: req.body.transactionId,
        orderId: req.body.orderId,
        amount: req.body.amount,
        status: 'REFUND_INITIATED',
        createdAt: new Date().toISOString(),
    };
    db.refunds.push(refund);
    return res.status(201).json(refund);
});

app.post('/api/v1/checkout', (req, res) => {
    const {
        customerId,
        studentId,
        paymentMethod,
        shippingAddress,
        billingAddress,
        shippingMethod,
    } = req.body;
    const cartItems = db.cart.items.map((line) => ({ ...line }));

    if (!cartItems.length) {
        return res.status(400).json({ message: 'Cart is empty' });
    }

    const order = {
        id: getNextId('o', db.orders),
        customerId,
        studentId,
        items: cartItems,
        paymentMethod,
        shippingAddress,
        billingAddress,
        shippingMethod,
        status: 'Placed',
        source: 'Online',
        returnRequested: false,
        createdAt: new Date().toISOString(),
    };

    db.orders.push(order);
    db.cart.items = [];

    return res.status(201).json(order);
});

app.get('/api/v1/orders', (_, res) => {
    res.json(db.orders);
});

app.get('/api/v1/orders/customer/:customerId', (req, res) => {
    const customerOrders = db.orders.filter((item) => item.customerId === req.params.customerId);
    return res.json(customerOrders);
});

app.put('/api/v1/orders/:orderId/status', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }
    order.status = req.body.status || order.status;
    return res.json(order);
});

app.post('/api/v1/orders/:orderId/return', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }
    order.returnRequested = true;
    order.returnReason = req.body.reason || 'Not specified';
    return res.json(order);
});

app.post('/api/v1/inhouse-orders', (req, res) => {
    const order = {
        id: getNextId('o', db.orders),
        status: 'Placed',
        source: 'InHouse',
        createdAt: new Date().toISOString(),
        ...req.body,
    };
    db.orders.push(order);
    res.status(201).json(order);
});

app.get('/api/v1/invoices/:orderId', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }

    return res.json({
        invoiceNo: `INV-${order.id}`,
        order,
        issuedAt: new Date().toISOString(),
        taxRate: 0.05,
        gstCompliant: true,
        pdfUrl: `/api/v1/invoices/${order.id}/pdf`,
    });
});

app.get('/api/v1/invoices/:orderId/pdf', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }
    return res.json({
        generated: true,
        fileName: `invoice-${order.id}.pdf`,
        note: 'Demo JSON response. Replace with real PDF streaming in production.',
    });
});

app.post('/api/v1/invoices/:orderId/email', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }
    return res.json({ sent: true, to: req.body.email || 'customer@example.com' });
});

app.post('/api/v1/invoices/:orderId/credit-note', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }
    return res.status(201).json({
        id: `CN-${order.id}`,
        orderId: order.id,
        reason: req.body.reason || 'Price adjustment',
        createdAt: new Date().toISOString(),
    });
});

app.post('/api/v1/invoices/:orderId/refund-invoice', (req, res) => {
    const order = db.orders.find((item) => item.id === req.params.orderId);
    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }
    return res.status(201).json({
        id: `RINV-${order.id}`,
        orderId: order.id,
        amount: req.body.amount || 0,
        createdAt: new Date().toISOString(),
    });
});

app.get('/api/v1/vendors', (_, res) => {
    res.json(db.vendors);
});

app.post('/api/v1/vendors', (req, res) => {
    const vendor = {
        id: getNextId('v', db.vendors),
        status: 'Pending Approval',
        ...req.body,
    };
    db.vendors.push(vendor);
    res.status(201).json(vendor);
});

app.put('/api/v1/vendors/:vendorId/status', (req, res) => {
    const vendor = db.vendors.find((item) => item.id === req.params.vendorId);
    if (!vendor) {
        return res.status(404).json({ message: 'Vendor not found' });
    }
    vendor.status = req.body.status || vendor.status;
    return res.json(vendor);
});

app.get('/api/v1/reports/summary', (_, res) => {
    const totalOrders = db.orders.length;
    const totalRevenue = db.orders.reduce((sum, order) => {
        const orderTotal = (order.items || []).reduce((lineSum, line) => {
            const product = db.products.find((item) => item.id === line.productId);
            return lineSum + (product ? product.price * line.quantity : 0);
        }, 0);
        return sum + orderTotal;
    }, 0);

    return res.json({
        totalOrders,
        totalRevenue,
        activeCustomers: db.customers.length,
        activeStudents: db.students.length,
        topProducts: db.products.slice(0, 3),
        vendorPerformance: db.vendors.map((vendor) => ({
            id: vendor.id,
            name: vendor.name,
            performanceScore: vendor.performanceScore || 75,
        })),
    });
});

app.get('/api/v1/security/audit-logs', (_, res) => {
    return res.json([
        { id: 'al1', actor: 'admin@demo.com', action: 'Updated order o1 to Shipped', timestamp: new Date().toISOString() },
        { id: 'al2', actor: 'manager@demo.com', action: 'Added product p4', timestamp: new Date().toISOString() },
        { id: 'al3', actor: 'system', action: 'Invoice INV-o1 generated', timestamp: new Date().toISOString() },
    ]);
});

// Serve React build in production so frontend + backend can run on one platform and one URL.
app.use(express.static(webDistPath));

app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
        return next();
    }
    return res.sendFile(path.join(webDistPath, 'index.html'));
});

app.listen(process.env.PORT || port, () => {
    console.log(`API running on http://localhost:${process.env.PORT || port}`);
});
