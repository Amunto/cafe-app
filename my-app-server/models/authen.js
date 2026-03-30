const pool = require('../db_pool');

module.exports = {
    checkUsername: async (authRequest) => {
        const query = "SELECT * FROM employee WHERE MD5(username) = ?";

        try {
            const [results] = await pool.query(query, [authRequest]);

            const isExist = results.length === 1;

            return {
                isError: false,
                result: isExist,
                data: isExist ? results[0] : null 
            };
        } catch(err) {
            return {
                isError: true,
                errorMessage: err.message
            };
        }
    },

    
    accessRequest: async (authenSignature) => {
        
        const query = `
            SELECT a.emp_id, a.username, a.first_name, a.last_name, a.role_id, b.role_name 
            FROM employee a 
            JOIN role b ON a.role_id = b.role_id 
            WHERE MD5(CONCAT(a.username, '&', a.password)) = ?
        `;
    
        try {
            const [results] = await pool.query(query, [authenSignature]);

            const isAuthenticated = results.length === 1;

            return {
                isError: false,
                result: isAuthenticated,
                data: isAuthenticated ? results[0] : null
            };
        } catch (err) {
            return {
                isError: true,
                errorMessage: err.message
            };
        }
    }
};