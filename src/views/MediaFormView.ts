import { APIError, createMediaEntry, getMediaById, updateMediaEntry } from "../API/APIService.js";
import {addOptions} from "./MediaListView.js";
import type {MediaEntry, MediaInput} from "../types.js"


//Hilfsfunktion für label und formatieren
function field(labelText: string, input: HTMLElement): HTMLElement{
    const wrapper = document.createElement("div");
    wrapper.classList.add("mb-3");
    const label = document.createElement("label");
    label.classList.add("form-label");
    label.textContent = labelText;
    wrapper.append(label, input);
    return wrapper;
}
export async function renderMediaForm(destinationElement: HTMLElement, id?: number): Promise<void>{
    const heading = document.createElement("h2");
    heading.textContent = id === undefined ? "neuer Eintrag" : "Eintrag bearbeiten";

    const mediaForm = document.createElement("form");

    //Titel
    const titleInput = document.createElement("input");
    titleInput.classList.add("form-control");
    titleInput.required = true;
    
    //type
    const typeInput = document.createElement("select");
    typeInput.classList.add("form-select");
    addOptions(typeInput,[["movie", "Film"], ["series", "Serie"],["game", "Spiel"]]);
    
    //description
    const descriptionInput = document.createElement("textarea");
    descriptionInput.classList.add("form-control");
    descriptionInput.rows = 3;
    
    //release Year
    const releaseYearInput = document.createElement("input");
    releaseYearInput.setAttribute("type", "number");
    releaseYearInput.classList.add("form-control");
    
    //Age input
    const ageRestrictionInput = document.createElement("select");
    ageRestrictionInput.classList.add("form-select");
    addOptions(ageRestrictionInput,[["0", "Ohne Altersbeschrenkung"], ["6", "ab 6"],["12", "ab 12"],["16", "ab 16"],["18", "ab 18"]]);

    //genres
    const genreInput = document.createElement("input");
    genreInput.classList.add("form-control");
    genreInput.placeholder = "sci-fi, thriller";

    //error-box
    const errorBox = document.createElement("div");
    errorBox.classList.add("alert", "alert-danger", "d-none");
    
    //buttons
    const buttons = document.createElement("div");
    buttons.classList.add("d-flex", "gap-2");

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.classList.add("btn", "btn-primary");
    submitButton.textContent = "speichern";
    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.classList.add("btn", "btn-secondary");
    cancelButton.textContent = "Abbrechen";
    cancelButton.addEventListener("click", ()=>{
        location.hash = "#/media"
    });

    //Aufbau
    buttons.append(submitButton, cancelButton);

    mediaForm.append(
        field("Titel",titleInput),
        field("Typ", typeInput),
        field("Beschreibung", descriptionInput),
        field("Erscheinungsjahr",releaseYearInput), 
        field("Altersfreigabe", ageRestrictionInput), 
        field("Genres (mit Komma getrennt)",genreInput), 
        errorBox,
        buttons);
    destinationElement.append(heading, mediaForm);
    
    function showError(message: string): void{
        errorBox.textContent = message;
        errorBox.classList.remove("d-none");
    }


    if(id !== undefined){
        try{
            const entry = await getMediaById(id);
            titleInput.value = entry.title;
            descriptionInput.value = entry.description ?? "";
            releaseYearInput.value = String(entry.releaseYear);
            ageRestrictionInput.value = String(entry.ageRestriction);
            genreInput.value = entry.genres.join(", ");    
        }catch(err){
            if (err instanceof APIError) showError(err.message);
            submitButton.disabled = true;
        }
    }

    //Absenden
    mediaForm.addEventListener("submit", async(event) =>{
        event.preventDefault();

        const data: MediaInput = {
            title: titleInput.value.trim(),
            mediaType: typeInput.value as MediaEntry["mediaType"],
            description: descriptionInput.value.trim() || null,
            releaseYear: releaseYearInput.value === "" ? null : Number(releaseYearInput.value),
            ageRestriction: Number(ageRestrictionInput.value),
            genres: genreInput.value.split(",").map(g=> g.trim()).filter(g=> g !== "")
        };

        try {
            if (id === undefined) await createMediaEntry(data);
            else await updateMediaEntry(data, id);
            location.hash = "#/media";
        }catch(err){
            if (err instanceof APIError) showError(err.message);
        }
    });
}