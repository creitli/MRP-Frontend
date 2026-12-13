import { APIError, registerUser } from "../API/APIService.js";

export function renderRegister(destinationElement: HTMLElement): void{
    
    let regForm = document.createElement("form");
    regForm.addEventListener("submit", async(event)=>{
        event.preventDefault();
        let formData = new FormData(regForm);
        try{
            await registerUser(nameInput.value, passwordInput.value);
        }
        catch(err){
            if(err instanceof APIError){
                
                errorMessage.innerHTML = err.message;
                errorMessage.classList.remove("d-none");
            }

        }
            
            //registerUser(formData.get("userName") , formData.get("password"));
    });
    //create Elements of the form
    let nameInputLabel = document.createElement("label");
    nameInputLabel.setAttribute("for", "userName");
    nameInputLabel.innerText = "Username: ";
    regForm.appendChild(nameInputLabel);
    let nameInput = document.createElement("input");
    nameInput.setAttribute("type", "text");
    nameInput.setAttribute("name", "userName");
    nameInput.setAttribute("id", "userName");
    regForm.appendChild(nameInput);

    let passwordLabel = document.createElement("label");
    passwordLabel.setAttribute("for", "password");
    passwordLabel.innerText = "Password";
    regForm.appendChild(passwordLabel);
    let passwordInput = document.createElement("input");
    passwordInput.setAttribute("type", "password");
    passwordInput.setAttribute("name", "password");
    passwordInput.setAttribute("id", "password");
    regForm.appendChild(passwordInput);

    let submitButton = document.createElement("input");
    submitButton.setAttribute("type", "submit");
    submitButton.setAttribute("name", "submit");
    submitButton.setAttribute("id", "submit");
    regForm.appendChild(submitButton);

    destinationElement.appendChild(regForm);

    let errorMessage = document.createElement("p");
    errorMessage.classList.add("d-none");
    destinationElement.appendChild(errorMessage);
}