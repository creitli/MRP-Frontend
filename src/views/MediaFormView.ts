import { getMediaById } from "../API/APIService";
import {addOptions} from "./MediaListView.js";
export async function renderMediaForm(destinationElement: HTMLElement, id?: number): Promise<void>{
    const mediaForm = document.createElement("form");
    const titleInput = document.createElement("input");
    titleInput.classList.add("form-control", "required");
    

    const typeInput = document.createElement("select");
    typeInput.classList.add("form-select");
    addOptions(typeInput,[["movie", "Filme"], ["series", "Serien"],["game", "Spiele"]]);
    
    const descriptionInput = document.createElement("textarea");
    descriptionInput.classList.add("form-control");

    const releaseYearInput = document.createElement("input");
    releaseYearInput.setAttribute("type", "number");
    releaseYearInput.classList.add("form-control");

    const ageRestrictionInput = document.createElement("select");
    ageRestrictionInput.classList.add("form-select");
    addOptions(ageRestrictionInput,[["0", "0"], ["6", "6"],["12", "12"],["16", "16"],["18", "18"]]);

    //logik für comma separation???
    const genreInput = document.createElement("input");
    genreInput.classList.add("form-control");
    
    const submitButton = document.createElement("submit");
    submitButton.classList.add("btn", "btn-primary");

    mediaForm.append(titleInput,
                     typeInput,
                     descriptionInput,
                     releaseYearInput, 
                     ageRestrictionInput, 
                     genreInput, 
                     submitButton);
    
    if(id !== undefined){
        const entry = await getMediaById(id);
        titleInput.value = entry.title;
        descriptionInput.value = entry.description ?? "";
        releaseYearInput.value = String(entry.releaseYear);
        ageRestrictionInput.value = String(entry.ageRestriction);
        genreInput.value = entry.genres.join(", ");
    }
    
}