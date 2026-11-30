
import { useRef, useState } from "react";
import {
  Music2, Search, Upload, Play, Sparkles,
  AudioLines, ArrowUpRight, Headphones,
  Disc3, Heart, Zap
} from "lucide-react";
import "./App.css";

const styles = [
  { name: "Chat Stories", type: "CONVERSATION", icon: "💬", className: "chat" },
  { name: "Kinetic Type", type: "TYPOGRAPHY", icon: "✳", className: "kinetic" },
  { name: "Dreamscape", type: "ATMOSPHERIC", icon: "☁", className: "dream" },
  { name: "Neon Nights", type: "NEON VISUALS", icon: "✧", className: "neon" },
];

const tracks = [
  { title: "Midnight Memories", artist: "The Night Archive", color: "violet", icon: "☾" },
  { title: "Falling Slowly", artist: "Echoes of June", color: "blue", icon: "✦" },
  { title: "Afterglow", artist: "Velvet Skies", color: "pink", icon: "☼" },
];

function App() {
  const fileInput = useRef(null);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [fileName, setFileName] = useState("");

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setNotice(`Selected: ${file.name}`);
  };

  const filteredTracks = tracks.filter((track) =>
    `${track.title} ${track.artist}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon"><AudioLines size={22} /></span>
          <span>lyric<span className="brand-light">motion</span></span>
        </a>

        <nav className="nav-links">
          <a className="active" href="#discover">Discover</a>
          <a href="#styles">Experiences</a>
          <a href="#music">Music</a>
        </nav>

        <button
          className="nav-action"
          onClick={() => setNotice("Your personal library is coming soon.")}
        >
          <Headphones size={17} />
          <span>My Library</span>
        </button>
      </header>

      <section className="hero" id="discover">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" />
            MUSIC, REIMAGINED
          </div>

          <h1>
            Don't just hear it.
            <br />
            <span>Feel every word.</span>
          </h1>

          <p className="hero-description">
            Your favorite songs, transformed into living visual stories.
            Every lyric has a world of its own.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => fileInput.current?.click()}
            >
              <Upload size={18} />
              Upload a song
            </button>

            <button
              className="secondary-button"
              onClick={() => setNotice("Spotify integration is coming soon.")}
            >
              <Music2 size={18} />
              Connect Spotify
            </button>

            <input
              ref={fileInput}
              type="file"
              accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,audio/aac"
              hidden
              onChange={handleUpload}
            />
          </div>

          <div className="hero-note">
            <Sparkles size={14} />
            No editing. No complicated setup. Just press play.
          </div>

          {fileName && (
            <div className="selected-file">
              <Disc3 size={16} />
              {fileName}
            </div>
          )}
        </div>

        <div className="visual-stage">
          <div className="stage-orbit orbit-one" />
          <div className="stage-orbit orbit-two" />

          <div className="visual-card">
            <div className="visual-top">
              <span><AudioLines size={15} /> NOW VISUALIZING</span>
              <span className="stage-live">● LIVE</span>
            </div>

            <div className="visual-lyrics">
              <span className="lyric-faint">Somewhere in the silence</span>
              <span className="lyric-main">we become</span>
              <span className="lyric-highlight">infinite.</span>
            </div>

            <div className="visual-bottom">
              <div className="mini-bars">
                {Array.from({ length: 34 }, (_, i) => (
                  <span
                    key={i}
                    style={{ "--i": i, height: `${15 + ((i * 17) % 36)}px` }}
                  />
                ))}
              </div>
              <span>AN EXPERIENCE, NOT JUST A SONG</span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            <Sparkles size={15} /> AI VISUALS
          </div>
          <div className="floating-tag tag-two">
            <AudioLines size={15} /> BEAT SYNC
          </div>
        </div>
      </section>

      <section className="source-strip">
        <div><span className="source-dot" /> YOUR MUSIC</div>
        <span>MP3 UPLOAD</span>
        <span className="source-separator">✦</span>
        <span>SPOTIFY</span>
        <span className="source-separator">✦</span>
        <span>YOUR NEXT OBSESSION</span>
      </section>

      <section className="content-section" id="styles">
        <div className="section-heading">
          <div>
            <div className="section-kicker">EXPLORE THE POSSIBILITIES</div>
            <h2>Every song has a <span>different world.</span></h2>
            <p>Different moods. Different stories. Endless ways to experience music.</p>
          </div>

          <button
            className="text-button"
            onClick={() => setNotice("More visual styles are coming soon.")}
          >
            Explore all <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="style-grid">
          {styles.map((style, index) => (
            <button
              className={`style-card ${style.className}`}
              key={style.name}
              onClick={() => setNotice(`${style.name} preview is coming soon.`)}
            >
              <div className="style-number">0{index + 1}</div>
              <div className="style-art">
                <span className="style-symbol">{style.icon}</span>
                {style.className === "chat" && (
                  <div className="chat-preview">
                    <span>are you awake?</span>
                    <span>I've been thinking...</span>
                    <span className="chat-reply">about us?</span>
                  </div>
                )}
                {style.className === "kinetic" && (
                  <div className="kinetic-preview">FEEL<br />EVERY<br /><i>WORD.</i></div>
                )}
                {style.className === "dream" && (
                  <div className="dream-preview">somewhere<br />beyond the stars</div>
                )}
                {style.className === "neon" && (
                  <div className="neon-preview">AFTER<br />DARK</div>
                )}
              </div>
              <div className="style-info">
                <div>
                  <span>{style.type}</span>
                  <h3>{style.name}</h3>
                </div>
                <span className="style-arrow"><ArrowUpRight size={19} /></span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="content-section music-section" id="music">
        <div className="section-heading">
          <div>
            <div className="section-kicker">YOUR NEXT LISTEN</div>
            <h2>Find your <span>frequency.</span></h2>
            <p>Discover a new world through music.</p>
          </div>

          <label className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search music..."
            />
          </label>
        </div>

        <div className="track-list">
          {filteredTracks.length ? filteredTracks.map((track) => (
            <div className="track-row" key={track.title}>
              <div className={`track-art ${track.color}`}>
                {track.icon}
              </div>
              <div className="track-details">
                <strong>{track.title}</strong>
                <span>{track.artist}</span>
              </div>
              <button
                className="track-play"
                aria-label={`Play ${track.title}`}
                onClick={() => setNotice("Sample tracks will be connected when the player is built.")}
              >
                <Play size={17} fill="currentColor" />
              </button>
              <button
                className="favorite-button"
                aria-label="Favorite"
                onClick={() => setNotice("Favorites are coming soon.")}
              >
                <Heart size={18} />
              </button>
            </div>
          )) : (
            <p className="empty-state">No matching tracks found.</p>
          )}
        </div>
      </section>

      <section className="random-banner">
        <div className="random-icon"><Zap size={25} /></div>
        <div>
          <span>CAN'T PICK A STYLE?</span>
          <h2>Let the music decide.</h2>
          <p>Our future intelligent visual engine will create a unique experience for every song.</p>
        </div>
        <button onClick={() => setNotice("Intelligent random mode is coming soon.")}>
          Surprise me <ArrowUpRight size={18} />
        </button>
      </section>

      <footer className="footer">
        <a className="brand" href="#">
          <span className="brand-icon"><AudioLines size={19} /></span>
          <span>lyric<span className="brand-light">motion</span></span>
        </a>
        <span>LISTEN DIFFERENTLY. © 2026 LYRIC MOTION</span>
        <span>MADE FOR THE LOVE OF MUSIC <Heart size={13} /></span>
      </footer>

      {notice && (
        <div className="notice" role="status">
          <Sparkles size={16} />
          {notice}
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}
    </main>
  );
}

export default App;
