import { removeUser } from "../actions/LogoutAction.js";
//select the logout button element from the page
const logoutbtn = document.getElementById('logoutbtn');
//attach a click event listener to handle the logout process
logoutbtn.addEventListener('click', (event) => {
    //display a confirmation alert to the user
    alert('Logged-Out!!');
    //execute the action to clear user data
    removeUser();
    //redirect the user back to the landing page
    window.location.href = "../index.html";
});
//# sourceMappingURL=logout.js.map