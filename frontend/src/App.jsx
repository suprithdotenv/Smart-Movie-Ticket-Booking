import { useState } from 'react'
import './App.css'

const movies = [
  {
    id: 1,
    title: 'Interstellar',
    genre: 'Sci-Fi',
    language: 'English',
    rating: '8.7',
    duration: '2h 49m',
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    description: 'A journey beyond the stars to discover a new home for humanity.'
  },
  {
    id: 2,
    title: 'Inception',
    genre: 'Thriller',
    language: 'English',
    rating: '8.8',
    duration: '2h 28m',
    image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    description: 'Enter a world where dreams become reality.'
  },
  {
    id: 3,
    title: 'Dune: Part Two',
    genre: 'Adventure',
    language: 'English',
    rating: '8.5',
    duration: '2h 46m',
    image: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    description: 'A journey across a desert planet that will change the universe.'
  },
  {
    id: 4,
    title: 'Spider-Man',
    genre: 'Animation',
    language: 'English',
    rating: '8.6',
    duration: '1h 57m',
    image: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    description: 'A spectacular adventure across the multiverse.'
  },
  {
    id: 5,
    title: 'The Batman',
    genre: 'Action',
    language: 'English',
    rating: '7.8',
    duration: '2h 56m',
    image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    description: 'A dark mystery unfolds in Gotham City.'
  },
  {
    id: 6,
    title: 'Oppenheimer',
    genre: 'Drama',
    language: 'English',
    rating: '8.3',
    duration: '3h 00m',
    image: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    description: 'The story behind the creation of the atomic bomb.'
  },
  {
    id: 7,
    title: 'Avengers: Endgame',
    genre: 'Action',
    language: 'English',
    rating: '8.4',
    duration: '3h 01m',
    image: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    description: 'Heroes unite for one final battle.'
  },
  {
    id: 8,
    title: 'Joker',
    genre: 'Drama',
    language: 'English',
    rating: '8.4',
    duration: '2h 02m',
    image: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    description: 'A troubled man begins a disturbing transformation.'
  }
]

const categories = [
  'All', 'Action', 'Sci-Fi', 'Thriller', 'Adventure',
  'Animation', 'Drama'
]

const seatPrices = {
  Silver: 200,
  Gold: 250,
  Premium: 300
}

const occupiedSeats = [
  'A3', 'A4', 'B6', 'C2', 'C7',
  'D4', 'E5', 'F2', 'F6', 'G3', 'H7'
]

const seatRows = [
  { row: 'A', category: 'Silver' },
  { row: 'B', category: 'Silver' },
  { row: 'C', category: 'Gold' },
  { row: 'D', category: 'Gold' },
  { row: 'E', category: 'Gold' },
  { row: 'F', category: 'Premium' },
  { row: 'G', category: 'Premium' },
  { row: 'H', category: 'Premium' }
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [selectedTime, setSelectedTime] = useState('06:30 PM')
  const [showFavorites, setShowFavorites] = useState(false)

  const [bookingStep, setBookingStep] = useState('details')
  const [selectedSeats, setSelectedSeats] = useState([])

  const filteredMovies = movies.filter(movie => {
    const matchesSearch =
      movie.title.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || movie.genre === category

    const matchesFavorite =
      !showFavorites || favorites.includes(movie.id)

    return matchesSearch && matchesCategory && matchesFavorite
  })

  function toggleFavorite(id) {
    setFavorites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    )
  }

  function openBooking(movie) {
    setSelectedMovie(movie)
    setSelectedTime('06:30 PM')
    setSelectedSeats([])
    setBookingStep('details')
  }

  function closeBooking() {
    setSelectedMovie(null)
    setSelectedSeats([])
    setBookingStep('details')
  }

  function toggleSeat(seat, category) {
    if (occupiedSeats.includes(seat)) return

    setSelectedSeats(previous => {
      const exists = previous.some(item => item.seat === seat)

      if (exists) {
        return previous.filter(item => item.seat !== seat)
      }

      return [...previous, { seat, category }]
    })
  }

  const totalAmount = selectedSeats.reduce(
    (total, seat) => total + seatPrices[seat.category],
    0
  )

  return (
    <div className="app">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#" className="logo">
          CINE<span>BOOK</span><i>.</i>
        </a>

        <div className="nav-links">
          <a href="#" className="nav-active">Home</a>
          <a href="#movies">Movies</a>
          <a href="#experience">Experience</a>
        </div>

        <div className="nav-actions">
          <button
            className="location-btn"
            onClick={() => alert('City selection will be added soon!')}
          >
            <span>⌖</span> Bengaluru
          </button>

          <button
            className="sign-in-btn"
            onClick={() => alert('Login feature will be added soon!')}
          >
            Sign In <span>↗</span>
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-gradient"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-dot"></span>
            YOUR CINEMA DESTINATION
          </div>

          <h1>
            Stories that<br />
            stay <span>with you.</span>
          </h1>

          <p>
            Discover extraordinary movies, explore unforgettable
            stories and make every movie night special.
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

        <div className="hero-side-text">
          THE ART OF CINEMA
        </div>

        <div className="hero-bottom">
          <span>YOUR NEXT STORY STARTS HERE</span>
          <span>01 / 08</span>
        </div>
      </section>

      {/* MOVIE SECTION */}

      <main className="movie-section" id="movies">

        <div className="section-heading">
          <div>
            <span className="section-label">
              CURATED FOR YOU
            </span>
            <h2>
              Discover <span>movies.</span>
            </h2>
            <p>
              Find your next favourite story on the big screen.
            </p>
          </div>

          <button
            className={showFavorites ? 'favorites-filter active' : 'favorites-filter'}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            ♡ {showFavorites ? 'All Movies' : 'My Favorites'}
          </button>
        </div>

        {/* SEARCH */}

        <div className="movie-tools">
          <div className="search-container">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search for a movie..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="search-shortcut">SEARCH</span>
          </div>
        </div>

        {/* FILTERS */}

        <div className="category-row">
          {categories.map(item => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? 'category-btn selected'
                  : 'category-btn'
              }
            >
              {item}
            </button>
          ))}
        </div>

        {/* MOVIE GRID */}

        <div className="movie-grid">
          {filteredMovies.map(movie => (
            <article className="movie-card" key={movie.id}>

              <div className="poster-container">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="movie-poster"
                  loading="lazy"
                />

                <div className="poster-shade"></div>

                <span className="movie-rating">
                  ★ {movie.rating}
                </span>

                <button
                  className={
                    favorites.includes(movie.id)
                      ? 'favorite-btn liked'
                      : 'favorite-btn'
                  }
                  onClick={() => toggleFavorite(movie.id)}
                  aria-label="Toggle favourite"
                >
                  {favorites.includes(movie.id) ? '♥' : '♡'}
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
                  <p>
                    {movie.genre}
                    <span> • </span>
                    {movie.language}
                  </p>
                </div>
                <span className="movie-duration">
                  {movie.duration}
                </span>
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
                setSearch('')
                setCategory('All')
                setShowFavorites(false)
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

      {/* EXPERIENCE SECTION */}

      <section className="experience-section" id="experience">
        <div className="experience-glow"></div>

        <div className="experience-content">
          <span className="section-label">THE CINEBOOK EXPERIENCE</span>
          <h2>
            Not just watching.<br />
            <span>Feeling every moment.</span>
          </h2>
          <p>
            From the first frame to the final credits,
            make every moment count.
          </p>
          <a href="#movies" className="primary-btn">
            Find your movie ↗
          </a>
        </div>

        <div className="experience-symbol">C</div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#" className="logo">
          CINE<span>BOOK</span><i>.</i>
        </a>

        <p>Made for the love of cinema.</p>

        <span>© 2026 CINEBOOK</span>
      </footer>

      {/* BOOKING MODAL */}

      {selectedMovie && (
        <div
          className="modal-backdrop"
          onClick={closeBooking}
          style={{
            overflowY: 'auto',
            padding: '20px'
          }}
        >
          <div
            className="booking-modal"
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(650px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            <button
              className="modal-close"
              onClick={closeBooking}
            >
              ×
            </button>

            {/* STEP 1: MOVIE DETAILS */}

            {bookingStep === 'details' && (
              <>
                <span className="section-label">
                  BOOK YOUR EXPERIENCE
                </span>

                <h2>{selectedMovie.title}</h2>

                <p className="modal-description">
                  {selectedMovie.description}
                </p>

                <div className="modal-meta">
                  <span>★ {selectedMovie.rating}</span>
                  <span>{selectedMovie.genre}</span>
                  <span>{selectedMovie.duration}</span>
                </div>

                <h3>Select a showtime</h3>

                <div className="time-options">
                  {['10:00 AM', '01:30 PM', '06:30 PM', '09:30 PM'].map(time => (
                    <button
                      key={time}
                      className={
                        selectedTime === time ? 'time-btn chosen' : 'time-btn'
                      }
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <button
                  className="confirm-btn"
                  onClick={() => setBookingStep('seats')}
                >
                  Continue to seat selection ↗
                </button>

                <p className="modal-note">
                  Select your preferred showtime to continue.
                </p>
              </>
            )}

            {/* STEP 2: SEAT SELECTION */}

            {bookingStep === 'seats' && (
              <div style={{ color: '#fff' }}>

                <span className="section-label">
                  STEP 2 — CHOOSE YOUR SEATS
                </span>

                <h2 style={{ marginTop: '10px' }}>
                  Select your <span style={{ color: '#a78bfa' }}>seats.</span>
                </h2>

                <p style={{ color: '#aaa', marginBottom: '22px' }}>
                  {selectedMovie.title} • {selectedTime}
                </p>

                {/* SCREEN */}

                <div style={{
                  width: '85%',
                  margin: '20px auto 35px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    height: '7px',
                    borderRadius: '50%',
                    background: 'linear-gradient(90deg, transparent, #a78bfa, transparent)',
                    boxShadow: '0 5px 20px #8b5cf680',
                    marginBottom: '12px'
                  }} />
                  <span style={{
                    fontSize: '11px',
                    letterSpacing: '5px',
                    color: '#aaa'
                  }}>
                    SCREEN THIS WAY
                  </span>
                </div>

                {/* SEAT GRID */}

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '13px',
                  alignItems: 'center',
                  overflowX: 'auto'
                }}>
                  {seatRows.map(({ row, category }) => (
                    <div
                      key={row}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '7px'
                      }}
                    >
                      <span style={{
                        width: '18px',
                        color: '#aaa',
                        fontSize: '13px'
                      }}>
                        {row}
                      </span>

                      {Array.from({ length: 8 }, (_, index) => {
                        const seat = `${row}${index + 1}`
                        const occupied = occupiedSeats.includes(seat)
                        const selected = selectedSeats.some(
                          item => item.seat === seat
                        )

                        return (
                          <button
                            key={seat}
                            disabled={occupied}
                            onClick={() => toggleSeat(seat, category)}
                            title={`${seat} - ${category} - ₹${seatPrices[category]}`}
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '7px 7px 3px 3px',
                              border: selected
                                ? '1px solid #a78bfa'
                                : '1px solid transparent',
                              background: occupied
                                ? '#393943'
                                : selected
                                  ? '#8b5cf6'
                                  : category === 'Silver'
                                    ? '#237b69'
                                    : category === 'Gold'
                                      ? '#a77a36'
                                      : '#4263a8',
                              color: '#fff',
                              fontSize: '10px',
                              cursor: occupied ? 'not-allowed' : 'pointer',
                              opacity: occupied ? 0.45 : 1,
                              transition: '0.2s'
                            }}
                          >
                            {index + 1}
                          </button>
                        )
                      })}

                      <span style={{
                        width: '18px',
                        color: '#aaa',
                        fontSize: '13px'
                      }}>
                        {row}
                      </span>
                    </div>
                  ))}
                </div>

                {/* LEGEND */}

                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '15px',
                  margin: '28px 0'
                }}>
                  {[
                    { color: '#237b69', label: 'Available' },
                    { color: '#8b5cf6', label: 'Selected' },
                    { color: '#393943', label: 'Occupied' }
                  ].map(item => (
                    <div key={item.label} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11px',
                      color: '#bbb'
                    }}>
                      <span style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '3px',
                        background: item.color
                      }} />
                      {item.label}
                    </div>
                  ))}
                </div>

                {/* PRICE CATEGORY */}

                <div style={{
                  borderTop: '1px solid #333',
                  borderBottom: '1px solid #333',
                  padding: '15px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  {Object.entries(seatPrices).map(([name, price]) => (
                    <div key={name} style={{
                      color: '#ddd',
                      fontSize: '12px'
                    }}>
                      <div>{name}</div>
                      <strong style={{ color: '#a78bfa' }}>
                        ₹{price}
                      </strong>
                    </div>
                  ))}
                </div>

                {/* BOOKING SUMMARY */}

                <div style={{
                  background: '#202033',
                  borderRadius: '12px',
                  padding: '17px',
                  marginTop: '18px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                    color: '#ccc',
                    fontSize: '13px'
                  }}>
                    <span>Selected seats</span>
                    <strong>
                      {selectedSeats.length > 0
                        ? selectedSeats.map(item => item.seat).join(', ')
                        : 'None'}
                    </strong>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: '#fff',
                    fontSize: '17px'
                  }}>
                    <strong>Total amount</strong>
                    <strong style={{ color: '#a78bfa' }}>
                      ₹{totalAmount}
                    </strong>
                  </div>
                </div>

                <button
                  className="confirm-btn"
                  disabled={selectedSeats.length === 0}
                  onClick={() => setBookingStep('confirmed')}
                  style={{
                    marginTop: '20px',
                    opacity: selectedSeats.length === 0 ? 0.5 : 1,
                    cursor: selectedSeats.length === 0 ? 'not-allowed' : 'pointer'
                  }}
                >
                  Confirm seats ↗
                </button>

                <button
                  onClick={() => setBookingStep('details')}
                  style={{
                    width: '100%',
                    padding: '12px',
                    marginTop: '8px',
                    border: '1px solid #555',
                    borderRadius: '8px',
                    color: '#ddd',
                    background: 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  ← Back to showtime
                </button>
              </div>
            )}

            {/* STEP 3: CONFIRMATION */}

            {bookingStep === 'confirmed' && (
              <div style={{
                textAlign: 'center',
                color: '#fff',
                padding: '20px 5px'
              }}>
                <div style={{
                  width: '65px',
                  height: '65px',
                  borderRadius: '50%',
                  background: '#237b69',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '32px',
                  margin: '0 auto 20px'
                }}>
                  ✓
                </div>

                <span className="section-label">
                  BOOKING SUMMARY
                </span>

                <h2 style={{ margin: '15px 0' }}>
                  Your seats are <span style={{ color: '#a78bfa' }}>selected!</span>
                </h2>

                <p style={{ color: '#aaa' }}>
                  Here is your demo booking summary.
                </p>

                <div style={{
                  background: '#202033',
                  borderRadius: '12px',
                  padding: '20px',
                  textAlign: 'left',
                  margin: '25px 0'
                }}>
                  <p><strong>Movie:</strong> {selectedMovie.title}</p>
                  <p><strong>Showtime:</strong> {selectedTime}</p>
                  <p><strong>Seats:</strong> {selectedSeats.map(item => item.seat).join(', ')}</p>
                  <p><strong>Tickets:</strong> {selectedSeats.length}</p>
                  <h2 style={{
                    color: '#a78bfa',
                    marginTop: '18px'
                  }}>
                    Total: ₹{totalAmount}
                  </h2>
                </div>

                <p style={{
                  color: '#aaa',
                  fontSize: '12px',
                  marginBottom: '20px'
                }}>
                  This is a frontend demo. No actual tickets have been booked and no payment has been made.
                </p>

                <button
                  className="confirm-btn"
                  onClick={closeBooking}
                >
                  Back to movies ↗
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  )
}

export default App