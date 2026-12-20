import { APIError, getAllMedia } from "../API/APIService.js";
import { StateManager } from "../state/StateManager.js";
import type { MediaEntry } from "../types.js";

export async function renderMedia(destinationElement: HTMLElement):Promise<void>{
    //Menüleiste bauen
    let utilityRow = document.createElement("div");
    utilityRow.classList.add("row", "g-2","mb-3");

    let searchBar = document.createElement("div");
    searchBar.classList.add("col-12", "col-md-6");
    //soll da ein form kommen???
    utilityRow.appendChild(searchBar);
    let typeFilter = document.createElement("div");
    typeFilter.classList.add("col-6", "col-md-3");
    



    destinationElement.appendChild(utilityRow);

    //aktuelle Liste der Einträge holen
    let EntriesArray: MediaEntry[] = [];
    try{
        EntriesArray = await getAllMedia();
    }
    catch(err){
        if(err instanceof APIError){
            alert(err.message);
            return;
    
        }
            }

    //grid erstellen für die Cards
    let grid = document.createElement("div");
    grid.classList.add("row","row-cols-1", "row-cols-md-2", "row-cols-lg-3", "g-3");
    grid.setAttribute("id", "entriesGrid");
    destinationElement.appendChild(grid);

    //logout button - kommt zur utilities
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
    
    //auffrischen der Liste
    updateEntryList(EntriesArray, grid);

}

function createCard(entry: MediaEntry): HTMLElement{
    //test card layout - card Element
    let card = document.createElement("div");
    card.classList.add("card", "text-start");
    //card-header
    let cardHeader = document.createElement("div");
    cardHeader.classList.add("card-header", "d-flex", "justify-content-between", "align-items-center");
    card.appendChild(cardHeader);

    //Elements in the card header
    let title = document.createElement("h5");
    title.classList.add("card-title", "mb-0");
    title.textContent = entry.title;
    cardHeader.appendChild(title);

    let typeBadge = document.createElement("span");
    //badge type wird nicht korrekt angezeigt - nicht grün
    typeBadge.classList.add("badge");
    typeBadge.textContent= entry.mediaType;
    switch(entry.mediaType){
        case "game":
            typeBadge.classList.add("text-bg-danger");
            break;
        case "movie":
            typeBadge.classList.add("text-bg-success");
            break;
        case "series":
            typeBadge.classList.add("text-bg-info");
    }
    cardHeader.appendChild(typeBadge);
    
    //card-body
    let cardBody = document.createElement("div");
    cardBody.classList.add("card-body");
    card.appendChild(cardBody);
    
    //Elements in the card body
    //diese sollten nebeneinander stehen - row, mit jeweils einem col für die Elemente??
    const releaseYear: string = String(entry.releaseYear?? "Unbekannt");
    const ageRestriction: string = entry.ageRestriction === 0 ? "keine" : String(entry.ageRestriction);
    let releaseInfos = document.createElement("p");
    releaseInfos.classList.add("small");
    releaseInfos.innerHTML = `Erscheinungsjahr: ${releaseYear} Altersbeschrenkung: ${ageRestriction}`;
    cardBody.appendChild(releaseInfos);
    
    
    //loop through the genres array to display all genres added to the entry
    entry.genres.forEach(element => {
    let genreBadge = document.createElement("span");
    genreBadge.classList.add("badge", "text-bg-light");
    genreBadge.textContent= element;
    cardBody.appendChild(genreBadge);
    });
    

    //element description
    let description = document.createElement("p");
    description.textContent = entry.description;
    cardBody.appendChild(description);
    
    //card Footer
    let cardFooter = document.createElement("div");
    cardFooter.classList.add("card-footer", "d-flex","gap-2");
    card.appendChild(cardFooter);
    
    //update / delete buttons

    let updateButton = document.createElement("button");
    updateButton.setAttribute("type", "button");
    updateButton.classList.add("btn", "btn-outline-primary", "btn-sm");
    updateButton.innerHTML = "Bearbeiten";
    updateButton.addEventListener("click", ()=>{
        alert("update");
    })
    cardFooter.appendChild(updateButton);

    let deleteButton = document.createElement("button");
    deleteButton.setAttribute("type", "button");
    deleteButton.classList.add("btn", "btn-danger", "btn-sm");
    deleteButton.innerHTML ="löschen";
    deleteButton.addEventListener("click", ()=>{
        alert("delete");
    });
    cardFooter.appendChild(deleteButton);
    
    //Karte in Column Element reingeben, damit es im Grid richtig
    //dargestellt wird

    let col = document.createElement("div");
    col.classList.add("col");
    col.appendChild(card);
    return col;
}

function updateEntryList(entries: MediaEntry[], grid:HTMLElement):void{
    grid.replaceChildren();
    entries.forEach(entry=>{
        let newCard = createCard(entry);
        grid.appendChild(newCard);
    })
}