import { setLandlord, useAppDispatch, useAppSelector, useGetMeQuery, useGetTaxEstimateQuery } from "@croonster/landlord-store";
import { skipToken } from "@reduxjs/toolkit/query";
import { useEffect } from "react";
import { Money } from "../components/Money";

const Stat = ({ label, pence, note }: { label: string; pence: number; note?: string }) => (
  <div className="rounded-lg border bg-white p-4">
    <div className="text-sm text-slate-600">{label}</div>
    <div className="mt-1 text-2xl font-semibold"><Money pence={pence} /></div>
    {note && <div className="mt-1 text-xs text-slate-500">{note}</div>}
  </div>
);

export const Dashboard = () => {
  const dispatch = useAppDispatch();
  const taxYear = useAppSelector((s) => s.ui.selectedTaxYear);
  const landlordId = useAppSelector((s) => s.ui.selectedLandlordId);
  const { data: me } = useGetMeQuery();

  useEffect(() => {
    if (!landlordId && me?.landlords[0]) dispatch(setLandlord(me.landlords[0].id));
  }, [me, landlordId, dispatch]);

  const { data: estimate, isLoading, error } = useGetTaxEstimateQuery(landlordId ? { taxYear, landlordId } : skipToken);

  if (me && me.landlords.length === 0) {
    return <p>Welcome. Add your landlord profile and first property to see your figures.</p>;
  }
  if (isLoading || !estimate) return <p>{error ? "Couldn't load your tax estimate." : "Loading…"}</p>;

  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Tax year {taxYear.replace("-", "/")}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Property profit" pence={estimate.propertyProfit} />
        <Stat label="Section 24 tax reduction" pence={estimate.financeCostReduction} />
        <Stat label="Tax due to property" pence={estimate.taxDueToProperty} />
        <Stat
          label="Total estimated tax"
          pence={estimate.totalTax}
          note={estimate.method === "propertyAllowance" ? "Using the £1,000 property allowance" : "Using actual expenses"}
        />
      </div>
      <p className="text-xs text-slate-500">This is an estimate to help you plan, not tax advice.</p>
    </section>
  );
};
