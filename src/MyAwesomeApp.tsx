const firstName = "Jean Pool";
const lastName = "Gutierrez";

const favoritesGames = ["LoL", "Resident Evil 4", "Wolfteam"];
const isActive = false;

const address = {
    zipCode: "ABC-123",
    country: "Perú"
}

export const MyAwesomeApp = () => {
    return (
        <>
            <h1>{firstName}</h1>
            <h3>{lastName}</h3>

            <p>{favoritesGames.join(", ")}</p>
            <p>{2 + 2}</p>

            <h1>{isActive ? "Activo" : "No activo"}</h1>

            <p>{JSON.stringify(address)}</p>
        </>
    )
}



// export function MyAwesomeApp() {
//     return (
//         <>
//             <h1>Jean Pool</h1>
//             <h3>Gutierrez</h3>
//         </>
//     )
// }