//mediaentries kommen in diesem Form aus backend
export interface MediaEntry {
    id: number;
    creatorId: number;
    title: string;
    description: string | null;
    mediaType: "movie" | "series" | "game";
    releaseYear: number | null;
    ageRestriction: number;
    genres: string[];
}
//speichert das Token in Browser
export interface LoginResponse{
    token: string;
}


//Omit - utility type - nimmt einen typ, und lässt bestimmte Eigenschaften weg
// MediaInput wird für das erstellen von neuen MedienEinträge benutzt, wo id, creatorId noch nicht vorhanden ist,
// und wird vom backend vergeben
export type MediaInput = Omit <MediaEntry, "id" | "creatorId">

