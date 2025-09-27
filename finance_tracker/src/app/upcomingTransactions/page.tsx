"use client";

import Button from "@/components/formComponents/button";
import InputField from "@/components/formComponents/inputField";
import Navbar from "@/components/navbar";
import Transaction from "@/components/transaction";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { api, setAuthHeader } from "../utils/axios";
import TransactionData from "../utils/transactionModel";
import styles from "./page.module.css";
import NewFutureAlert from "@/components/alerts/futureTransactions/newFutureAlert ";
import FutureAlert from "@/components/alerts/futureTransactions/futureUpdateAlert";
import EmptyComponent from "@/components/empty";
import { getUser } from "../utils/localStorage";
import { useRouter } from "next/navigation";

function Upcoming() {
    const [searchString, setSearchString] = useState<string>("");
    const [searchedItems, setSearchedItems] = useState<TransactionData[]>();
    const[transactions, setTransactions] = useState<TransactionData[]>();
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [showNewAlert, setShowNewAlert] = useState<boolean>(false);
    const [isUpdated, setIsUpdated] = useState<boolean>(true);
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
            const user = getUser("user");
            if (user && user.accessToken) {
                setAuthHeader(user.accessToken);
            } 
            else {
                router.replace("/signin");
            }
            const result = await api.get(`/FutureTransactions/${user.id}`);
            const data = result.data;
            setTransactions(data);
            setSearchedItems(data);
            toast.success("Data fetched successfully");

        } catch(error: any) {
            if(error?.response.status === 500) toast.error("Something went wrong in retrieving transaction data...") 
        }   
    }

    const completeFuture = async ( id: number, userID: number) => {
        
        try {
            await api.patch("/FutureTransactions", {id: id, userID: userID});
            setIsUpdated(true);
        } catch(error: any) {
            if(error?.response.status === 500) {
                toast.error("Something went wrong when updating the future transactions, please try again later");
            }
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
            <Navbar focus={1} />
            <main>
                <div className={styles.heading}>
                    <h1 className="header">Upcoming Transactions</h1>
                    <Button name="+ New Transaction" onClick={()=>setShowNewAlert(true)} />
                </div>
                {transactions?.length===0 ? <EmptyComponent text="No transactions, please add new transactions!" /> :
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
                                <th className="header">STATUS</th>
                            </tr>
                        </thead>
                        {searchedItems?.map((transaction) => <Transaction  key={transaction.id} status="Pending" transactonData={transaction} openALert={setShowAlert} sendTransactionData={setAlertForm} changeFromPendingToCompleted={()=>completeFuture(transaction.id, transaction.userID)} />)}
                    </table>
                    {showAlert && <FutureAlert
                        transactonData={alertForm}
                        onClose={setShowAlert}
                        setIsUpdated={setIsUpdated}
                    />}
                    
                </div>
                </div>
                }
                {showNewAlert && <NewFutureAlert
                    onClose={setShowNewAlert}
                    setIsUpdated={setIsUpdated}
                />}
            </main>
            <Toaster />
        </div>
    );
}


export default Upcoming;