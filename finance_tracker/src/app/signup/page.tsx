"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "../../components/formComponents/button";
import InputField from "../../components/formComponents/inputField";
import styles from "./page.module.css";
import CurrencySelection from "@/components/formComponents/currency";
import LoadingComponent from "@/components/loadingComponent";
import toast, { Toaster } from "react-hot-toast";
import { api } from "../utils/axios";
import { useRouter } from "next/navigation";


function Signup() {

    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [currency, setCurrency] = useState<string>("");
    const [goal, setGoal] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [isloading, setIsLoading] = useState<boolean>(false);

    const router = useRouter()
    const checkInputFields = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^.{8,}$/;
        if(!email.trim()) {
            toast.error("Email cannot be empty")
            return false;
        }
        else if(!emailRegex.test(email.trim())) {
            toast.error("Email must follow the template: example@mail.com")
            return false;
        }
        if(!username.trim()) {
            toast.error("Username cannot be empty")
            return false;
        }
        if(!goal) {
            toast.error("Sepnding goal cannot be empty")
            return false;
        }
        else if(!Number(goal)) {
            toast.error("Sepnding goal must be a number")
            return false;
        }
        if(!currency) {
            toast.error("Currency cannot be empty")
            return false;
        }
        if(!password.trim()) {
            toast.error("Password cannot be empty");
            return false;
        }
        else if(!passwordRegex.test(password.trim())) {
            toast.error("Password must be at least 8 characters");
            return false;
        }
        if(confirmPassword.trim() !== password.trim()) {
            toast.error("Confirm password must be equal to password ");
            return false;
        }

        return true;
    }
    const handleSubmit = async () => {
        if(!checkInputFields()) return;
        try {
            setIsLoading(true);
            await api.post("/auth", {
                username: username,
                email: email,
                goal: goal,
                currency: currency,
                password: password
            });
            router.replace("/");
        } catch (error: any) {
            if(error?.response.status === 500) {
                toast.error(error?.response.data.message);
            }
        } finally {
            setIsLoading(false);
        }
    }
    return (
        <div className={styles.container}>
            <div className={styles.form}>
                <div className={styles.center}>
                    <h1 className="header">Create Your account</h1>
                    <p className="small">Start your journey to financial clarity</p>
                </div>
                <div className={styles.margin}>
                    <InputField 
                        label="Email"
                        placeholder="Enter your Email"
                        value={email}
                        type="text"
                        setValue={setEmail}
                    />
                </div>
                <div className={styles.margin}>
                    <InputField 
                        label="Username"
                        placeholder="Enter your Username"
                        value={username}
                        type="text"
                        setValue={setUsername}
                    />
                </div>
                <div className={styles.margin}>
                    <InputField 
                        label="Goal"
                        placeholder="Enter your spending goal"
                        value={goal}
                        type="text"
                        setValue={setGoal}
                    />
                </div>

                <div className={styles.margin}>
                    <CurrencySelection  value={currency} setValue={setCurrency} />
                </div>

                <div className={styles.margin}>
                    <InputField 
                        label="Password"
                        placeholder="Enter Your Password"
                        value={password}
                        type="password"
                        setValue={setPassword}
                    />
                </div>

                <div className={styles.margin}>
                    <InputField 
                        label="Confirm Password"
                        placeholder="Re-enter Your Password"
                        value={confirmPassword}
                        type="password"
                        setValue={setConfirmPassword}
                    />
                </div>

                <div className={styles.margin}>
                    <Button name="Sign Up" onClick={handleSubmit} />
                </div>
                    <div className={styles.center}>
                        <p className="text">Already have an Account? <Link className="link" href="/signin">Sign in</Link> </p>
                    </div>
            </div>
            {isloading && <LoadingComponent />}
            <Toaster />
        </div>
    );
}

export default Signup;