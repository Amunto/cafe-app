"use client"

import ProductListItem from "./components/product_list_item";
import { useState, useEffect } from 'react';
import { getProducts } from "@/app/api/product_api";
import { createOrder } from "@/app/api/order_api";
import Link from "next/link";

export default function ProductList() {

    const [store, setStore] = useState([]);
    const [menuId, setMenuId] = useState("");

    const reloadProductData = async () => {
        const response = await getProducts();
        setStore(response.data);
    }

    // 👉 กดเพิ่มสินค้า = สร้าง order ทันทีเลย
    const onAddProduct = async (menu_id) => {
        setMenuId(menu_id);

        await createOrder(menu_id, 1, 1);

        reloadProductData();
    }

    useEffect(() => {
        async function fetchData() {
            const response = await getProducts();
            setStore(response.data);
        }

        fetchData();
    }, []);

    return (
        <div className="container">
             <div className="d-flex justify-content-end mb-3">
                <Link href="/sale/cart">
                    <button className="btn btn-primary">
                        ไปที่ตะกร้า
                    </button>
                </Link>
            </div>

            {
    store?.map((item) => {
        console.log(item); 

        return (
            <ProductListItem
                key={item.menu_id}
                data={item}
                onAdd={onAddProduct}
            />
        );
    })
}

        </div>
    );
}