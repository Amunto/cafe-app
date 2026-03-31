"use client"

import { useParams } from "next/navigation";
import MenuForm from "../../components/menu_form";
import { updateMenu } from "@/app/api/menu_api";
import { redirect } from "next/navigation";
import UploadImageForm from "../../components/upload_image";

export default function UpdateMenuForm(){
    const params = useParams();
    const { slug } = params;

    const onUpdateMenu = async(data) => {
        const response = await updateMenu(
            data.menu_name,
            data.menu_price
        );

        if(response){
            redirect("/menu");
        }
    }

return (
    <div className="container-md m-auto">
        <UploadImageForm menuId={slug} />
        <MenuForm op="UPDATE" menuId={slug} onSave={onUpdateMenu} />
    </div>
);

    
}