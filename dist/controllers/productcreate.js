//import product interface
import { saveProducts } from "../repositories/productCreateRepository.js";
//collect the form
const createform = document.getElementById('createform');
//add event listener
createform.addEventListener('submit', (event) => {
    //prevent from reloading
    event.preventDefault();
    //collect user input
    const image = document.getElementById('image');
    const name = document.getElementById('name').value;
    const brand = document.getElementById('brand').value;
    const description = document.getElementById('description').value;
    const price = Number(document.getElementById('price').value);
    const category = document.getElementById('category').value;
    //function to save the product
    saveProducts(name, brand, description, price, category);
    createform.reset();
});
//# sourceMappingURL=productcreate.js.map