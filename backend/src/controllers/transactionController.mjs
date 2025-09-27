import mysqlQuery from "../utils/query.mjs";

const getAllUserTransactions = async (request, response) => {
    const { id } = request.params;
    
    try {      
        const result = await mysqlQuery(`SELECT * FROM Transaction WHERE userID = '${id}' ORDER BY id DESC;`);
        if(result[0].length === 0) return response.status(204).json({ message: "Couldn't find any transactions" });
        return response.status(200).json(result[0]);
    } catch(error) {
        return response.sendStatus(500);
    }
};


const createNewTransaction = async (request, response) => {
    const { cost, transactionDate, type, userID, income, note } = request.body;
    let newCost = Math.abs(cost);
    if(Number(income) === 0) newCost = newCost*-1; 
    try {
        if(note) {
            await mysqlQuery(`INSERT INTO Transaction (cost, transactionDate, type, userID, income, note) Values (
                '${newCost}', '${transactionDate}', '${type}', '${userID}', '${income}', '${note}');`);
            }
            else {
                await mysqlQuery(`INSERT INTO Transaction (cost, transactionDate, type, userID, income) Values (
                    '${newCost}', '${transactionDate}', '${type}', '${userID}', '${income}');`);
            }
        return response.status(201).json({ message: "Transaction created successfully" });
    } catch (error) {
        return response.status(500).json({ message: "Error in creating the transaction" });
    }
}


const deleteTransaction = async (request, response) => {
    const { id } = request.params;
    try {
        await mysqlQuery(`DELETE FROM Transaction WHERE id = '${id}';`);
        return response.status(200).send({ message: "Transaction deleted successfully" });
    } catch (error) {
        return response.sendStatus(500);
    }
}

const updateTransaction = async (request, response) => {
    const { id, userID, cost, transactionDate, type, income, note } = request.body;
    let newCost = Math.abs(cost);
    if(Number(income) === 0) newCost = newCost*-1; 
    console.log(request.body);
    try {
        await mysqlQuery(`UPDATE Transaction 
                        SET cost = '${newCost}', 
                        transactionDate = '${transactionDate}', 
                        type = '${type}', 
                        income = '${income}', 
                        note = '${note}',
                        userID = '${userID}'
                        WHERE id = '${id}';`);
        return response.status(200).send({ message: "Transaction updated successfully" });
    } catch (error) {
        return response.status(500).send({ error: error });
    }
}



export {
    getAllUserTransactions,
    createNewTransaction,
    deleteTransaction,
    updateTransaction
}