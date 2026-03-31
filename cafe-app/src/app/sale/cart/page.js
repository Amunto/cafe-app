"use client"

import { useState, useEffect } from 'react';
import { getAllOrders, deleteOrder, confirmOrder } from "@/app/api/order_api";

export default function Cart(){
    const [store, setStore] = useState([]);

    // 🟢 โหลดข้อมูล (เหมือน reloadEmployeeData)
    const reloadOrderData = async () => {
        const response = await getAllOrders();
        setStore(response.data);
    }

    // 🔴 กดลบ (เหมือน onDeleteEmployee)
    const onDeleteOrder = async (sell_id) => {
    await deleteOrder(sell_id);
    reloadOrderData();
}

    // ✔ กดยืนยัน (pattern เดียวกัน)
    const onConfirmOrderClick = async (sell_id) => {
    await confirmOrder(sell_id);
    reloadOrderData();
}

    // ✅ confirm modal (เหมือน onConfirmDelete)
    const onConfirmAction = async () => {

        if(actionType === "delete"){
            await deleteOrder(sellId);
        } else if(actionType === "confirm"){
            await confirmOrder(sellId);
        }

        reloadOrderData();
    }

    useEffect(() => {
        async function fetchData(){
            const res = await getAllOrders();
            console.log("CART DATA:", res);
            setStore(res.data);
        }

        fetchData();
    }, []);

    return(
        <div className="container">

            <h3 className="mb-3">Cart</h3>

            {
                store?.map((item) => (
                    <div key={item.sell_id} className="row border-top p-2">

                        <div className="col-8">
                            <div className="mt-2 text-primary fs-5">
                                {item.menu_name}
                            </div>
                            <div>จำนวน: {item.no_of_sell}</div>
                            <div>ราคา: {item.total_cost} บาท</div>
                            <div className="text-secondary">
                                สถานะ: {item.sell_status_name}
                            </div>
                        </div>

                        <div className="col-4 text-end mt-3">
                            <button 
                                className="btn btn-sm btn-outline-danger me-2"
                                onClick={() => onDeleteOrder(item.sell_id)}
                            >
                                ลบ
                            </button>

                            <button 
                                className="btn btn-sm btn-success"
                                onClick={() => onConfirmOrderClick(item.sell_id)}
                            >
                                ยืนยัน
                            </button>
                        </div>



                    </div>
                ))
            }
        </div>
    );
}