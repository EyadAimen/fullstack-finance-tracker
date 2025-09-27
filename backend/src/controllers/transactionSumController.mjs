import mysqlQuery from "../utils/query.mjs"

const getBalance = async (request, response) => {
    const { id } = request.params;
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    try {
        const result = await mysqlQuery(`SELECT SUM(cost) as balance FROM transaction WHERE userID = '${id}' AND MONTH(transactionDate) = '${currentMonth}'`)
        const balance = result[0][0];
        if(!balance.balance) return response.status(200).json(null);
        response.status(200).json(balance);

    } catch(error) {
        return response.status(500).json({ message: "Server Error, please try again later!" });
    }
}

const getSum = async (request, response) => {
    const { id } = request.params;
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    try {
        const result = await mysqlQuery(`SELECT SUM(cost) as sum FROM transaction WHERE userID = '${id}' AND MONTH(transactionDate) = '${currentMonth}' AND income = 0`)
        const sum = result[0][0];
        if(!sum.sum) return response.status(200).json(null);
        response.status(200).json(sum);

    } catch(error) {
        return response.status(500).json({ message: "Server Error, please try again later!" });
    }
}


const getCategorySum = async (request, response) => {
    const { id, category } = request.params;
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    try {
        const result = await mysqlQuery(`SELECT SUM(cost) as sum FROM transaction WHERE userID = '${id}' AND MONTH(transactionDate) = '${currentMonth}' AND type = '${category}'`)
        const sum = result[0][0];
        if(!sum) return response.status(200).json(null);
        response.status(200).json(sum);

    } catch(error) {
        console.log(error)
        return response.status(500).json({ message: "Server Error, please try again later!" });
    }
}

const getMonthSum = async (request, response) => {
    const { id, month } = request.params;
    
    try {
        const result = await mysqlQuery(`SELECT SUM(cost) as sum FROM transaction WHERE userID = '${id}' AND MONTH(transactionDate) = '${month}' AND income = 0;`)
        const sum = result[0][0];
        if(!sum) return response.status(200).json(null);
        response.status(200).json(sum);

    } catch(error) {
        console.log(error)
        return response.status(500).json({ message: "Server Error, please try again later!" });
    }
}



export  {
    getBalance,
    getSum,
    getCategorySum,
    getMonthSum
};