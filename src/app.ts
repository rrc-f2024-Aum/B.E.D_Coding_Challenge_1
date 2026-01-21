import express, { Express } from "express";
import {getAllPlayers, getPlayerById, calculateRating } from "./services/playerService";

const app: Express = express();

app.get("/", (req, res) => {
    res.send("Game Stats Service");
});

/**
 * Represents the response structure for a health check endpoint
 */
interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

// Using the interface to type your response
app.get("/api/v1/health", (req, res) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.json(healthData);
});

// returns all players with a count
app.get("/api/v1/players", (req, res) => {
    const allPlayers = getAllPlayers();

    res.json({ players: allPlayers });

});

// Get player by id and if not found, it throws error 404
app.get("/api/v1/players/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const player = getPlayerById(id);

    if(!player) {
        return res.status(404).json ({error: "Player not found" });
    }
    res.json(player);
})

export default app;
