"use client"

import MenuListItem from "./components/menu_list_item"; // เปลี่ยนเป็น MenuListItem
import { useState, useEffect } from 'react';
import { deleteMenu, getAllMenu } from "@/app/api/menu_api"; // เปลี่ยน API เป็น menu_api
import Link from "next/link";
import { ConfirmModal } from "@/(Admin)/components/common_modals";


export default function MenuList(){
    const [store, setStore] = useState([]);
    const [menuId, setMenuId] = useState(""); // เปลี่ยนจาก empId เป็น menuId
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const confirmModalTitle = "ลบข้อมูลเมนู";
    const confirmModalMessage = "คุณแน่ใจหรือไม่ว่าต้องการลบเมนูรายการนี้ ?";
    const reloadMenuData = async () => {
        const response = await getAllMenu();
        setStore(response.data);
    }

    const onDeleteMenu = (id) => {
        setMenuId(id);
        setShowConfirmModal(true);
    }

    var onConfirmDelete = async () => {
        onHideConfirmModal();

        const response = await deleteMenu(menuId);
        reloadMenuData();
    }

    const onHideConfirmModal = () => {
        setShowConfirmModal(false);
    }

    useEffect(() => {
        async function fetchData(){
            const response = await getAllMenu();
            setStore(response.data);
        }

        fetchData();
    }, []);

    return(
        <div className="container">
            <div className="text-end mb-3">
                <Link href="/menu/add" className="btn btn-success">Add New Menu</Link>
            </div>

            {
                store?.map((menu) => (
                    <MenuListItem key={menu.menu_id} data={menu} onDelete={onDeleteMenu} />
                ))
            }

            <ConfirmModal
                show={showConfirmModal}
                onHide={onHideConfirmModal}
                title={confirmModalTitle}
                message={confirmModalMessage}
                onConfirm={onConfirmDelete}
                onCancel={onHideConfirmModal} />
        </div>
    );
}