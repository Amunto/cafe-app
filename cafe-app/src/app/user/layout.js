"use client"

import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation'; 

export default function RootLayout({ children }) {
    const router = useRouter();

    useEffect(() => {
        
        const token = localStorage.getItem("access_token");
        
        console.log("Current Token:", token);

        
        if (!token || token === "notoken") {
            router.push("/signin");
        }
    }, [router]);

    return (
        <div className="container-fluid p-0">
           
            <div className="bg-dark text-white p-4 mb-4 shadow-sm">
                <div className="container">
                    <h2 className="m-0">User Management System</h2>
                    <small className="text-secondary">Registration Tracking & Role Management</small>
                </div>
            </div>

            
            <div className="container min-vh-100">
                {children}
            </div>

            
            <div className="mt-5 p-4 border-top text-center text-muted bg-light">
                <h4>User Dashboard Footer</h4>
                <p className="small mb-0">System date: 2026 | Based on regist_date column</p>
            </div>
        </div>
    );
}