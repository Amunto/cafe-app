const pool = require('./db_pool');

async function getData2() {
    var query = "SELECT * FROM users WHERE role_id = ?";
    
    try {
        const [results, fields] = await pool.execute(query, [1]); 
        return results;
    } catch (err) {
        console.log(err);
    }
}

async function doQuery2() {
    var data = await getData2();

    if (data) {
        console.log("ROWS: " + data.length);
        console.log(data);
    }
}

doQuery2();