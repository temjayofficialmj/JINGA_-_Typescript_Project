import { displayGreet } from "./displayGreetings.js";
import { currentUser } from "../actions/currentUserLocate.js";
import { displayBar } from "./displaySidebar.js";
import { showProducts } from "../actions/productsDisplayAction.js";
import { orderfunc } from "../actions/orderAction.js";
//retrieve the current user's session data
const current = currentUser();
//render the personalized greeting for the user
displayGreet(current);
//render the sidebar navigation based on the user's role
displayBar(current);
//execute the function to display available products
showProducts();
//initialize order processing and click listeners
orderfunc();
//# sourceMappingURL=products.js.map