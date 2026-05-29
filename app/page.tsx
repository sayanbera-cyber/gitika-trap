"use client";

import Lenis from "lenis";
import { AnimatePresence, motion, useInView, useScroll } from "framer-motion";
import gsap from "gsap";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Side = "glam" | "cute";
type Track = { title: string; artist: string; duration: string; src: string; side: Side; cover: string; note: string };
type GalleryImage = { src: string; alt: string; side: Side; trackIndex: number };

const imagePath = (name: string) => `/Images/${encodeURIComponent(name)}`;
const songPath = (name: string) => `/Songs/${encodeURIComponent(name)}`;

const glamImages: GalleryImage[] = ["Glam1.jpeg", "glam 2.jpeg", "glam3.jpeg", "glam4.jpeg"].map((name, index) => ({
  src: imagePath(name),
  alt: `Gitika glamorous photo ${index + 1}`,
  side: "glam",
  trackIndex: index
}));

const cuteImages: GalleryImage[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17].map((index) => ({
  src: imagePath(`gitika ${index}.jpg`),
  alt: `Gitika cute photo ${index}`,
  side: "cute",
  trackIndex: (index - 1) % 6
}));

const glamPlaylist: Track[] = [
  ["One Of The Girls", "The Weeknd", "4:04", "One Of The Girls - The Weeknd.mp3", "A dark, cinematic track for the glamorous opening."],
  ["Confident", "Justin Bieber ft. Chance The Rapper", "4:08", "Justin Bieber - Confident ft. Chance The Rapper.mp3", "Bold, sharp, and full of presence."],
  ["What Do You Mean", "Justin Bieber", "3:28", "Justin Bieber - What Do You Mean_.mp3", "A glossy pop pulse for the gallery moments."],
  ["Everytime", "Ariana Grande", "2:52", "everytime - Ariana Grande.mp3", "Soft shine with a late-night feeling."],
  ["Die With A Smile", "Lady Gaga & Bruno Mars", "4:12", "Lady Gaga, Bruno Mars - Die With A Smile (Official Music Video).mp3", "Grand, romantic, and dramatic."],
  ["Flatline", "Justin Bieber", "3:39", "Flatline - Justin Bieber.mp3", "A sleek song for slow-motion memories."],
  ["Ride With Me", "Justin Bieber", "3:51", "Justin_Bieber_-_Ride_with_you_(mp3.pm).mp3", "Warm motion for the featured carousel."]
].map(([title, artist, duration, file, note], index) => ({ title, artist, duration, src: songPath(file), side: "glam", cover: glamImages[index % glamImages.length].src, note }));

const cutePlaylist: Track[] = [
  ["Thinking Out Loud", "Ed Sheeran", "4:41", "Thinking-Out-Loud.mp3", "Sweet, soft, and made for memory-album pages."],
  ["Perfect", "Ed Sheeran", "4:23", "Perfect-(Mr-Jat.in).mp3", "A gentle polaroid kind of feeling."],
  ["Photograph", "Ed Sheeran", "4:19", "photograph.mp3", "A song for saving the little moments."],
  ["Until I Found You", "Stephen Sanchez", "2:57", "Until_I_Found_You.mp3", "Dreamy, pastel, and warm."],
  ["Jeene Laga Hoon", "Atif Aslam & Shreya Ghoshal", "3:56", "Jeene Laga Hoon Lyrical - Ramaiya Vastavaiya_Girish Kumar, Shruti Haasan _Atif Aslam, Shreya Ghoshal.mp3", "A soft Bollywood glow for cute memories."],
  ["That Should Be Me", "Justin Bieber", "3:52", "Justin_Bieber_-_That_Should_Be_Me_(mp3.pm).mp3", "Tender, dramatic, and very scrapbook-coded."]
].map(([title, artist, duration, file, note], index) => ({ title, artist, duration, src: songPath(file), side: "cute", cover: cuteImages[index % cuteImages.length].src, note }));

const allTracks = [...glamPlaylist, ...cutePlaylist];

const traits = ["Confident", "Elegant", "Charming", "Beautiful Smile", "Captivating Eyes", "Incredible Presence"];
const cuteTraits = ["Her smile", "Her goofy moments", "Her laugh", "Her random expressions", "Her energy", "Her kindness"];
const compliments = ["Gorgeous", "Mesmerizing", "Elegant", "Beautiful", "Amazing", "Unreal", "Radiant"];
const moods = ["Sleepy Gitika", "Chaos Gitika", "Happy Gitika", "Cute Gitika", "Food Lover Gitika", "Meme Gitika"];
const memories = ["that tiny laugh", "the random expression", "main-character energy", "soft little kindness", "the cutest chaos"];
const quotes = ["tiny chaos, huge charm", "soft heart energy", "smile-powered universe", "goofy in the best way"];

function usePlaylist(cute: boolean) {
  const glamAudio = useRef<HTMLAudioElement | null>(null);
  const cuteAudio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.62);
  const [glamIndex, setGlamIndex] = useState(0);
  const [cuteIndex, setCuteIndex] = useState(0);
  const [musicSide, setMusicSide] = useState<Side>("glam");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const activePlaylist = musicSide === "cute" ? cutePlaylist : glamPlaylist;
  const activeIndex = musicSide === "cute" ? cuteIndex : glamIndex;
  const activeAudio = musicSide === "cute" ? cuteAudio.current : glamAudio.current;

  useEffect(() => {
    glamAudio.current = new Audio(glamPlaylist[0].src);
    cuteAudio.current = new Audio(cutePlaylist[0].src);
    [glamAudio.current, cuteAudio.current].forEach((audio) => {
      audio.preload = "auto";
      audio.volume = 0;
      audio.addEventListener("ended", () => {
        if (audio === glamAudio.current) setGlamIndex((index) => (index + 1) % glamPlaylist.length);
        if (audio === cuteAudio.current) setCuteIndex((index) => (index + 1) % cutePlaylist.length);
      });
    });
    const unlock = () => {
      setPlaying(true);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      glamAudio.current?.pause();
      cuteAudio.current?.pause();
    };
  }, []);

  useEffect(() => {
    setMusicSide(cute ? "cute" : "glam");
  }, [cute]);

  useEffect(() => {
    if (glamAudio.current && glamAudio.current.src !== new URL(glamPlaylist[glamIndex].src, window.location.href).href) {
      glamAudio.current.src = glamPlaylist[glamIndex].src;
      glamAudio.current.load();
    }
  }, [glamIndex]);

  useEffect(() => {
    if (cuteAudio.current && cuteAudio.current.src !== new URL(cutePlaylist[cuteIndex].src, window.location.href).href) {
      cuteAudio.current.src = cutePlaylist[cuteIndex].src;
      cuteAudio.current.load();
    }
  }, [cuteIndex]);

  useEffect(() => {
    const glamTarget = playing && musicSide === "glam" ? volume : 0;
    const cuteTarget = playing && musicSide === "cute" ? volume : 0;
    const audios = [
      { audio: glamAudio.current, target: glamTarget },
      { audio: cuteAudio.current, target: cuteTarget }
    ];
    audios.forEach(({ audio }) => {
      if (!audio) return;
      if (playing) audio.play().catch(() => setPlaying(false));
      if (!playing && audio.volume <= 0.01) audio.pause();
    });
    const timer = window.setInterval(() => {
      audios.forEach(({ audio, target }) => {
        if (!audio) return;
        audio.volume += (target - audio.volume) * 0.18;
        if (!playing && audio.volume < 0.01) audio.pause();
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [musicSide, playing, volume, glamIndex, cuteIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const audio = musicSide === "cute" ? cuteAudio.current : glamAudio.current;
      if (!audio) return;
      setProgress(audio.currentTime || 0);
      setDuration(audio.duration || 0);
    }, 350);
    return () => window.clearInterval(timer);
  }, [musicSide, glamIndex, cuteIndex]);

  const changeTrack = useCallback((direction: 1 | -1) => {
    if (musicSide === "cute") setCuteIndex((index) => (index + direction + cutePlaylist.length) % cutePlaylist.length);
    else setGlamIndex((index) => (index + direction + glamPlaylist.length) % glamPlaylist.length);
    setPlaying(true);
  }, [musicSide]);

  const playTrack = useCallback((side: Side, index: number) => {
    if (side === "glam") setGlamIndex(index % glamPlaylist.length);
    else setCuteIndex(index % cutePlaylist.length);
    setMusicSide(side);
    setPlaying(true);
  }, []);

  const seek = useCallback((value: number) => {
    if (!activeAudio) return;
    activeAudio.currentTime = value;
    setProgress(value);
  }, [activeAudio]);

  return {
    playing,
    volume,
    track: activePlaylist[activeIndex],
    title: activePlaylist[activeIndex].title,
    artist: activePlaylist[activeIndex].artist,
    side: musicSide,
    progress,
    duration,
    playlist: activePlaylist,
    toggle: () => setPlaying((value) => !value),
    next: () => changeTrack(1),
    previous: () => changeTrack(-1),
    playTrack,
    seek,
    setVolume
  };
}

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 44 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function PhotoCard({ image, label, tall = false, onClick }: { image: GalleryImage; label?: string; tall?: boolean; onClick?: () => void }) {
  return (
    <button className={`photo-card ${tall ? "tall" : ""}`} onClick={onClick} type="button">
      <img src={image.src} alt={image.alt} loading="lazy" />
      <span>{label}</span>
    </button>
  );
}

function MusicPlayer({ player, cute }: { player: ReturnType<typeof usePlaylist>; cute: boolean }) {
  const pct = player.duration ? (player.progress / player.duration) * 100 : 0;
  return (
    <aside className="music-player" aria-label="Floating music player">
      <div className="music-orb">{player.side === "cute" ? "Cute" : "Glam"}</div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">{player.title}</p>
        <p className="text-[11px] uppercase tracking-[.18em] opacity-60">{player.artist}</p>
        <div className="tiny-progress"><span style={{ width: `${pct}%` }} /></div>
        <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={player.volume} onChange={(event) => player.setVolume(Number(event.target.value))} />
      </div>
      <div className="music-actions">
        <button type="button" onClick={player.previous} aria-label="Previous song">Prev</button>
        <button type="button" onClick={player.toggle} aria-label={player.playing ? "Pause music" : "Play music"}>{player.playing ? "Pause" : "Play"}</button>
        <button type="button" onClick={player.next} aria-label="Next song">Next</button>
      </div>
    </aside>
  );
}

function Visualizer({ playing }: { playing: boolean }) {
  return (
    <div className={`visualizer ${playing ? "playing" : ""}`} aria-hidden>
      {Array.from({ length: 18 }, (_, index) => <span key={index} style={{ "--i": index } as React.CSSProperties} />)}
    </div>
  );
}

function NowPlaying({ player }: { player: ReturnType<typeof usePlaylist> }) {
  const pct = player.duration ? (player.progress / player.duration) * 100 : 0;
  return (
    <aside className={`now-playing ${player.playing ? "active" : ""}`} aria-label="Now playing">
      <img src={player.track.cover} alt="" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-black uppercase tracking-[.2em]">Now Playing</p>
        <h3>{player.title}</h3>
        <p>{player.artist}</p>
        <div className="tiny-progress"><span style={{ width: `${pct}%` }} /></div>
      </div>
      <button type="button" onClick={player.toggle}>{player.playing ? "Pause" : "Play"}</button>
    </aside>
  );
}

function TrackCard({ track, index, player, variant }: { track: Track; index: number; player: ReturnType<typeof usePlaylist>; variant: Side }) {
  const active = player.track.src === track.src && player.side === track.side;
  const pct = active && player.duration ? (player.progress / player.duration) * 100 : 0;
  return (
    <article className={`track-card ${variant} ${active ? "active" : ""}`}>
      <div className="album-art">
        <img src={track.cover} alt="" loading="lazy" />
        <div className="mini-vinyl" />
      </div>
      <div className="track-copy">
        <p>{track.side === "glam" ? "Glam playlist" : "Cute playlist"}</p>
        <h3>{track.title}</h3>
        <span>{track.artist}</span>
        <small>{track.duration}</small>
      </div>
      <div className="song-progress"><span style={{ width: `${pct}%` }} /></div>
      <div className="track-actions">
        <button type="button" onClick={() => player.playTrack(track.side, index)}>{active && player.playing ? "Restart" : "Play"}</button>
        <button type="button" onClick={player.toggle}>{active && player.playing ? "Pause" : "Pause"}</button>
      </div>
    </article>
  );
}

function SoundtrackSection({ player }: { player: ReturnType<typeof usePlaylist> }) {
  return (
    <section className="section soundtrack-section">
      <div className="narrow">
        <p className="eyebrow">Our Soundtrack</p>
        <h2 className="display">🎵 Our Soundtrack</h2>
        <p className="hero-subtitle ml-0">Every photo has a memory. Every memory has a song.</p>
        <div className="playlist-columns mt-12">
          <div className="playlist-panel glam-panel">
            <h3>Glam Playlist</h3>
            {glamPlaylist.map((track, index) => <TrackCard key={track.src} track={track} index={index} player={player} variant="glam" />)}
          </div>
          <div className="playlist-panel cute-panel">
            <h3>Cute Playlist</h3>
            {cutePlaylist.map((track, index) => <TrackCard key={track.src} track={track} index={index} player={player} variant="cute" />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FavoriteSongsWall({ player }: { player: ReturnType<typeof usePlaylist> }) {
  return (
    <section className="section songs-wall">
      <div className="narrow">
        <p className="eyebrow">Songs That Remind Me Of You</p>
        <h2 className="display">🎶 Songs That Remind Me Of You</h2>
        <div className="floating-song-grid mt-12">
          {allTracks.map((track) => {
            const index = track.side === "glam" ? glamPlaylist.findIndex((item) => item.src === track.src) : cutePlaylist.findIndex((item) => item.src === track.src);
            return (
              <button key={track.src} className={`floating-song ${track.side}`} type="button" onClick={() => player.playTrack(track.side, index)}>
                <img src={track.cover} alt="" loading="lazy" />
                <span>{track.title}</span>
                <small>{track.note}</small>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    const mouse = { x: 0, y: 0 };
    const points = Array.from({ length: 72 }, (_, i) => ({ x: (i % 12) / 11, y: Math.floor(i / 12) / 5, r: 1 + (i % 4) * 0.35 }));
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "rgba(255,245,216,.95)";
      ctx.strokeStyle = "rgba(255,220,160,.34)";
      points.forEach((p, i) => {
        const x = p.x * rect.width + Math.sin(Date.now() / 1800 + i) * 8 + (mouse.x - rect.width / 2) * 0.012;
        const y = p.y * rect.height + Math.cos(Date.now() / 2100 + i) * 8 + (mouse.y - rect.height / 2) * 0.012;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (i > 0 && i % 3 !== 0) {
          const q = points[i - 1];
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(q.x * rect.width, q.y * rect.height);
          ctx.stroke();
        }
      });
      ctx.font = `700 ${Math.min(rect.width / 5, 92)}px Georgia`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,255,255,.09)";
      ctx.fillText("GITIKA", rect.width / 2, rect.height / 2 + 34);
      raf = requestAnimationFrame(draw);
    };
    const move = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };
    canvas.addEventListener("mousemove", move);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", move);
    };
  }, []);
  return <canvas ref={canvasRef} className="h-full w-full" aria-label="Interactive constellation spelling Gitika" />;
}

export default function Home() {
  const [cute, setCute] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: GalleryImage[]; index: number } | null>(null);
  const [mood, setMood] = useState("Cute Gitika");
  const [notes, setNotes] = useState<string[]>([]);
  const [stickers, setStickers] = useState(0);
  const [compliment, setCompliment] = useState("Unreal");
  const [shuffleOffset, setShuffleOffset] = useState(0);
  const player = usePlaylist(cute);
  const { scrollYProgress } = useScroll();
  const sparks = useMemo(() => Array.from({ length: 40 }, (_, i) => i), []);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const frame = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "f") flipUniverse();
      if (event.key.toLowerCase() === "m") player.toggle();
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("keydown", key);
    gsap.from(".letter", { yPercent: 110, opacity: 0, stagger: 0.08, duration: 1.1, ease: "power4.out" });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("keydown", key);
    };
  }, [player]);

  const flipUniverse = () => {
    setFlipping(true);
    setTimeout(() => setCute(true), 520);
    setTimeout(() => setFlipping(false), 1350);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shuffledCute = cuteImages.map((_, index) => cuteImages[(index + shuffleOffset) % cuteImages.length]);
  const openPhoto = (images: GalleryImage[], index: number) => {
    const image = images[index];
    player.playTrack(image.side, image.trackIndex);
    setLightbox({ images, index });
  };

  return (
    <main className={`site-shell ${cute ? "cute" : ""} ${flipping ? "flipping" : ""}`}>
      <motion.div className="progress" style={{ scaleX: scrollYProgress, transformOrigin: "0 50%" }} />
      <div className="noise" />
      <div className="beam" />
      <div className="beam" />
      <div className="cursor-dot" />
      {cute && <div className="mascot" aria-hidden>{"\u2665"}</div>}
      <MusicPlayer player={player} cute={cute} />
      <NowPlaying player={player} />
      <Visualizer playing={player.playing} />
      {sparks.map((spark) => (
        <span key={spark} className="spark" style={{ "--x": `${(spark * 37) % 100}%`, "--y": `${(spark * 61) % 100}%`, "--s": `${2 + (spark % 5)}px`, "--d": `${4 + (spark % 7)}s` } as React.CSSProperties} />
      ))}

      <AnimatePresence mode="wait">
        {!cute ? (
          <motion.div key="glam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <section className="section hero hero-showcase">
              <div className="hero-photo-grid" aria-hidden>
                {glamImages.map((image, index) => <PhotoCard key={image.src} image={image} label={`Glam ${index + 1}`} tall={index === 1} />)}
              </div>
              <div>
                <h1 className="hero-title" aria-label="Gitika">{"Gitika".split("").map((letter, index) => <span className="letter" key={`${letter}-${index}`}>{letter}</span>)}</h1>
                <p className="hero-subtitle">One person. Two beautiful worlds.</p>
              </div>
              <div className="scroll-indicator" />
            </section>

            <section className="section">
              <div className="narrow">
                <Reveal><p className="eyebrow">First Impression</p><h2 className="display max-w-5xl">The Kind Of Person Who Makes Time Stop</h2></Reveal>
                <div className="photo-stack mt-16">{glamImages.slice(0, 3).map((image, index) => <Reveal key={image.src}><PhotoCard image={image} label={`Hero showcase ${index + 1}`} tall={index === 1} onClick={() => openPhoto(glamImages, index)} /></Reveal>)}</div>
              </div>
            </section>

            <section className="section">
              <div className="narrow">
                <p className="eyebrow">Stunning Moments Gallery</p>
                <h2 className="display mb-12">A Gallery That Glows Back</h2>
                <div className="masonry">{[...glamImages, ...glamImages].map((image, index) => <PhotoCard key={`${image.src}-${index}`} image={image} label={`Glow ${index + 1}`} onClick={() => openPhoto(glamImages, index % glamImages.length)} />)}</div>
              </div>
            </section>

            <section className="section">
              <div className="narrow">
                <p className="eyebrow">Reasons She Stands Out</p>
                <div className="card-grid mt-10">{traits.map((trait, index) => <Reveal key={trait}><div className="glass-card trait-card"><img src={glamImages[index % glamImages.length].src} alt="" loading="lazy" /><span>{String(index + 1).padStart(2, "0")}</span><h3>{trait}</h3></div></Reveal>)}</div>
              </div>
            </section>

            <section className="section text-center">
              <div className="narrow">
                <p className="eyebrow">Heartbeat Meter</p>
                <h2 className="display">How Dangerous Is Her Beauty?</h2>
                <div className="meter"><div className="needle" /></div>
                <div className="mt-6 grid grid-cols-5 text-xs uppercase tracking-[.16em] opacity-70"><span>Cute</span><span>Pretty</span><span>Gorgeous</span><span>Stunning</span><span>Unreal</span></div>
              </div>
            </section>

            <section className="section">
              <div className="narrow grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
                <div><p className="eyebrow">Favorite Moments Timeline</p><h2 className="display">Little Scenes, Big Impact</h2></div>
                <div className="timeline">{["The first pause", "That smile", "The room changed", "Main-character presence"].map((caption, index) => <Reveal key={caption}><div className="timeline-card"><img src={glamImages[index % glamImages.length].src} alt="" loading="lazy" /><div><p>2026 / 0{index + 1}</p><h3>{caption}</h3><span>A small moment that somehow looked cinematic.</span></div></div></Reveal>)}</div>
              </div>
            </section>

            <section className="section">
              <div className="narrow">
                <p className="eyebrow">Floating Compliments</p>
                <div className="compliments mt-8">{compliments.map((word, index) => <span className="compliment" key={word} style={{ "--x": `${(index * 17) % 78}%`, "--y": `${12 + (index * 23) % 64}%`, "--d": `${4 + index}s` } as React.CSSProperties}>{word}</span>)}</div>
                <div className="mt-8 text-center"><button className="primary-btn magnetic" onClick={() => setCompliment(compliments[Math.floor(Math.random() * compliments.length)])}>Generate Compliment</button><p className="mt-5 text-4xl font-black">{compliment}</p></div>
              </div>
            </section>

            <section className="section">
              <div className="narrow grid items-center gap-12 md:grid-cols-3">
                <div className="md:col-span-1"><p className="eyebrow">Music Section</p><h2 className="display">Songs As Little Planets</h2></div>
                {player.playlist.slice(0, 3).map((track) => <div className="grid place-items-center" key={track.title}><div className="vinyl" /><p className="mt-5 text-center opacity-70">{track.title}</p></div>)}
              </div>
            </section>

            <SoundtrackSection player={player} />

            <section className="section">
              <div className="narrow">
                <p className="eyebrow">Featured Image Carousel</p>
                <div className="carousel mt-10">{[...glamImages, ...glamImages].map((image, index) => <PhotoCard image={image} key={`${image.src}-carousel-${index}`} label={`Featured ${index + 1}`} />)}</div>
              </div>
            </section>

            <section className="section">
              <div className="narrow">
                <p className="eyebrow">Constellation</p>
                <h2 className="display mb-8">Her Name In The Sky</h2>
                <div className="canvas-box"><Constellation /></div>
              </div>
            </section>

            <section className="section transition-section grid place-items-center text-center">
              <Reveal><p className="hero-subtitle">Everyone sees how stunning you are...</p><h2 className="display mt-8">But there is another side I love even more.</h2></Reveal>
            </section>

            <section className="section flip-card-wrap text-center">
              <div>
                <div className="universe-card grid place-items-center p-10"><div><p className="eyebrow">Front Of The Universe</p><h2 className="display text-6xl">The Stunning Side</h2></div></div>
                <button className="primary-btn magnetic mt-10" onClick={flipUniverse}>Flip The Universe</button>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div key="cute" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <section className="section hero">
              <div><p className="eyebrow">Cute Mode Unlocked</p><h1 className="display">Welcome To The Cute Side</h1><p className="hero-subtitle">The Side That Makes Hearts Melt</p></div>
              <div className="floating-clouds" aria-hidden>{cuteImages.slice(0, 6).map((image, index) => <img key={image.src} src={image.src} alt="" style={{ "--i": index } as React.CSSProperties} />)}</div>
            </section>

            <section className="section"><div className="narrow"><p className="eyebrow">Goofy Moments Gallery</p><div className="polaroids mt-10">{cuteImages.slice(0, 8).map((image, index) => <div className="polaroid" style={{ "--r": `${[-5, 3, -2, 6, -4, 2, 5, -3][index]}deg` } as React.CSSProperties} key={image.src}><PhotoCard image={image} label={`Goofy ${index + 1}`} onClick={() => openPhoto(cuteImages, index)} /></div>)}</div></div></section>

            <section className="section"><div className="narrow"><p className="eyebrow">Why She's Adorable</p><div className="card-grid mt-10">{cuteTraits.map((trait, index) => <div className="glass-card cute-fact" key={trait}><img src={cuteImages[index].src} alt="" loading="lazy" /><h3>{trait}</h3><p>Soft, funny, and completely impossible not to smile at.</p></div>)}</div></div></section>

            <section className="section text-center"><div className="narrow"><p className="eyebrow">Mood Generator</p><h2 className="display">Generate Today's Gitika Mood</h2><div className="mood-face">{"\u2665"}</div><p className="text-3xl font-black">{mood}</p><button className="primary-btn magnetic mt-8" onClick={() => setMood(moods[Math.floor(Math.random() * moods.length)])}>Generate Today's Gitika Mood</button></div></section>

            <section className="section text-center"><div className="narrow"><p className="eyebrow">Memory Jar</p><h2 className="display">Tap The Jar</h2><div className="jar" onClick={() => setNotes((old) => [...old.slice(-3), memories[Math.floor(Math.random() * memories.length)]])}>{notes.map((note, index) => <motion.div className="note" key={`${note}-${index}`} initial={{ y: 40, opacity: 0, rotate: -8 }} animate={{ y: -90 - index * 52, x: (index - 1) * 58, opacity: 1, rotate: index * 8 }}>{note}</motion.div>)}<img src={cuteImages[8].src} alt="" /></div></div></section>

            <section className="section text-center"><div className="narrow"><p className="eyebrow">Sticker Board</p><h2 className="display">Collect The Cute</h2><div className="sticker-board mt-10">{cuteImages.slice(0, 10).map((image, index) => <button type="button" key={image.src} onClick={() => setStickers(Math.max(stickers, index + 1))} className={index < stickers ? "unlocked" : ""}><img src={image.src} alt={`Sticker ${index + 1}`} loading="lazy" /><span>{index < stickers ? "Unlocked" : "Locked"}</span></button>)}</div></div></section>

            <section className="section"><div className="narrow"><p className="eyebrow">Cute Memories Wall</p><div className="scrapbook">{cuteImages.slice(6, 14).map((image, index) => <PhotoCard key={image.src} image={image} label={quotes[index % quotes.length]} onClick={() => openPhoto(cuteImages, index + 6)} />)}</div></div></section>

            <section className="section"><div className="narrow"><p className="eyebrow">Floating Quotes</p><div className="grid gap-5 md:grid-cols-2">{["You're adorable.", "Your smile is contagious.", "Never stop being yourself.", "They'll never understand how cute you actually are."].map((message) => <div className="glass-card bg-white/50 text-3xl font-semibold italic" key={message}>{message}</div>)}</div></div></section>

            <section className="section text-center"><div className="narrow"><p className="eyebrow">Song Request Widget</p><h2 className="display">Request A Soft Little Song</h2><div className="song-request mt-8">{cutePlaylist.map((track) => <span key={track.title}>{track.title}</span>)}</div></div></section>

            <SoundtrackSection player={player} />
            <FavoriteSongsWall player={player} />

            <section className="section"><div className="narrow"><p className="eyebrow">Random Photo Shuffle</p><button className="primary-btn magnetic mt-4" onClick={() => setShuffleOffset((value) => (value + 3) % cuteImages.length)}>Shuffle Photos</button><div className="carousel mt-10">{[...shuffledCute, ...shuffledCute.slice(0, 5)].map((image, index) => <PhotoCard image={image} key={`${image.src}-cute-carousel-${index}`} label={`Cute ${index + 1}`} />)}</div></div></section>

            <section className="section final-scene grid place-items-center text-center">
              <div className="final-montage" aria-hidden>{cuteImages.slice(0, 8).map((image, index) => <img key={image.src} src={image.src} alt="" style={{ "--i": index } as React.CSSProperties} />)}</div>
              <div className="max-w-4xl"><p className="hero-subtitle">I know everyone talks about how beautiful you are.</p><h2 className="display mt-8">And they are absolutely right.</h2><p className="hero-subtitle mt-8">But my favourite version of you...</p><h2 className="display mt-8">Will always be the cute, goofy, adorable Gitika.</h2><p className="signature mt-10">Made with {"\u2665"} by Sayan</p><h3 className="ending-title mt-8">For Gitu The Cutie 🧸💖</h3><p className="hero-subtitle mt-8">Thank you for all the smiles, the laughs, the memories, and for being the adorable person you are.</p><p className="mt-10 text-4xl font-black">{"\u2665"} Sayan → Gitu {"\u2665"}</p></div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button className="lightbox-close" type="button">Close</button>
            <div className="lightbox-stage" onClick={(event) => event.stopPropagation()}>
              <img src={lightbox.images[lightbox.index].src} alt={lightbox.images[lightbox.index].alt} />
              <div className={`photo-song-player ${lightbox.images[lightbox.index].side}`}>
                {(() => {
                  const image = lightbox.images[lightbox.index];
                  const track = image.side === "glam" ? glamPlaylist[image.trackIndex % glamPlaylist.length] : cutePlaylist[image.trackIndex % cutePlaylist.length];
                  const active = player.track.src === track.src && player.side === track.side;
                  const pct = active && player.duration ? (player.progress / player.duration) * 100 : 0;
                  return (
                    <>
                      <img src={track.cover} alt="" />
                      <div className="min-w-0 flex-1">
                        <p>Photo Soundtrack</p>
                        <h3>{track.title}</h3>
                        <span>{track.artist}</span>
                        <div className="song-progress"><span style={{ width: `${pct}%` }} /></div>
                        <input aria-label="Photo song volume" type="range" min="0" max="1" step="0.01" value={player.volume} onChange={(event) => player.setVolume(Number(event.target.value))} />
                      </div>
                      <button type="button" onClick={() => player.playTrack(track.side, image.trackIndex)}>{active && player.playing ? "Restart" : "Play"}</button>
                      <button type="button" onClick={player.toggle}>Pause</button>
                    </>
                  );
                })()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
