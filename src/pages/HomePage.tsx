
/**
 * Tuneify Home Page
 * Music discovery sections powered by the existing Jamendo service.
 */

import { useEffect, useState } from "react";

import {
    getPopularTracks,
    getTracksByTag,
    getPopularArtists,
    getPopularAlbums,
} from "@/services/jamendo";

import type {
    JamendoTrack,
    JamendoArtist,
    JamendoAlbum,
} from "@/services/jamendo";

import TrackCard from "@/components/TrackCard";
import ArtistCard from "@/components/ArtistCard";
import AlbumCard from "@/components/AlbumCard";
import TopBar from "@/components/layout/TopBar";

import { Skeleton } from "@/components/ui/skeleton";
import {
    ScrollArea,
    ScrollBar,
} from "@/components/ui/scroll-area";

/* -------------------------------------------
   Loading skeletons
------------------------------------------- */

function TrackGridSkeleton({ count = 10 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} className="p-2 sm:p-3">
                    <Skeleton className="mb-3 aspect-square rounded-lg" />
                    <Skeleton className="mb-2 h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                </div>
            ))}
        </div>
    );
}

function HorizontalSkeleton({
    count = 6,
    circular = false,
}: {
    count?: number;
    circular?: boolean;
}) {
    return (
        <div className="flex gap-3 overflow-hidden pb-4 sm:gap-4">
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className="w-[140px] flex-shrink-0 p-2 sm:w-[180px] sm:p-3"
                >
                    <Skeleton
                        className={`mb-3 aspect-square ${
                            circular ? "rounded-full" : "rounded-lg"
                        }`}
                    />
                    <Skeleton className="mx-auto mb-2 h-4 w-3/4" />
                    <Skeleton className="mx-auto h-3 w-1/2" />
                </div>
            ))}
        </div>
    );
}

/* -------------------------------------------
   Section heading
------------------------------------------- */

function SectionTitle({ children }: { children: string }) {
    return (
        <h2 className="mb-3 text-xl font-bold sm:mb-4 sm:text-2xl">
            {children}
        </h2>
    );
}

/* -------------------------------------------
   Horizontal track section
------------------------------------------- */

function TrackRail({
    tracks,
    loading,
}: {
    tracks: JamendoTrack[];
    loading: boolean;
}) {
    if (loading) {
        return <HorizontalSkeleton />;
    }

    if (tracks.length === 0) {
        return (
            <p className="py-5 text-sm text-muted-foreground">
                No tracks available in this section right now.
            </p>
        );
    }

    return (
        <ScrollArea className="w-full">
            <div className="flex gap-3 pb-4 sm:gap-4">
                {tracks.map((track) => (
                    <div
                        key={track.id}
                        className="w-[140px] flex-shrink-0 sm:w-[180px]"
                    >
                        <TrackCard track={track} tracks={tracks} />
                    </div>
                ))}
            </div>
            <ScrollBar orientation="horizontal" />
        </ScrollArea>
    );
}

/* -------------------------------------------
   Home page
------------------------------------------- */

export default function HomePage() {
    const [indianTracks, setIndianTracks] = useState<JamendoTrack[]>([]);
    const [popTracks, setPopTracks] = useState<JamendoTrack[]>([]);
    const [romanticTracks, setRomanticTracks] = useState<JamendoTrack[]>([]);
    const [feelGoodTracks, setFeelGoodTracks] = useState<JamendoTrack[]>([]);

    const [popularTracks, setPopularTracks] = useState<JamendoTrack[]>([]);
    const [popularArtists, setPopularArtists] = useState<JamendoArtist[]>([]);
    const [popularAlbums, setPopularAlbums] = useState<JamendoAlbum[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function fetchHomePageData() {
            try {
                const [
                    indian,
                    pop,
                    romantic,
                    feelGood,
                    popular,
                    artists,
                    albums,
                ] = await Promise.all([
                    getTracksByTag("indian", 12).catch((error: unknown) => {
                        console.error("Indian music error:", error);
                        return [] as JamendoTrack[];
                    }),

                    getTracksByTag("pop", 12).catch((error: unknown) => {
                        console.error("Pop music error:", error);
                        return [] as JamendoTrack[];
                    }),

                    getTracksByTag("romance", 12).catch((error: unknown) => {
                        console.error("Romantic music error:", error);
                        return [] as JamendoTrack[];
                    }),

                    getTracksByTag("happy", 12).catch((error: unknown) => {
                        console.error("Feel-good music error:", error);
                        return [] as JamendoTrack[];
                    }),

                    getPopularTracks(20).catch((error: unknown) => {
                        console.error("Popular tracks error:", error);
                        return [] as JamendoTrack[];
                    }),

                    getPopularArtists(10).catch((error: unknown) => {
                        console.error("Popular artists error:", error);
                        return [] as JamendoArtist[];
                    }),

                    getPopularAlbums(10).catch((error: unknown) => {
                        console.error("Popular albums error:", error);
                        return [] as JamendoAlbum[];
                    }),
                ]);

                if (!isMounted) return;

                setIndianTracks(indian);
                setPopTracks(pop);
                setRomanticTracks(romantic);
                setFeelGoodTracks(feelGood);

                setPopularTracks(popular);
                setPopularArtists(artists);
                setPopularAlbums(albums);
            } catch (error) {
                console.error("Homepage loading error:", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchHomePageData();

        return () => {
            isMounted = false;
        };
    }, []);

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good morning"
            : hour < 18
              ? "Good afternoon"
              : "Good evening";

    return (
        <div className="min-h-full">
            <TopBar />

            <main className="px-3 pb-8 sm:px-6">
                {/* Greeting */}
                <div className="mb-6 pt-2 sm:mb-8">
                    <h1 className="text-2xl font-bold sm:text-3xl">
                        {greeting}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Discover music that matches your mood.
                    </p>
                </div>

                {/* Indian music discoveries */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Indian Music Discoveries 🇮🇳
                    </SectionTitle>

                    <TrackRail
                        tracks={indianTracks}
                        loading={loading}
                    />
                </section>

                {/* Global pop */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Global Pop Picks 🌍
                    </SectionTitle>

                    <TrackRail
                        tracks={popTracks}
                        loading={loading}
                    />
                </section>

                {/* Romantic music */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Romantic Vibes 💗
                    </SectionTitle>

                    <TrackRail
                        tracks={romanticTracks}
                        loading={loading}
                    />
                </section>

                {/* Feel good music */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Feel-Good & Rom-Com Mood ☀️
                    </SectionTitle>

                    <TrackRail
                        tracks={feelGoodTracks}
                        loading={loading}
                    />
                </section>

                {/* Popular tracks */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Popular Right Now 🔥
                    </SectionTitle>

                    {loading ? (
                        <TrackGridSkeleton count={10} />
                    ) : popularTracks.length === 0 ? (
                        <p className="py-5 text-sm text-muted-foreground">
                            No popular tracks available right now.
                        </p>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
                            {popularTracks.map((track) => (
                                <TrackCard
                                    key={track.id}
                                    track={track}
                                    tracks={popularTracks}
                                />
                            ))}
                        </div>
                    )}
                </section>

                {/* Popular artists */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Popular Artists 🎤
                    </SectionTitle>

                    {loading ? (
                        <HorizontalSkeleton count={6} circular />
                    ) : popularArtists.length === 0 ? (
                        <p className="py-5 text-sm text-muted-foreground">
                            No artists available right now.
                        </p>
                    ) : (
                        <ScrollArea className="w-full">
                            <div className="flex gap-3 pb-4 sm:gap-4">
                                {popularArtists.map((artist) => (
                                    <div
                                        key={artist.id}
                                        className="w-[140px] flex-shrink-0 sm:w-[180px]"
                                    >
                                        <ArtistCard artist={artist} />
                                    </div>
                                ))}
                            </div>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    )}
                </section>

                {/* Popular albums */}
                <section className="mb-7 sm:mb-9">
                    <SectionTitle>
                        Popular Albums 💿
                    </SectionTitle>

                    {loading ? (
                        <HorizontalSkeleton count={6} />
                    ) : popularAlbums.length === 0 ? (
                        <p className="py-5 text-sm text-muted-foreground">
                            No albums available right now.
                        </p>
                    ) : (
                        <ScrollArea className="w-full">
                            <div className="flex gap-3 pb-4 sm:gap-4">
                                {popularAlbums.map((album) => (
                                    <div
                                        key={album.id}
                                        className="w-[140px] flex-shrink-0 sm:w-[180px]"
                                    >
                                        <AlbumCard album={album} />
                                    </div>
                                ))}
                            </div>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    )}
                </section>
            </main>
        </div>
    );
}
