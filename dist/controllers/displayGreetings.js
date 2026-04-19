//display greetings function
export function displayGreet(current) {
    //select the paragraph element meant for the greeting
    const greet = document.getElementById('greet');
    //check if a user is currently logged in
    if (current) {
        //insert the personalized greeting with the username
        greet.innerHTML =
            `
        Hello <b>${current.username}</b>.
        `;
    }
}
//# sourceMappingURL=displayGreetings.js.map