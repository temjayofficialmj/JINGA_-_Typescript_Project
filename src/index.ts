import { currentUser } from "./actions/currentUserLocate"

//function that checks if you're logged in 
let current = currentUser()
//if you're logged in, you're redirected to the dashboard
if(current)
{
    window.location.href= ('./frontend/home.html')
}

//hard-coded admin code 
const adminCode:number = 1111

//collect the login-as-admin button
const admin =  document.getElementById("btnadmin") as HTMLButtonElement

admin.onclick = (event: MouseEvent) => {
    //collect user input
    let code = Number(prompt('Enter Admin code to proceed: '))

    //verify if the input code matches the admin code
    if(code == adminCode)
    {
        //if it matches, redirect 
       window.location.href= ('./frontend/login.html')
    }
    else
    {   
        //if false, display error message.
        alert('Incorrect Code. Try Again.')
    }

}//end of onclick event