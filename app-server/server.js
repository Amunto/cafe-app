const bp = require('body-parser');
const express = require('express');
const jwt = require('./libs/jwt');
const cors = require("cors");
const multer = require("multer");

const menu = require('./models/menu_model');
const authen = require('./models/authen');


const app = express();
app.use(cors());
app.use(bp.urlencoded({ extended: true }));
app.use(bp.json());

const hostname = '127.0.0.1';
const port = 8080;
const checkAccessToken = (req, res, next) => {
    let token = null;
    if (req.headers.authorization && req.headers.authorization.split(' ')[0] === 'Bearer') {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.query && req.query.token) {
        token = req.query.token;
    } else if (req.body && req.body.token) {
        token = req.body.token;
    }

    jwt.verify(token)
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


app.use('/menu_images', express.static('uploads/menu_images'));


app.get("/api/menu/all", checkAccessToken, async (req, res) => {
    var r = await menu.getAllMenu();
    res.json(r);
});

app.get("/api/menu/detail/:menuId", checkAccessToken, async(req, res) => {
    const menuId = req.params.menuId;
    var d = await menu.getMenuDetail(menuId);
    res.json(d);
});

app.post("/api/menu/add", checkAccessToken, async(req, res) => {
    const result = await menu.addMenu(
        req.body.menu_id,
        req.body.category_id,
        req.body.menu_name,
        req.body.menu_price,
        req.body.description
    );
    res.json(result);
});

app.post("/api/menu/update", checkAccessToken, async (req, res) => {
    const result = await menu.updateMenu(
        req.body.menu_id,
        req.body.category_id,
        req.body.menu_name,
        req.body.menu_price,
        req.body.description
    );
    res.json(result);
});

app.post("/api/menu/delete", checkAccessToken, async (req, res) => {
    const result = await menu.deleteMenu(req.body.menu_id);
    res.json(result);
});



app.get("/api/menu/sales_by_status", checkAccessToken, async (req,res) => {
    const response = await menu.sumSalesByStatus();
    res.json(response);
});


app.post("/api/menu/upload_image/:menuId", checkAccessToken, async (req,res) =>{
    const menuId = req.params.menuId;
    let fileName;

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, "uploads/menu_images");
        },
        filename: (req, file, cb) => {
            fileName = menuId + "_" + Date.now() + "_" + file.originalname;
            cb(null, fileName);
        }
    });

    const upload = multer({ storage: storage }).single('file');

    upload(req, res, async (err) => {
        if(err){
            res.json({ isError: true, errorMessage: err.message });
        } else {
            const result = await menu.updateImageUrl(menuId, fileName);
            res.json(result);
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
            if(rs.isError) return res.json({ isError: true, errorMessage: rs.errorMessage });

            if (rs.result) {
                
                const user = rs.data; 
                const payload = {
                    user_id: user.user_id,
                    username: user.username,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    role_id: user.role_id
                };

                const accessToken = jwt.sign(payload, "MySecretKey");
                return res.json({
                    isError: false,
                    result: true,
                    data: { access_token: accessToken, user_info: payload }
                });
            }
            return res.json({ isError: false, result: false });
        }
    } catch (err) {
        res.json({ isError: true, message: "Invalid token" });
    }
});

app.listen(port, () => {
   console.log(`Server running at http://${hostname}:${port}/`);
});