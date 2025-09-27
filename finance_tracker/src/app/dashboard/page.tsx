"use client";

import Navbar from "@/components/navbar";
import styles from "./page.module.css";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, ResponsiveContainer } from 'recharts';
import { getUser } from "../utils/localStorage";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAuthHeader } from "../utils/axios";
import toast, { Toaster } from "react-hot-toast";
import { convertDateToMysqlFormat, getMonthName } from "../utils/dateFormatter";
import Button from "@/components/formComponents/button";
import LoadingComponent from "@/components/loadingComponent";

function Dashboard() {


const [sum, setSum] = useState<number>(0);
const [balance, setBalance] = useState<number>(0);
const [ai, setAi] = useState<string>();
const [isLoading, setIsLoading] = useState<boolean>(false);
const [categoryData, setCategoryData] = useState<{name:string, transaction: number}[]>([]);
const [monthData, setMonthData] = useState<{name:string, transaction: number}[]>([]);

const router = useRouter();
const user = getUser("user");


const getBalance = async () => {
    try {
        const result = await api.get(`/transactions/balance/${user.id}`);
        
        setBalance(result.data.balance);

    } catch (error: any) {
        if(error?.response.status === 500)
        toast.error("Error in getting the balance");
    }
}
const getSum = async () => {
    try {
        const result = await api.get(`/transactions/sum/${user.id}`);
        setSum(result.data.sum);

    } catch (error: any) {
        if(error?.response.status === 500)
        toast.error("Error in getting the sum");
    }
}

const getAISummary = async () => {
    try {
        const result = await api.get(`/ai/${user.id}`);
        if(result.data) setAi(result.data.recommendation);
    } catch (error: any) {
        if(error?.response.status === 500)
        toast.error("Error in getting the AI insights");
    }
}

const getCategoryData = async(category: string) => {
    try {
        const result = await api.get(`/transactions/sum/${user.id}/${category}`);
            setCategoryData(prevData => [
            ...prevData, 
            {name: category, transaction: result.data.sum ? Math.abs(result.data.sum) : 0}]);

    } catch (error: any) {
        if(error?.response.status === 500)
        toast.error(`Error in getting ${category} data`);
    }
}

const getMonthData = async(month: number) => {
    try {
        const result = await api.get(`/transactions/monthSum/${user.id}/${month}`);
            setMonthData(prevData => [
            ...prevData, 
            {name: getMonthName(month), transaction: result.data.sum ? Math.abs(result.data.sum) : 0}]);

    } catch (error: any) {
        if(error?.response.status === 500)
        toast.error(`Error in getting ${month} month data`);
    }
}

const generateAISummary = async () => {
    try {
        setIsLoading(true);
        const currentDate = convertDateToMysqlFormat(new Date().toISOString());
        console.log(currentDate)
        await api.post(`/ai`, {
            id: user.id,
            recommendationDate: currentDate 
        });

    } catch (error: any) {
        if(error?.response.status === 500)
        toast.error("Error in getting the AI insights");
    } finally {
        getAISummary();
        setIsLoading(false);
    }
}


useEffect(()=> {
    if (user && user.accessToken) {
        setAuthHeader(user.accessToken);
        if(!user.isVerified) router.replace("/emailVerification");
        else {
            getBalance();
            getSum();
            getCategoryData("Rent");
            getCategoryData("Utilities");
            getCategoryData("Groceries");
            getCategoryData("Transportation");
            getMonthData(6);
            getMonthData(7);
            getMonthData(8);
            getMonthData(9);
            getAISummary();
        }
    } 
    else {
        router.replace("/signin");
    }
}, [])

    return (
        <main>
            <Navbar focus={2} />
            <div className={styles.container}>
                <div className={styles.heading}>
                    <h1>Dashboard</h1>
                    <br />
                    <p className="small">Here is a snapshot of your financial health</p>
                </div>
            <div className={styles.balanceContainer}>
                <div className={styles.box}>
                    <h2 className="header">Balance</h2>
                    <p className={styles.money}>{balance} {user.currency}</p>
                </div>

                <div className={styles.box}>
                    <h2 className="heading">Left to Spend</h2>
                    <p className={styles.money}>{user.goal - Math.abs(sum)} {user.currency}</p>
                </div>

            </div>
                <div className={styles.chart}>
                    <h2 className="header">Category Breakdown</h2>
                    <ResponsiveContainer height="100%" width="100%">
                    <BarChart width={730} height={250} data={categoryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="transaction" fill="#f8aa35" />
                    </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className={styles.chart}>
                    <h2 className="header">Spending Time</h2>
                    <ResponsiveContainer>
                    <LineChart width={730} height={250} data={monthData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="transaction" stroke="#f8aa35" />
                    </LineChart>    
                    </ResponsiveContainer>
                </div>
                <div>
                    
                    <div className={styles.aiBox}>
                        <div className={styles.margin}>
                        <h2 className="header">AI insights</h2>
                        </div>
                        {new Date().getDay() <28 && !ai? <p className="text">no AI insights before 28th day of the month</p>: <p className="text">{ai}</p>}
                        {new Date().getDay() > 28 && !ai && <Button name="Generate AI Insights" onClick={()=> generateAISummary()} />}
                        {new Date().getDay() > 28 && ai && <p className="text">{ai}</p>}
                    </div>
                </div>
            </div>
            {isLoading && <div className={styles.overlayContainer}>
            <div className={styles.loadingContainer}>
            <LoadingComponent />
            </div>  
            </div>}
            <Toaster />
        </main>
    );
}

export default Dashboard;