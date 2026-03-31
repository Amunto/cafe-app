"use client"

import 'bootstrap/dist/css/bootstrap.min.css';

export default function RootLayout({ children}) {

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