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

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [selectedTime, setSelectedTime] = useState('06:30 PM')
  const [showFavorites, setShowFavorites] = useState(false)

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
  }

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

          <button className="sign-in-btn">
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
          onClick={() => setSelectedMovie(null)}
        >
          <div
            className="booking-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedMovie(null)}
            >
              ×
            </button>

            <span className="section-label">BOOK YOUR EXPERIENCE</span>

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
              onClick={() =>
                alert(
                  `Selected ${selectedMovie.title} at ${selectedTime}. Seat selection will be added next!`
                )
              }
            >
              Continue to seat selection ↗
            </button>

            <p className="modal-note">
              Demo booking only. No payment will be processed.
            </p>
          </div>
        </div>
      )}

    </div>
  )
}

export default App