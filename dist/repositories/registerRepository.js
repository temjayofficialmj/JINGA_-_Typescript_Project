export function saveUser(username, email, password, role) {
    //retrieve and parse the customers list from local storage
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    //create a new user object with the provided credentials and role
    const newUser = {
        username,
        email,
        password,
        role,
    };
    //if the role is 'customer', add the user to the customers-specific array
    if (role == "customer") {
        customers.push(newUser);
    }
    //retrieve and parse the master users list from local storage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    //add the new user to the master users list
    users.push(newUser);
    //save both updated arrays back to local storage
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('customers', JSON.stringify(customers));
}
//# sourceMappingURL=registerRepository.js.map