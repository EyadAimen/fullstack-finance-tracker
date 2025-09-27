"use client";

import styles from "./page.module.css";
import { useState } from "react";
import Button from "@/components/formComponents/button";
import toast, { Toaster } from "react-hot-toast";
import VerificationCodeInput from "@/components/formComponents/codeVerificationComponent";
import { getUser, setUser } from "../utils/localStorage";
import { api } from "../utils/axios";
import LoadingComponent from "@/components/loadingComponent";
import { useRouter } from "next/navigation";

function EmailVerification () {
    const [code, setCode] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const user = getUser("user");
    const router = useRouter();
    const handleVerification = async () => {

        if(!code) {
            toast.error("The verification code cannot be empty!");
            return;
        } 

        else if(code.length <6) {
            toast.error("The verification code must be exactly 6 numbers!");
            return;
        }
        else if(code != user.verificationToken) {
            toast.error(`The verification code is wrong!`);
            return;
        }
        else {
            try {
                setIsLoading(true);
                const result = await api.patch("/auth/emailVerification", {id: user.id});
                setUser("user", {
                id: user.id,
                username: user.username,
                email: user.email,
                goal: user.spendingGoal,
                currency: user.currency,
                accessToken: user.accessToken,
                isVerified: true,
                verificationToken: user.verificationToken
            });
                toast.success(result.data.message);
                router.replace("/");

            } catch (error: any) {
                if(error?.response.status === 500) toast.error(error?.response.data.message);
            } finally {
                setIsLoading(false);
            }
        }
    }

    const handleResendCode = async () => {
        try {
            setIsLoading(true);
            const result = await api.patch("/auth/resendCode", {  id: user.id, email: user.email  })
            toast.success(result.data.message);
        } catch (error: any) {
            if(error?.response.status === 500) toast.error("Error in resending the code, please try again!");
        } finally {
            setIsLoading(false);
        }
    }
    return (
        <main>
            <div className={styles.mainContainer}>
                <div className={styles.verificationContainer}>
                    <h2 className="header">Verifiy Your Email</h2>
                    <VerificationCodeInput value={code} setValue={setCode} />
                    <div className={styles.margin}>
                        <Button name="Verify" onClick={handleVerification} />
                    </div>
                    <p className="small">Didn't receive the code? <span className={styles.link} onClick={handleResendCode}>Resend</span></p>
                    </div>
            </div>
                {isLoading && <div className={styles.overlayContainer}>
                <div className={styles.container}>
                    <LoadingComponent />
                </div>
                </div>}
            <Toaster />
        </main>
    );
}

export default EmailVerification;





