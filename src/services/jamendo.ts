
/**
 * Jamendo API Service
 * Handles all communication with Jamendo REST API.
 * Tuneify uses Jamendo Creative Commons music.
 */

const BASE_URL = "https://api.jamendo.com/v3.0";
const CLIENT_ID = import.meta.env.VITE_JAMENDO_CLIENT_ID;

// ─── Types ────────────────────────────────────────────────────────

export interface JamendoTrack {
    id: string;
    name: string;
    duration: number;
    artist_id: string;
    artist_name: string;
    album_name: string;
    album_id: string;
    image: string;
    audio: string;
    audiodownload: string;
    audiodownload_allowed?: boolean;
    releasedate: string;
}

export interface JamendoArtist {
    id: string;
    name: string;
    image: string;
    joindate: string;
    website: string;
}

export interface JamendoAlbum {
    id: string;
    name: string;
    artist_id: string;
    artist_name: string;
    image: string;
    releasedate: string;
    zip: string;
}

export interface JamendoPlaylist {
    id: string;
    name: string;
    creationdate: string;
    user_id: string;
    user_name: string;
    zip: string;
}

interface JamendoResponse<T> {
    headers: {
        status: string;
        code: number;
        error_message: string;
        results_count: number;
    };
    results: T[];
}

interface JamendoChartTrack {
    id: number | string;
    artistId: string;
    position: number;
    type: string;
}

interface JamendoNestedTrack {
    id: string | number;
    name: string;
    duration: string | number;
    album_id?: string;
    album_name?: string;
    image?: string;
    audio?: string;
    audiodownload?: string;
    audiodownload_allowed?: boolean;
    releasedate?: string;
}

interface JamendoArtistWithTracks extends JamendoArtist {
    tracks?: JamendoNestedTrack[];
}

// ─── API Helper ───────────────────────────────────────────────────

async function fetchJamendo<T>(
    endpoint: string,
    params: Record<string, string> = {}
): Promise<T[]> {

    if (!CLIENT_ID) {
        throw new Error(
            "Jamendo Client ID is missing. Please check your .env file."
        );
    }

    const url = new URL(`${BASE_URL}/${endpoint}`);

    url.searchParams.set("client_id", CLIENT_ID);
    url.searchParams.set("format", "jsonpretty");

    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    const response = await fetch(url.toString());

    if (!response.ok) {
        throw new Error(
            `Jamendo API error: ${response.status} ${response.statusText}`
        );
    }

    const data: JamendoResponse<T> = await response.json();

    if (data.headers.code !== 0) {
        throw new Error(
            `Jamendo API: ${data.headers.error_message}`
        );
    }

    return Array.isArray(data.results) ? data.results : [];
}

// ─── Convert Nested Artist Tracks ──────────────────────────────────

/**
 * Convert Jamendo's nested artist/tracks response
 * into the flat JamendoTrack format used by Tuneify.
 */
function normalizeArtistTracks(
    artists: JamendoArtistWithTracks[]
): JamendoTrack[] {

    return artists
        .flatMap((artist) =>
            (artist.tracks ?? []).map((track) => ({
                id: String(track.id),
                name: track.name,
                duration: Number(track.duration) || 0,
                artist_id: String(artist.id),
                artist_name: artist.name,
                album_id: String(track.album_id ?? ""),
                album_name: track.album_name ?? "",
                image: track.image || artist.image || "",
                audio: track.audio ?? "",
                audiodownload: track.audiodownload ?? "",
                audiodownload_allowed: track.audiodownload_allowed,
                releasedate: track.releasedate ?? "",
            }))
        )
        .filter((track) => Boolean(track.audio));
}

// ─── Chart Helper ─────────────────────────────────────────────────

/**
 * Fetch track IDs from Jamendo charts,
 * then retrieve full track details through artists/tracks.
 */
async function getTracksFromChart(
    limit: number,
    filters: Record<string, string> = {}
): Promise<JamendoTrack[]> {

    // Step 1: Fetch chart track IDs
    const chartTracks = await fetchJamendo<JamendoChartTrack>(
        "charts/track",
        {
            limit: String(Math.min(Math.max(limit, 1), 200)),
            ...filters,
        }
    );

    const ids = [
        ...new Set(chartTracks.map((track) => String(track.id))),
    ];

    if (ids.length === 0) {
        return [];
    }

    // Step 2: Fetch complete songs using track_id
    const artists = await fetchJamendo<JamendoArtistWithTracks>(
        "artists/tracks",
        {
            track_id: ids.join(" "),
            track_type: "single albumtrack",
            limit: "200",
            imagesize: "400",
        }
    );

    // Step 3: Convert nested tracks into normal track objects
    const allTracks = normalizeArtistTracks(artists);

    // Step 4: Preserve chart ranking order
    const trackMap = new Map(
        allTracks.map((track) => [String(track.id), track])
    );

    return ids
        .map((id) => trackMap.get(id))
        .filter((track): track is JamendoTrack => Boolean(track))
        .slice(0, limit);
}

// ─── Track API Functions ──────────────────────────────────────────

/** Fetch popular tracks using Jamendo Charts API */
export async function getPopularTracks(
    limit = 20
): Promise<JamendoTrack[]> {
    return getTracksFromChart(limit);
}

/** Search tracks by name */
export async function searchTracks(
    query: string,
    limit = 20
): Promise<JamendoTrack[]> {

    if (!query.trim()) return [];

    return fetchJamendo<JamendoTrack>("tracks", {
        namesearch: query,
        type: "single albumtrack",
        limit: String(limit),
        imagesize: "400",
        include: "musicinfo",
    });
}

/** Fetch tracks by lyrics language */
export async function getTracksByLanguage(
    languageCode: string,
    limit = 20
): Promise<JamendoTrack[]> {

    const language = languageCode.trim().toLowerCase();

    if (!/^[a-z]{2}$/.test(language)) {
        throw new Error("Invalid two-letter language code.");
    }

    return fetchJamendo<JamendoTrack>("tracks", {
        lang: language,
        type: "single albumtrack",
        limit: String(limit),
        imagesize: "400",
        order: "popularity_month",
        include: "musicinfo",
    });
}

/** Fetch songs from a specific artist */
export async function getArtistTracks(
    artistId: string,
    limit = 50
): Promise<JamendoTrack[]> {

    const artists = await fetchJamendo<JamendoArtistWithTracks>(
        "artists/tracks",
        {
            id: artistId,
            track_type: "single albumtrack",
            limit: "1",
            imagesize: "400",
        }
    );

    return normalizeArtistTracks(artists).slice(0, limit);
}

/** Fetch tracks by a music tag such as romance or happy */
export async function getTracksByTag(
    tag: string,
    limit = 20
): Promise<JamendoTrack[]> {

    return getTracksFromChart(limit, {
        tag: tag.toLowerCase(),
    });
}

/** Fetch music from artists in a particular country */
export async function getTracksByCountry(
    countryCode: string,
    limit = 20
): Promise<JamendoTrack[]> {

    return getTracksFromChart(limit, {
        country: countryCode.toUpperCase(),
    });
}

/** Fetch new and recently released tracks */
export async function getNewReleases(
    limit = 20
): Promise<JamendoTrack[]> {

    return fetchJamendo<JamendoTrack>("tracks", {
        type: "single albumtrack",
        order: "releasedate_desc",
        limit: String(limit),
        imagesize: "400",
    });
}

// ─── Artist API Functions ─────────────────────────────────────────

/** Fetch individual artist */
export async function getArtist(
    artistId: string
): Promise<JamendoArtist | null> {

    const results = await fetchJamendo<JamendoArtist>("artists", {
        id: artistId,
        imagesize: "400",
    });

    return results[0] ?? null;
}

/** Fetch popular artists */
export async function getPopularArtists(
    limit = 20
): Promise<JamendoArtist[]> {

    return fetchJamendo<JamendoArtist>("artists", {
        order: "popularity_month",
        limit: String(limit),
        imagesize: "400",
    });
}

/** Fetch albums by artist */
export async function getArtistAlbums(
    artistId: string,
    limit = 20
): Promise<JamendoAlbum[]> {

    return fetchJamendo<JamendoAlbum>("albums", {
        artist_id: artistId,
        limit: String(limit),
        imagesize: "400",
        order: "releasedate_desc",
    });
}

// ─── Album API Functions ──────────────────────────────────────────

/** Fetch album information */
export async function getAlbum(
    albumId: string
): Promise<JamendoAlbum | null> {

    const results = await fetchJamendo<JamendoAlbum>("albums", {
        id: albumId,
        imagesize: "600",
    });

    return results[0] ?? null;
}

/** Fetch tracks from an album */
export async function getAlbumTracks(
    albumId: string
): Promise<JamendoTrack[]> {

    return fetchJamendo<JamendoTrack>("albums/tracks", {
        id: albumId,
        imagesize: "400",
    });
}

/** Fetch popular albums */
export async function getPopularAlbums(
    limit = 20
): Promise<JamendoAlbum[]> {

    return fetchJamendo<JamendoAlbum>("albums", {
        order: "popularity_month",
        limit: String(limit),
        imagesize: "400",
    });
}

/** Search albums */
export async function searchAlbums(
    query: string,
    limit = 20
): Promise<JamendoAlbum[]> {

    if (!query.trim()) return [];

    return fetchJamendo<JamendoAlbum>("albums", {
        namesearch: query,
        limit: String(limit),
        imagesize: "400",
    });
}

// ─── Playlist API Functions ───────────────────────────────────────

/** Fetch popular playlists */
export async function getPopularPlaylists(
    limit = 20
): Promise<JamendoPlaylist[]> {

    return fetchJamendo<JamendoPlaylist>("playlists", {
        order: "creationdate_desc",
        limit: String(limit),
    });
}

/** Fetch playlist tracks */
export async function getPlaylistTracks(
    playlistId: string
): Promise<JamendoTrack[]> {

    return fetchJamendo<JamendoTrack>("playlists/tracks", {
        id: playlistId,
        imagesize: "400",
    });
}
