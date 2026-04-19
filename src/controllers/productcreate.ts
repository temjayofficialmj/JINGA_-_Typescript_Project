//import product interface
import { saveProducts } from "../repositories/productCreateRepository.js"

//collect the form
const createform = document.getElementById('createform') as HTMLFormElement

//add event listener
createform.addEventListener('submit', (event) => {
    //prevent from reloading
    event.preventDefault()
    
    //collect user input
    const image = (document.getElementById('image') as HTMLImageElement)
    const name = (document.getElementById('name') as HTMLInputElement).value
    const brand = (document.getElementById('brand') as HTMLInputElement).value
    const description = (document.getElementById('description') as HTMLInputElement).value
    const price = Number((document.getElementById('price') as HTMLInputElement).value)
    const category    = (document.getElementById('category') as HTMLSelectElement).value

    //function to save the product
    saveProducts(name, brand, description, price, category)

    createform.reset()
})