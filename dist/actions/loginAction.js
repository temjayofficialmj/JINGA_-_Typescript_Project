import { loggedin } from "../repositories/loginRepository.js";
export function loginAction(username, password, found) {
    //access the repository of logged-in users
    let Array = loggedin();
    //initialize the user role variable
    let role = "";
    //iterate through users to verify credentials
    Array.forEach((user) => {
        //check if input matches a stored username and password
        if (user.username == username && user.password == password) {
            //assign the user's role and update status
            role = user.role;
            found = true;
        }
    });
    //create the login status object
    const log = {
        found,
        role
    };
    //return the login results
    return log;
}
//# sourceMappingURL=loginAction.js.map