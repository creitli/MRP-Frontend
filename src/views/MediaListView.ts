import { StateManager } from "../state/StateManager.js";

export function renderMedia(destinationElement: HTMLElement):void{
    let tempInfo = document.createElement("p");
    tempInfo.innerHTML = "here you will see all the media entries in a fancy design maybe";
    destinationElement.appendChild(tempInfo);
    let logoutButton = document.createElement("button");
    logoutButton.setAttribute("type", "button");
    logoutButton.classList.add("btn");
    logoutButton.classList.add("btn-danger");
    logoutButton.innerHTML = "Logout";
    logoutButton.addEventListener("click", ()=>{
        StateManager.deleteToken();
        location.hash = "";

    })
    destinationElement.appendChild(logoutButton);

}