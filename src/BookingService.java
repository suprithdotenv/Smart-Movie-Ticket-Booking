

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

    // Overloaded version: shows only the bookings of one customer
    public void displayBookingHistory(int customerId) {

        boolean found = false;

        for (Booking booking : bookings) {

            Customer customer = booking.getCustomer();

            if (customer.getCustomerId() == customerId) {
                booking.displayBooking();
                found = true;
            }
        }

        if (!found)
            System.out.println(
                    "No bookings found for this customer.");
    }
}
