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

