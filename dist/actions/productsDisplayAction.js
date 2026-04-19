import { savedProducts } from "../repositories/productsRepository.js";
export function showProducts() {
    //access the products array from the repository
    let productsArray = savedProducts();
    //select the container for product display
    const productdiv = document.getElementById('productdiv');
    //select all category tab buttons
    const tabs = document.querySelectorAll('.tab-btn');
    //initial render of all products in the repository
    productsArray.forEach((product) => {
        //append product cards to the main container
        productdiv.innerHTML += `
                    <div class="col-md-3">
                    <div class="product-card ">
                    <img src="../image.png" class="img-fluid product-img mb-3">
                    <h5>${product.name}</h5>
                    <h6>${product.brand}</h6>
                    <p class="text-white">${product.description}.</p>
                    <div class="d-flex justify-content-between align-items-center">
                    <span class="lead fw-bold">$${product.price}</span>
                    <button class="btn btn-cart btn-sm btncart">
                    Place Order.
                    </button>
                    </div>
                    </div>
                    </div>
                `;
    });
    //attach click events to handle category filtering
    tabs.forEach(tab => {
        tab.addEventListener('click', (event) => {
            //check if the 'all' category is selected
            if (tab.value == 'all') {
                //remove active class from all tabs
                tabs.forEach(t => t.classList.remove('active'));
                //set current tab to active
                tab.classList.add('active');
                //clear current products and re-render the full list
                productdiv.innerHTML = "";
                productsArray.forEach((product) => {
                    productdiv.innerHTML += `
                    <div class="col-md-3">
                    <div class="product-card ">
                    <img src="../image.png" class="img-fluid product-img mb-3">
                    <h5>${product.name}</h5>
                    <h6>${product.brand}</h6>
                    <p class="text-white">${product.description}.</p>
                    <div class="d-flex justify-content-between align-items-center">
                    <span class="lead fw-bold">$${product.price}</span>
                    <button class="btn btn-buy btn-sm">
                    View
                    </button>
                    </div>
                    </div>
                    </div>
                `;
                }); //end of event listener
            }
            else {
                //update UI to show active category tab
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                //filter products based on the selected tab value
                let new_products = productsArray.filter(product => product.category == tab.value);
                //clear container and render filtered results
                productdiv.innerHTML = "";
                new_products.forEach((product) => {
                    productdiv.innerHTML += `
                    <div class="col-md-3">
                    <div class="product-card ">
                    <img src="../image.png" class="img-fluid product-img mb-3">
                    <h5>${product.name}</h5>
                    <h6>${product.brand}</h6>
                    <p class="text-white">${product.description}.</p>
                    <div class="d-flex justify-content-between align-items-center">
                    <span class="lead fw-bold">$${product.price}</span>
                    <button class="btn btn-buy btn-sm">
                    View
                    </button>
                    </div>
                    </div>
                    </div>
                `;
                });
            }
        });
    });
}
//# sourceMappingURL=productsDisplayAction.js.map