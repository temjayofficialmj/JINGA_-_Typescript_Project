//import product interface
import type { Product } from "../contracts/interfaces.js"


export function saveProducts(name: String, brand: String, description: String, price: Number, category: string) {
    //create a new product object with the provided details
    const newProduct: Product = {
        name,
        brand,
        description,
        price,
        category
    }

    //retrieve existing products from local storage or initialize an empty array
    const products: Product[] = JSON.parse(localStorage.getItem('products') || '[]')

    //add the new product to the list
    products.push(newProduct)
    
    //update local storage with the new products array
    localStorage.setItem('products', JSON.stringify(products))

}