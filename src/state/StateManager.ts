//Konstante für Zugriff auf localstorage
const TOKEN = "mrp_token"

export const StateManager = {
    setToken(token:string): void{
        localStorage.setItem(TOKEN, token);
    },

    getToken(): string | null{
        return localStorage.getItem(TOKEN);
    },
    deleteToken():void{
        localStorage.removeItem(TOKEN);
    },
    isLoggedin():boolean{
        return (localStorage.getItem(TOKEN) !== null);
    }   
}