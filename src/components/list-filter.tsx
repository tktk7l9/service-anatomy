/**
 * Filter box above a long list. Markup only: src/scripts/list-filter.ts hides the items of the
 * list with the given id whose text does not contain every typed word.
 */
export function ListFilter({
  listId,
  label,
  countTemplate,
  emptyMessage,
}: {
  listId: string;
  label: string;
  /** Contains "{count}". */
  countTemplate: string;
  emptyMessage: string;
}) {
  const inputId = `${listId}-filter`;
  return (
    <div
      role="search"
      className="list-filter"
      data-list-filter={listId}
      data-count-template={countTemplate}
      data-empty-message={emptyMessage}
    >
      <label htmlFor={inputId}>{label}</label>
      <input id={inputId} type="search" autoComplete="off" />
      {/* Always present, so screen readers announce the count as it changes. */}
      <p className="list-filter-status" role="status" />
    </div>
  );
}
