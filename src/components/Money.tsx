import { formatGBP } from "@croonster/landlord-core";

export const Money = ({ pence }: { pence: number }) => <span className="tabular-nums">{formatGBP(pence)}</span>;
