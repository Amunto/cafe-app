const pool = require('../db_pool');

module.exports = {
    getAllMenus: async () => {
        var query = "SELECT menu_id, menu_name, menu_price FROM menus";
        
        try {
            const [results] = await pool.query(query);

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
    }
};