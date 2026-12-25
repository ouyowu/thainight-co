type KnowBeforeYouGoProps = {
  items: { label: string; value: string }[];
};

/** Quick facts above the fold on ticketed pages: dress code, start time, when to arrive. */
export function KnowBeforeYouGo({ items }: KnowBeforeYouGoProps) {
  return (
    <aside className="board p-4">
      <h2 className="font-sign board-label text-lg">Know before you go</h2>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="board-label text-xs font-semibold uppercase tracking-wide">{item.label}</dt>
            <dd className="text-sm leading-6 font-semibold text-white">{item.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
