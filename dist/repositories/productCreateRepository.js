export function saveProducts(name, brand, description, price, category) {
    //create a new product object with the provided details
    const newProduct = {
        name,
        brand,
        description,
        price,
        category
    };
    //retrieve existing products from local storage or initialize an empty array
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    //add the new product to the list
    products.push(newProduct);
    //update local storage with the new products array
    localStorage.setItem('products', JSON.stringify(products));
}
//# sourceMappingURL=productCreateRepository.js.map