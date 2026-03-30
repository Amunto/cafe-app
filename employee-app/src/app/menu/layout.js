"use client"

import 'bootstrap/dist/css/bootstrap.min.css';

import {useEffect} from 'react';
import { redirect } from 'next/navigation';

export default function RootLayout({ children }) {

    useEffect(() => {
        
        console.log(localStorage.getItem("access_token"));

        if(localStorage.getItem("access_token") === "notoken" || !localStorage.getItem("access_token")) {
            redirect("/signin");
        }
    }, []);

    return (
        <div className="container-fluid p-0">
            
            <div className="bg-primary text-white p-4 mb-4">
                <h2 className="m-0">Cafe Management System</h2>
            </div>

            <div className="container">
                {children}
            </div>
            <div className="mt-5 p-4 border-top text-center text-secondary">
                <h4>Cafe Admin Dashboard Footer</h4>
            </div>
        </div>
    );
}