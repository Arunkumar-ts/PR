import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Fragment } from "react";
import { Button } from "@components/ui";
import { Table } from "@components/ui/table/Table";
import { THead, TBody, Th, Tr, Td } from "@components/types/tabletags";
import type { EmployeeErrorViewModel } from "@viewmodel/employee/employee.error.viewmodel";

const cols = ["Message","Employee Name", "Email", "Mobile No", "Designation"];

export function ErrorModal({ data, isopen, onClose  }: EmployeeErrorViewModel) {
  return (
    <>
      <Transition appear show={isopen} as={Fragment}>
        <Dialog
          as="div"
          
          className="min-w-lg fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-5"
          onClose={onClose}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity dark:bg-black/30" />
          </TransitionChild>

          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <DialogPanel className="relative flex w-full max-w-screen-lg h-[80vh] origin-top flex-col overflow-hidden rounded-lg bg-white transition-all duration-300 dark:bg-dark-700">
              <div className="flex items-center justify-between rounded-t-lg bg-gray-200 px-4 py-3 dark:bg-dark-800 sm:px-5">
                <DialogTitle
                  as="h3"
                  className="text-base font-medium text-gray-800 dark:text-dark-100"
                >
                 Invalid Data
                </DialogTitle>
                <Button
                  onClick={onClose}
                  variant="flat"
                  isIcon
                  className="size-7 rounded-full ltr:-mr-1.5 rtl:-ml-1.5"
                >
                  <XMarkIcon className="size-4.5" />
                </Button>
              </div>
 <div className="min-w-full overflow-x-auto">
      <Table className="w-full text-left rtl:text-right">
        <THead>
          <Tr className="border-y border-transparent border-b-gray-200 dark:border-b-dark-500">
            {cols.map((title, index) => (
              <Th
                key={index}
                className="font-semibold uppercase text-gray-800 dark:text-dark-100"
              >
                {title}
              </Th>
            ))}
          </Tr>
        </THead>
        <TBody>
          {data.map((tr) => (
            <Tr
              key={tr.uid}
              className="border-y border-transparent border-b-gray-200 dark:border-b-dark-500"
            >
              <Td>{tr.message}</Td>
              <Td>{tr.employeeName}</Td>
              <Td>{tr.personalEmail}</Td>
              <Td>{tr.mobileNo}</Td>
              <Td>{tr.designation}</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </div>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  );
}
