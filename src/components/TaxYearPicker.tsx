import { supportedTaxYears } from "@croonster/landlord-core";
import { setTaxYear, useAppDispatch, useAppSelector } from "@croonster/landlord-store";

export const TaxYearPicker = () => {
  const taxYear = useAppSelector((s) => s.ui.selectedTaxYear);
  const dispatch = useAppDispatch();
  return (
    <label className="text-sm">
      Tax year{" "}
      <select
        aria-label="Tax year"
        className="rounded border px-2 py-1"
        value={taxYear}
        onChange={(e) => dispatch(setTaxYear(e.target.value))}
      >
        {supportedTaxYears().map((y) => (
          <option key={y} value={y}>{y.replace("-", "/")}</option>
        ))}
      </select>
    </label>
  );
};
