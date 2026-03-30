import { GET, POST, UPLOAD } from "./base_api";

export async function getAllMenu(){
    const response = await GET("/menu/all");
    return response;
}

export async function getMenuDetail(menuId){
    const response = await GET(`/menu/detail/${menuId}`);
    return response;
}

export async function getFormDataForAdd(){
    const response = await GET('/menu/form_data_add');
    return response;
}

export async function addMenu(menuId, menuName, menuPrice){
    const response = await POST('/menu/add', {
        menu_id: menuId,
        menu_name: menuName,
        menu_price: menuPrice
    });

    return response;
}

export async function getFormDataForUpdate(menuId){
    const response = await GET(`/menu/form_data_Update/${menuId}`);
    return response;
}

export async function updateMenu(menuId, menuName, menuPrice){
    const response = await POST('/menu/update', {
        menu_id: menuId,
        menu_name: menuName,
        menu_price: menuPrice
    });

    return response;
}

export async function deleteMenu(menuId){
    const response = await POST('/menu/delete', {
        menu_id: menuId
    });
    
    return response;
}

export async function countSellByStatus(){
    const response = await GET('/menu/count_sell_group_by_status');
    return response;
}
export async function sumSalesByStatus(){
    const response = await GET('/menu/sum_sales_group_by_status');
    return response;
}

export async function uploadMenuImage(menuId, formData){
    const response = await UPLOAD(`/menu/upload_image/${menuId}`, formData);
    return response;
}