
import { useState } from "react";
import "./App.css";

const movies = [
  { id: 1, title: "Interstellar", genre: "Sci-Fi", language: "English", rating: "8.7", duration: "2h 49m", image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", description: "A journey beyond the stars to discover a new home for humanity." },
  { id: 2, title: "Inception", genre: "Thriller", language: "English", rating: "8.8", duration: "2h 28m", image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", description: "Enter a world where dreams become reality." },
  { id: 3, title: "Dune: Part Two", genre: "Adventure", language: "English", rating: "8.5", duration: "2h 46m", image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", description: "A journey across a desert planet that will change the universe." },
  { id: 4, title: "Spider-Man", genre: "Animation", language: "English", rating: "8.6", duration: "1h 57m", image: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", description: "A spectacular adventure across the multiverse." },
  { id: 5, title: "The Batman", genre: "Action", language: "English", rating: "7.8", duration: "2h 56m", image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg", description: "A dark mystery unfolds in Gotham City." },
  { id: 6, title: "Oppenheimer", genre: "Drama", language: "English", rating: "8.3", duration: "3h 00m", image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg", description: "The story behind the creation of the atomic bomb." },
  { id: 7, title: "Avengers: Endgame", genre: "Action", language: "English", rating: "8.4", duration: "3h 01m", image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg", description: "Heroes unite for one final battle." },
  { id: 8, title: "Joker", genre: "Drama", language: "English", rating: "8.4", duration: "2h 02m", image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", description: "A troubled man begins a disturbing transformation." }
];

const cinemas = [
  { id: 1, name: "CineBook Central", area: "MG Road", location: "Central Bengaluru", screens: 4 },
  { id: 2, name: "CineBook Orion", area: "Rajajinagar", location: "West Bengaluru", screens: 5 },
  { id: 3, name: "CineBook Galaxy", area: "Yelahanka", location: "North Bengaluru", screens: 3 }
];

const showtimes = ["10:00 AM", "01:30 PM", "04:00 PM", "06:30 PM", "09:30 PM"];

const steps = [
  ["cinema", "Cinema"],
  ["time", "Showtime"],
  ["seats", "Seats"],
  ["payment", "Payment"],
  ["confirmed", "Confirmation"]
];

const categories = ["All", "Action", "Drama", "Sci-Fi", "Thriller", "Adventure", "Animation"];
const seatPrices = { Silver: 200, Gold: 250, Premium: 300 };
const seatRows = ["A", "B", "C", "D", "E", "F", "G", "H"];
const occupiedSeats = ["A3", "A4", "B6", "C2", "C7", "D4", "E5", "F2", "F6", "G3", "H7"];

function getSeatCategory(row) {
  if (["A", "B"].includes(row)) return "Silver";
  if (["C", "D", "E"].includes(row)) return "Gold";
  return "Premium";
}

function createBookingId() {
  return `CB${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 90 + 10)}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingStep, setBookingStep] = useState("cinema");

  // Demo payment state
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [bookingId, setBookingId] = useState("");

  // Local demo profile state
  const [showSignIn, setShowSignIn] = useState(false);
  const [signInName, setSignInName] = useState("");
  const [signInError, setSignInError] = useState("");
  const [userProfile, setUserProfile] = useState(null);

  const handleSignIn = (event) => {
    event.preventDefault();

    const name = signInName.trim();

    if (!name) {
      setSignInError("Please enter a display name.");
      return;
    }

    setUserProfile({ name });
    setSignInError("");
    setShowSignIn(false);
    setSignInName("");
  };

  const openSignIn = () => {
    setSignInError("");
    setShowSignIn(true);
  };

  const handleSignOut = () => {
    setUserProfile(null);
    setSignInName("");
    setSignInError("");
    setShowSignIn(false);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || movie.genre === category;
    const matchesFavorite = !showFavorites || favorites.includes(movie.id);

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openBooking = (movie) => {
    setSelectedMovie(movie);
    setSelectedCinema(null);
    setSelectedTime("");
    setSelectedSeats([]);
    setPaymentMethod("UPI");
    setBookingId("");
    setBookingStep("cinema");
  };

  const closeBooking = () => {
    setSelectedMovie(null);
    setSelectedCinema(null);
    setSelectedTime("");
    setSelectedSeats([]);
    setPaymentMethod("UPI");
    setBookingId("");
    setBookingStep("cinema");
  };

  const toggleSeat = (seatId) => {
    if (occupiedSeats.includes(seatId)) return;

    setSelectedSeats((previous) =>
      previous.includes(seatId)
        ? previous.filter((seat) => seat !== seatId)
        : [...previous, seatId]
    );
  };

  const totalAmount = selectedSeats.reduce(
    (total, seat) =>
      total + seatPrices[getSeatCategory(seat[0])],
    0
  );

  // Plays a short success tone after the demo payment button is clicked.
  const playSuccessSound = () => {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const audioContext = new AudioContextClass();

      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      const now = audioContext.currentTime;

      [523.25, 659.25, 783.99].forEach((frequency, index) => {
        const startTime = now + index * 0.13;
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(0.12, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.22);

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.24);
      });

      setTimeout(() => {
        audioContext.close();
      }, 900);
    } catch (error) {
      console.warn("Success sound could not play:", error);
    }
  };

  // Completes the local demo payment. No real payment is processed.
  const completeDemoPayment = () => {
    const newBookingId = createBookingId();

    setBookingId(newBookingId);
    playSuccessSound();
    setBookingStep("confirmed");
  };

  // Creates a printable HTML receipt or ticket and downloads it.
  const downloadBookingDocument = (type) => {
    if (!bookingId || !selectedMovie || !selectedCinema) return;

    const isTicket = type === "ticket";
    const documentTitle = isTicket
      ? "CineBook Movie Ticket"
      : "CineBook Payment Receipt";

    const safeBookingId = escapeHtml(bookingId);
    const safeMovie = escapeHtml(selectedMovie.title);
    const safeCinema = escapeHtml(selectedCinema.name);
    const safeArea = escapeHtml(selectedCinema.area);
    const safeLocation = escapeHtml(selectedCinema.location);
    const safeTime = escapeHtml(selectedTime);
    const safeSeats = escapeHtml(selectedSeats.join(", "));
    const safePaymentMethod = escapeHtml(paymentMethod);
    const safeTotal = escapeHtml(`₹${totalAmount}`);
    const safeTicketCount = escapeHtml(selectedSeats.length);
    const generatedDate = escapeHtml(new Date().toLocaleString("en-IN"));

    const receiptRows = `
      <div class="detail-row"><span>Movie</span><strong>${safeMovie}</strong></div>
      <div class="detail-row"><span>Cinema</span><strong>${safeCinema}</strong></div>
      <div class="detail-row"><span>Area</span><strong>${safeArea}</strong></div>
      <div class="detail-row"><span>Location</span><strong>${safeLocation}</strong></div>
      <div class="detail-row"><span>Showtime</span><strong>${safeTime}</strong></div>
      <div class="detail-row"><span>Seats</span><strong>${safeSeats}</strong></div>
      <div class="detail-row"><span>Tickets</span><strong>${safeTicketCount}</strong></div>
      <div class="detail-row"><span>Payment method</span><strong>${safePaymentMethod}</strong></div>
      <div class="detail-row total-row"><span>Total amount</span><strong>${safeTotal}</strong></div>
    `;

    const ticketRows = `
      <div class="detail-row"><span>Cinema</span><strong>${safeCinema}</strong></div>
      <div class="detail-row"><span>Location</span><strong>${safeArea}, ${safeLocation}</strong></div>
      <div class="detail-row"><span>Date generated</span><strong>${generatedDate}</strong></div>
      <div class="detail-row"><span>Showtime</span><strong>${safeTime}</strong></div>
      <div class="detail-row"><span>Seats</span><strong>${safeSeats}</strong></div>
      <div class="detail-row"><span>Tickets</span><strong>${safeTicketCount}</strong></div>
      <div class="detail-row total-row"><span>Total</span><strong>${safeTotal}</strong></div>
    `;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${documentTitle} - ${safeBookingId}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 35px 16px;
      background: #eef0f6;
      color: #20243a;
      font-family: Arial, Helvetica, sans-serif;
    }
    .document {
      max-width: 620px;
      margin: 0 auto;
      padding: 34px;
      background: #ffffff;
      border-radius: 18px;
      box-shadow: 0 12px 40px rgba(20, 25, 50, 0.10);
    }
    .brand {
      color: #5550a8;
      font-size: 25px;
      font-weight: 800;
      letter-spacing: 1px;
    }
    .brand span { color: #20243a; }
    .document-label {
      margin-top: 30px;
      color: #777b91;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
    h1 { margin: 8px 0; font-size: 27px; }
    .booking-id {
      margin: 20px 0;
      padding: 14px;
      background: #f2f1ff;
      border-radius: 10px;
      color: #4d478f;
      font-size: 13px;
    }
    .booking-id strong {
      display: block;
      margin-top: 5px;
      font-size: 19px;
      letter-spacing: 1px;
    }
    .movie-name {
      margin: 24px 0 18px;
      font-size: 21px;
      font-weight: 800;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      padding: 13px 0;
      border-bottom: 1px solid #ececf2;
      font-size: 14px;
    }
    .detail-row span { color: #777b91; }
    .detail-row strong {
      text-align: right;
      overflow-wrap: anywhere;
    }
    .total-row {
      margin-top: 8px;
      color: #28234e;
      font-size: 17px;
      font-weight: 800;
    }
    .total-row span { color: #28234e; }
    .demo-warning {
      margin-top: 25px;
      padding: 14px;
      border: 1px solid #f0d7a0;
      border-radius: 9px;
      background: #fff8e8;
      color: #78551b;
      font-size: 12px;
      line-height: 1.6;
    }
    .decorative-code {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 116px;
      height: 116px;
      margin: 25px auto 8px;
      padding: 9px;
      border: 5px solid #27243d;
      background:
        repeating-conic-gradient(#27243d 0% 25%, #fff 0% 50%)
        0 0 / 12px 12px;
    }
    .decorative-code span {
      padding: 5px;
      background: white;
      color: #27243d;
      font-size: 10px;
      font-weight: 800;
      text-align: center;
    }
    .code-caption {
      color: #777b91;
      font-size: 10px;
      text-align: center;
    }
    .footer {
      margin-top: 25px;
      color: #8b8da0;
      font-size: 11px;
      line-height: 1.6;
      text-align: center;
    }
    .print-button {
      display: block;
      margin: 22px auto 0;
      padding: 12px 24px;
      border: 0;
      border-radius: 8px;
      background: #514ba2;
      color: white;
      cursor: pointer;
      font-size: 14px;
      font-weight: 700;
    }
    @media print {
      body { padding: 0; background: white; }
      .document {
        max-width: none;
        padding: 15px;
        box-shadow: none;
      }
      .print-button { display: none; }
    }
  </style>
</head>
<body>
  <main class="document">
    <div class="brand">CINE<span>BOOK</span>.</div>
    <div class="document-label">${isTicket ? "Your movie details" : "Payment details"}</div>
    <h1>${documentTitle}</h1>
    <div class="booking-id">
      Demo Booking ID
      <strong>${safeBookingId}</strong>
    </div>
    <div class="movie-name">${safeMovie}</div>
    ${isTicket ? ticketRows : receiptRows}
    ${isTicket ? `
      <div class="decorative-code">
        <span>DEMO<br />ONLY</span>
      </div>
      <div class="code-caption">Decorative demo graphic — not a scannable QR code</div>
    ` : `
      <div class="detail-row">
        <span>Demo transaction reference</span>
        <strong>${safeBookingId}</strong>
      </div>
      <div class="detail-row">
        <span>Generated on</span>
        <strong>${generatedDate}</strong>
      </div>
    `}
    <div class="demo-warning">
      <strong>DEMO ONLY</strong><br />
      This document was generated by the CineBook demonstration website.
      No real payment was processed and no actual cinema reservation was made.
      This is not a valid cinema entry ticket or proof of payment.
    </div>
    <div class="footer">
      Made for the love of cinema.<br />
      © 2026 CINEBOOK
    </div>
    <button class="print-button" onclick="window.print()">
      Print / Save as PDF
    </button>
  </main>
</body>
</html>`;

    const blob = new Blob([html], {
      type: "text/html;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `CineBook-${type}-${bookingId}.html`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">
          CINE<span>BOOK</span><i>.</i>
        </a>

        <div className="nav-links">
          <a href="#home" className="nav-active">Home</a>
          <a href="#movies">Movies</a>
          <a href="#experience">Experience</a>
        </div>

        <div className="nav-actions">
          <button
            className="location-btn"
            onClick={() => alert("City selection will be added soon!")}
          >
            <span>⌖</span> Bengaluru
          </button>

          <button
            className="sign-in-btn"
            onClick={openSignIn}
          >
            {userProfile ? userProfile.name.split(" ")[0] : "Sign In"}
            <span>↗</span>
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-background" />
        <div className="hero-gradient" />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-dot" /> YOUR CINEMA DESTINATION
          </div>

          <h1>
            Stories that<br />stay <span>with you.</span>
          </h1>

          <p>
            Discover extraordinary movies, explore unforgettable stories
            and make every movie night special.
          </p>

          <div className="hero-buttons">
            <a href="#movies" className="primary-btn">
              Explore Movies <span>↗</span>
            </a>
            <a href="#experience" className="secondary-btn">
              Discover more
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>08+</strong>
              <span>Featured movies</span>
            </div>
            <div>
              <strong>4.8<span className="star">★</span></strong>
              <span>Movie experience</span>
            </div>
          </div>
        </div>

        <div className="hero-side-text">THE ART OF CINEMA</div>

        <div className="hero-bottom">
          <span>YOUR NEXT STORY STARTS HERE</span>
          <span>01 / 08</span>
        </div>
      </section>

      <main className="movie-section" id="movies">
        <div className="section-heading">
          <div>
            <span className="section-label">CURATED FOR YOU</span>
            <h2>Discover <span>movies.</span></h2>
            <p>Find your next favourite story on the big screen.</p>
          </div>

          <button
            className={showFavorites ? "favorites-filter active" : "favorites-filter"}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            ♡ {showFavorites ? "All Movies" : "My Favorites"}
          </button>
        </div>

        <div className="movie-tools">
          <div className="search-container">
            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search for a movie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span className="search-shortcut">SEARCH</span>
          </div>
        </div>

        <div className="category-row">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "category-btn selected" : "category-btn"}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <article className="movie-card" key={movie.id}>
              <div className="poster-container">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="movie-poster"
                  loading="lazy"
                />

                <div className="poster-shade" />

                <span className="movie-rating">★ {movie.rating}</span>

                <button
                  className={favorites.includes(movie.id) ? "favorite-btn liked" : "favorite-btn"}
                  onClick={() => toggleFavorite(movie.id)}
                  aria-label="Toggle favourite"
                >
                  {favorites.includes(movie.id) ? "♥" : "♡"}
                </button>

                <button
                  className="poster-book-btn"
                  onClick={() => openBooking(movie)}
                >
                  Book Tickets <span>↗</span>
                </button>
              </div>

              <div className="movie-details">
                <div>
                  <h3>{movie.title}</h3>
                  <p>{movie.genre}<span> • </span>{movie.language}</p>
                </div>

                <span className="movie-duration">{movie.duration}</span>
              </div>
            </article>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="no-results">
            <span>✦</span>
            <h3>No movies found</h3>
            <p>Try another movie name or category.</p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setShowFavorites(false);
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="movie-footer">
          <span>SHOWING {filteredMovies.length} MOVIES</span>
          <span>MORE STORIES. MORE EXPERIENCES.</span>
        </div>
      </main>

      <section className="experience-section" id="experience">
        <div className="experience-glow" />

        <div className="experience-content">
          <span className="section-label">THE CINEBOOK EXPERIENCE</span>

          <h2>
            Not just watching.<br />
            <span>Feeling every moment.</span>
          </h2>

          <p>
            From the first frame to the final credits, make every moment count.
          </p>

          <a href="#movies" className="primary-btn">
            Find your movie ↗
          </a>
        </div>

        <div className="experience-symbol">C</div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">
          CINE<span>BOOK</span><i>.</i>
        </a>

        <p>Made for the love of cinema.</p>
        <span>© 2026 CINEBOOK</span>
      </footer>

      {/* SIGN IN / PROFILE MODAL */}
      {showSignIn && (
        <div
          className="account-backdrop"
          onClick={() => setShowSignIn(false)}
        >
          <div
            className="account-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowSignIn(false)}
              aria-label="Close sign in"
            >
              ×
            </button>

            <div className="account-brand">
              CINE<span>BOOK</span><i>.</i>
            </div>

            <span className="section-label">WELCOME TO CINEBOOK</span>

            <h2>
              {userProfile
                ? `Welcome, ${userProfile.name.split(" ")[0]}!`
                : "Your movie journey starts here."}
            </h2>

            <p className="account-description">
              Create a local demo profile to personalize this page.
            </p>

            {userProfile ? (
              <>
                <div className="account-profile">
                  <p>
                    <strong>Display name:</strong> {userProfile.name}
                  </p>
                </div>

                <button
                  className="confirm-btn account-submit"
                  onClick={() => setShowSignIn(false)}
                >
                  Continue Exploring
                </button>

                <button
                  className="secondary-btn account-signout"
                  onClick={handleSignOut}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <form className="account-form" onSubmit={handleSignIn}>
                <label htmlFor="signin-name">Display Name</label>

                <input
                  id="signin-name"
                  type="text"
                  placeholder="Enter a display name"
                  value={signInName}
                  onChange={(event) => {
                    setSignInName(event.target.value);
                    setSignInError("");
                  }}
                  maxLength={40}
                  autoComplete="off"
                />

                {signInError && (
                  <p className="sign-in-error">{signInError}</p>
                )}

                <button
                  type="submit"
                  className="confirm-btn account-submit"
                >
                  Continue <span>↗</span>
                </button>

                <p className="account-footnote">
                  Demo profile only. No password or contact details are
                  requested. Your display name stays in temporary page state
                  and is not sent to a server.
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {selectedMovie && (
        <div className="modal-backdrop" onClick={closeBooking}>
          <div
            className="booking-modal booking-flow-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-top">
              <div>
                <h2>{selectedMovie.title}</h2>
                <div className="muted" style={{ fontSize: 13 }}>
                  {selectedMovie.genre} · ⭐ {selectedMovie.rating}
                </div>
              </div>

              <button className="modal-close" onClick={closeBooking}>
                ×
              </button>
            </div>

            <div className="step-indicator">
              {steps.map(([step, label]) => (
                <div
                  key={step}
                  className={`step-pill ${bookingStep === step ? "current" : ""}`}
                >
                  {label}
                </div>
              ))}
            </div>

            {/* CINEMA SELECTION */}
            {bookingStep === "cinema" && (
              <>
                <h3>Choose Your Cinema</h3>
                <p className="muted">Select a cinema to continue booking.</p>

                <div className="cinema-list">
                  {cinemas.map((cinema) => (
                    <button
                      key={cinema.id}
                      className={`cinema-card ${selectedCinema?.id === cinema.id ? "selected" : ""}`}
                      onClick={() => setSelectedCinema(cinema)}
                    >
                      <div>
                        <h3>🎬 {cinema.name}</h3>
                        <p>📍 {cinema.area} · {cinema.location}</p>
                        <p style={{ marginTop: 6 }}>
                          🎞️ {cinema.screens} screens
                        </p>
                      </div>

                      <span className="cinema-arrow">
                        {selectedCinema?.id === cinema.id ? "✓" : "›"}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="modal-actions">
                  <button className="secondary-btn" onClick={closeBooking}>
                    Cancel
                  </button>

                  <button
                    className="confirm-btn"
                    disabled={!selectedCinema}
                    onClick={() => setBookingStep("time")}
                  >
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* SHOWTIME SELECTION */}
            {bookingStep === "time" && (
              <>
                <h3>Choose Showtime</h3>

                <p className="muted">
                  Cinema: {selectedCinema?.name} · {selectedCinema?.area}
                </p>

                <div className="time-options">
                  {showtimes.map((time) => (
                    <button
                      key={time}
                      className={`time-btn ${selectedTime === time ? "selected" : ""}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <div className="modal-actions">
                  <button
                    className="secondary-btn"
                    onClick={() => setBookingStep("cinema")}
                  >
                    Back
                  </button>

                  <button
                    className="confirm-btn"
                    disabled={!selectedTime}
                    onClick={() => setBookingStep("seats")}
                  >
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* SEAT SELECTION */}
            {bookingStep === "seats" && (
              <>
                <h3>Select Your Seats</h3>

                <p className="muted">
                  {selectedCinema?.name} · {selectedTime}
                </p>

                <div className="seat-screen">SCREEN THIS WAY</div>

                <div className="seat-grid">
                  {seatRows.flatMap((row) =>
                    Array.from({ length: 8 }, (_, index) => {
                      const seatId = `${row}${index + 1}`;
                      const occupied = occupiedSeats.includes(seatId);
                      const selected = selectedSeats.includes(seatId);

                      return (
                        <button
                          key={seatId}
                          disabled={occupied}
                          onClick={() => toggleSeat(seatId)}
                          className={`seat ${occupied ? "occupied" : ""} ${selected ? "selected" : ""}`}
                          title={`${seatId} - ${getSeatCategory(row)} - ₹${seatPrices[getSeatCategory(row)]}`}
                        >
                          {seatId}
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="seat-legend">
                  <div className="legend-item">
                    <span className="legend-box" style={{ background: "#ffe0e5", border: "1px solid #ff9aaa" }} />
                    Available
                  </div>

                  <div className="legend-item">
                    <span className="legend-box" style={{ background: "#e63956" }} />
                    Selected
                  </div>

                  <div className="legend-item">
                    <span className="legend-box" style={{ background: "#777780" }} />
                    Occupied
                  </div>
                </div>

                <div className="price-info">
                  <span>Silver: ₹200</span>
                  <span>Gold: ₹250</span>
                  <span>Premium: ₹300</span>
                </div>

                <div className="booking-summary">
                  <h3>Booking Summary</h3>

                  <div className="summary-row">
                    <span>Selected seats</span>
                    <strong>
                      {selectedSeats.length ? selectedSeats.join(", ") : "None"}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Total tickets</span>
                    <strong>{selectedSeats.length}</strong>
                  </div>

                  <div className="summary-row total">
                    <span>Total Amount</span>
                    <strong>₹{totalAmount}</strong>
                  </div>
                </div>

                <div className="modal-actions">
                  <button
                    className="secondary-btn"
                    onClick={() => setBookingStep("time")}
                  >
                    Back
                  </button>

                  <button
                    className="confirm-btn"
                    disabled={selectedSeats.length === 0}
                    onClick={() => setBookingStep("payment")}
                  >
                    Continue to Payment
                  </button>
                </div>
              </>
            )}

            {/* DEMO PAYMENT */}
            {bookingStep === "payment" && (
              <>
                <h3>Complete Your Payment</h3>

                <p className="muted">
                  Review your booking and select a demo payment method.
                </p>

                <div className="booking-summary">
                  <h3>Payment Summary</h3>

                  <div className="summary-row">
                    <span>Movie</span>
                    <strong>{selectedMovie.title}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Cinema</span>
                    <strong>{selectedCinema?.name}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Showtime</span>
                    <strong>{selectedTime}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Seats</span>
                    <strong>{selectedSeats.join(", ")}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Total tickets</span>
                    <strong>{selectedSeats.length}</strong>
                  </div>

                  <div className="summary-row total">
                    <span>Total Payable</span>
                    <strong>₹{totalAmount}</strong>
                  </div>
                </div>

                <h3>Select Payment Method</h3>

                <div className="payment-options">
                  {["UPI", "Card", "Net Banking"].map((method) => (
                    <button
                      key={method}
                      type="button"
                      className={`payment-option ${paymentMethod === method ? "selected" : ""}`}
                      onClick={() => setPaymentMethod(method)}
                    >
                      <span>
                        {method === "UPI" ? "📱" : method === "Card" ? "💳" : "🏦"}
                      </span>

                      {method}

                      {paymentMethod === method && <span>✓</span>}
                    </button>
                  ))}
                </div>

                <p className="demo-payment-note">
                  Demo payment only. No real transaction or payment details are required.
                </p>

                <div className="modal-actions">
                  <button
                    className="secondary-btn"
                    onClick={() => setBookingStep("seats")}
                  >
                    Back
                  </button>

                  <button
                    className="confirm-btn"
                    disabled={!paymentMethod}
                    onClick={completeDemoPayment}
                  >
                    Pay ₹{totalAmount}
                  </button>
                </div>
              </>
            )}

            {/* BOOKING CONFIRMATION */}
            {bookingStep === "confirmed" && (
              <div className="confirmation">
                <div className="success-icon">✓</div>

                <h2>Demo Payment Successful!</h2>

                <p>
                  Your demo payment flow is complete. This is not an actual cinema reservation.
                </p>

                <div className="booking-summary">
                  <div className="summary-row booking-id-row">
                    <span>Demo Booking ID</span>
                    <strong>{bookingId}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Movie</span>
                    <strong>{selectedMovie.title}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Cinema</span>
                    <strong>{selectedCinema?.name}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Location</span>
                    <strong>{selectedCinema?.area}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Showtime</span>
                    <strong>{selectedTime}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Seats</span>
                    <strong>{selectedSeats.join(", ")}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Tickets</span>
                    <strong>{selectedSeats.length}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Payment Method</span>
                    <strong>{paymentMethod}</strong>
                  </div>

                  <div className="summary-row total">
                    <span>Total Amount</span>
                    <strong>₹{totalAmount}</strong>
                  </div>
                </div>

                <p className="muted">
                  Demo transaction only. No real money was charged and no actual reservation was made.
                </p>

                <div className="confirmation-downloads">
                  <button
                    className="confirm-btn"
                    onClick={() => downloadBookingDocument("receipt")}
                  >
                    ↓ Download Receipt
                  </button>

                  <button
                    className="confirm-btn download-secondary"
                    onClick={() => downloadBookingDocument("ticket")}
                  >
                    ↓ Download Ticket
                  </button>
                </div>

                <button
                  className="confirm-btn"
                  style={{ marginTop: 20 }}
                  onClick={closeBooking}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
