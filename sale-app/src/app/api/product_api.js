import { GET } from "./base_api";

export async function getProducts(){
    const response = await GET("/products");
    return response;
}