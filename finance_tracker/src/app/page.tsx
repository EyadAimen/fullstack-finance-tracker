"use client"

import styles from "./page.module.css";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api, setAuthHeader } from "./utils/axios";
import LoadingComponent from "@/components/loadingComponent";
import toast from "react-hot-toast";
import { getUser, setUser } from "./utils/localStorage";



export default function App() {
  const router = useRouter();
  useEffect(()=> {
    const authenticateUser = async() => {
      try {
        const response = await api.get("/auth");
        
        if(response.status !== 200) {
          router.replace("/signin");
        } 
        else {
          const data = response.data;
          setUser("user", {
            id: data.user.id,
            username: data.user.username,
            email: data.user.email,
            goal: data.user.goal,
            currency: data.user.currency,
            accessToken: data.accessToken,
            isVerified: data.user.isVerified,
            verificationToken: data.user.verificationToken
          });
          
          setAuthHeader(data.accessToken);
          if(!data.user.isVerified) router.replace("/emailVerification");
          else router.replace("/home");
        } 
      } catch (error: any) {
        if(error?.response.status === 500)
        toast.error(error.data.message);
      }
    }

    authenticateUser();

  },[])

  return(
    <div className={styles.overlayContainer}>
    <div className={styles.container}>
      <LoadingComponent />
    </div>
    </div>
  );
}
