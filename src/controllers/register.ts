import { auth } from "../actions/registerAction.js"

//hard-coded admin access code
const adminCode:number = 1111

//collect the registration form element
const regform = document.getElementById('regform') as HTMLFormElement

//attach event listener to handle registration submission
regform.addEventListener('submit',(event)=>{

  //prevent the default form submission behavior
  event.preventDefault()

  //collect input values from the registration fields
  const username = (document.getElementById('username') as HTMLInputElement).value
  const email = (document.getElementById('email') as HTMLInputElement).value
  const password1 = (document.getElementById('password1') as HTMLInputElement).value
  const password2 = (document.getElementById('password2') as HTMLInputElement).value
  const role = (document.getElementById('role') as HTMLInputElement).value

  //initialize status for administrative role validation
  let isAdmin:boolean = false

  //check if the selected role requires admin verification
  if(role == 'admin')
  { 
    //prompt the user for the secret admin code
    let code = Number(prompt('Enter Admin code to proceed: '))

    //verify if the entered code matches the system admin code
    if(code == adminCode)
    {
      //if correct, proceed with admin registration
      isAdmin = true
      let userRole = "admin"
      auth(password1, password2, username, email, userRole)
    }
    else
    {
      //if incorrect, display error and block admin access
      alert('Incorrect Code.!')
      isAdmin = false
      let userRole = "customer"
    }
  }
  else
  {
    //default to customer role for standard registrations
    isAdmin = false
    let userRole = 'customer'
    auth(password1, password2, username, email, userRole)
  }

})