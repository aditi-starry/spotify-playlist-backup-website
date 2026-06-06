let selectedPlaylists = new Set();
let playlistMap = {};

function updateSelectionInfo() {
    const info = document.getElementById("selectionInfo");
    info.textContent = `Selected playlists: ${selectedPlaylists.size}`;
}

async function loadPlaylists() {

    try {
        const response =
            await fetch("/api/playlists");
        const data =
            await response.json();
        if (!response.ok) {
            throw new Error(data.error);
        }
        const container =
            document.getElementById("playlistContainer");
        data.forEach((playlist) => {
            playlistMap[playlist.id] = playlist.name;

            const card =
                document.createElement("div");
            card.classList.add("playlist-card");
            card.addEventListener("click", () => {
            if (selectedPlaylists.has(playlist.id)) {
                selectedPlaylists.delete(playlist.id);
                card.classList.remove("selected");
            } else {
                selectedPlaylists.add(playlist.id);
                card.classList.add("selected");
            }

    updateSelectionInfo();
    console.log(selectedPlaylists);

});

            card.innerHTML = `
            <img
            src="${playlist.images[0].url}"
            alt="${playlist.name}"
            class="playlist-image"
            >

            <h3>${playlist.name}</h3><br>
            <p class=desc>${playlist.description || "No description"}</p>
            `;

            container.appendChild(card);

        });

    } catch (error) {
        console.error(error);
    }
}

loadPlaylists();

const backupBtn =
    document.getElementById("backupBtn");

backupBtn.addEventListener("click", async () => {

    const playlistIds =
        Array.from(selectedPlaylists);

    if (playlistIds.length === 0) {
        alert("Select a playlist first");
        return;
    }
    const response =
        await fetch(
            `/api/playlist-tracks?id=${playlistIds[0]}`
        );
    const tracks =
        await response.json();
    // HERO CODE: which converts the tracks data into a downloadable JSON file
    const jsonData =
    JSON.stringify(tracks, null, 2);

    const blob =
        new Blob(
            [jsonData],
            {
                type: "application/json"
            }
        );

    const url =  URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    const playlistName =
    playlistMap[playlistIds[0]];

    const safeFileName =playlistName.replace(/[^a-z0-9]/gi, "-").toLowerCase();

    link.download = `${safeFileName}.json`;

    document.body.appendChild(link);
    link.click();

    document.getElementById("backupStatus").textContent =`✓ Downloaded ${safeFileName}.json`;

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    //
});