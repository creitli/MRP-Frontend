import { StateManager } from "./state/StateManager.js";
import { renderLogin } from "./views/LoginView.js";
import { renderWelcome } from "./views/WelcomeView.js";
import { renderRegister } from "./views/RegisterView.js";
import { renderMedia } from "./views/MediaListView.js";
import { renderMediaForm } from "./views/MediaFormView.js";

const app: HTMLElement = document.getElementById("app")!;
const publicRoutes = ["#/login", "#/register", "#/welcome"];
window.addEventListener("hashchange", router);

function router(): void{
    //hash ist entweder gesetzte hash value oder #media zum Start
    const hash: string = location.hash || "#/media";
    //Zugangsschutz - user ist NICHT eingeloggt und hash ist nicht unter den public values
    //user wird zum welcome Seite geleitet
    if(!StateManager.isLoggedin() && !publicRoutes.includes(hash)){
        location.hash = "#/welcome";
        return;
    }
    //user ist eingeloggt --> wird zum mediaView weitergeleitet
    if(StateManager.isLoggedin() && publicRoutes.includes(hash)){
        location.hash = "#/media";
        return;
    }
    //Application container leer machen
    app.replaceChildren();
    //mit korrektem view Befüllen
    //
    const hashParts = hash.split("/");
    if(hash === "#/media/new"){
        renderMediaForm(app);
        return;
    }
    if(hashParts[1] === "media" && hashParts[3]==="edit"){
        renderMediaForm(app, Number(hashParts[2]));
        return;
    }
    switch(hash){
        case "#/welcome": renderWelcome(app); break;
        case "#/login": renderLogin(app); break;
        case "#/register": renderRegister(app); break;
        case "#/media": renderMedia(app); break;
        default: app.innerHTML = "something went wrong";
    }

}

router();


