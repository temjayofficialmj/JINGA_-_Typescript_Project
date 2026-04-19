import type { User } from "../contracts/interfaces.js"

export function savedCustomers() {
    //retrieve and parse the customers array from local storage
    const customers: User[] = JSON.parse(localStorage.getItem('customers') || '[]')
    
    //return the list of saved customers
    return customers
}
