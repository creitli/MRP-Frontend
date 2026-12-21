import { APIError, deleteMediaEntry, getAllMedia } from "../API/APIService.js";
import { StateManager } from "../state/StateManager.js";
import type { MediaEntry } from "../types.js";
import { getFavorites, getRatingSummary, rateMedia, toggleFavorites } from "../API/MockService.js";

//filters interface für exportieren der Html Elemente für applyFilter()
interface Filters{
    search: HTMLInputElement;
    type: HTMLSelectElement;
    sort: HTMLSelectElement;
}

//Hilfsfunktion zum addieren von Optionen in <select>
export function addOptions(select: HTMLSelectElement, options: [string, string][]): void {
    for (const [value, label] of options) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.appendChild(option);
    }
}

export async function renderMedia(destinationElement: HTMLElement):Promise<void>{
    //create the filters
    const filters = createUtilities(destinationElement, applyFilters);
    //create the grid
    const grid = document.createElement("div");
    grid.classList.add("row","row-cols-1", "row-cols-md-2", "row-cols-lg-3", "g-3");
    grid.setAttribute("id", "entriesGrid");
    destinationElement.appendChild(grid);
    
    //get all the entries
    let EntriesArray: MediaEntry[] = [];
    try{
        EntriesArray = await getAllMedia();
    }catch(err){
        if(err instanceof APIError){
            alert(err.message);
            return;
        }
    }
    
    function applyFilters(): void{
        const text = filters.search.value.trim().toLowerCase();
        const type = filters.type.value;
        
        const result = EntriesArray.filter(e => e.title.toLowerCase().includes(text))
                                   .filter(e => type === "" || e.mediaType === type);
        switch (filters.sort.value) {
            case "title": result.sort((a, b) => a.title.localeCompare(b.title)); break;
            case "yearDesc": result.sort((a,b) => (b.releaseYear ?? 0 ) - (a.releaseYear ?? 0)); break;
            case "yearAsc": result.sort((a,b) => (a.releaseYear ?? 0 ) - (b.releaseYear ?? 0)); break;
        }
        if(result.length === 0) {
            const emptyElement = document.createElement("p");
            emptyElement.classList.add("text-muted");
            emptyElement.textContent ="Keine Einträge gefunden";
            grid.replaceChildren(emptyElement);
        }else{
            updateEntryList(result, grid, handleDelete);
        }        
    }

    async function handleDelete(entry: MediaEntry): Promise<void>{
        if(!confirm(`${entry.title} wirklich löschen?`)) return;
        try{
            await deleteMediaEntry(entry.id);
            EntriesArray = EntriesArray.filter(e=>e.id !== entry.id);
            applyFilters();
        }catch(err){
            if(err instanceof APIError) alert(err.message);
        }
    }
        
    //auffrischen der Liste
    applyFilters();

}

function createCard(entry: MediaEntry, onDeleteFunc: (entry:MediaEntry) => void): HTMLElement{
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

    //Bewertung + Favoriten (mit den Mock daten)
    const ratingRow = document.createElement("div");
    ratingRow.classList.add("d-flex", "align-items-center", "gap-2", "mt-2")

    const ratingInfo = document.createElement("span");
    ratingInfo.classList.add("small", "text-muted");
    const ratingSelect = document.createElement("select");
    ratingSelect.classList.add("form-select", "form-select-sm", "w-auto");
    addOptions(ratingSelect, [["", "Bewerten…"], ["1", "★"], ["2", "★★"], ["3", "★★★"],["4", "★★★★"], ["5", "★★★★★"]]);

    const favButton = document.createElement("button");
    favButton.type = "button";
    favButton.classList.add("btn", "btn-sm", "btn-outline-warning", "ms-auto");
    ratingRow.append(ratingInfo, ratingSelect, favButton);
    cardBody.appendChild(ratingRow);
    

    //Ratings anzeige auffrischen
    function refreshRating(): void {
        getRatingSummary(entry.id).then(s=>{
            ratingInfo.textContent = s.average === null ?
            "noch keine Bewertung" :
            `Ø ${s.average.toFixed(1)} ★ (${s.count})`;
            ratingSelect.value = s.own?.toString() ?? "";
        });
    }
    refreshRating();
    getFavorites().then(favs => {
        favButton.textContent = favs.includes(entry.id) ? "★ Favorit" : "☆ Favorit";
    })

    //Bedienung der rating and favorites
    ratingSelect.addEventListener("change", ()=>{
        if (ratingSelect.value === "") return;
        rateMedia(entry.id, Number(ratingSelect.value)).then(refreshRating);
    });
    favButton.addEventListener("click", () => {
        toggleFavorites(entry.id).then(isFav => {
            favButton.textContent = isFav ? "★ Favorit" : "☆ Favorit";
        });
    });
    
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
        location.hash = `#/media/${entry.id}/edit`
    })
    cardFooter.appendChild(updateButton);

    let deleteButton = document.createElement("button");
    deleteButton.setAttribute("type", "button");
    deleteButton.classList.add("btn", "btn-danger", "btn-sm");
    deleteButton.innerHTML ="löschen";
    deleteButton.addEventListener("click", ()=>onDeleteFunc(entry));
    cardFooter.appendChild(deleteButton);
    
    //Karte in Column Element reingeben, damit es im Grid richtig
    //dargestellt wird

    let col = document.createElement("div");
    col.classList.add("col");
    col.appendChild(card);
    return col;
}

function updateEntryList(entries: MediaEntry[], grid:HTMLElement, onDeleteFunc:(entry:MediaEntry) => void):void{
    grid.replaceChildren();
    entries.forEach(entry=>{
        let newCard = createCard(entry, onDeleteFunc);
        grid.appendChild(newCard);
    })
}

function createUtilities(destinationElement: HTMLElement, onChange: ()=> void): Filters{
    //utility Funktionen kommen auf einem eigenen row
    const utilityRow = document.createElement("div");
    utilityRow.classList.add("row", "g-2", "mb-3");

    //suche
    const searchCol = document.createElement("div");
    searchCol.classList.add("col-12", "col-lg-4");
    const search = document.createElement("input");
    search.setAttribute("placeholder", "suchen");
    search.setAttribute("type","search");
    search.classList.add("form-control");
    search.addEventListener("input", onChange);
    searchCol.appendChild(search);

    //Filtern nach Typ
    const typeCol = document.createElement("div");
    typeCol.classList.add("col-6", "col-lg-3");
    const type = document.createElement("select");
    type.classList.add("form-select");
    addOptions(type, [["", "Alle Typen"], ["movie", "Filme"], ["series", "Serien"],["game", "Spiele"]]);
    type.addEventListener("change", onChange);
    typeCol.appendChild(type);
    
    //Sortieren
    const sortCol = document.createElement("div");
    sortCol.classList.add("col-6", "col-lg-3");
    const sort = document.createElement("select");
    sort.classList.add("form-select");
    addOptions(sort, [["title", "Titel A-Z"],["yearDesc", "neueste Zuerst"], ["yearAsc", "älteste zuerst"]]);
    sort.addEventListener("change", onChange);
    sortCol.appendChild(sort);


    //buttons
    const buttonCol = document.createElement("div");
    buttonCol.classList.add("col-12", "col-lg-2", "d-flex");
    //neuer Eintrag erstellen
    const createButton = document.createElement("button");
    createButton.textContent = "neuer Eintrag"
    createButton.setAttribute("type", "button");
    createButton.classList.add("btn", "btn-primary", "w-50");
    createButton.addEventListener("click", ()=> location.hash = "#/media/new");
    //logout
    const logoutButton = document.createElement("button");
    logoutButton.setAttribute("type", "button");
    logoutButton.classList.add("btn", "btn-outline-danger", "w-50");
    logoutButton.textContent = "Logout";
    logoutButton.addEventListener("click", ()=>{
        StateManager.deleteToken();
        location.hash = "";
    

    });

    buttonCol.append(createButton, logoutButton);
    utilityRow.append(searchCol, typeCol, sortCol,buttonCol);
    //alles zusammenfügen
    destinationElement.appendChild(utilityRow);
    //die drei Filter-Werte werden zurückgegeben
    return { search, type, sort};
}