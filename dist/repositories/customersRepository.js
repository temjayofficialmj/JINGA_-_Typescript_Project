export function savedCustomers() {
    //retrieve and parse the customers array from local storage
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    //return the list of saved customers
    return customers;
}
//# sourceMappingURL=customersRepository.js.map