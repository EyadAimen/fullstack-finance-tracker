import React, { useState, useEffect, MouseEventHandler, Dispatch, SetStateAction } from 'react';
import styles from './newFutureAlert.module.css';
import { convertDateToMysqlFormat } from '@/app/utils/dateFormatter';
import InputField from '../../formComponents/inputField';
import CategoryOptions from '../../formComponents/categories';
import Button from '../../formComponents/button';
import toast, { Toaster } from 'react-hot-toast';
import {api} from '@/app/utils/axios';
import RadioButton from '../../formComponents/radioButton';
import DatePicker from '@/components/formComponents/datePicker';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingComponent from '@/components/loadingComponent';
import { getUser } from '@/app/utils/localStorage';



type props = {
  onClose: Dispatch<SetStateAction<boolean>>;
  setIsUpdated: Function
}

function NewFutureAlert ({ onClose, setIsUpdated }: props) {

  const [amountError, setAmountError] = useState<boolean>(true);
  const [categoryError, setCategoryError] = useState<boolean>(true);
  const [dateError, setDateError] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  
  const [date, setDate] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [category, setCategory] = useState<string>("");

  const handleBoxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const checkInputFields = () => {
    if(!amount) {
      toast.error("Amount cannot be empty");
      return false;
    }
    else if(!Number(amount)) {
      toast.error("Amount must be a number");
      return false;
    }

    if(!category) {
      toast.error("Please select a category");
      return false;
    } 

    if(!date) {
        toast.error("Please select a date");
        return false;
    }
    return true;
  }

  const handleSubmit = async () => {
    if(!checkInputFields()) return;
    try {
      setIsLoading(true);
      const user = getUser("user");
      const newTransaction = { 
        userID: user.id,
        note: note,
        cost: amount,
        type: category,
        transactionDate : convertDateToMysqlFormat(date)
      };
        
      await api.post("/FutureTransactions", newTransaction);
      toast.success("Transaction created successfully");
      setIsUpdated(true);
      
      setTimeout(() =>onClose(false), 1000)
      
    } catch (error: any) {
      if(error?.response.status === 500) toast.error("An error occured when updating the data, please try again")
    } finally {
      setIsLoading(false)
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
        <div className={styles.margin}><h2 className='header'>New Transaction</h2></div>
        <div className={styles.margin}>
          <InputField label="Description" placeholder="Enter a note (optional)" type="textarea" value={note} setValue={setNote} />
        </div>
        <div className={styles.margin}>
          <InputField label="Amount" placeholder="Enter your amount" type="text" value={amount} setValue={setAmount} />
        </div>
        <div className={styles.margin}>
          <CategoryOptions  defaultValue={category} setValue={setCategory}/>
        </div>
        <div className={styles.margin}>
          <DatePicker value={date} onChange={setDate} />
        </div>

        <div className={styles.margin}>
          <div className={styles.buttonsPosition}>
            <div className={styles.buttons}>
              <Button name="Create New Transaction" onClick={handleSubmit}/>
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

export default NewFutureAlert;

