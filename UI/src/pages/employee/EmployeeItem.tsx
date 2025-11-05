import {
  EnvelopeIcon,
  PhoneIcon,
  CalendarIcon,
} from "@heroicons/react/20/solid";

// Local Imports
import { Avatar, Button, Card } from "@components/ui";
import { useNavigate } from "react-router";
import { useMemo } from "react";
import type { EmployeeItemViewModal } from "../../viewmodel/employee/employee-item.viewmodal";
import dayjs from "dayjs";
import { Tag } from "@components/ui/tag/index";
// ----------------------------------------------------------------------

export const EmployeeItem = ({
  employeeId,
  employeeName,
  employeeCode,
  avatar,
  designation,
  mobileNo,
  personalEmail,
  dateofJoin,
  isOnline,
  onDelete,
}: EmployeeItemViewModal) => {
  const navigate = useNavigate();
  const displayJoinDate = useMemo(() => {
    return dayjs(dateofJoin).format("DD-MM-YYYY");
  }, [dateofJoin]);

  const onClick = (id: number, isView: boolean) => {
    navigate(`/employee/employee`, { state: { id: id, isView: isView } });
  };

  const onDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    onDelete(employeeId);
  };

  return (
    <Card className="flex flex-col h-full" style={{ cursor: "pointer" }}>
      <div
        className="flex flex-col items-center p-4 text-center sm:p-5"
        onClick={() => onClick(employeeId, true)}
      >
        <Avatar
          size={20}
          name={employeeName}
          src={typeof avatar === "string" ? avatar : undefined}
          initialColor="auto"
          classNames={{
            display: "text-2xl",
          }}
          indicator={isOnline}
        />
        <h3 className="pt-3 text-lg font-medium text-gray-800 dark:text-dark-100">
          {employeeName}
        </h3>
        <p className="text-xs-plus">{designation}</p>
        <div className="mt-3 flex grow flex-wrap items-start gap-2">
          <Tag
            component="button"
            className="rounded-full"
            color="blue"
            variant="soft"
          >
            {employeeCode}
          </Tag>
        </div>
        <div className="my-4 h-px w-full bg-gray-200 dark:bg-dark-500"></div>
        <div className="mx-auto inline-grid grid-cols-1 gap-3">
          <div className="flex min-w-0 items-center space-x-2 ">
            <div className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600 dark:bg-primary-400/10 dark:text-primary-400">
              <PhoneIcon className="size-3.5" />
            </div>
            <p
              className="truncate"
              data-tooltip
              data-tooltip-content="Phone No"
            >
              {mobileNo}
            </p>
          </div>
          <div className="flex min-w-0 items-center space-x-2 ">
            <div className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600 dark:bg-primary-400/10 dark:text-primary-400">
              <EnvelopeIcon className="size-3.5" />
            </div>
            <p className="truncate" data-tooltip data-tooltip-content="Email">
              {personalEmail}
            </p>
          </div>
          <div className="flex min-w-0 items-center space-x-2 ">
            <div className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600 dark:bg-primary-400/10 dark:text-primary-400">
              <CalendarIcon className="size-3.5" />
            </div>
            <p
              className="truncate"
              data-tooltip
              data-tooltip-content="Date of join"
            >
              {displayJoinDate}
            </p>
          </div>
        </div>
      </div>
      <div className="w-full flex divide-x divide-gray-150 border-t border-gray-150 dark:divide-dark-500 dark:border-dark-500 rtl:divide-x-reverse">
        <Button
          variant="flat"
          color="primary"
          className="h-11 w-full rounded-none ltr:rounded-bl-lg rtl:rounded-br-lg"
          onClick={() => onClick(employeeId, false)}
        >
          Edit
        </Button>
        <Button
          variant="flat"
          color="error"
          className="h-11 w-full rounded-none ltr:rounded-br-lg rtl:rounded-bl-lg"
          onClick={onDeleteClick}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
};
