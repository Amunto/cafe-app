const http = require('http');
const bp = require('body-parser');
const express = require('express');
const cors = require("cors");

const menu = require('./models/menu');

const app = express();
app.use(cors());
app.use(bp.urlencoded({ extended: true }));
app.use(bp.json());

// server configuration
const hostname = '127.0.0.1';
const port = 8080;

app.use('/menu_images', express.static('uploads/menu_images'));

// ดูเมนูทั้งหมด
app.get("/api/menu", async (req, res) => {
    const result = await menu.getAllMenu();
    res.json(result); 
});

// ดูเมนูตาม id
app.get("/api/menu/:id", async (req, res) => {
    try {
        const result = await menu.getMenuById(req.params.id);
        res.json(result);
    } catch (err) {
        res.json({ error: err.message });
    }
});

// เพิ่มเมนู
app.post("/api/menu", async (req, res) => {
    try {
        const { menu_id, menu_name, menu_price, menu_image } = req.body;

        const result = await menu.addMenu(
            menu_id,
            menu_name,
            menu_price,
            menu_image
        );

        res.json(result);
    } catch (err) {
        res.json({ error: err.message });
    }
});

// แก้ไขเมนู
app.post("/api/menu/update", async (req, res) => {
    const result = await menu.updateMenu(
        req.body.menu_id,
        req.body.menu_name,
        req.body.menu_price
    );

    res.send(JSON.stringify(result));
});

// ลบเมนู
app.post("/api/menu/delete", async (req, res) => {
    const result = await menu.deleteMenu(req.body.menu_id);
    res.send(JSON.stringify(result));
});

app.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});


