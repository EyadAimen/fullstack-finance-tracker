"use client"

import { useState } from "react";
import Button from "../../components/formComponents/button";
import InputField from "../../components/formComponents/inputField";
import styles from "./page.module.css";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";
import LoadingComponent from "@/components/loadingComponent";
import { api } from "../utils/axios";
import { useRouter } from "next/navigation";

function Signin() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isloading, setIsLoading] = useState<boolean>(false);

    const router = useRouter();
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
        if(!password.trim()) {
            toast.error("Password cannot be empty");
            return false;
        }
        else if(!passwordRegex.test(password.trim())) {
            toast.error("Password must be at least 8 characters");
            return false;
        }
        return true;
    }

    const handleSubmit = async () => {
        if(!checkInputFields()) return;

        try {
            setIsLoading(true);

            await api.put("/auth", {
                email: email,
                password: password
            });
            router.replace("/");
        } catch(error: any) {
            if(error?.response.status === 500) {
                toast.error(error.data.message);
            }
        } finally {
            setIsLoading(true);
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.form}>
                <div className={styles.center}>
                    <h1 className="header">Welcome to FinanceTrack</h1>
                    <p className="small">Sign in to manage your finances</p>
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
                        label="Password"
                        placeholder="Enter Your Password"
                        value={password}
                        type="password"
                        setValue={setPassword}
                        rightLabel="Forgot Password?"
                    />
                </div>

                <div className={styles.margin}>
                    <Button name="Sign In" onClick={handleSubmit} />
                </div>
                    <div className={styles.center}>
                        <p className="text">Don't have an Account? <Link className="link" href="/signup">Sign Up</Link> </p>
                    </div>
            </div>
            {isloading && <LoadingComponent />}
            <Toaster />
        </div>
    );
}


export default Signin;