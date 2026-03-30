"use client"

import { addMenu } from "@/app/api/menu_api";
import { redirect } from "next/navigation";
import MenuForm from "../components/menu_form";

export default function AddMenuForm() {

    const onSave = async (data) => { 
        const response = await addMenu(
            data.menu_name,
            data.menu_price,
            data.menu_image
        );
        
        if(response){
            redirect("/menu"); // กลับไปหน้าเมนูหลังบันทึก
        }
    }

    return (
        <MenuForm op={"ADD"} onSave={onSave} />
    );
}