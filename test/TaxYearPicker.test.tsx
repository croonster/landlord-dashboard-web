import { createLandlordStore } from "@croonster/landlord-store";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { describe, expect, it } from "vitest";
import { TaxYearPicker } from "../src/components/TaxYearPicker";

describe("TaxYearPicker", () => {
  it("stores the chosen tax year in Redux", () => {
    const store = createLandlordStore({ baseUrl: "", getAccessToken: async () => null });
    render(<Provider store={store}><TaxYearPicker /></Provider>);
    fireEvent.change(screen.getByLabelText("Tax year"), { target: { value: "2027-28" } });
    expect(store.getState().ui.selectedTaxYear).toBe("2027-28");
  });
});
