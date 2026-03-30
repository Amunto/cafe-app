"use client"

import 'bootstrap/dist/css/bootstrap.min.css';

import {useEffect} from 'react';
import { redirect } from 'next/navigation';

export default function RootLayout({ children}) {

    useEffect(() => {

        console.log(localStorage.getItem("access_token"));

        if(localStorage.getItem("access_token") === "notoken") {
            redirect("/signin");
        }
    }, []);

    return (
        <div>
            <div>
                <h2>Menu List Page</h2>
            </div>

            {children}

            <div>
                <h4>Footer</h4>
            </div>
        </div>
    );
}