const pool = require('../db_pool'); 

module.exports = {
    checkUsername: async (authRequest) => {
       
        const query = "SELECT * FROM users WHERE MD5(username) = ?";

        try {
            const [results] = await pool.query(query, [authRequest]);

            
            const isValid = results.length === 1;

            return {
                isError: false,
                result: isValid,
                data: results 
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
            SELECT 
                a.user_id, 
                a.username, 
                a.first_name, 
                a.last_name, 
                a.role_id, 
                b.role_name 
            FROM users a 
            JOIN roles b ON a.role_id = b.role_id 
            WHERE MD5(CONCAT(a.username, '&', a.password)) = ?
        `;
    
        try {
            const [results] = await pool.query(query, [authenSignature]);

            const isValid = results.length === 1;

            return {
                isError: false,
                result: isValid,
                data: results
            };
        } catch (err) {
            return {
                isError: true,
                errorMessage: err.message
            };
        }
    }
}