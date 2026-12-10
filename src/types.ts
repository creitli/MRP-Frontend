//mediaentries kommen in diesem Form aus backend
export interface MediaEntry {
    id: number;
    creatorId: number;
    title: string;
    description: string;
    mediaType: "movie" | "series" | "game";
    releaseYear: number;
    ageRestriction: number;
    genres: string[];
}
//speichert das Token in Browser
export interface LoginResponse{
    token: string;
}

