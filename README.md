# 🎵 Spotify Playlist Backup

A full-stack web application that allows Spotify users to back up their playlists as JSON and CSV files.

---

## 📖 Why I Built This

One day, I opened Spotify and noticed that one of my playlists had suddenly disappeared due to some temporary glitch. The playlist reappeared after refreshing the app, but it got me thinking:

> What if one day a playlist actually gets deleted, corrupted, or becomes inaccessible?

Many Spotify playlists represent years of music discovery, memories, and personal curation. Losing them could mean losing hundreds of carefully collected songs.

That experience inspired me to build **Spotify Playlist Backup** — a simple tool that allows users to log in with Spotify, view their playlists, and create local backups that can be stored safely outside Spotify.

---

## ✨ Features

### Authentication
- Spotify OAuth 2.0 Login
- Secure access to Spotify playlists

### Playlist Management
- Fetch playlists directly from Spotify
- Display playlists in a responsive card layout
- Select individual playlists
- Select all playlists with a single checkbox
- Deselect playlists at any time

### Backup Options
- Export playlists as JSON files
- Export playlists as CSV files
- Download multiple playlists simultaneously

### User Experience
- Modern dark-themed interface
- Playlist selection indicators
- Responsive design
- Download status notifications

---

## 📸 Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Playlist Dashboard

![Dashboard](screenshots/dashboard.png)

### Exporting Playlists

![Export](screenshots/exports.png)

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript

### Backend
- Node.js
- Express.js

### APIs & Services
- Spotify Web API
- Spotify OAuth 2.0
- Axios

---

## Getting Started
(to use it on your PC)

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/spotify-playlist-backup.git
cd spotify-playlist-backup
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a Spotify Developer App

1. Go to the Spotify Developer Dashboard.
2. Create a new application.
3. Add the following Redirect URI:

```text
http://localhost:3000/callback
```

4. Copy your Client ID and Client Secret.

### 4. Create a `.env` file

```env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
REDIRECT_URI=http://localhost:3000/callback
```

### 5. Start the application

```bash
node server.js
```

### 6. Open the browser

```text
http://localhost:3000
```

---

## 🔄 How It Works

1. Log in using your Spotify account.
2. The application fetches your playlists using the Spotify API.
3. Select one or more playlists.
4. Choose:
   - Backup as JSON
   - Backup as CSV
5. The selected playlists are downloaded locally to your device.

---

## 📂 Project Structure

```text
spotify-playlist-backup/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

## 🔮 Future Improvements

- Better UI design
- Search and filtering
- Improved error handling
- Public deployment
- Cloud backup support

---

## Author
Built as a personal project to solve a real problem and learn full-stack web development.
All rights reserved.