import Link from "next/link";
import styles from "./navbar.module.css";
import {  UserCircle } from "lucide-react";

type props = {
    focus?: number
}

function Navbar({ focus }: props) {
    return (
        <header className={styles.header}>
            <h2 className="header">
                <Link href="../home">FinanceTrack</Link>
            </h2>
            <nav>
                <ul className={styles.navbar} >
                    <li>
                        <Link className={focus === 0? styles.focused : styles.li} href="/home">Home</Link>
                    </li>
                    <li>
                        <Link className={focus === 1? styles.focused : styles.li} href="/upcomingTransactions">Upcoming</Link>
                    </li>
                    <li>
                        <Link className={focus === 2? styles.focused : styles.li} href="/dashboard">Dashboard</Link>
                    </li>
                </ul>
            </nav>
            <div >
                <Link href="/settings"><UserCircle className={styles.icon} /></Link>
            </div>
        </header>
    );
}

export default Navbar;