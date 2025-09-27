import React, { useState, Dispatch, SetStateAction } from 'react';
import styles from './deleteAlert.module.css';

import Button from '../formComponents/button';
import toast, { Toaster } from 'react-hot-toast';

import { AnimatePresence, motion } from 'framer-motion';
import LoadingComponent from '../loadingComponent';
import { getUser, setUser } from '@/app/utils/localStorage';
import { api } from '@/app/utils/axios';
import { useRouter } from 'next/navigation';



type props = {
  onClose: Dispatch<SetStateAction<boolean>>;
}

function DeleteAlert ({ onClose }: props) {

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const handleBoxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

 
  const handleDelete = async () => {
    try {
            setIsLoading(true);
            const user = getUser("user");
            const result = await api.delete(`/auth/${user.id}`);
            setUser("user", {});
            toast.success(result.data.message);
            router.replace("/");
        } catch (error: any) {
            if(error?.response.status === 500) toast.error(error.data.message);
        } finally {
            setIsLoading(false);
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
        <div className={styles.margin}><h2 className='header'>Are you sure you want to delete your account?</h2></div>
        
        <div className={styles.buttonsMargin}>
          <div className={styles.button}>
            <Button name="Yes" onClick={handleDelete} isDelete={true} />
          </div>
          <div className={styles.button}>
            <Button name="No" onClick={()=>onClose(false)} />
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

export default DeleteAlert;

