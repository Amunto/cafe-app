"use client"

import MenuListItem from "./components/menu_list_item";
import { useState, useEffect } from 'react';
import { deleteMenu, getAllMenu } from "@/app/api/menu_api";
import Link from "next/link";
import { ConfirmModal } from "@/(Admin)/components/common_modals";


export default function MenuList(){
    const [store, setStore] = useState([]);
    const [menuId, setMenuId] = useState("");
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const confirmModalTitle = "ลบข้อมูลเมนู";
    const confirmModalMessage = "คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลเมนูนี้ ?";

    const reloadMenuData = async () => {
        const response = await getAllMenu();
        setStore(response);
    }

    const onDeleteMenu = (menuId) => {
        setMenuId(menuId);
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
        async function fetData(){
            const response = await getAllMenu();
            console.log("MENU DATA:", response);
            setStore(response);
        }

        fetData();
    }, []);

    return(

        <div className="container">
         <div className="d-flex justify-content-between mb-3">
                <Link href="/menu/menuadmin">
                    <button className="btn btn-success">Add</button>
                </Link>

                <Link href="/sale">
                    <button className="btn btn-primary">
                        สั่งซื้อสินค้า
                    </button>
                </Link>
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