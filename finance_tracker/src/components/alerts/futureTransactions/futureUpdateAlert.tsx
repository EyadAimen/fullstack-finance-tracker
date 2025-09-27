import React, { useState, useEffect, MouseEventHandler, Dispatch, SetStateAction } from 'react';
import styles from './futureUpdateAlert.module.css';
import TransactionData from '@/app/utils/transactionModel';
import { formatDateString, convertDateToMysqlFormat } from '@/app/utils/dateFormatter';
import InputField from '../../formComponents/inputField';
import CategoryOptions from '../../formComponents/categories';
import Button from '../../formComponents/button';
import toast, { Toaster } from 'react-hot-toast';
import {api} from '@/app/utils/axios';
import RadioButton from '../../formComponents/radioButton';
import DatePicker from '@/components/formComponents/datePicker';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingComponent from '@/components/loadingComponent';



type props = {
  transactonData: TransactionData;
  onClose: Dispatch<SetStateAction<boolean>>;
  setIsUpdated: Function
}

function FutureAlert ({ transactonData, onClose, setIsUpdated }: props) {
  const [amountError, setAmountError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  const [date, setDate] = useState<string>(transactonData.transactionDate);
  const [note, setNote] = useState<string>(transactonData.note?? "");
  const [amount, setAmount] = useState<string>(transactonData.cost.toString());
  const [category, setCategory] = useState<string>(transactonData.type);

  const handleBoxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const checkInputFields = () => {
    if(!amount) {
      toast.error("Amount cannot be empty");
      setAmountError(true);
    }
    else if(!Number(amount)) {
      toast.error("Amount must be a number");
      setAmountError(true);
    }
    else {
      setAmountError(false);
    }
  }

  const handleSubmit = async () => {
    checkInputFields();
    try {
      
      if(!amountError) {
        setIsLoading(true);
        const updatedTransaction = {
          id: transactonData.id,
          userID: transactonData.userID,
          note: note,
          cost: amount,
          type: category,
          transactionDate : convertDateToMysqlFormat(date)
        };
        
        await api.put("/futureTransactions", updatedTransaction);
        toast.success("Transaction updated successfully");
        setIsUpdated(true);
        setTimeout(() =>onClose(false), 1000)

      }
    } catch (error: any) {
      if(error?.response.status === 500) toast.error("An error occured when updating the data, please try again")
    } finally {
      setIsLoading(false);
    }
  }


  const handleDelete = async() => {
    try {
      await api.delete(`/futureTransactions/${transactonData.id}`);
      toast.success("Transaction deleted successfully");
      setIsUpdated(true);
      setTimeout(() =>onClose(false), 1000)
    } catch(error: any) {
      if(error?.response.status === 500) toast.error("Error in deleting the transaction");
    }
  }

  return (
    <AnimatePresence>

    <motion.div 
        className={styles.overlayContainer} 
        onClick={()=>onClose(false)} 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}>
      <motion.div 
        className={styles.modalContent}
        onClick={handleBoxClick}
        initial={{ y: -50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -50, opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        <div className={styles.margin}><h2 className='header'>Update Transaction</h2></div>
        <div className={styles.margin}>
          <InputField label="Description" placeholder="Enter a note (optional)" type="textarea" value={note} setValue={setNote} />
        </div>
        <div className={styles.margin}>
          <InputField label="Amount" placeholder="Enter your amount" type="text" value={amount} setValue={setAmount} />
        </div>
        <div className={styles.margin}>
          <DatePicker value={date} onChange={setDate} />
        </div>
        <div className={styles.margin}>
          <CategoryOptions  defaultValue={category} setValue={setCategory}/>
        </div>

        <div className={styles.margin}>
          <div className={styles.buttonsPosition}>
            <div className={styles.buttons}>
              <Button name="Delete" onClick={handleDelete} isDelete={true} />
            </div>
            <div className={styles.buttons}>
              <Button name="Submit Changes" onClick={handleSubmit}/>
            </div>
          </div>
        </div>
        <div>
        </div>

      </motion.div>
      {isLoading && <LoadingComponent />}
      <Toaster />
    </motion.div>
    </AnimatePresence>
  );
};

export default FutureAlert;

