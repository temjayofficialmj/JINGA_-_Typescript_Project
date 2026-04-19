import { loggedin } from "../repositories/loginRepository.js"
import type { Log } from "../contracts/interfaces.js"

export function loginAction(username: string, password: string, found: boolean) {
    //access the repository of logged-in users
    let Array: any = loggedin()

    //initialize the user role variable
    let role: string = ""

    //iterate through users to verify credentials
    Array.forEach((user: any) => {

        //check if input matches a stored username and password
        if (user.username == username && user.password == password) {

            //assign the user's role and update status
            role = user.role
            found = true
        }
    })

    //create the login status object
    const log: Log = {
        found,
        role
    }
    
    //return the login results
    return log
}