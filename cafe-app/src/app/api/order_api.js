import { POST, GET } from "./base_api";

export async function createOrder(menuId, nofsell, buyerId){
    const response = await POST("/orders/create", {
        menu_id: menuId,
        no_of_sell: nofsell,
        buyer_id: buyerId
    });

    return response;
}

export async function getAllOrders(){
    const response = await GET("/orders");
    return response;
}

export async function deleteOrder(sellId){
    const response = await POST("/orders/delete", {
        sell_id: sellId
    });

    return response;
}

export async function confirmOrder(sellId){
    const response = await POST("/orders/confirm", {
        sell_id: sellId
    });

    return response;
}


