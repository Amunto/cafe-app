"use client"

import { getMenuDetail } from "@/app/api/menu_api"; // เปลี่ยน API เป็น menu_api
import { useState, useEffect } from "react";

export default function MenuDetail(props){
    const [data, setData] = useState({});

    useEffect(() => {
        async function fetchData(){
            const { slug } = await props.params;
            const d = await getMenuDetail(slug); // ใช้ฟังก์ชันดึงข้อมูลเมนู
            console.log(d);
            if(d.data && d.data.length > 0) {
                setData(d.data[0]);
                console.log(d.data[0]);
            }
        }

        fetchData();
    }, []);

    return(
        <div className="container-md">
            <div className="row border-bottom p-2">
                <div className="col-12">
                    {/* แสดงชื่อเมนู */}
                    <div className="fs-2 text-primary">{`${data.menu_name}`}</div>
                </div>
            </div>
            <div className="row mt-3">
                <div className="col-4">
                    {/* เปลี่ยน PATH รูปภาพเป็น SERVER_MENU_IMAGE */}
                    <img src={`${process.env.NEXT_PUBLIC_SERVER_MENU_IMAGE}/${data.image_url}`} className="w-75" />
                </div>
                <div className="col-8">
                    <div className="row">
                        <div className="col-6 mt-2">
                            <div className="fs-6 text-secondary">Menu ID</div>
                            <div className="fs-3">{data.menu_id}</div>
                        </div>
                        <div className="col-6 mt-2">
                            <div className="fs-6 text-secondary">Menu Name</div>
                            <div className="fs-3">{data.menu_name}</div>
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-6 mt-2">
                            <div className="fs-6 text-secondary">Price</div>
                            {/* แสดงราคาเมนู */}
                            <div className="fs-3">{data.menu_price} บาท</div>
                        </div>
                        <div className="col-6 mt-2">
                            <div className="fs-6 text-secondary">Update Date</div>
                            {/* ตัวอย่างฟิลด์เสริม หรือใช้ข้อมูลอื่นที่ระบบ Cafe มี */}
                            <div className="fs-3">{data.updated_at || "-"}</div>
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 mt-2">
                            <div className="fs-6 text-secondary">Description</div>
                            {/* รายละเอียดเมนู (ถ้าใน SQL มีฟิลด์นี้) */}
                            <div className="fs-3">{data.description || "ไม่มีข้อมูลรายละเอียด"}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}