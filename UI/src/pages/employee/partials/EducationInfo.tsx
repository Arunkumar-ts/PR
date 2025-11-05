import { AcademicCapIcon, BuildingOffice2Icon, CalendarDateRangeIcon } from "@heroicons/react/20/solid";
import { useForm } from "react-hook-form";
import { Button, Input } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { useState } from "react";

type BankInfoProps = {
  setCurrentStep: (step: number) => void;
  isView: boolean;
};
type EducationFormData = {
  educationDetails: []
};

type EmployeeFormContextType = {
  state: {
    formData: {
      educationaInfo: EducationFormData;
    };
  };
  dispatch: (action: any) => void;
};

export function EducationInfo({ setCurrentStep, isView }: BankInfoProps) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType;
  const [values] = useState({
    qualification:"",
    collegeName:"",
    academicYear:""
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
    setCurrentStep(3);
  };
  return (
  <>
 
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
      <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("qualification")}
            prefix={<AcademicCapIcon className="size-5" />}
            label="Qualification"
            error={errors?.qualification?.message}
            placeholder="enter qualification"
           
          />
          <Input
            {...register("collegeName")}
            prefix={<BuildingOffice2Icon className="size-5" />}
            label="University/College Name"
            error={errors?.collegeName?.message}
            placeholder="enter college name"
          />
           <Input
          {...register("academicYear")}
          prefix={<CalendarDateRangeIcon className="size-5" />}
          label="Academic Year"
          error={errors?.academicYear?.message}
          placeholder="enter academic year"
        />
        </div>
      </div>
       </fieldset>
      <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(1)}>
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