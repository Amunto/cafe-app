const pool = require('../db_pool');

module.exports = {
    getAllUsers: async () => {
       
        var query = "SELECT a.user_id, a.username, a.first_name, a.last_name, b.role_name,b.role_name, "
                    + "DATE_FORMAT(a.regist_date, '%Y-%m-%d %H:%i:%s') as regist_date "
                    + "FROM users a "
                    + "JOIN roles b ON a.role_id = b.role_id";

        try {
            const [results] = await pool.query(query);
            return { isError: false, result: true, data: results };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

  
    getUserDetail: async (userId) => {
        var query = "SELECT user_id, username, first_name, last_name, role_id, "
                    + "DATE_FORMAT(regist_date, '%Y-%m-%d %H:%i:%s') as regist_date "
                    + "FROM users WHERE user_id = ?";

        try {
            const [results] = await pool.execute(query, [userId]);
            if (results.length > 0) {
                return { isError: false, result: true, data: results[0] };
            }
            return { isError: false, result: false, errorMessage: "ไม่พบข้อมูล" };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

   
    addUser: async (username, password, firstName, lastName, roleId, registDate) => {
        var query = "INSERT INTO users (username, password, first_name, last_name, role_id, regist_date) "
                    + "VALUES(?, ?, ?, ?, ?, STR_TO_DATE(?, '%Y-%m-%d %T'))";

        try {
            await pool.execute(query, [username, password, firstName, lastName, roleId, registDate]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

   
    updateUser: async (userId, username, firstName, lastName, roleId, registDate) => {
        var query = "UPDATE users SET "
                    + "username = ?, "
                    + "first_name = ?, "
                    + "last_name = ?, "
                    + "role_id = ?, "
                    + "regist_date = STR_TO_DATE(?, '%Y-%m-%d %T') "
                    + "WHERE user_id = ?";

        try {
            await pool.execute(query, [username, firstName, lastName, roleId, registDate, userId]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    
    deleteUser: async (userId) => {
        var query = "DELETE FROM users WHERE user_id = ?";

        try {
            await pool.execute(query, [userId]);
            return { isError: false, result: true };
        } catch (err) {
            return { isError: true, result: false, errorMessage: err.message };
        }
    },

    getAllRoles: async () => {
    const query = "SELECT role_id, role_name FROM roles";

    try {
        const [results] = await pool.query(query);
        return { isError: false, result: true, data: results };
    } catch (err) {
        return { isError: true, result: false, errorMessage: err.message };
    }
}
}
    