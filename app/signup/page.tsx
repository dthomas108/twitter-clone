'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import styles from './Signup.module.scss';
import { PiTwitterLogo, PiTwitterLogoBold } from 'react-icons/pi';
import Link from 'next/link';

export const SignUpPage  = () => {

    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState<string>('');
    const [email, setEmail]= useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const router = useRouter();

    const validateForm = ():boolean => {
        if (!email || !password || !fullName || !username) {
            setError('All fields are required');
            return false; 
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return false;
        }
        setError("");
        return true;
    };
    
    const handleSignUp = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            )
            const user = userCredential.user;
            
            //Update user's display name
            await updateProfile(user, {
                displayName: fullName 
            });

            //Save the username and additional info in Firestore
            await setDoc(doc(db, "users", user.uid), {
                fullName,
                username,
                email: user.email,
                createdAt: new Date(),
            });
            
            setSuccess("Account created successfully! Redirecting...");
            setTimeout(() => {
                router.push("/login");
            }, 2000); //Redirect after 2 seconds
        } catch (error: any) {
            if (error.code === "auth/email-already-in-use"){
                setError("An account with this account already exists.")
            } else {
                setError("Failed to create. Please try again.");
            }
            console.error(error);
        } finally {
            setIsSubmitting(false );
        }
    }
    return (
        <section className={styles.signupContainer}>
            <div className={styles.logoContainer}>
                <PiTwitterLogoBold className={styles.logo}/>
            </div>
            <h1 className={styles.title}>Join Twitter Today</h1>
            <form onSubmit={handleSignUp} className={styles.form} >
                <input type="text" className={styles.input} placeholder='Full Name' value={fullName} onChange={(event) => setFullName(event.target.value)}/>
                <input type="text" className={styles.input} placeholder='User Name' value={username} onChange={(event) => setUsername(event.target.value)}/>
                <input type="email" className={styles.input} placeholder='Email' value={email} onChange={(event) => setEmail(event.target.value)}/>
                <input type="password" className={styles.input} placeholder='Password' value={password} onChange={(event) => setPassword(event.target.value)}/>
                {error && <p className={styles.error}>{error}</p>}
                {success && <p className={styles.success}>{success}</p>}
                <button type="submit" className={styles.button} disabled={isSubmitting}>
                    {isSubmitting ? "Signing Up..." : "Create account"}
                </button>
            </form>
            <p className={styles.footerText}>
                By signing up, you agree to the{" "}<Link className={styles.link} href='termsofservice'>Terms of Service</Link>{" "}and{" "}<Link className={styles.link} href="privacypolicy">Privacy Policy</Link>{" "}, including{" "}<Link className={styles.link} href="cookieuse">Cookie Use</Link>.
            </p>
            <p className={styles.footerText}>
                Have an account already?{" "}<Link href='/login' className={styles.link}>Log In</Link>
            </p>
        </section>
    )
}

export default SignUpPage;