// components/common/ConfirmModal.tsx

import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import type { ConfirmViewModal } from "../../viewmodel/common/confirm.viewmodal.ts";
import type { ConfirmComponentViewModal } from "../../viewmodel/common/confirm-component.viewmodal.ts";
import clsx from "clsx";
import merge from "lodash/merge";
import { useRef } from "react";

import { Button, GhostSpinner } from "@components/ui/index";
import { defaultConfirmMessages } from "../../viewmodel/common/confirmmodalmessage.ts";

// ----------------------------------------------------------------------

export function ConfirmModal(props: ConfirmViewModal) {
  const { show, onClose, onOk, confirmLoading, className, state,messages } =
    props;

  const focusRef = useRef<HTMLButtonElement | null>(null);

  const dialogProps = confirmLoading
    ? {
        onClose: () => {},
        static: true,
      }
    : {
        onClose,
      };

  return (
    <Transition
      appear
      show={show}
      as={Dialog}
      initialFocus={focusRef}
      className="fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-5"
      {...dialogProps}
    >
      <TransitionChild
        as="div"
        enter="ease-out duration-300"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-200"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
        className="absolute inset-0 bg-gray-900/50 transition-opacity dark:bg-black/40"
      />

      <TransitionChild
        as={DialogPanel}
        enter="ease-out duration-300"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-200"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
        className={clsx(
          "scrollbar-sm relative flex w-full max-w-md flex-col overflow-y-auto rounded-lg bg-white px-4 py-6 text-center transition-opacity duration-300 dark:bg-dark-700 sm:px-5",
          className,
        )}
      >
        <Confirm
          {...{
            onOk,
            state,
            messages,
            confirmLoading,
            onClose,
            focusRef,
          }}
        />
      </TransitionChild>
    </Transition>
  );
}

function Confirm({
  onOk,
  state,
  messages,
  confirmLoading,
  onClose,
  focusRef,
}: ConfirmComponentViewModal) {
  const mergedMessages = merge({}, defaultConfirmMessages, messages);
  const Icon = mergedMessages[state].Icon;
  const spinner = <GhostSpinner variant="soft" className="size-4 border-2" />;

  return (
    <>
      {Icon && (
        <Icon
          className={clsx(
            "mx-auto size-24 shrink-0",
            mergedMessages[state].iconClassName,
          )}
        />
      )}
      <div className="mt-4">
        <h3 className="text-xl text-gray-800 dark:text-dark-100">
          {mergedMessages[state].title}
        </h3>
        <p className="mx-auto mt-2 max-w-xs">
          {mergedMessages[state].description}
        </p>

        {state === "success" ? (
          <Button
            onClick={onClose}
            color="success"
            className="mt-12 h-9 min-w-[7rem]"
          >
            {mergedMessages[state].actionText}
          </Button>
        ) : (
          <div className="mt-12 flex justify-center space-x-3 ">
            <Button
              onClick={onClose}
              variant="outlined"
              className="h-9 min-w-[7rem]"
            >
              Cancel
            </Button>

            <Button
              ref={state === "pending" ? focusRef : undefined}
              onClick={onOk}
              color={state === "pending" ? "error" : "primary"}
              className="h-9 min-w-[7rem] space-x-2"
            >
              {confirmLoading && spinner}
              <span>{mergedMessages[state].actionText}</span>
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
