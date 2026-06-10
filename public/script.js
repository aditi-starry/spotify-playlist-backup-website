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

const selectAllCheckbox =
    document.getElementById(
        "selectAllCheckbox"
    );

selectAllCheckbox.addEventListener(
    "change",
    () => {

        if (selectAllCheckbox.checked) {

            Object.keys(playlistMap)
                .forEach(id => {
                    selectedPlaylists.add(id);
                });

            document
                .querySelectorAll(
                    ".playlist-card"
                )
                .forEach(card => {
                    card.classList.add(
                        "selected"
                    );
                });

        } else {

            selectedPlaylists.clear();

            document
                .querySelectorAll(
                    ".playlist-card"
                )
                .forEach(card => {
                    card.classList.remove(
                        "selected"
                    );
                });

        }

        updateSelectionInfo();
        selectAllCheckbox.checked = selectedPlaylists.size === Object.keys(playlistMap).length;

    }
);

const backupBtn = document.getElementById("backupBtn");

backupBtn.addEventListener("click", async () => {

    const playlistIds =
        Array.from(selectedPlaylists);

    if (playlistIds.length === 0) {
        alert("Select a playlist first");
        return;
    }
    for (const playlistId of playlistIds) {

    const response =
        await fetch(
            `/api/playlist-tracks?id=${playlistId}`
        );

    const tracks =
        await response.json();

    //hero code to convert tracks to JSON and trigger download
    const jsonData =
        JSON.stringify(tracks, null, 2);

    const blob =
        new Blob(
            [jsonData],
            {
                type: "application/json"
            }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    const playlistName =
        playlistMap[playlistId];

    const safeFileName =
        playlistName
            .replace(/[^a-z0-9]/gi, "-")
            .toLowerCase();

    link.href = url;

    link.download =
        `${safeFileName}.json`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    //
}
document.getElementById("backupStatus").textContent = `✓ Downloaded ${playlistIds.length} playlist(s)`;
});

const csvBtn = document.getElementById("csvBtn");

csvBtn.addEventListener("click", async () => {

    const playlistIds =
        Array.from(selectedPlaylists);

    if (playlistIds.length === 0) {
        alert("Select a playlist first");
        return;
    }

    for (const playlistId of playlistIds) {

    const response =
        await fetch(
            `/api/playlist-tracks?id=${playlistId}`
        );

    const tracks =
        await response.json();

    const csvRows = [
        "Song Name,Artist"
    ];

    tracks.forEach(track => {

        csvRows.push(
            `"${track.name}","${track.artist}"`
        );

    });

    const csvContent =
        csvRows.join("\n");

    const blob =
        new Blob(
            [csvContent],
            {
                type: "text/csv"
            }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    const playlistName =
        playlistMap[playlistId];

    const safeFileName =
        playlistName
            .replace(/[^a-z0-9]/gi, "-")
            .toLowerCase();

    link.href = url;

    link.download =
        `${safeFileName}.csv`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}
document.getElementById("backupStatus").textContent =`✓ Downloaded ${playlistIds.length} CSV file(s)`;
});