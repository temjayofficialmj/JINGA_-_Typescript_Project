export function roleCheck(current, bardiv) {
    //check if the user has administrative privileges
    if (current?.role == "admin") {
        //render sidebar with administrative access links
        bardiv.innerHTML =
            `
        <a href="home.html">Dashboard</a>
        <a href="products.html">Products</a>
        <a href="productcreate.html" id="create">Create</a>
        <a href="orders.html">Orders</a>
        <a href="customers.html">Customers</a>
        <!-- <a href="#">Analytics</a> -->
        <button id="logoutbtn" class="sidebtn">LogOut</button>
        `;
    }
    else {
        //render standard sidebar for regular users
        bardiv.innerHTML =
            `
        <a href="home.html">Dashboard</a>
        <a href="products.html">Products</a>
        <a href="orders.html">Orders</a>
        <!-- <a href="#">Analytics</a> -->
        <button id="logoutbtn" class="sidebtn">LogOut</button> 
        `;
    }
}
//# sourceMappingURL=sidebartagsDisplayAction.js.map