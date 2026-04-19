export function savedProducts() {
    //retrieve and parse the products list from local storage
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    //return the array of saved products
    return products;
}
//# sourceMappingURL=productsRepository.js.map