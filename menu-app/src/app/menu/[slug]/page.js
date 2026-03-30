"use client"

import { getMenuById } from "@/app/api/menu_api";
import { useState, useEffect } from "react";

export default function MenuDetail(props){
    const [data, setData] = useState({});

    useEffect(() => {
        async function fetchData(){
            const { slug } = await props.params;
            const d = await getMenuById(slug);
            console.log(d);
            setData(d.data[0]);
            console.log(d.data[0]);
        }

        fetchData();
    }, []);

    return(
        <div className="container-md">
            <div className="row border-bottom p-2">
                <div className="col-12">
                    <div className="fs-2 text-primary">{data.menu_name}</div>
                </div>
            </div>
            <div className="row mt-3">
                <div className="col-4">
                    <img src={`${process.env.NEXT_PUBLIC_SERVER_MENU_IMAGE}/${data.menu_image}`} className="w-75" />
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
                            <div className="fs-3">{data.menu_price}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}