export default function SpecTable({ rows, testId = "spec-table" }) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-border" data-testid={testId}>
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={k} data-testid={`spec-row-${i}`} className={i % 2 === 0 ? "bg-card" : "bg-muted/40"}>
              <th scope="row" className="block px-4 pt-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell sm:w-44 sm:px-5 sm:py-4 sm:align-top sm:text-sm sm:normal-case sm:tracking-normal sm:text-foreground">{k}</th>
              <td className="block px-4 pb-3 pt-1 text-muted-foreground sm:table-cell sm:px-5 sm:py-4">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
