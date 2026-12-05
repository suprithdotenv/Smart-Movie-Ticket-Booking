import java.util.HashSet;
import java.util.Set;

/**
 * Represents a screening of a movie at a given time, with seat bookings.
 */
public class Show {
    private int showId;
    private Movie movie;
    private String showTime;
    private int totalSeats;
    private Set<Integer> bookedSeats;   // seat numbers already booked

    public Show(int showId, Movie movie, String showTime, int totalSeats) {
        this.showId = showId;
        this.movie = movie;
        this.showTime = showTime;
        this.totalSeats = totalSeats;
        this.bookedSeats = new HashSet<>();
    }

    public int getShowId() {
        return showId;
    }

    public Movie getMovie() {
        return movie;
    }

    public String getShowTime() {
        return showTime;
    }

    public int getTotalSeats() {
        return totalSeats;
    }

    public Set<Integer> getBookedSeats() {
        return bookedSeats;
    }

    /** Returns the number of seats that are still free. */
    public int getAvailableSeats() {
        return totalSeats - bookedSeats.size();
    }

    /** A seat is available if it exists (1..totalSeats) and is not booked. */
    public boolean isSeatAvailable(int seatNumber) {
        if (seatNumber < 1 || seatNumber > totalSeats) {
            return false;
        }
        return !bookedSeats.contains(seatNumber);
    }

    /** Books the seat if available. Returns true on success, false otherwise. */
    public boolean bookSeat(int seatNumber) {
        if (!isSeatAvailable(seatNumber)) {
            return false;
        }
        bookedSeats.add(seatNumber);
        return true;
    }

    /** Prints all seats; booked seats are shown as [X]. */
    public void displaySeats() {
        for (int seat = 1; seat <= totalSeats; seat++) {
            if (bookedSeats.contains(seat)) {
                System.out.print("[X] ");
            } else {
                System.out.print("[" + seat + "] ");
            }
            if (seat % 10 == 0) {
                System.out.println();   // 10 seats per row
            }
        }
        if (totalSeats % 10 != 0) {
            System.out.println();
        }
    }

    /** Prints the show summary. */
    public void displayShow() {
        System.out.println("Show ID: " + showId
                + " | Movie: " + movie.getTitle()
                + " | Time: " + showTime
                + " | Available Seats: " + getAvailableSeats());
    }
}
