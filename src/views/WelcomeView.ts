import { loginUser } from "../API/APIService";

export function renderWelcome(destinationElement: HTMLElement): void{
    let LoginButton = document.createElement("button");
    LoginButton.setAttribute("type", "button");
    LoginButton.classList.add("btn");
    LoginButton.classList.add("btn-primary");
    LoginButton.addEventListener("click", ()=>{
        location.hash = "#/login";
    })
    destinationElement.appendChild(LoginButton);

    let regButton = document.createElement("button");
    regButton.setAttribute("type", "button");
    regButton.classList.add("btn");
    regButton.classList.add("btn-primary");
    regButton.addEventListener("click", ()=>{
        location.hash = "#/register";
    })
    destinationElement.appendChild(regButton);


}