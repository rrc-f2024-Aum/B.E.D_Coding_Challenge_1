/**
 * Represent player's interface.
 */
export interface Player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
}

/**
 * Represent player's rating interface
 */
export interface Rating {
    id: number;
    name: string;
    rating: number;
    totalGames: number;
}

// Given sample data
export const players: Player[] = [
    { id: 1, name: "ShadowStrike", wins: 15, losses: 5, totalScore: 28500 },
    { id: 2, name: "NoobMaster", wins: 3, losses: 12, totalScore: 4200 },
    { id: 3, name: "ProGamer99", wins: 0, losses: 0, totalScore: 0 }
];


// function that uses ID to get player details. 
export function getPlayerById(id: number): Player | undefined {
    return players.find(player => player.id === id);
} 

// This function get all players
export function getAllPlayers(): Player[] {
    return players;
}

// function that calculates rating based on player's stat

export function calculateRating(player: Player): Rating{
    const totalGames = player.wins + player.losses;

    // if players has 0 games
    if (totalGames == 0) {
        return {
            id: player.id,
            name: player.name,
            rating: 0,
            totalGames: 0
        };
    }

    const playerRating = (player.wins/ totalGames) * 100 + (player.totalScore/ totalGames)

    return {
        id: player.id,
        name: player.name,
        rating: Math.round(playerRating * 100)/100,
        totalGames
    };

}