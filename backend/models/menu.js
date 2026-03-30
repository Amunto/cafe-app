const db = require('../db');

module.exports = {
    getAllMenu: async () => {
        const sql = "SELECT * FROM menus";
        const [rows] = await db.query(sql);
        return rows;
    },

    getMenuById: async (id) => {
        const sql = "SELECT * FROM menus WHERE menu_id = ?";
        const [rows] = await db.query(sql, [id]);
        return rows;
    },

    addMenu: async (name, price, image) => {
        const sql = "INSERT INTO menus (menu_name, menu_price, menu_image) VALUES (?, ?, ?)";
        const [result] = await db.query(sql, [name, price, image]);
        return result;
    },

    updateMenu: async (id, name, price) => {
        const sql = "UPDATE menus SET menu_name=?, menu_price=? WHERE menu_id=?";
        const [result] = await db.query(sql, [name, price, id]);
        return result;
    },

    deleteMenu: async (id) => {
        const sql = "DELETE FROM menus WHERE menu_id=?";
        const [result] = await db.query(sql, [id]);
        return result;
    }
};