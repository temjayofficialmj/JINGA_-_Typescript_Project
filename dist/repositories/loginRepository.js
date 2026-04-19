export function loggedin() {
    //retrieve and parse the registered users list from local storage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    //return the array of users
    return users;
}
export function updateLogged(username, role) {
    //create a session object for the currently logged-in user
    const current = {
        username,
        role
    };
    //save the current user session to local storage as a string
    localStorage.setItem('loggedin', JSON.stringify(current));
}
//# sourceMappingURL=loginRepository.js.map