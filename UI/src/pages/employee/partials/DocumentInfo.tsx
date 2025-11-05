import { useForm } from "react-hook-form";
import { Button, Input, Switch } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { useState } from "react";

type BankInfoProps = {
  setCurrentStep: (step: number) => void;
  isView: boolean;
};
type DocumentFormData = {
  documentDetails: []
};

type EmployeeFormContextType = {
  state: {
    formData: {
      documentInfo: DocumentFormData;
    };
  };
  dispatch: (action: any) => void;
};

export function DocumentInfo({ setCurrentStep, isView }: BankInfoProps) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType;
  const [values] = useState({
    documentType:"",
    documentFile:null,
    isVerified:false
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
      payload: { documentInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { documentInfo: { isDone: true } },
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
            {...register("documentType")}
            label="Document Type"
            error={errors?.documentType?.message}
          />
          <Input
            {...register("documentFile")}
            label="File"
            error={errors?.documentFile?.message}
          />
          <Switch {...register("isVerified")} label="Is Verified" 
          classNames={{input:"lg:mt-4",labelText:"lg:mt-4"}}/>
        </div>
      </div>
       </fieldset>
      <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(5)}>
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