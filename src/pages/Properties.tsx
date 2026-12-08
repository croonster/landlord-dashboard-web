import { useListPropertiesQuery } from "@croonster/landlord-store";

export const Properties = () => {
  const { data = [], isLoading } = useListPropertiesQuery();
  if (isLoading) return <p>Loading…</p>;
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Properties</h1>
      {data.length === 0 ? (
        <p>No properties yet.</p>
      ) : (
        <ul className="divide-y rounded-lg border bg-white">
          {data.map((p) => (
            <li key={p.id} className="p-4">
              <div className="font-medium">{p.nickname}</div>
              <div className="text-sm text-slate-600">
                {p.address.line1}, {p.address.town} {p.address.postcode}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
