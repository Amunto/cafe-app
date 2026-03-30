const pool = require('../db_pool');

module.exports = {
    getAllMenu: async () => {
        var query = "SELECT a.menu_id, a.menu_name, a.menu_price, b.category_name, a.image_url "
                  + "FROM menus a "
                  + "JOIN menu_category b ON a.category_id = b.category_id";

        try {
            const [results] = await pool.query(query);
            return { isError: false, result: true, data: results };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    getMenuDetail: async (menuId) => {
        var query = "SELECT a.menu_id, a.menu_name, a.menu_price, a.category_id, b.category_name, a.image_url, a.description "
                  + "FROM menus a "
                  + "JOIN menu_category b ON a.category_id = b.category_id "
                  + "WHERE a.menu_id = ?";

        try {
            const [results] = await pool.execute(query, [menuId]);
            if (results.length > 0) {
                return { isError: false, result: true, data: results };
            }
            return { isError: false, result: false, errorMessage: "ไม่พบข้อมูลเมนู" };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    
    addMenu: async (menuId, categoryId, menuName, menuPrice, description) => {
        var query = "INSERT INTO menus (menu_id, category_id, menu_name, menu_price, description) "
                  + "VALUES(?, ?, ?, ?, ?)";

        try {
            await pool.execute(query, [menuId, categoryId, menuName, menuPrice, description]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    
    updateMenu: async (menuId, categoryId, menuName, menuPrice, description) => {
        var query = "UPDATE menus SET "
                  + "category_id = ?, "
                  + "menu_name = ?, "
                  + "menu_price = ?, "
                  + "description = ? "
                  + "WHERE menu_id = ?";

        try {
            await pool.execute(query, [categoryId, menuName, menuPrice, description, menuId]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    
    deleteMenu: async (menuId) => {
        var query = "DELETE FROM menus WHERE menu_id = ?";

        try {
            await pool.execute(query, [menuId]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    sumSalesByStatus: async () => {
        var query = "SELECT b.sell_status_name, SUM(a.total_amount) AS total "
                  + "FROM orders a "
                  + "JOIN order_status b ON a.status_id = b.status_id "
                  + "GROUP BY b.sell_status_name";

        try {
            const [results] = await pool.query(query);
            return { isError: false, result: true, data: results };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    countMenuByCategory: async () => {
        var query = "SELECT b.category_name, COUNT(a.menu_id) as menu_count "
                  + "FROM menus a "
                  + "JOIN menu_category b ON a.category_id = b.category_id "
                  + "GROUP BY b.category_name";

        try {
            const [results] = await pool.query(query);
            return { isError: false, result: true, data: results };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    updateImageUrl: async (menuId, imageUrl) => {
        var query = "UPDATE menus SET image_url = ? WHERE menu_id = ?";

        try {
            await pool.execute(query, [imageUrl, menuId]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    }
};