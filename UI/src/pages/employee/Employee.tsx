import { useState } from "react";
import clsx from "clsx";
import { Page } from "@components/ui/Page";
import { Card, Button } from "@components/ui";
import { EmployeeFormProvider } from "./components/employeeform.provider";
import { Stepper } from "./components/Stepper";
import { steps } from "./partials/data";
import { useLocation } from "react-router";
import { BackwardIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router";

export function Employee() {
  const { state } = useLocation();
  const id = state?.id;
  const isView = state?.isView;
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [finished, setFinished] = useState(false);
  const ActiveForm = steps[currentStep].component;
  const navigate = useNavigate();

  const stepsNode = (
    <>
      <div className="col-span-12 sm:order-last sm:col-span-4 lg:col-span-3">
        <div className="sticky top-24 sm:mt-3">
          <Stepper
            steps={steps}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
          />
        </div>
      </div>
      <div className="col-span-12 sm:col-span-8 lg:col-span-9">
        <Card className="h-full p-4 sm:p-5">
          <h5 className="text-lg font-medium text-gray-800 dark:text-dark-100">
            {steps[currentStep].label}
          </h5>

          {!finished && (
            <ActiveForm
              employeeId={id}
              isView={isView}
              setCurrentStep={setCurrentStep}
              setFinished={setFinished}
            />
          )}
        </Card>
      </div>
    </>
  );

  return (
    <Page title="Employee">
      <div className="flex flex-nowrap justify-between items-center p-6 gap-4 w-full">
        <h2 className="text-xl font-medium tracking-wide text-gray-800 dark:text-dark-50 whitespace-nowrap">
          Employee
        </h2>
        <div className="flex flex-wrap items-center gap-2 justify-end">
          <Button
            color="primary"
            variant="soft"
            className="border"
            onClick={() => navigate("/employee/EmployeeList")}
          >
            <BackwardIcon className="size-5" />
            <span> Back</span>
          </Button>
        </div>
      </div>
      <div className="transition-content grid w-full grid-rows-[auto_1fr] px-(--margin-x) pb-2">
        <EmployeeFormProvider>
          <div
            className={clsx(
              "grid grid-cols-12 gap-4 sm:gap-5 lg:gap-6",
              !finished && "grid-rows-[auto_1fr] sm:grid-rows-none "
            )}
          >
            {finished ? (
              <div className="col-span-12 place-self-center"></div>
            ) : (
              stepsNode
            )}
          </div>
        </EmployeeFormProvider>
      </div>
    </Page>
  );
}

export default Employee;
