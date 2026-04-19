import { savedCustomers } from "../repositories/customersRepository.js";
export function customersDisplay(usersect) {
    //access the customers repository
    let customersArray = savedCustomers();
    //clear the current content of the user section
    usersect.innerHTML = ``;
    //iterate through each customer to build table rows
    customersArray.forEach((user, index) => {
        //append customer data as a table row to the section
        usersect.innerHTML += `
        <tr class="border-bottom border-dark mb-3 pt-4">
            <td>${(index += 1)}.</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
        <tr>
        `;
    });
}
//# sourceMappingURL=customersDisplayAction.js.map