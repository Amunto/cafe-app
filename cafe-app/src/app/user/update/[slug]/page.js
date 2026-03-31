"use client"

import { useParams, useRouter } from "next/navigation";
import UserForm from "../../components/user_form";
import { updateUser } from "@/app/api/user_api"; 

export default function UpdateUserPage(){
    const params = useParams();
    const router = useRouter();
    const { slug } = params; // slug คือ user_id

    const onUpdateUser = async(data) => {
        
        const response = await updateUser(
            slug,               // user_id
            data.username, 
            data.first_name, 
            data.last_name, 
            data.role_id,
            data.regist_date    
        );

        if(response.result){
           
            router.push("/user");
        } else {
            alert("ไม่สามารถบันทึกข้อมูลได้: " + response.message);
        }
    }

    return (
        <div className="container-md m-auto mt-5">
            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">แก้ไขข้อมูลสมาชิก (User Update)</h5>
                </div>
                <div className="card-body">
                    <UserForm 
                        op="UPDATE" 
                        userId={slug} 
                        onSave={onUpdateUser} 
                    />
                </div>
            </div>
        </div>
    );
}