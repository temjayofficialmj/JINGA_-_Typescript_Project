import { currentUser } from "./actions/currentUserLocate.js";
import { displayGreet } from "./controllers/displayGreetings.js";
import { displayBar } from "./controllers/displaySidebar.js";
//fetch the current user data
const current = currentUser();
//display the greeting message for the user
displayGreet(current);
//render the sidebar based on user info
displayBar(current);
//# sourceMappingURL=home.js.map