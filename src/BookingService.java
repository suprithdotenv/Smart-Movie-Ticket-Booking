

import java.util.ArrayList;
import java.util.List;

public class BookingService {

    private List<Show> shows;
    private List<Booking> bookings;

    private int bookingCounter = 1001;

    public BookingService(List<Show> shows) {
        this.shows = shows;
        bookings = new ArrayList<>();
    }

    public void displayShows() {

        for (Show show : shows) {
            show.displayShow();
        }
    }

    public Show findShow(int showId) {

        for (Show show : shows) {

            if (show.getShowId() == showId)
                return show;
        }

        return null;
    }

    public boolean bookTicket(Customer customer,
                              int showId,
                              int seatNumber,
                              PaymentMethod payment) {

        Show show = findShow(showId);

        if (show == null) {
            System.out.println("Show not found!");
            return false;
        }

        if (!show.isSeatAvailable(seatNumber)) {
            System.out.println("Seat unavailable or invalid!");
            return false;
        }

        double amount = show.getMovie().getTicketPrice();

        System.out.println("Total Amount: Rs." + amount);

        if (payment.pay(amount)) {

            show.bookSeat(seatNumber);

            Booking booking = new Booking(
                    bookingCounter++,
                    customer,
                    show,
                    seatNumber,
                    amount
            );

            bookings.add(booking);

            booking.displayBooking();

            return true;
        }

        System.out.println("Booking cancelled.");

        return false;
    }

    public void displayBookingHistory() {

        if (bookings.isEmpty()) {
            System.out.println("No bookings available.");
            return;
        }

        for (Booking booking : bookings) {
            booking.displayBooking();
        }
    }
}
