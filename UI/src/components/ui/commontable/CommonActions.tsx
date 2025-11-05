import { Button } from "@components/ui";
import { EyeIcon, PencilIcon, TrashIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import type { commonActionsViewmodel } from "@viewmodel/common/table-actions.viewmodel";


export function CommonActions<T>({ row, actions }: commonActionsViewmodel<T>) {
  return (
    <div className="flex justify-center space-x-2">
      {actions.view && (
        <Button
          color="primary"
          variant="soft"
          isIcon
          className="size-8 rounded-full"
          onClick={() => actions.view?.(row)}>
          <EyeIcon className="size-4 text-blue-500 stroke-blue-600 stroke-[2.5]" />
        </Button>
      )}
      {actions.edit && (
        <Button
          color="success"
          variant="soft"
          isIcon
          className="size-8 rounded-full"
          onClick={() => actions.edit?.(row)}>
          <PencilIcon className="size-4 text-green-500 stroke-green-500 stroke-[2.5]" />
        </Button>
      )}
      {actions.delete && (
        <Button
          color="error"
          variant="soft"
          isIcon
          className="size-8 rounded-full"
          onClick={() => actions.delete?.(row)}>
          <TrashIcon className="size-4 text-red-500 stroke-red-600 stroke-[2.5]" />
        </Button>
      )}
      {actions.download && (
        <Button
          color="secondary"
          variant="soft"
          isIcon
          className="size-8 rounded-full"
          onClick={() => actions.download?.(row)}>
          <ArrowDownTrayIcon className="size-4 text-secondary-500 stroke-secondary-500 stroke-[2.5]" />
        </Button>
      )}

    </div>
  );
}
