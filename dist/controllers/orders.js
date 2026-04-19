import { currentUser } from "../actions/currentUserLocate.js";
import { displayBar } from "./displaySidebar.js";
//fetch the current user data
const current = currentUser();
//render the sidebar based on user info
displayBar(current);
//# sourceMappingURL=orders.js.map