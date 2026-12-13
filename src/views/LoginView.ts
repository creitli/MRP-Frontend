import { APIError, loginUser } from "../API/APIService.js";

export function renderLogin(destinationElement: HTMLElement):void{
    
    //create LoginForm
    let loginForm = document.createElement("form");
    loginForm.addEventListener("submit", async(event)=>{
        event.preventDefault();
        try{
            await loginUser(nameInput.value, passwordInput.value);
            location.hash = "#/media";
        }
        catch(err){
            if(err instanceof APIError){
                
                errorMessage.innerHTML = err.message;
                errorMessage.classList.toggle("d-none");
            }

        }
        let formData = new FormData(loginForm);
        if (formData.get("userName") !== null && formData.get("password") !== null)
            console.log("here we try to log in a user");
            //loginUser(formData.get("userName") , formData.get("password"));
    });
    //create Elements of the fom
    let nameInputLabel = document.createElement("label");
    nameInputLabel.setAttribute("for", "userName");
    nameInputLabel.innerText = "Username/Email: ";
    loginForm.appendChild(nameInputLabel);
    let nameInput = document.createElement("input");
    nameInput.setAttribute("type", "text");
    nameInput.setAttribute("name", "userName");
    nameInput.setAttribute("id", "userName");
    loginForm.appendChild(nameInput);

    let passwordLabel = document.createElement("label");
    passwordLabel.setAttribute("for", "password");
    passwordLabel.innerText = "Password";
    loginForm.appendChild(passwordLabel);
    let passwordInput = document.createElement("input");
    passwordInput.setAttribute("type", "password");
    passwordInput.setAttribute("name", "password");
    passwordInput.setAttribute("id", "password");
    loginForm.appendChild(passwordInput);

    let submitButton = document.createElement("input");
    submitButton.setAttribute("type", "submit");
    submitButton.setAttribute("name", "submit");
    submitButton.setAttribute("id", "submit");
    loginForm.appendChild(submitButton);
    //append loginForm
    destinationElement.appendChild(loginForm);
    //append errorMessage - make it hidden
    let errorMessage = document.createElement("p");
    errorMessage.classList.add("d-none");
    destinationElement.appendChild(errorMessage);
}
