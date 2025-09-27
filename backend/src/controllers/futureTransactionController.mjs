import mysqlQuery from "../utils/query.mjs";

const getAllUserFutureTransactions = async (request, response) => {
    const { id } = request.params;
    
    try {      
        const result = await mysqlQuery(`SELECT * FROM FutureTransaction WHERE userID = '${id}' ORDER BY id DESC;`);
        return response.status(200).json(result[0]);
    } catch(error) {
        return response.sendStatus(404);
    }
};


const createNewFutureTransaction = async (request, response) => {
    const { cost, transactionDate, type, userID, note } = request.body;
    const newCost = cost*-1;
    try {
        if(note) {
            await mysqlQuery(`INSERT INTO FutureTransaction (cost, transactionDate, type, userID, note) Values (
                '${newCost}', '${transactionDate}', '${type}', '${userID}', '${note}');`);
            }
            else {
                await mysqlQuery(`INSERT INTO FutureTransaction (cost, transactionDate, type, userID) Values (
                    '${newCost}', '${transactionDate}', '${type}', '${userID}');`);
            }
        return response.status(201).json({ message: "Transaction created successfully" });
    } catch (error) {
        return response.status(500).json({ message: "Error in creating the transaction", error: error });
    }
}


const deleteFutureTransaction = async (request, response) => {
    const { id } = request.params;
    try {
        await mysqlQuery(`DELETE FROM FutureTransaction WHERE id = '${id}';`);
        return response.status(200).send({ message: "Transaction deleted successfully" });
    } catch (error) {
        return response.sendStatus(400);
    }
}

const updateFutureTransaction = async (request, response) => {
    const { id, cost, transactionDate, type, note } = request.body;
    let newCost = cost;
    if(cost > 0)  newCost = cost*-1;
    
    try {
        await mysqlQuery(`UPDATE FutureTransaction 
                        SET cost = '${newCost}', 
                        transactionDate = '${transactionDate}', 
                        type = '${type}',  
                        note = '${note}'
                        WHERE id = '${id}';`);
        return response.status(200).send({ message: "Transaction updated successfully" });
    } catch (error) {
        return response.status(400).send({ error: error });
    }
}

const updateDoneFutureTransaction = async (request, response) => {
    const { id, userID } = request.body;
    
    try {      
        const result = await mysqlQuery(`SELECT * FROM FutureTransaction WHERE userID = '${userID}' AND id = '${id}';`);
        const transaction = result[0][0];
        console.log(id, userID, "Iam here")
        transaction.transactionDate = new Date(transaction.transactionDate).toISOString().slice(0, 10);
        console.log(transaction.transactionDate)
        if(transaction.note) {
            await mysqlQuery(`INSERT INTO Transaction (cost, transactionDate, type, userID, income, note) Values (
                '${transaction.cost}', '${transaction.transactionDate}', '${transaction.type}', '${transaction.userID}', '0', '${transaction.note}');`);
            }
            else {
                await mysqlQuery(`INSERT INTO Transaction (cost, transactionDate, type, userID, income) Values (
                    '${transaction.cost}', '${transaction.transactionDate}', '${transaction.type}', '${transaction.userID}', '0');`);
            }
        await mysqlQuery(`DELETE FROM FutureTransaction WHERE id = '${id}';`);
        return response.status(201).json({ message: "Transaction is done" })
    } catch(error) {
        return response.status(500).json({ error: error });
    }
}



export {
    getAllUserFutureTransactions,
    createNewFutureTransaction,
    deleteFutureTransaction,
    updateFutureTransaction,
    updateDoneFutureTransaction
}