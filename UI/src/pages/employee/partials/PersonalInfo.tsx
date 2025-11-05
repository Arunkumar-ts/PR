import { UserIcon, EnvelopeIcon, PhoneIcon, CurrencyRupeeIcon } from "@heroicons/react/20/solid";
import { useForm, Controller } from "react-hook-form";
import { Button, Input } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { DatePicker, Textarea, Select } from "@components/ui/form";
import type { EmployeeTabProp, PersonalInfoFormData, EmployeeFormContextType } from "@viewmodel/employee/employee-tab.viewmodel";
import { maritalStatusData } from "./data";
import { useEffect, useState } from "react";

export function PersonalInfo({ setCurrentStep, isView }: EmployeeTabProp) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType<{ personalInfo: PersonalInfoFormData}>;
  const [showPartnerName, setShowPartnerName] = useState<boolean>(false);
  const [showSalary, setShowSalary] = useState<boolean>(false)
  const personalData: PersonalInfoFormData = employeeFormCtx.state.formData.personalInfo
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors }
  } = useForm({
    resolver: undefined,
    defaultValues: employeeFormCtx.state.formData.personalInfo,
  });
  const onSubmit = (data: PersonalInfoFormData) => {
    employeeFormCtx.dispatch({
      type: "SET_FORM_DATA",
      payload: { personalInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { personalInfo: { isDone: true } },
    });
    setCurrentStep(2);
  };
  useEffect(()=>{

    if(isView){
      setShowSalary(true)
    }

  },[])

  function handleMaritalStatusChange(event: React.ChangeEvent<{ value: string }>) {
    setShowPartnerName(event.target.value === 'Married');
  }

  return (
  <>
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
    <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("personalEmail")}
            prefix={<EnvelopeIcon className="size-5" />}
            label="Personal Email"
            error={errors?.personalEmail?.message}
            placeholder="enter personal email"
          />
          <Input
            {...register("mobileNo")}
            prefix={<PhoneIcon className="size-5" />}
            label="Mobile Number"
            error={errors?.mobileNo?.message}
            placeholder="enter mobile number"
          />
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
             Date of Birth
            </label>
            <DatePicker
              {...register("dateOfBirth")}
              value={personalData.dateOfBirth}
              onChange={(date: Date[]) =>
                 setValue("dateOfBirth", date[0] ? date[0].toISOString() : "")
              }
              options={{ dateFormat: "d/m/Y", allowInput: true }}
              placeholder="date Of Birth"
            />
          </div>
          <Input
            {...register("bloodGroup")}
            label="Blood Group"
            error={errors?.bloodGroup?.message}
            placeholder="enter blood group"
          />
         <Input
            {...register("fatherName")}
            prefix={<UserIcon className="size-5" />}
            label="Father Name"
            error={errors?.fatherName?.message}
            placeholder="enter father name"
          />
          <Controller
            name="maritalStatus"
            control={control}
            render={({ field }) => (
            <Select
              label="Marital Status"
              data={maritalStatusData}
              value={field.value}
              onChange={(value) => {
              field.onChange(value);
              handleMaritalStatusChange(value);
              }}
            />
            )}
          />
          {showPartnerName && (
          <Input
            {...register("partnerName")}
            prefix={<UserIcon className="size-5" />}
            label="Partner Name"
            error={errors?.partnerName?.message}
            placeholder="enter partner name"
          />
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Textarea
            rows={4}
            label="Residential Address"
            value={personalData.residentialAddress}
            placeholder="enter residential address"
          />
          <Textarea
             rows={4}
             label="Permanent Address"
             value={personalData.permanentAddress}
             placeholder="enter permanent address"
          />
          <div className="lg:mt-5">
            <Button color="primary" className="lg:mt-2"  onClick={() => setShowSalary((showSalary)=>!showSalary)}>
                {showSalary? 'Hide ': 'Show '} Salary
            </Button>
          </div>
          { showSalary && ( 
          <Input
            {...register("salary")}
            prefix={<CurrencyRupeeIcon className="size-5" />}
            label="Salary"
            error={errors?.salary?.message}
          />
          )}
        </div>
      </div>
    </fieldset>
    <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]" onClick={() => setCurrentStep(0)}>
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