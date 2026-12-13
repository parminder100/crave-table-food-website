import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import OrderSuccessModal from "./components/OrderSuccessModal";

test("renders static food order homepage with cart closed by default", () => {
  render(<App />);
  expect(screen.getByText(/Crave-worthy meals/i)).toBeInTheDocument();
  expect(screen.getByText(/Chef-Crafted Favorites/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Search dishes/i)).toBeInTheDocument();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.queryByText(/Proceed to Checkout/i)).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /open cart/i }));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Your Order/i })).toBeInTheDocument();
  expect(screen.getByText(/Proceed to Checkout/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /close cart/i }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("renders static wishlist dish tab when selected", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Wishlist/i }));
  expect(screen.getByText(/Your Saved Wishlist Dishes/i)).toBeInTheDocument();
  expect(screen.getByText(/Saved today/i)).toBeInTheDocument();
});

test("renders static OrderSuccessModal when open and hides when closed", () => {
  const { rerender } = render(<OrderSuccessModal isOpen={true} />);
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Your order has been placed successfully!/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/#CT-4092/i)).toBeInTheDocument();

  rerender(<OrderSuccessModal isOpen={false} />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
