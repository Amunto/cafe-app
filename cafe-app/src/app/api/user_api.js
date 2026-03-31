import { GET, POST } from "./base_api";

export async function getAllUsers(){
    const response = await GET("/user/all");
    return response;
}


export async function getUserDetail(userId){
    const response = await GET(`/user/detail/${userId}`);
    return response;
}


export async function getFormDataForAdd(){
    const response = await GET('/user/form_data_add');
    return response;
}


export async function registerUser(username, password, firstName, lastName, roleId, registDate){
    const response = await POST('/user/register', {
        username: username,
        password: password,
        first_name: firstName,
        last_name: lastName,
        role_id: roleId,
        regist_date: registDate 
    });
    return response;
}


export async function getFormDataForUpdate(userId){
    const response = await GET(`/user/form_data_update/${userId}`);
    return response;
}


export async function updateUser(userId, username, firstName, lastName, roleId, registDate){
    const response = await POST('/user/update', {
        user_id: userId,
        username: username,
        first_name: firstName,
        last_name: lastName,
        role_id: roleId,
        regist_date: registDate
    });
    return response;
}


export async function deleteUser(userId){
    const response = await POST('/user/delete', {
        user_id: userId
    });
    return response;
}


export async function countUserByMonth(){
    const response = await GET('/user/count_by_month');
    return response;
}


export async function login(username, password){
    const response = await POST('/user/login', {
        username: username,
        password: password
    });
    return response;
}



