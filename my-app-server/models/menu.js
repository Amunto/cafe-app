const pool = require('../db_pool');

module.exports = {
    getAllMenu: async () => {
        const sql = "SELECT * FROM menus";
        const [rows] = await pool.query(sql);
        return rows;
    },

    getMenuById: async (id) => {
        const sql = "SELECT * FROM menus WHERE menu_id = ?";
        const [rows] = await pool.query(sql, [id]);
        return rows;
    },

    addMenu: async (id,name, price) => {
        const sql = "INSERT INTO menus (menu_id,menu_name, menu_price) VALUES (?, ?, ?)";
        const [result] = await pool.query(sql, [id,name, price]);
        return result;
    },

    updateMenu: async (id, name, price) => {
        const sql = "UPDATE menus SET menu_name=?, menu_price=? WHERE menu_id=?";
        const [result] = await pool.query(sql, [id, name, price]);
        return result;
    },

    deleteMenu: async (id) => {
        const sql = "DELETE FROM menus WHERE menu_id=?";
        const [result] = await pool.query(sql, [id]);
        return result;
    }
};