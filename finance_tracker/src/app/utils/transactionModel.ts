type TransactionData =  {
    id: number;
    cost: number;
    income: number;
    userID: number;
    transactionDate: string;
    note?: string;
    type: string;
}

export default TransactionData;