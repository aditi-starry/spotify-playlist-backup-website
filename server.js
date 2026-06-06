require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.static("public"));

async function getSpotifyToken() {

    const response = await axios.post(
        "https://accounts.spotify.com/api/token",

        "grant_type=client_credentials",

        {
            headers: {
                "Content-Type":
                    "application/x-www-form-urlencoded"
            },

            auth: {
                username:
                    process.env.SPOTIFY_CLIENT_ID,

                password:
                    process.env.SPOTIFY_CLIENT_SECRET
            }
        }
    );

    return response.data.access_token;
}




/*
app.get("/api/playlist", async (req, res) => {

    try {

        const playlistUrl = req.query.url;

        const url = new URL(playlistUrl);

        const pathParts = url.pathname.split("/");

        const playlistId = pathParts[2];


        const token =
            await getSpotifyToken();

        const spotifyResponse =
            await axios.get(
                `https://api.spotify.com/v1/playlists/${playlistId}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        res.json({
            name: spotifyResponse.data.name,
            description:
                spotifyResponse.data.description,
            tracks:
                spotifyResponse.data.tracks.total
        });

    } catch (error) {

        console.error(error.response?.data);

        res.status(500).json({
            error: "Failed to fetch playlist"
        });

    }

});
*/

app.get("/login", (req, res) => {

    const scope =
        "playlist-read-private playlist-read-collaborative";

    const authUrl =
        "https://accounts.spotify.com/authorize"
        + "?response_type=code"
        + `&client_id=${process.env.SPOTIFY_CLIENT_ID}`
        + `&scope=${encodeURIComponent(scope)}`
        + `&redirect_uri=${encodeURIComponent(process.env.REDIRECT_URI)}`;

    console.log(authUrl);

    res.redirect(authUrl);

});

app.get("/callback", async (req, res) => {

    const code = req.query.code;

    try {

        const response = await axios.post(
            "https://accounts.spotify.com/api/token",

            new URLSearchParams({
                grant_type: "authorization_code",
                code: code,
                redirect_uri: process.env.REDIRECT_URI
            }),

            {
                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded"
                },

                auth: {
                    username:
                        process.env.SPOTIFY_CLIENT_ID,

                    password:
                        process.env.SPOTIFY_CLIENT_SECRET
                }
            }
        );

        const accessToken =
    response.data.access_token;
    global.spotifyToken = accessToken;

const userResponse =
    await axios.get(
        "https://api.spotify.com/v1/me",
        {
            headers: {
                Authorization:
                    `Bearer ${accessToken}`
            }
        }
    );

console.log(userResponse.data);



res.redirect("/");

    } catch (error) {

        console.log(error.response?.data);

        res.send("Failed to get access token");

    }

});

app.get("/api/playlists", async (req, res) => {

    try {

        const response =
            await axios.get(
                "https://api.spotify.com/v1/me/playlists",
                {
                    headers: {
                        Authorization:
                            `Bearer ${global.spotifyToken}`
                    }
                }
            );

        res.json(response.data.items);

    } catch (error) {

        console.log(error.response?.data);

        res.status(500).json({
            error: "Failed to fetch playlists"
        });

    }

});

app.get("/api/playlist-tracks", async (req, res) => {
    const playlistId =req.query.id;

    try {
        console.log("PLAYLIST ID:", playlistId);
        const response =
            await axios.get(
                `https://api.spotify.com/v1/playlists/${playlistId}/items`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${global.spotifyToken}`
                    }
                }
            );

        console.log(response.data.items[0]);

        const tracks =
    response.data.items
        .filter(item => item.item)
        .map(item => ({

            name:
                item.item.name,

            artist:
                item.item.artists
                    .map(artist => artist.name)
                    .join(", ")

        }));
        res.json(tracks);

    } catch (error) {

    console.log("FULL ERROR:");
    console.log(error);

    res.status(500).json({
        error: "Failed to fetch tracks"
    });

}
});

app.get("/api/test-track-route", async (req, res) => {

    try {

        const response =
            await axios.get(
                "https://api.spotify.com/v1/me",
                {
                    headers: {
                        Authorization:
                            `Bearer ${global.spotifyToken}`
                    }
                }
            );

        res.json(response.data);

    } catch (error) {

        console.log("STATUS:", error.response?.status);
        console.log("DATA:", error.response?.data);
        console.log("TOKEN EXISTS:", !!global.spotifyToken);

        res.json({
            error: true
        });

    }

});

app.get("/api/test-one-playlist", async (req, res) => {

    try {

        const response =
            await axios.get(
                "https://api.spotify.com/v1/me/playlists?limit=1",
                {
                    headers: {
                        Authorization:
                            `Bearer ${global.spotifyToken}`
                    }
                }
            );

        console.log(response.data.items[0]);

        res.json(response.data.items[0]);

    } catch (error) {

        console.log(error.response?.status);
        console.log(error.response?.data);

        res.json({
            error: true
        });

    }

});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});