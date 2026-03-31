"use client"

import { registerUser } from "@/app/api/user_api"; 
import { useRouter } from "next/navigation"; 
import UserForm from "../components/user_form"; 

export default function AddUserForm(){
    const router = useRouter();

    const onSave = async (data) => {
        const response = await registerUser(
            data.username, 
            data.password, 
            data.first_name, 
            data.last_name, 
            data.role_id,
            data.regist_date 
        );
        
        if(response.result){
           
            router.push("/user"); 
        } else {
            // กรณี error เช่น Username ซ้ำ
            alert("ไม่สามารถลงทะเบียนได้: " + response.message);
        }
    }

    return(
        
        <UserForm op={"ADD"} onSave={onSave} />
    );
}