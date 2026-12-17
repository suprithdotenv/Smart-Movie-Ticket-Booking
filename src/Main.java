import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Movie m1 = new Movie(1, "Interstellar", "Sci-Fi", 169, 250);
        Movie m2 = new Movie(2, "Inception", "Thriller", 148, 200);
        Movie m3 = new Movie(3, "KGF Chapter 2", "Action", 168, 220);

        List<Show> shows = new ArrayList<>();
        shows.add(new Show(101, m1, "10:00 AM", 20));
        shows.add(new Show(102, m2, "01:00 PM", 20));
        shows.add(new Show(103, m3, "06:00 PM", 20));

        BookingService service = new BookingService(shows);
        int choice;

        do {
            System.out.println("\n===== SMART MOVIE BOOKING SYSTEM =====");
            System.out.println("1. View Movies");
            System.out.println("2. Search Movie");
            System.out.println("3. View Shows");
            System.out.println("4. Book Ticket");
            System.out.println("5. Booking History");
            System.out.println("6. Exit");
            choice = readInt(sc, "Enter your choice: ");

            switch (choice) {
                case 1:
                    for (Show show : shows) {
                        show.getMovie().displayMovie();
                        System.out.println("-------------------");
                    }
                    break;

                case 2:
                    System.out.print("Enter movie name or genre: ");
                    String search = sc.nextLine();
                    boolean found = false;

                    for (Show show : shows) {
                        Movie movie = show.getMovie();

                        if (movie.getTitle().toLowerCase()
                                .contains(search.toLowerCase())
                                || movie.getGenre().equalsIgnoreCase(search)) {
                            movie.displayMovie();
                            found = true;
                        }
                    }

                    if (!found)
                        System.out.println("Movie not found!");

                    break;

                case 3:
                    service.displayShows();
                    break;

                case 4:
                    int id = readInt(sc, "Enter customer ID: ");

                    System.out.print("Enter name: ");
                    String name = sc.nextLine();

                    System.out.print("Enter phone: ");
                    String phone = sc.nextLine();

                    Customer customer = new Customer(id, name, phone);

                    service.displayShows();

                    int showId = readInt(sc, "Enter Show ID: ");

                    Show selectedShow = service.findShow(showId);

                    if (selectedShow == null) {
                        System.out.println("Invalid show ID!");
                        break;
                    }

                    selectedShow.displaySeats();

                    int seat = readInt(sc, "Select seat number: ");

                    PaymentMethod payment = new UpiPayment();

                    service.bookTicket(customer, showId, seat, payment);
                    break;

                case 5:
                    int historyId = readInt(sc,
                        "Enter customer ID (0 for all bookings): ");

                    if (historyId == 0)
                        service.displayBookingHistory();
                    else
                        service.displayBookingHistory(historyId);
                    break;

                case 6:
                    System.out.println("Thank you!");
                    break;

                default:
                    System.out.println("Invalid choice!");
            }

        } while (choice != 6);

        sc.close();
    }

    /** Reads a whole number, repeating until it is valid. */
    private static int readInt(Scanner sc, String prompt) {
        while (true) {
            System.out.print(prompt);

            try {
                return Integer.parseInt(sc.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Please enter a whole number.");
            }
        }
    }
}
