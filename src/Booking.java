
public class Booking {

    private int bookingId;
    private Customer customer;
    private Show show;
    private int seatNumber;
    private double amount;

    // Constructor
    public Booking(int bookingId, Customer customer, Show show,
                   int seatNumber, double amount) {

        this.bookingId = bookingId;
        this.customer = customer;
        this.show = show;
        this.seatNumber = seatNumber;
        this.amount = amount;
    }

    public Customer getCustomer() {
        return customer;
    }

    // Display booking details
    public void displayBooking() {

        System.out.println("\n========== TICKET ==========");

        System.out.println("Booking ID: " + bookingId);
        System.out.println("Customer: " + customer.name);
        System.out.println("Movie: " + show.getMovie().getTitle());
        System.out.println("Show Time: " + show.getShowTime());
        System.out.println("Seat Number: " + seatNumber);
        System.out.println("Amount Paid: Rs. " + amount);

        System.out.println("============================");
    }
}
