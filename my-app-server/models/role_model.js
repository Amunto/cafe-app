const pool = require('../db_pool');

module.exports = {
    getAllRoles: async () => {
        var query = "SELECT role_id, role_name FROM roles";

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