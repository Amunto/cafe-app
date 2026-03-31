"use client"

import { getUserDetail } from "@/app/api/user_api"; 
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function UserDetail(props){
    const { slug } = useParams();
    const [data, setData] = useState({});

    useEffect(() => {
        async function fetchData(){

            const d = await getUserDetail(slug);
            console.log(d);
            setData(d?.data?.[0] || d?.data);
        }

         if (slug) fetchData(); 
        }, [slug]);

    return(
        <div className="container-md mt-4">
            <div className="row border-bottom p-2">
                <div className="col-12">
                    <div className="fs-2 text-primary">
                        {`${data.first_name || ''} ${data.last_name || ''}`}
                    </div>
                    <div className="fs-5 text-muted">Username: {data.username}</div>
                </div>
            </div>
            
            <div className="row mt-3">
                <div className="col-md-4 text-center">
                    <img 
                        src={`${process.env.NEXT_PUBLIC_SERVER_USER_IMAGE}/${data.image_url || 'default.png'}`} 
                        className="img-fluid rounded shadow-sm border" 
                        alt="User Profile"
                        style={{ maxHeight: '300px' }}
                    />
                </div>

                <div className="col-md-8">
                    <div className="row mb-3">
                        <div className="col-6">
                            <div className="fw-bold text-secondary">User ID</div>
                            <div className="fs-4">{data.user_id}</div>
                        </div>
                        <div className="col-6">
                            <div className="fw-bold text-secondary">Role / Permission</div>
                            <div className="fs-4 text-success">{data.role_name || 'ทั่วไป'}</div>
                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-6">
                            <div className="fw-bold text-secondary">First Name</div>
                            <div className="fs-4">{data.first_name}</div>
                        </div>
                        <div className="col-6">
                            <div className="fw-bold text-secondary">Last Name</div>
                            <div className="fs-4">{data.last_name}</div>
                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-12">
                            <div className="fw-bold text-secondary">Registration Date (วันที่สมัครสมาชิก)</div>
                            <div className="fs-4 text-info">
                                {data.regist_date 
                                    ? new Date(data.regist_date).toLocaleDateString('th-TH', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                      }) 
                                    : "-"}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}