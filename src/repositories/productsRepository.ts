import type { Product } from "../contracts/interfaces.js";

export function savedProducts() {
    //retrieve and parse the products list from local storage
    const products: Product[] = JSON.parse(localStorage.getItem('products') || '[]')
    
    //return the array of saved products
    return products
}