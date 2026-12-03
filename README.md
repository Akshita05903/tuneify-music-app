# 🎵 TUNEIFY — Music Streaming Web Application

<div align="center">

<img src="src/assets/Tuneify-image.png" alt="Tuneify Music Streaming Application" width="100%" />

### Discover. Listen. Repeat.

**A Modern Music Streaming Experience**

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Zustand](https://img.shields.io/badge/Zustand-433E38?style=for-the-badge)](https://zustand-demo.pmnd.rs)

**[🌐 Live Demo](https://tuneify-music-app.vercel.app/)** · **[💻 GitHub Repository](https://github.com/Akshita05903/tuneify-music-app)**

</div>

---

## 📖 About the Project

**Tuneify** is a Spotify-inspired music streaming web application built using modern frontend technologies. It provides an interactive platform for discovering music, exploring artists and albums, and managing a personal music library.

Powered by the **Jamendo API**, Tuneify fetches music-related data and audio streams to create an engaging listening experience through a modern, responsive interface.

The project focuses on combining attractive UI design with practical functionality, API integration, state management, and responsive web development.

## 📑 Table of Contents

- [Project Aim](#-project-aim)
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Features](#-features)
- [Application Pages](#-application-pages)
- [Architecture](#-architecture)
- [User Flow](#-user-flow)
- [Data Flow](#-data-flow)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Integration](#-api-integration)
- [Deployment](#-deployment)
- [Learning Outcomes](#-learning-outcomes)
- [Acknowledgements](#-acknowledgements)

---

## 🎯 Project Aim

The primary aim of Tuneify is to develop a modern and responsive music streaming application that makes music discovery and playback simple and enjoyable.

### Key Objectives

- Build an intuitive music streaming interface.
- Enable users to discover and search for music.
- Integrate a third-party music API for dynamic content.
- Provide interactive music playback controls.
- Allow users to manage liked songs and saved music.
- Implement reusable React components and structured application architecture.
- Deliver a responsive experience across desktop and mobile devices.

## ❗ Problem Statement

Music streaming applications offer extensive features, but developing a modern music platform involves several technical challenges.

| Challenge           | Description                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------- |
| Music Discovery     | Users need an intuitive way to explore tracks, artists, and albums.                         |
| API Integration     | Fetching and displaying dynamic music data requires reliable API handling.                  |
| Playback Management | Maintaining consistent playback controls across different pages can be challenging.         |
| State Management    | Managing liked songs and library data requires shared application state.                    |
| Responsive Design   | Providing a consistent experience across different screen sizes requires careful UI design. |

## 💡 Our Solution

Tuneify addresses these challenges through a component-based frontend architecture and API-driven music discovery.

- **Dynamic Music Content:** Integrated Jamendo API for music data and audio streams.
- **Interactive Playback:** Built a music player with playback controls.
- **Centralized State:** Used Zustand for application state management.
- **Personal Library:** Added liked songs and music collection functionality.
- **Responsive Interface:** Designed a modern layout for different screen sizes.

---

## 🚀 Features

### 🎧 Music Playback

- Play and pause music tracks.
- Previous and next track controls.
- Interactive music player.
- Track progress and seeking controls.
- Volume controls.
- Persistent playback interface across application pages.

### 🔍 Music Discovery

- Explore popular music tracks.
- Search for music.
- Discover popular artists.
- Browse albums and their tracks.
- Explore music through genre-based categories.

### ❤️ Library Management

- Like and unlike favourite tracks.
- Maintain a collection of liked songs.
- Save and manage music in the library.
- Browse saved content through library sections.

### 🎨 User Interface

- Modern, dark-themed interface.
- Spotify-inspired visual design.
- Responsive layouts.
- Reusable music cards and components.
- Smooth animations and interactive elements.
- Loading skeletons for dynamic content.

## 📱 Application Pages

| Page            | Description                                               |
| --------------- | --------------------------------------------------------- |
| **Home**        | Music discovery with popular tracks, artists, and albums. |
| **Search**      | Search for music and explore genres.                      |
| **Artist**      | View artist information and available tracks.             |
| **Album**       | Explore album details and tracklists.                     |
| **Genre**       | Discover music based on categories.                       |
| **Playlist**    | Browse playlist information and tracks.                   |
| **Library**     | Access saved music and collections.                       |
| **Liked Songs** | View favourite tracks in one place.                       |

---

## 🏗️ Architecture

### High-Level System Architecture

Tuneify follows a component-based frontend architecture with separate UI, state management, and API service responsibilities.

```mermaid
graph TD
    A["User"] --> B["React Application"]

    B --> C["UI Components"]
    B --> D["Application State"]
    B --> E["API Service"]

    C --> F["Pages and Layout"]
    D --> G["Zustand Store"]
    G --> H["Local Storage"]

    E --> I["Jamendo API"]
    I --> J["Music Data and Audio Streams"]

    F --> K["Rendered Interface"]
    J --> K
```

### Component Architecture

```mermaid
graph TD
    A["App"] --> B["Application Layout"]

    B --> C["Sidebar"]
    B --> D["TopBar"]
    B --> E["Page Content"]
    B --> F["Music Player"]

    E --> G["Home Page"]
    E --> H["Search Page"]
    E --> I["Artist Page"]
    E --> J["Album Page"]
    E --> K["Genre Page"]
    E --> L["Playlist Page"]
    E --> M["Library Page"]
    E --> N["Liked Songs Page"]

    G --> O["Track Cards"]
    G --> P["Artist Cards"]
    G --> Q["Album Cards"]
```

## 🔄 User Flow

```mermaid
flowchart TD
    A["Launch Tuneify"] --> B["Home Page"]

    B --> C{"Choose an Action"}

    C --> D["Search Music"]
    C --> E["Explore Genres"]
    C --> F["Browse Artists"]
    C --> G["Browse Albums"]
    C --> H["Open Library"]

    D --> I["Select Track"]
    E --> I
    F --> J["Artist Details"]
    G --> K["Album Details"]

    J --> I
    K --> I

    I --> L["Music Player"]
    L --> M["Play / Pause / Skip"]

    L --> N["Like Track"]
    N --> O["Liked Songs"]
    H --> O
```

## 🔁 Data Flow

The application retrieves music information through the Jamendo API and updates the interface using React state and centralized application stores.

```mermaid
sequenceDiagram
    participant U as User
    participant C as React Component
    participant S as Jamendo Service
    participant A as Jamendo API
    participant Z as Zustand Store

    U->>C: Open a music page
    C->>S: Request music data
    S->>A: Send API request
    A-->>S: Return JSON response
    S-->>C: Process music data
    C-->>U: Display tracks and artists

    U->>C: Select a track
    C->>Z: Update playback state
    Z-->>C: Update player interface
    C-->>U: Display playback controls

    U->>C: Like a song
    C->>Z: Update library state
    Z-->>C: Update liked songs
    C-->>U: Show updated library
```

---

## 🛠️ Technology Stack

| Technology        | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| **React**         | Building reusable and interactive UI components |
| **TypeScript**    | Type-safe application development               |
| **Vite**          | Development server and production build         |
| **Tailwind CSS**  | Responsive styling and UI design                |
| **Zustand**       | Application state management                    |
| **React Router**  | Client-side navigation                          |
| **Framer Motion** | UI animations and transitions                   |
| **Jamendo API**   | Music data and audio streams                    |
| **Local Storage** | Persisting supported user library data          |
| **Vercel**        | Application deployment                          |

---

## 📂 Project Structure

```text
tuneify-music-app/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopBar.tsx
│   │   │
│   │   ├── player/
│   │   │
│   │   ├── AlbumCard.tsx
│   │   ├── ArtistCard.tsx
│   │   ├── LikeButton.tsx
│   │   ├── TrackCard.tsx
│   │   └── TrackListItem.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AlbumPage.tsx
│   │   ├── ArtistPage.tsx
│   │   ├── GenrePage.tsx
│   │   ├── LibraryPage.tsx
│   │   ├── LikedSongsPage.tsx
│   │   └── PlaylistPage.tsx
│   │
│   ├── services/
│   │   └── jamendo.ts
│   │
│   ├── stores/
│   │   └── libraryStore.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run Tuneify on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (18 or later recommended)
- npm (comes with Node.js)
- A Jamendo API Client ID

### 1. Clone the Repository

```bash
git clone https://github.com/Akshita05903/tuneify-music-app.git
```

### 2. Navigate to the Project Directory

```bash
cd tuneify-music-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add your Jamendo Client ID:

```env
VITE_JAMENDO_CLIENT_ID=your_jamendo_client_id
```

Get your API credentials from the [Jamendo Developer Portal](https://developer.jamendo.com/v3.0).

**Security Note:** Never commit your `.env` file or expose private API credentials such as Client Secrets in frontend code.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

### 6. Create a Production Build

```bash
npm run build
```

### 7. Preview the Production Build

```bash
npm run preview
```

---

## 🔌 API Integration

Tuneify integrates with the **Jamendo API v3.0** to retrieve music-related information and audio streams.

### Main API Operations

| Functionality    | Description                               |
| ---------------- | ----------------------------------------- |
| Popular Tracks   | Retrieve popular music tracks.            |
| Search Tracks    | Search the music catalog.                 |
| Artist Discovery | Retrieve artist information and tracks.   |
| Artist Albums    | Explore an artist's discography.          |
| Album Details    | Retrieve album information.               |
| Album Tracks     | Fetch tracks associated with an album.    |
| Popular Albums   | Discover popular albums.                  |
| Playlists        | Retrieve playlist information and tracks. |
| Genre Discovery  | Explore tracks using music tags.          |

**API Documentation:** [Jamendo API v3.0](https://developer.jamendo.com/v3.0)

---

## 🌐 Deployment

Tuneify is deployed on **Vercel**.

<details>
<summary><strong>View Deployment Links</strong></summary>

- **Live Application:** https://tuneify-music-app.vercel.app/
- **GitHub Repository:** https://github.com/Akshita05903/tuneify-music-app

</details>

---

## 📚 Learning Outcomes

Developing Tuneify provided practical experience in:

- Building component-based applications using React.
- Writing maintainable frontend code with TypeScript.
- Integrating third-party REST APIs.
- Managing shared application state with Zustand.
- Working with asynchronous data and API responses.
- Developing responsive user interfaces.
- Implementing interactive music
