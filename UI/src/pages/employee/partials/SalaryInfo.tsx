import { CurrencyRupeeIcon } from "@heroicons/react/20/solid";
import { useForm } from "react-hook-form";
import { Button, Input, Switch } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { useState } from "react";

type BankInfoProps = {
  setCurrentStep: (step: number) => void;
  isView: boolean;
};
type SalaryFormData = {
  salaryDetails: []
};

type EmployeeFormContextType = {
  state: {
    formData: {
      salaryInfo: SalaryFormData;
    };
  };
  dispatch: (action: any) => void;
};

export function SalaryInfo({ setCurrentStep, isView }: BankInfoProps) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType;
  const [values,setValues]=useState({
    salaryAmount:"",
    professionalTax:"",
    revisionDate:"",
    description:"",
    pfEligible:false,
    esiEligible:false,
    esiAmount:"",
    tdsEligible:false,
    tdsAmount:"",
    isUpdateDesignation:false,
    designation:""
  });
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: undefined,
    defaultValues: values,
  });
  const onSubmit = (data:any) => {
    employeeFormCtx.dispatch({
      type: "SET_FORM_DATA",
      payload: { educationaInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { educationInfo: { isDone: true } },
    });
    setCurrentStep(7);
  };
  return (
  <>
 
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("salaryAmount")}
            prefix={<CurrencyRupeeIcon className="size-5" />}
            label="Salary Amount"
            error={errors?.salaryAmount?.message}
          />
         
            <Input
            {...register("revisionDate")}
            label="Revision Date"
            error={errors?.revisionDate?.message}
          />
        </div>
         <Input
            {...register("description")}
            label="Description"
            error={errors?.description?.message}
          />
          <div className="grid gap-4 sm:grid-cols-2">
          <Switch
                {...register("pfEligible")}
                checked={values.pfEligible}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setValues((prev) => ({ ...prev, pfEligible: event.target.checked }))
                }
                label="PF Eligible"
                classNames={{ input: "lg:mt-4", labelText: "lg:mt-4" }}
            />
            {values.pfEligible ? (
                <Input
                    {...register("professionalTax")}
                    prefix={<CurrencyRupeeIcon className="size-5" />}
                    label="Professional Tax"
                    error={errors?.professionalTax?.message}
                />
            ) : null}
          
           </div>
            <div className="grid gap-4 sm:grid-cols-2">
          <Switch
                {...register("esiEligible")}
                checked={values.esiEligible}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setValues((prev) => ({ ...prev, esiEligible: event.target.checked }))
                }
                label="ESI Eligible"
                classNames={{ input: "lg:mt-4", labelText: "lg:mt-4" }}
            />
            {values.esiEligible ? (
                <Input
                    {...register("esiAmount")}
                    prefix={<CurrencyRupeeIcon className="size-5" />}
                    label="ESI Amount"
                    error={errors?.esiAmount?.message}
                />
            ) : null}
          
           </div>
            <div className="grid gap-4 sm:grid-cols-2">
          <Switch
                {...register("tdsEligible")}
                checked={values.tdsEligible}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setValues((prev) => ({ ...prev, tdsEligible: event.target.checked }))
                }
                label="TDS Eligible"
                classNames={{ input: "lg:mt-4", labelText: "lg:mt-4" }}
            />
            {values.tdsEligible ? (
                <Input
                    {...register("tdsAmount")}
                    prefix={<CurrencyRupeeIcon className="size-5" />}
                    label="TDS Amount"
                    error={errors?.tdsAmount?.message}
                />
            ) : null}
          
           </div>
      </div>
       </fieldset>
      <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(6)}>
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