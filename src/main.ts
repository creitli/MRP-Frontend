import { getAllMedia, loginUser } from "./API/APIService.js";
import {StateManager} from "./state/StateManager.js";

let newTitle = document.createElement("h1");
newTitle.innerText = "Welcome to the Front End";
document.getElementById("app")?.appendChild(newTitle);
console.log(StateManager.getToken());
console.log(StateManager.isLoggedin());
await loginUser("user1", "pass123");
console.log(StateManager.getToken());
console.log(StateManager.isLoggedin());

console.log(await getAllMedia() );
