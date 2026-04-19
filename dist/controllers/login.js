import { loginAction } from "../actions/loginAction.js";
import { updateLogged } from "../repositories/loginRepository.js";
//collect the login form element
const logform = document.getElementById('logform');
//attach event listener to handle form submission
if (logform) {
    logform.addEventListener('submit', (event) => {
        //prevent the form from refreshing the page
        event.preventDefault();
        //collect the values from the username and password inputs
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        //initialize login status and verify user credentials
        let found = false;
        let user = loginAction(username, password, found);
        //check if the login attempt failed
        if (!user.found) {
            //display an error message for invalid credentials
            alert('User not found!');
        }
        else {
            //update the session repository and redirect to the dashboard
            updateLogged(username, user.role);
            window.location.href = "../frontend/home.html";
        }
    });
}
//# sourceMappingURL=login.js.map