"use client";

import Navbar from "@/components/navbar";
import styles from "./page.module.css";
import InputField from "@/components/formComponents/inputField";
import CurrencySelection from "@/components/formComponents/currency";
import { useEffect, useState } from "react";
import { api, setAuthHeader } from "../utils/axios";
import toast, { Toaster } from "react-hot-toast";
import Button from "@/components/formComponents/button";
import { getUser, setUser } from "../utils/localStorage";
import { useRouter } from "next/navigation";
import LoadingComponent from "@/components/loadingComponent";
import DeleteAlert from "@/components/alerts/deleteAlert";

function Settings() {
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [currency, setCurrency] = useState<string>("");
    const [spendingGoal, setSpendingGoal] = useState<string>("");
    const[isLoading, setIsLoading] = useState<boolean>(false);
    const [showAlert, setShowAlert] = useState<boolean>(false);

    const router = useRouter();
    const user = getUser("user");
    useEffect(()=> {
        if (user && user.accessToken) {
            setAuthHeader(user.accessToken);
            if(!user.isVerified) router.replace("/emailVerification");
            else {
                setUsername(user.username);
                setEmail(user.email);
                setCurrency(user.currency);
                setSpendingGoal(user.goal);
            }
        } 
        else {
            router.replace("/signin");
        }

    }, []);


    const validateInputFields = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!username) {
            toast.error("Username cannot be empty")
            return false;
        }
        if(!email) {
            toast.error("Email cannot be empty")
            return false;
        }
        else if(!emailRegex.test(email)) {
            toast.error("Email must follow the template: example@mail.com")
            return false;
        }
        if(!currency) {
            toast.error("Currency cannot be empty")
            return false;
        }
        if(!spendingGoal) {
            toast.error("Sepnding goal cannot be empty")
            return false;
        }
        else if(!Number(spendingGoal)) {
            toast.error("Sepnding goal must be a number")
            return false;
        }

        return true;
    }

    const handleSubmit = async () => {
        if(!validateInputFields()) return;
        try {
            setIsLoading(true);
            setUser("user", {
                id: user.id,
                username: username,
                email: email,
                goal: spendingGoal,
                currency: currency,
                accessToken: user.accessToken,
                isVerified: user.isVerified,
                verificationToken: user.verificationToken
            });
            
            const update = await api.put("/user", {
                id: user.id, 
                username: username, 
                email: email, 
                goal: spendingGoal, 
                currency: currency
            });
            
            toast.success(update.data.message);  
        } catch(error :any) {
            if(error?.response.status === 500) toast.error("Error in submitting your changes, Please try again!");
        } finally {
            setIsLoading(false);
        }
    }

    const handleLogout = async () => {
        try {
            setIsLoading(true);
            const result = await api.get("/auth/logout");
            setUser("user", {});
            toast.success(result.data.message);
            router.replace("/");
        } catch (error) {
            toast.error("Error in logging out");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main>
            <Navbar />
            <div className={styles.container}>
                <div className={styles.contentContainer}>

                <div className={styles.section}>
                    <h1 className="header">Account Settings</h1>
                    <br/>
                    <p className="small">Manage your account settings and preferences</p>
                </div>

                <div className={styles.middleSection}>
                    <h2 className="header">Spending Goal</h2>
                    <br />
                    <div className={styles.inputFieldWidth}>
                        <InputField label="Monthly spending goal" type="text" placeholder="Enter your spending goal" value={spendingGoal} setValue={setSpendingGoal} />
                    </div>
                </div>
                <div className={styles.middleSection}>
                    <h2>Currency</h2>
                    <br />
                    <div className={styles.inputFieldWidth}>
                        <CurrencySelection value={currency} setValue={setCurrency} />
                    </div>
                </div>

                <div className={styles.middleSection}>
                    <h2>Account Information</h2>
                    <br />
                    <div className={styles.account}>
                        <div className={styles.inputFieldWidth}>
                            <InputField label="Username" placeholder="Enter your username" type="text" value={username} setValue={setUsername}/>
                        </div>
                        <div className={styles.inputFieldWidth}>
                            <InputField label="Email" placeholder="Enter your email" type="email" value={email} setValue={setEmail}/>
                        </div>
                    </div>
                </div>
                <div className={styles.middleSection}>
                    <div className={styles.button}>
                        <Button name="Submit Changes" onClick={handleSubmit}/>
                    </div>
                </div>
                
                <div className={styles.buttonsContainer}>
                    <Button name="Log Out" onClick={handleLogout} isDelete={true} />
                    <Button name="Delete Account" onClick={()=>setShowAlert(true)} isDelete={true} />
                    <Button name="Change password" onClick={()=>{toast.success("changed successfully")}} />
                </div>
                </div>
            </div>
            {isLoading && <LoadingComponent />}
            <Toaster />
            {showAlert && <DeleteAlert onClose={setShowAlert} />}
        </main>
    )
}



export default Settings;