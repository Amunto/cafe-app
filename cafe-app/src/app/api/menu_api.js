import { GET, POST, UPLOAD } from "./base_api";

// ดูเมนูทั้งหมด
export async function getAllMenu() {
    const response = await GET("/menu");
    return response;
}

// ดูเมนูตาม id
export async function getMenuById(menuId) {
    const response = await GET(`/menu/${menuId}`);
    return response;
}

// เพิ่มเมนู
export async function addMenu(menu_name, menu_price, menu_image) {
    const response = await POST("/menu", {
        menu_name: menu_name,
        menu_price: menu_price,
        menu_image: menu_image
    });
    return response;
}

// upload menu image
export async function uploadMenuImage(menuId, formData) {
    const response = await UPLOAD(`/menu/upload/${menuId}`, formData);
    return response;
}

// แก้ไขเมนู
export async function updateMenu(menu_id, menu_name, menu_price) {
    const response = await POST("/menu/update", {
        menu_id: menu_id,
        menu_name: menu_name,
        menu_price: menu_price
    });
    return response;
}

// ลบเมนู
export async function deleteMenu(menu_id) {
    const response = await POST("/menu/delete", {
        menu_id: menu_id
    });
    return response;
}