"use client"

import UserListItem from "./components/user_list_item";
import { useState, useEffect } from 'react';
import { deleteUser, getAllUsers } from "@/app/api/user_api"; // เรียกใช้ user_api
import Link from "next/link";
import { ConfirmModal } from "@/(Admin)/components/common_modals";

export default function UserList(){
    const [store, setStore] = useState([]);
    const [userId, setUserId] = useState(""); 
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const confirmModalTitle = "ลบข้อมูลสมาชิก"; 
    const confirmModalMessage = "คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลสมาชิกรายนี้ ?";

    
    const reloadUserData = async () => {
        const response = await getAllUsers();
        if(response.result) {
            setStore(response.data);
        }
    }

    // ฟังก์ชันเมื่อกดปุ่มลบ (แสดง Modal)
    const onDeleteUser = (id) => {
        setUserId(id);
        setShowConfirmModal(true);
    }

   
    const onConfirmDelete = async () => {
        onHideConfirmModal();

        const response = await deleteUser(userId);
        if(response.result) {
            reloadUserData(); 
        } else {
            alert("ไม่สามารถลบข้อมูลได้: " + response.message);
        }
    }

    const onHideConfirmModal = () => {
        setShowConfirmModal(false);
    }

    
    useEffect(() => {
        async function fetchData(){
            const response = await getAllUsers();
            if(response.result) {
                setStore(response.data);
            }
        }
        fetchData();
    }, []);

    return(
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>รายชื่อสมาชิก (User List)</h3>
                <Link href="/user/add" className="btn btn-success">
                    <i className="bi bi-plus-circle me-2"></i>Register New Member
                </Link>
            </div>

            {/* ตรวจสอบว่ามีข้อมูลหรือไม่ */}
            {
                store && store.length > 0 ? (
                    store.map((user) => (
                        <UserListItem 
                            key={user.user_id} 
                            data={user} 
                            onDelete={onDeleteUser} 
                        />
                    ))
                ) : (
                    <div className="text-center p-5 border rounded bg-light">
                        <p className="text-muted m-0">ไม่พบข้อมูลสมาชิกในระบบ</p>
                    </div>
                )
            }
            <ConfirmModal
                show={showConfirmModal}
                onHide={onHideConfirmModal}
                title={confirmModalTitle}
                message={confirmModalMessage}
                onConfirm={onConfirmDelete}
                onCancel={onHideConfirmModal} 
            />
        </div>
    );
}