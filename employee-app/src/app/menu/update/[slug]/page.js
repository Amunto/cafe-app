"use client"

import { useParams } from "next/navigation";
import MenuForm from "../../components/menu_form"; // เปลี่ยนเป็น MenuForm
import { updateMenu } from "@/app/api/menu_api"; // เปลี่ยนเป็น updateMenu
import { redirect } from "next/navigation";
import UploadImageForm from "../../components/upload_image";

export default function UpdateMenuForm(){
    const params = useParams();
    const { slug } = params; // slug คือ menu_id ที่ส่งมาจาก URL

    const onUpdateMenu = async(data) => {
        // ปรับ Parameters ให้ตรงกับตาราง menus (id, name, price)
        const response = await updateMenu(
            data.menu_id, 
            data.menu_name, 
            data.menu_price
        );

        if(response.result){
            // แก้ไขสำเร็จให้กลับไปหน้ารายการเมนู
            redirect("/menu");
        }
    }

    return (
        <div className="container-md m-auto">
            {/* ส่ง menuId ไปยังฟอร์มอัปโหลดรูป */}
            <UploadImageForm menuId={slug} />
            <hr />
            {/* ใช้ MenuForm ในโหมด UPDATE */}
            <MenuForm op="UPDATE" menuId={slug} onSave={onUpdateMenu} />
        </div>
    );
}