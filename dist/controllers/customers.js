import { displayBar } from "./displaySidebar.js";
import { currentUser } from "../actions/currentUserLocate.js";
import { customersDisplay } from "../actions/customersDisplayAction.js";
//fetch the currently logged-in user
const current = currentUser();
//render the sidebar based on the user's role
displayBar(current);
//collect the table section element for displaying users
const usersect = document.getElementById('usersect');
//call the function to populate the table with customer data
customersDisplay(usersect);
//# sourceMappingURL=customers.js.map