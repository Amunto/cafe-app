const pool = require('./db_pool');

async function getData() {
    var query = "SELECT * FROM users"; 
    
    try {
        const [results, fields] = await pool.query(query);
        return results;
    } catch (err) {
        console.log(err);
    }
}

async function doQuery() {
    var data = await getData();
    
    if (data) {
        console.log("ROWS: " + data.length);
        console.log(data);
    } else {
        console.log("No data found or Error occurred");
    }
}

doQuery();