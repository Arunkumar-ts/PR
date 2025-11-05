import { Badge } from "@components/ui/badge";
import type { SubComponent } from "@viewmodel/payroll/subcomponent.viewmodel";

export function SubComponent({ row, cardWidth }: SubComponent) {
  const {
    totalWorkingDay,
    totalLeaveTaken,
    employeeWorkingDay,
    lopAmount,
    lopCount,
    totalDeduction,
  } = row.original;

  return (
    <div
      className="sticky border-b border-b-gray-200 bg-gray-50 pb-4 pt-3 dark:border-b-dark-500 dark:bg-dark-750 ltr:left-0 rtl:right-0"
      style={{ maxWidth: cardWidth }}
    >
      <div className="grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-3">
        <div>
          <p className="font-medium">Working Days:</p>
          <div className="mt-3 flex max-w-xs flex-wrap gap-2">
            <div className="flex items-center space-x-2">
              <span className="transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">
                Total Working Days:{" "}
              </span>
              <Badge
                key={totalWorkingDay}
                className="capitalize"
                color="primary"
                variant="soft"
              >
                {totalWorkingDay}
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <span className="transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">
                Employee Working Days:{" "}
              </span>
              <Badge
                key={employeeWorkingDay}
                className="capitalize"
                color="primary"
                variant="soft"
              >
                {employeeWorkingDay}
              </Badge>
            </div>
          </div>
        </div>
        <div>
          <p className="font-medium">Leave Days:</p>
          <div className="mt-3 flex max-w-xs flex-col gap-2">
            <div className="flex items-center space-x-2">
              <span className="transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">
                Leave without LOP:{" "}
              </span>
              <Badge
                key={totalLeaveTaken}
                className="capitalize"
                color="primary"
                variant="soft"
              >
                {totalLeaveTaken}
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <span className="transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">
                LOP Days:{" "}
              </span>
              <Badge
                key={lopCount}
                className="capitalize"
                color="primary"
                variant="soft"
              >
                {lopCount}
              </Badge>
            </div>
          </div>
        </div>
        <div>
          <p className="font-medium">Deductions:</p>
          <div className="mt-3 flex max-w-xs flex-col gap-2">
            <div className="flex items-center space-x-2">
              <span className="transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">
                LOP Amount:{" "}
              </span>
              <Badge
                key={lopAmount}
                className="capitalize"
                color="primary"
                variant="soft"
              >
                {lopAmount}
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <span className="transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">
                Total Deduction:{" "}
              </span>
              <Badge
                key={totalDeduction}
                className="capitalize"
                color="primary"
                variant="soft"
              >
                {totalDeduction}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
