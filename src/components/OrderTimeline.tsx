import { ORDER_STATUSES } from "@/lib/config";
import type { Order } from "@/lib/types";

export default function OrderTimeline({ order }: { order: Order }) {
  if (order.status === "Cancelled")
    return <p className="rounded bg-red-100 p-3 text-center font-semibold text-red-800">This order was cancelled.</p>;
  const idx = ORDER_STATUSES.indexOf(order.status as (typeof ORDER_STATUSES)[number]);
  return (
    <ol className="flex justify-between gap-1">
      {ORDER_STATUSES.map((s, i) => {
        const at = order.history?.find((h) => h.status === s)?.at;
        return (
          <li key={s} className="flex-1 text-center">
            <div className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${i <= idx ? "bg-maroon text-white" : "bg-gray-200 text-gray-500"}`}>
              {i <= idx ? "✓" : i + 1}
            </div>
            <p className={`mt-1 text-xs ${i <= idx ? "font-semibold text-maroon" : "text-gray-500"}`}>{s}</p>
            {at && <p className="text-[10px] text-gray-400">{new Date(at).toLocaleDateString("en-IN")}</p>}
          </li>
        );
      })}
    </ol>
  );
}
