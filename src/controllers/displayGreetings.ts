//display greetings function
export function displayGreet(current: any) {

    //select the paragraph element meant for the greeting
    const greet = document.getElementById('greet') as HTMLParagraphElement

    //check if a user is currently logged in
    if (current) {

        //insert the personalized greeting with the username
        greet.innerHTML =
            `
        Hello <b>${current.username}</b>.
        `
    }
}