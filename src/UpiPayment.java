import java.util.Scanner;

public class UpiPayment implements PaymentMethod {

    @Override
    public boolean pay(double amount) {
        Scanner sc = new Scanner(System.in);

        System.out.println("\nUPI PAYMENT");
        System.out.println("Amount: Rs." + amount);

        System.out.print("Enter UPI ID: ");
        String upiId = sc.nextLine();

        if (upiId.contains("@") && upiId.length() > 3) {
            System.out.println("Payment Successful!");
            return true;
        }

        System.out.println("Invalid UPI ID!");
        return false;
    }
}