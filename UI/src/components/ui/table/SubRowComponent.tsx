import type { SubRowComponentProps } from "@components/types/subrowcomponentprops"

// ----------------------------------------------------------------------

export function SubRowComponent({ row, cardWidth }: SubRowComponentProps) {
  const { notes } = row.original;

  return (
    <div
      className="sticky border-b border-b-gray-200 bg-gray-50 pb-4 pt-3 dark:border-b-dark-500 dark:bg-dark-750 ltr:left-0 rtl:right-0"
      style={{ maxWidth: cardWidth }}
    >
      <div className="px-4 sm:px-5">
        <p className="font-medium">Reason:</p>
        <p className="mt-2 text-sm text-gray-700 dark:text-dark-100">{notes}</p>
      </div>
    </div>
  );
}