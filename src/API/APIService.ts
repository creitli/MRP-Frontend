import { StateManager } from "../state/StateManager.js";
import type { LoginResponse, MediaEntry, MediaInput } from "../types.js";

const BASE_URL = "http://localhost:8080/api"

//Erweiterung der Error Klasse mit Statusnummer
export class APIError extends Error{
    constructor(public status: number, message:string){
        super(message);
    }
}

//SendRequest ist weit vom fertig, das ist nur ein Grundaufbau für die Logik
async function sendRequest<T>(httpMethod: string, path: string, requestBody?: unknown):Promise<T>{
    //Headers bauen
    const headers: Record<string, string> = {};
    if(requestBody !== undefined){
        headers["Content-Type"] = "application/json";
    }
    const token : string | null = StateManager.getToken();
    if(token !== null){
        headers["Authorization"] = `Bearer ${token}`;
    }
    //request senden
    let response: Response;
    try{
        
        response = await fetch(BASE_URL+path,
            {
                method: httpMethod,
                headers: headers,
                body: (requestBody !==undefined) ? JSON.stringify(requestBody) : undefined
            });

        }
    //fetch wirft selber ein error, falls server nicht errreichbar ist
        catch(error){
           throw new APIError(0, "Server nicht erreichbar");
        }
    //Backend Error-statuscodes bearbeiten
        if(response.status === 401){
            console.log("invalid token");
            StateManager.deleteToken();
        }
    //Backend Antwortet mit einem error
    //Error werfen, und eventuell Error message vom Jsonbody lesen
        if(!response.ok){
            let message = `Error: ${response.status}`;
            try{
                const errorBody = await response.json();
                if (errorBody.error) message = errorBody.error; 
            }
            catch{
                //errormessage bleibt der Standard falls keine errormessage in json mitgeliefert wurde
            }
            throw new APIError(response.status, message);
        }
        if(response.status === 204){
            return undefined as T;
        }
    return await response.json() as T;    
}  
export async function registerUser(newUsername: string, newPassword: string): Promise<void>{
    const path: string = "/users/register";
    const method : string = "POST";
    const body = {
        username: newUsername,
        password: newPassword
    };
    await sendRequest<void>(method, path, body);
}
export async function loginUser(userName: string, password: string):Promise<void>{
    const path: string = "/users/login";
    const method : string = "POST";
    const body = {
        username: userName,
        password: password
    };
    //token aus dem Antowrt auslesen und setzen
    const token = await sendRequest<LoginResponse>(method, path, body);
    StateManager.setToken(token.token);
    StateManager.setUserName(userName);
}

export function logoutUser(): void{
    if (StateManager.isLoggedin()) StateManager.deleteToken();
}
export async function createMediaEntry(newEntry: MediaInput): Promise<MediaEntry>{
    const path: string = "/media";
    const method : string = "POST";
    const body = newEntry;
    const createdEntry :MediaEntry = await sendRequest<MediaEntry>(method, path, body);
    return createdEntry;
}
export async function getMediaById(id: number): Promise<MediaEntry>{
    const path: string = `/media/${id}`;
    const method : string = "GET";
    const calledEntry :MediaEntry = await sendRequest<MediaEntry>(method, path);
    return calledEntry;
}
export async function getAllMedia(): Promise<MediaEntry[]>{
    const path: string = "/media";
    const method : string = "GET";
    //{media: MediaEntry[]} => Ein Objekt mit Eigenschaft: "media", die ein array von MediaEntry ist
    const result = await sendRequest<{media: MediaEntry[]}>(method, path);
    return result.media ;
}

export async function updateMediaEntry(newEntry: MediaInput, id: number): Promise<MediaEntry>{
    const path: string = `/media/${id}`;
    const method : string = "PUT";
    const body = newEntry;
    const updatedEntry :MediaEntry = await sendRequest<MediaEntry>(method, path, body);
    return updatedEntry;
}
export async function deleteMediaEntry(id: number): Promise<void>{
    const path: string = `/media/${id}`;
    const method : string = "DELETE";
    //backend liefert nur 204 beim löschen zurück
    await sendRequest<void>(method, path);
}
