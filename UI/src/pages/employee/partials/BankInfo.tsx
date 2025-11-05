import { UserIcon, BuildingOfficeIcon, CreditCardIcon } from "@heroicons/react/20/solid";
import { useForm } from "react-hook-form";
import { Button, Input } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";

type BankInfoProps = {
  setCurrentStep: (step: number) => void;
  setFinished: (finished: boolean) => void;
  isView: boolean;
};
type BankInfoFormData = {
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  micrCode: string;
};

type EmployeeFormContextType = {
  state: {
    formData: {
      bankInfo: BankInfoFormData;
    };
  };
  dispatch: (action: any) => void;
};

export function BankInfo({ setCurrentStep, isView }: BankInfoProps) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType;

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: undefined,
    defaultValues: employeeFormCtx.state.formData.bankInfo,
  });
  const onSubmit = (data: BankInfoFormData) => {
 
    employeeFormCtx.dispatch({
      type: "SET_FORM_DATA",
      payload: { bankInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { bankInfo: { isDone: true } },
    });
    setCurrentStep(6);
  };
  return (
  <>
 
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("bankName")}
            prefix={<BuildingOfficeIcon className="size-5" />}
            label="Bank Name"
            error={errors?.bankName?.message}
            placeholder="enter bank name"
           
          />
          <Input
            {...register("accountNumber")}
            prefix={<UserIcon className="size-5" />}
            label="Account Number"
            error={errors?.accountNumber?.message}
            placeholder="enter account number"
          />
           <Input
          {...register("ifscCode")}
          prefix={<CreditCardIcon className="size-5" />}
          label="IFSC Code"
          error={errors?.ifscCode?.message}
          placeholder="enter ifsc code"
        />
        <Input
          {...register("micrCode")}
          prefix={<CreditCardIcon className="size-5" />}
          label="MICR Code"
          error={errors?.micrCode?.message}
          placeholder="enter micr code"
        />
        </div>
      </div>
       </fieldset>
      <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(4)}>
          Back
        </Button>
        <Button type="submit" className="min-w-[7rem]" color="primary">
          Next
        </Button>
      </div>
    </form>
    </>
  
  );
}