import AuthForm from "@/components/AuthForm";
import styles from "@/components/Account.module.css";
export default function LoginPage() { return <main className={styles.shell}><AuthForm mode="login" /></main>; }
