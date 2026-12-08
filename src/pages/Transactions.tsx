import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, type ExpenseCategory, type IncomeCategory } from "@croonster/landlord-core";
import { useAppSelector, useListTransactionsQuery } from "@croonster/landlord-store";
import { Money } from "../components/Money";

const label = (kind: "income" | "expense", c: string) =>
  kind === "income" ? INCOME_CATEGORIES[c as IncomeCategory] : EXPENSE_CATEGORIES[c as ExpenseCategory];

export const Transactions = () => {
  const taxYear = useAppSelector((s) => s.ui.selectedTaxYear);
  const { data = [], isLoading } = useListTransactionsQuery({ taxYear });
  if (isLoading) return <p>Loading…</p>;
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Income and expenses</h1>
      <table className="w-full rounded-lg border bg-white text-sm">
        <thead className="text-left text-slate-600">
          <tr><th className="p-3">Date</th><th className="p-3">Category</th><th className="p-3">Description</th><th className="p-3 text-right">Amount</th></tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id} className="border-t">
              <td className="p-3">{t.date}</td>
              <td className="p-3">{label(t.kind, t.category)}</td>
              <td className="p-3">{t.description}</td>
              <td className={`p-3 text-right ${t.kind === "expense" ? "text-red-700" : ""}`}>
                {t.kind === "expense" ? "−" : ""}<Money pence={t.amountPence} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
