export function currentUser() {
    //retrieve and parse user data from local storage
    const current = JSON.parse(localStorage.getItem("loggedin") || "{}");
    //extract username to verify existence
    let username = current.username;
    if (username) {
        //return user object if found
        return current;
    }
    else {
        //return null if no user is logged in
        return null;
    }
}
//# sourceMappingURL=currentUserLocate.js.map