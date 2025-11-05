import { DocumentDuplicateIcon } from "@heroicons/react/20/solid";

// Local Imports
import { Button } from "@components/ui";
import { useClipboard } from "@hooks/index";
import { ensureString } from "@utils/ensureString";
import { Highlight } from "../Highlight";
import type{ TableCell } from "../../types/Action";

// ----------------------------------------------------------------------



export function CopyableCell<T>({ getValue, table, highlight = false }: TableCell<T>) {
  const val = getValue();
  const { copied, copy } = useClipboard({ timeout: 2000 });
  const query = ensureString(table.getState()?.globalFilter);

  return (
    <div className="flex space-x-1">
      <span>
        {highlight ? <Highlight query={query}>{val}</Highlight> : val}
      </span>

      <Button
        data-tooltip
        data-tooltip-content={copied ? "Copied" : "Copy"}
        onClick={() => copy(val.toString())}
        isIcon
        variant="flat"
        className="size-5 rounded-full opacity-0 group-hover/td:opacity-100"
        aria-label="Copy Button"
      >
        <DocumentDuplicateIcon className="size-3.5" />
      </Button>
    </div>
  );
}