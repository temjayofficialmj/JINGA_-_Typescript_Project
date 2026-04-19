export function orderfunc() {
    //parse product data from local storage or default to an empty array
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    //select all "Add to Cart" buttons from the document
    const cartbtns = document.querySelectorAll('.btncart');
    //attach a click event listener to each cart button
    cartbtns.forEach(cartbtn => {
        cartbtn.addEventListener('click', (event) => {
            //prevent the default action of the button click
            event.preventDefault();
            //display an alert confirming the item was added
            alert('Add to Cart clicked!');
        });
    });
}
//# sourceMappingURL=orderAction.js.map