/**
 * Represents a movie that can be screened in the cinema.
 */
public class Movie {
    private int movieId;
    private String title;
    private String genre;
    private int duration;       // duration in minutes
    private double ticketPrice;

    public Movie(int movieId, String title, String genre, int duration, double ticketPrice) {
        this.movieId = movieId;
        this.title = title;
        this.genre = genre;
        this.duration = duration;
        this.ticketPrice = ticketPrice;
    }

    public int getMovieId() {
        return movieId;
    }

    public String getTitle() {
        return title;
    }

    public String getGenre() {
        return genre;
    }

    public int getDuration() {
        return duration;
    }

    public double getTicketPrice() {
        return ticketPrice;
    }

    /** Prints the movie details on one line. */
    public void displayMovie() {
        System.out.println("Movie ID: " + movieId
                + " | Title: " + title
                + " | Genre: " + genre
                + " | Duration: " + duration + " min"
                + " | Price: Rs." + ticketPrice);
    }
}
