import { PhoneIcon, UserIcon, IdentificationIcon } from "@heroicons/react/20/solid";
import { useForm } from "react-hook-form";
import { Button, Input } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { useState } from "react";

type BankInfoProps = {
  setCurrentStep: (step: number) => void;
  isView: boolean;
};
type EmergencyContactFormData = {
  emergencyContactDetails: []
};

type EmployeeFormContextType = {
  state: {
    formData: {
      emergencyContactInfo: EmergencyContactFormData;
    };
  };
  dispatch: (action: any) => void;
};

export function EmergencyContactInfo({ setCurrentStep, isView }: BankInfoProps) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType;
  const [values] = useState({
    personName:"",
    relationship:"",
    contactNumber:"",
    address:""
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
      payload: { emergencyContactInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { emergencyContactInfo: { isDone: true } },
    });
    setCurrentStep(4);
  };
  return (
  <>
 
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("personName")}
            prefix={<UserIcon className="size-5" />}
            label="Person Name"
            error={errors?.personName?.message}
            placeholder="enter person name"
           
          />
          <Input
            {...register("relationship")}
            label="Relationship"
            error={errors?.relationship?.message}
          />
           <Input
          {...register("contactNumber")}
          prefix={<PhoneIcon className="size-5" />}
          label="Contact Number"
          error={errors?.contactNumber?.message}
          placeholder="enter contact number"
        />
         <Input
          {...register("address")}
          prefix={<IdentificationIcon className="size-5" />}
          label="Address"
          error={errors?.address?.message}
          placeholder="enter address"
        />
        </div>
      </div>
       </fieldset>
      <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(2)}>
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