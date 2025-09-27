"use client";

import Button from "@/components/formComponents/button";
import Navbar from "../../components/navbar";
import styles from "./page.module.css";
import InputField from "@/components/formComponents/inputField";
import { useEffect, useState } from "react";
import Transaction from "@/components/transaction";
import { api, setAuthHeader } from "../utils/axios";
import toast, { Toaster } from "react-hot-toast";
import {formatDateString} from "../utils/dateFormatter";
import Alert from "@/components/alerts/updateAlert";
import TransactionData from "../utils/transactionModel";
import NewAlert from "@/components/alerts/newAlert";
import { getUser } from "../utils/localStorage";
import EmptyComponent from "@/components/empty";
import LoadingComponent from "@/components/loadingComponent";
import { useRouter } from "next/navigation";



function Home() {
    const [searchString, setSearchString] = useState<string>("");
    const [searchedItems, setSearchedItems] = useState<TransactionData[]>();
    const[transactions, setTransactions] = useState<TransactionData[]>();
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [showNewAlert, setShowNewAlert] = useState<boolean>(false);
    const [isUpdated, setIsUpdated] = useState<boolean>(true);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [alertForm, setAlertForm] = useState<TransactionData>({
        id: 0,
        cost: 0,
        income: 0,
        userID: 0,
        transactionDate: "",
        note: "",
        type: "",
    });

    const router = useRouter();
    const getTransactions = async () => {
        try {
            setIsLoading(true)
            const user = getUser("user");
            if (user && user.accessToken) {
                setAuthHeader(user.accessToken);
                if(!user.isVerified) router.replace("/emailVerification");
            }
            else {
                router.replace("/signin");
            }
            const result = await api.get(`/transactions/${user.id}`);
            const data = result.data;
            setTransactions(data);
            console.log(transactions)
            setSearchedItems(data);
            toast.success("Data fetched successfully");

        } catch(error: any) {
            if(error?.response.status === 500) toast.error("Something went wrong in retrieving transaction data...") 
        } finally {
            setIsLoading(false)
        }
        
    }
    useEffect(()=> {
        if(isUpdated) {
            getTransactions();
            setIsUpdated(false);
        }
    },[isUpdated]);

    useEffect(()=> {
        if(searchString === "") setSearchedItems(transactions);
        else {
            const items = searchedItems?.filter((item) => item.note?.trim().toLowerCase().includes(searchString.trim().toLowerCase()) || item.type.trim().toLowerCase().includes(searchString.trim().toLowerCase()));
            setSearchedItems(items); 
        }
    }, [searchString]);


    return(

        <div>
            <Navbar focus={0} />
            
            <main>
                <div className={styles.heading}>
                    <h1 className="header">Completed Transactions</h1>
                    <Button name="+ New Transaction" onClick={()=>setShowNewAlert(true)} />
                </div>
                {!transactions? <EmptyComponent text="No transactions, please add new transactions!" /> : 
                
                <div>

                <div className={styles.search}>
                    <InputField 
                    type="text" 
                    label="" 
                    value={searchString} 
                    setValue={setSearchString}
                    placeholder="Search transactions by description, category..."
                    />
                </div>
                <div className={styles.transactionsContainer}>
                    <table className={styles.transactions}>
                        <thead>
                            <tr>
                                <th className="header">DATE</th>
                                <th className="header">DESCRIPTION</th>
                                <th className="header">CATEGORY</th>
                                <th className="header">AMOUNT</th>
                                <th className="header">COMPLETED</th>
                            </tr>
                        </thead>
                        {searchedItems?.map((transaction) => <Transaction  key={transaction.id} status="Completed" transactonData={transaction} openALert={setShowAlert} sendTransactionData={setAlertForm} />)}
                    </table>
                    {showAlert && <Alert
                        transactonData={alertForm}
                        onClose={setShowAlert}
                        setIsUpdated={setIsUpdated}
                    />}

                </div>
                </div>
                }
                {showNewAlert && <NewAlert
                    onClose={setShowNewAlert}
                    setIsUpdated={setIsUpdated}
                />}
                {isLoading && <LoadingComponent />}
            </main>
            <Toaster />
        </div>
    );
}

export default Home;