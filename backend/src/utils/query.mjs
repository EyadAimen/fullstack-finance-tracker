import mysql from "../server.mjs";


const mysqlQuery = async(query) => {
    return await mysql.promise().query(query);
}

export default mysqlQuery;