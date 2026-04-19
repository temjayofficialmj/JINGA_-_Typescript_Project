import { saveUser } from "../repositories/registerRepository.js";
export function auth(password1, password2, username, email, userRole) {
    if (password1 == password2) {
        //update the localstorage
        saveUser(username, email, password2, userRole);
        //respond to ui
        alert(`${username}: Your account registration was Successful`);
        //navigate to the next page
        window.location.href = "./login.html";
    }
    else {
        //respond to ui
        alert("Rgistration Failed. Password don't match..!");
    }
}
//# sourceMappingURL=registerAction.js.map