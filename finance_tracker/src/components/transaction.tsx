
import TransactionData from "@/app/utils/transactionModel";
import styles from "./transaction.module.css";
import { formatDateString } from "@/app/utils/dateFormatter";
import { Dispatch, SetStateAction } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getUser } from "@/app/utils/localStorage";
type props = {
    status: string,
    transactonData: TransactionData,
    openALert: Dispatch<SetStateAction<boolean>>,
    sendTransactionData: Dispatch<SetStateAction<TransactionData>>,
    changeFromPendingToCompleted?:(id: number, userID: number) => Promise<void>
}


function Transaction({ status, transactonData, openALert, sendTransactionData, changeFromPendingToCompleted }: props) {
    const user = getUser("user");
    const handleClick = () => {
        sendTransactionData(transactonData);
        openALert(true);
    }

    const handleStatusClick = async(e: React.MouseEvent) => {
        e.stopPropagation();
        if(changeFromPendingToCompleted) {await changeFromPendingToCompleted(transactonData.id, transactonData.userID)}
    }
    
    return (
        <tbody className={styles.container} onClick={handleClick}>
            <AnimatePresence>
                <motion.tr className={styles.transaction}
                key={2}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                >
                <td className={styles.date}>{formatDateString(transactonData.transactionDate)}</td>
                <td className={styles.description}>{transactonData.note}</td>
                <td className={styles.category}>{transactonData.type}</td>
                <td className={Number(transactonData.cost) >=0 ?styles.amountPositive : styles.amountNegative}>{transactonData.cost} {user.currency}</td>
                <td className={status === "Completed"? styles.completed : styles.pending} onClick={handleStatusClick} >{status}</td>
                    
                </motion.tr>
            </AnimatePresence>
            
        </tbody>
    );
}


export default Transaction;