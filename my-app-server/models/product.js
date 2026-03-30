const pool = require('../db_pool');

module.exports = {

    // 🟢 ดึงเมนูทั้งหมด
    getAllProducts: async () => {
        var query = "SELECT * FROM menus";

        try {
            const [results, fields] = await pool.query(query);

            return {
                isError: false,
                result: true,
                data: results
            };
        } catch (err) {
            return {
                isError: true,
                result: false,
                errorMessage: err.message
            };
        }
    },

};