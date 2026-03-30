const express = require('express');
const cors = require("cors");
const bp = require('body-parser');

const order = require('./models/order');
const product = require('./models/product');

const app = express();
app.use(cors());
app.use(bp.urlencoded({ extended: true }));
app.use(bp.json());

const hostname = '127.0.0.1';
const port = 8080;

//////////////////////////////////////////////////
// 🟢 1. สร้างรายการสั่งซื้อ (เพิ่มสินค้า)
//////////////////////////////////////////////////
app.post("/api/orders/create", async (req, res) => {
    console.log("BODY:", req.body);
    
    const result = await order.createOrder(
        req.body.menu_id,
        req.body.no_of_sell,
        req.body.buyer_id
    );

    res.json(result);
});


//////////////////////////////////////////////////
// 🔴 3. ลบรายการ
//////////////////////////////////////////////////
app.post("/api/orders/delete", async (req, res) => {
    const result = await order.deleteOrder(
        req.body.sell_id
    );

    res.json(result);
});

//////////////////////////////////////////////////
// ✔ 4. confirm (จ่ายเงินแล้ว)
//////////////////////////////////////////////////
app.post("/api/orders/confirm", async (req, res) => {
    const result = await order.confirmOrder(
        req.body.sell_id
    );

    res.json(result);
});

// 🟢 ดึงเมนูทั้งหมด
app.get("/api/products", async (req, res) => {
    const result = await product.getAllProducts();
    res.json(result);
});

app.get("/api/orders", async (req, res) => {
    const result = await order.getAllOrders();
    res.json(result);
});

app.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});
