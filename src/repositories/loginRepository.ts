import type { User } from "../contracts/interfaces.js"
import type { Current } from "../contracts/interfaces.js"

export function loggedin() {

    //retrieve and parse the registered users list from local storage
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]')
    
    //return the array of users
    return users
}

export function updateLogged(username: string, role: string) {
    //create a session object for the currently logged-in user
    const current: Current = {
        username,
        role
    }

    //save the current user session to local storage as a string
    localStorage.setItem('loggedin', JSON.stringify(current))
}