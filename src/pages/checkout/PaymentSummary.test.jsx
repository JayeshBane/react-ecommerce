import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import PaymentSummary from "./PaymentSummary";

vi.mock("axios");

describe("PaymentSummary Component", () => {
  let paymentSummary;
  let loadCart;
  let user;

  beforeEach(() => {
    paymentSummary = {
      totalItems: 7,
      productCostCents: 8344,
      shippingCostCents: 499,
      totalCostBeforeTaxCents: 8843,
      taxCents: 884,
      totalCostCents: 9727,
    };

    loadCart = vi.fn();

    user = userEvent.setup();
  });

  it("displays payment details correctly", async () => {
    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Items (7):")).toBeInTheDocument();

    expect(
      within(
        screen.getByTestId("payment-summary-product-cost"),
      ).getByText("$83.44"),
    ).toBeInTheDocument();

    // 2. getByTestId() + toHaveTextContent()
    // (toHaveTextContent() checks the text inside an element)
    // This solution is a little cleaner in this case.
    expect(
      screen.getByTestId("payment-summary-shipping-cost"),
    ).toHaveTextContent("$4.99");

    expect(
      screen.getByTestId("payment-summary-total-before-tax"),
    ).toHaveTextContent("$88.43");

    expect(
      screen.getByTestId("payment-summary-tax"),
    ).toHaveTextContent("$8.84");

    expect(
      screen.getByTestId("payment-summary-total"),
    ).toHaveTextContent("$97.27");
  });

  it("places an order", async () => {
    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>;
    }

    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
        <Location />
      </MemoryRouter>,
    );

    const placeOrderButton = screen.getByTestId("place-order-button");

    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith("/api/orders");
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId("url-path")).toHaveTextContent(
      "/orders",
    );
  });
});
