"use client";

import 'bootstrap/dist/css/bootstrap.min.css';

export default function RootLayout({ children }) {
    return (
        <div>

            {/* Header */}
            <div className="bg-dark text-white p-3">
                <h2>สั่งซื้อสินค้า</h2>
            </div>

            {/* Content */}
            <div className="container mt-3">
                {children}
            </div>

            {/* Footer */}
            <div className="bg-light text-center p-3 mt-5">
                <h5>CAFE STORE</h5>
            </div>

        </div>
    );
}