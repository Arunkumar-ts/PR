import { ComputerDesktopIcon, BuildingOffice2Icon, EnvelopeIcon,PhoneIcon } from "@heroicons/react/20/solid";
import { useForm } from "react-hook-form";
import { Button, Input } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { useState } from "react";

type BankInfoProps = {
  setCurrentStep: (step: number) => void;
  isView: boolean;
};
type ExperienceFormData = {
  experienceDetails: []
};

type EmployeeFormContextType = {
  state: {
    formData: {
      experienceInfo: ExperienceFormData;
    };
  };
  dispatch: (action: any) => void;
};

export function ExperienceInfo({ setCurrentStep, isView }: BankInfoProps) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType;
  const [values] = useState({
    companyName:"",
    fromDate:"",
    toDate:"",
    designation:"",
    contactNumber:"",
    contactEmail:""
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
      payload: { experienceInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { experienceInfo: { isDone: true } },
    });
    setCurrentStep(5);
  };
  return (
  <>
 
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("companyName")}
            prefix={<BuildingOffice2Icon className="size-5" />}
            label="Company Name"
            error={errors?.companyName?.message}
            placeholder="enter company name"
          />
             <Input
            {...register("designation")}
            prefix={<ComputerDesktopIcon className="size-5" />}
            label="Designation"
            error={errors?.designation?.message}
            placeholder="enter designation"
           
          />
          <Input
            {...register("fromDate")}
            label="From Date"
            error={errors?.fromDate?.message}
          />
           <Input
          {...register("toDate")}
          label="To Date"
          error={errors?.toDate?.message}
        />
          <Input
            {...register("contactNumber")}
            prefix={<PhoneIcon className="size-5" />}
            label="Contact Number"
            error={errors?.contactNumber?.message}
            placeholder="enter contact number"
          />
           <Input
          {...register("contactEmail")}
          prefix={<EnvelopeIcon className="size-5" />}
          label="Contact Email"
          error={errors?.contactEmail?.message}
          placeholder="enter contact email"
        />
        </div>
      </div>
       </fieldset>
      <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(3)}>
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