const pool = require('../db_pool');

module.exports = {

    // 🟢 create
    createOrder: async (menu_id, no_of_sell, buyer_id) => {
    
        var query = "INSERT INTO sell (" +
                    "menu_id, " +
                    "no_of_sell, " +
                    "buyer_id, " +
                    "total_cost, " +
                    "sell_date, " +
                    "sell_status_id) " +
                    "VALUES (?, ?, ?, 0, NOW(), 1)";

        try {
            const [results, fields] = await pool.execute(query, [
                menu_id, no_of_sell, buyer_id
            ]);

            return {isError: false, result: true, data: results};
        } catch (err) {
            return {isError: true, result: false, errorMessage: err.message};
        }
    },


    // 🔴 delete
    deleteOrder: async (sell_id) => {
        var query = "DELETE FROM sell WHERE sell_id = ?";

        try {
            const [results, fields] = await pool.execute(query, [sell_id]);

            return {isError: false, result: true};
        } catch (err) {
            return {isError: true, result: false, errorMessage: err.message};
        }
    },

    // ✔ confirm (คำนวณราคา + เปลี่ยน status)
    confirmOrder: async (sell_id) => {

        // 1. ดึงข้อมูล menu + จำนวน
        var querySelect = "SELECT menu_price, s.no_of_sell " +
                          "FROM sell s " +
                          "JOIN menus m ON s.menu_id = m.menu_id " +
                          "WHERE s.sell_id = ?";

        try {
            const [items, fields] = await pool.execute(querySelect, [sell_id]);

            let total = items[0].menu_price * items[0].no_of_sell;

            // 2. update total + status
            var queryUpdate = "UPDATE sell SET " +
                              "total_cost = ?, " +
                              "sell_status_id = 2 " +
                              "WHERE sell_id = ?";

            await pool.execute(queryUpdate, [total, sell_id]);

            return {isError: false, result: true, data: {total_cost: total}};

        } catch (err) {
            return {isError: true, result: false, errorMessage: err.message};
        }
    },


    // ดูรายการทั้งหมด
    getAllOrders: async () => {
        var query = "SELECT s.sell_id, m.menu_name, s.no_of_sell, s.total_cost, s.sell_date, st.sell_status_name " +
                    "FROM sell s " +
                    "JOIN menus m ON s.menu_id = m.menu_id " +
                    "JOIN sell_status st ON s.sell_status_id = st.sell_status_id";

        try {
            const [results, fields] = await pool.query(query);

            return {isError: false, result: true, data: results};
        } catch (err) {
            return {isError: true, result: false, errorMessage: err.message};
        }
    },

    countMenuBySell: async () => {
    var query = "SELECT m.menu_name, SUM(s.no_of_sell) AS total_sales"+
        "FROM sell s " +
        "JOIN menus m ON s.menu_id = m.menu_id"+
        "GROUP BY m.menu_name";

    try {
        const [results] = await pool.query(query);
        return { isError: false, result: true, data: results };
    } catch (err) {
        return { isError: true, result: false, errorMessage: err.message };
    }
    }

};