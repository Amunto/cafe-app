const http = require('http');
const express = require('express');
const cors = require("cors");
const bp = require('body-parser');
const jwt = require('./libs/jwt');

const user = require('./models/user');
const authen = require('./models/authen');
const order = require('./models/order');
const product = require('./models/product');
const menu = require('./models/menu');

const app = express();
app.use(cors());
app.use(bp.urlencoded({ extended: true }));
app.use(bp.json());

const hostname = '127.0.0.1';
const port = 8080;

//ระบบจัดการผู้ใช้ ฟิน

const checkAccessToken = (req, res, next) => {
    let token = null;
    if (req.headers.authorization && req.headers.authorization.split(' ')[0] === 'Bearer') {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.query && req.query.token) {
        token = req.query.token;
    } else if (req.body && req.body.token) {
        token = req.body.token;
    }

    jwt.verify(token, "MySecretKey") 
        .then((decoded) => {
            req.decoded = decoded;
            next();
        }, (err) => {
            res.json({
                isError: true,
                result: false,
                errorMessage: "กรุณาเข้าสู่ระบบ"
            });
        });
}


app.get("/api/user/all", checkAccessToken, async (req, res) => {
    const r = await user.getAllUsers();
    res.json(r);
});


app.get("/api/user/detail/:userId", checkAccessToken, async(req, res) => {
    const userId = req.params.userId;
    const d = await user.getUserDetail(userId);
    res.json(d);
});


app.post("/api/user/register", checkAccessToken, async(req, res) => {
    const result = await user.addUser(
        req.body.username,
        req.body.password,
        req.body.first_name,
        req.body.last_name,
        req.body.role_id,
        req.body.regist_date 
    );
    res.json(result);
});


app.post("/api/user/update", checkAccessToken, async (req, res) => {
    const result = await user.updateUser(
        req.body.user_id,
        req.body.username,
        req.body.first_name,
        req.body.last_name,
        req.body.role_id,
        req.body.regist_date
    );
    res.json(result);
});

app.post("/api/user/delete", checkAccessToken, async (req, res) => {
    const result = await user.deleteUser(req.body.user_id);
    res.json(result);
});

app.get("/api/user/form_data_add", checkAccessToken, async (req, res) => {
    const roles = await user.getAllRoles();

    res.json({
        result: true,
        data: {
            role_store: roles.data
        }
    });
});

app.get("/api/user/form_data_update/:userId", checkAccessToken, async (req, res) => {
    const userId = req.params.userId;

    const roles = await user.getAllRoles();
    const userData = await user.getUserDetail(userId);

    res.json({
        result: true,
        data: {
            role_store: roles.data,
            user_data: [userData.data]
        }
    });
});


app.post("/api/authen_request", async (req, res) => {
    const authenRequest = req.body.authen_request;
    const rs = await authen.checkUsername(authenRequest);

    if (rs.isError) {
        res.json({ isError: true, message: rs.errorMessage });
    } else if (rs.result) {
        const payload = { username: authenRequest };
        const authenToken = jwt.sign(payload, "MySecretKey");
        res.json({ isError: false, result: true, data: authenToken });
    } else {
        res.json({ isError: false, result: false, data: "ไม่พบผู้ใช้งาน" });
    }
});


app.post("/api/access_request", async (req, res) => {
    const { authen_signature, authen_token } = req.body;

    try {
        const decoded = jwt.verify(authen_token, "MySecretKey");
        if (decoded) {
            const rs = await authen.accessRequest(authen_signature);
            if (rs.isError) return res.json({ isError: true, errorMessage: rs.errorMessage });

            if (rs.result) {
                const userData = rs.data[0];
                const payload = {
                    user_id: userData.user_id,
                    username: userData.username,
                    first_name: userData.first_name,
                    last_name: userData.last_name,
                    role_id: userData.role_id
                };

                const accessToken = jwt.sign(payload, "MySecretKey");
                res.json({
                    isError: false,
                    result: true,
                    data: { access_token: accessToken, user_info: payload }
                });
            } else {
                res.json({ isError: false, result: false });
            }
        }
    } catch (err) {
        res.json({ isError: true, message: "Invalid token" });
    }
});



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
        const { menu_id,menu_name, menu_price } = req.body;
        console.log("BODY:", req.body);
        const result = await menu.addMenu(
            menu_id,
            menu_name,
            menu_price
        );

        console.log("INSERT RESULT:", result);

        res.json(result);
    } catch (err) {
        res.json({ error: err.message });
    }
});

// แก้ไขเมนู
app.post("/api/menu/update", async (req, res) => {
    console.log("BODY:", req.body);
    const result = await menu.updateMenu(
        req.body.menu_id,
        req.body.menu_name,
        req.body.menu_price
    );
    console.log("INSERT RESULT:", result);
    res.send(JSON.stringify(result));
});


app.post("/api/menu/delete", async (req, res) => {
    const result = await menu.deleteMenu(req.body.menu_id);
    res.send(JSON.stringify(result));
});



app.post("/api/orders/create", async (req, res) => {
    console.log("BODY:", req.body);
    
    const result = await order.createOrder(
        req.body.menu_id,
        req.body.no_of_sell,
        req.body.buyer_id
    );

    res.json(result);
});


app.post("/api/orders/delete", async (req, res) => {
    const result = await order.deleteOrder(
        req.body.sell_id
    );

    res.json(result);
});

app.post("/api/orders/confirm", async (req, res) => {
    const result = await order.confirmOrder(
        req.body.sell_id
    );

    res.json(result);
});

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
