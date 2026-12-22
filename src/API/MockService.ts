//Mock für Funktionen, die das Backend noch nicht implementiert hat
//Signaturen async - wie in APIService - für spätere wechsel einfacher

import {APIError} from "./APIService.js"
import {StateManager} from "../state/StateManager.js"

interface Rating {
    mediaId: number;
    username: string;
    stars: number
}

export interface RatingSummary {
    average: number | null;     //null -> keine Bewertung
    count: number;
    own: number | null;         //eigene Sterne oder null
}

const RATINGS_KEY = "mock_ratings";
const FAVORITES_PREFIX = "mock_favorites_";

//Hilfsfunktion für localstorage
//was macht das genau??
function load<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw) as T;
}

function save(key: string, value: unknown): void {
    localStorage.setItem(key, JSON.stringify(value));
}
function currentUser(): string {
    return StateManager.getUserName() ?? "unknown";
}

//Favorites - pro User
export async function getFavorites(): Promise<number[]> {
    return load <number[]> (FAVORITES_PREFIX + currentUser(), []);
}
export async function toggleFavorites(mediaId:number): Promise <boolean> {
    const favorites = await getFavorites();
    const index = favorites.indexOf(mediaId);
    if(index === -1){
        favorites.push(mediaId);
    }else{
        favorites.splice(index, 1);
    }
    save(FAVORITES_PREFIX+currentUser(), favorites);
    return index === -1;
}

//Bewertungen

export async function rateMedia(mediaId: number, stars: number): Promise<void>{
    if(stars < 1 || stars > 5){
        throw new APIError(400, "stars muss 1-5 sein");
    }
    const ratings = load<Rating[]>(RATINGS_KEY, []);
    const user = currentUser();
    const existing = ratings.find(r=> r.mediaId === mediaId && r.username === user);
    if(existing){
        existing.stars = stars;
    }else{
        ratings.push({mediaId, username: user, stars});
    }
            save(RATINGS_KEY, ratings);

}
export async function getRatingSummary(mediaId: number): Promise<RatingSummary>{
    const ratings = load<Rating[]>(RATINGS_KEY, []).filter(r=>r.mediaId ===mediaId);
    const own = ratings.find(r=> r.username === currentUser());
    const average = ratings.length === 0 ?
                    null :
                    ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length;
    return{average, count: ratings.length, own: own?.stars ?? null};
}