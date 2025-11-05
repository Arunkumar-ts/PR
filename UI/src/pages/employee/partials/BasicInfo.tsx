import { UserIcon, EnvelopeIcon, CreditCardIcon, DocumentTextIcon } from "@heroicons/react/20/solid";
import { useForm, Controller } from "react-hook-form";
import { Button, Input, Switch } from "@components/ui/index";
import { useEmployeeFormContext } from "../components/employeeform.context";
import { Combobox, DatePicker } from "@components/ui/form";
import { useState, useEffect } from "react";
import type DesignationViewModel from "@viewmodel/designation/designation.viewmodel";
import type { EmployeeTabProp, BasicInfoFormData, EmployeeFormContextType } from "@viewmodel/employee/employee-tab.viewmodel";
import { GetById } from "../../../services/employee/employee.service";
import { getAll } from "../../../services/designation/designation.service";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);

export function BasicInfo({ setCurrentStep, isView, employeeId }: EmployeeTabProp) {
  const employeeFormCtx = useEmployeeFormContext() as EmployeeFormContextType<{ basicInfo: BasicInfoFormData}>;
  const [designationData, setDesignationData] = useState<DesignationViewModel[]>([]);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors }
  } = useForm({
    resolver: undefined,
    defaultValues: employeeFormCtx.state.formData.basicInfo,
  });
  const onSubmit = (data: BasicInfoFormData) => {
    employeeFormCtx.dispatch({
      type: "SET_FORM_DATA",
      payload: { basicInfo: { ...data } },
    });
    employeeFormCtx.dispatch({
      type: "SET_STEP_STATUS",
      payload: { basicInfo: { isDone: true } },
    });
    setCurrentStep(1);
  };

  const GetDesignation = async ()=>{
    try {
      const designations = await getAll();
      setDesignationData(designations)
    }
    catch(error){
     console.log('Error:',error)
    }
  }
  useEffect(()=>{
   GetDesignation();
  },[])

  useEffect(()=>{

      if (employeeId) {
        GetEmployee(employeeId);
      }

  },[])

  const GetEmployee = async(id: number)=>{
      try {
        const data = await GetById(id);

      if(data){
       setValue("employeeCode", data?.employeeCode ?? "")
       setValue("employeeName", data?.employeeName ?? "")
       setValue("designationId", Number(data?.designation));

       if (data?.dateofJoin) {
         const formatted = dayjs.utc(data.dateofJoin).format("YYYY-MM-DD");
         setValue("dateOfJoin", formatted);
       } 
       else {
         setValue("dateOfJoin", "");
       }

      employeeFormCtx.dispatch({
         type: "SET_FORM_DATA",
         payload: { personalInfo: { ...data } },
      });

      if(isView){
        employeeFormCtx.dispatch({
         type: "SET_STEP_STATUS",
         payload: { 
         basicInfo: { isDone: true },
         personalInfo: { isDone: true },
         bankInfo: {isDone: true},
         educationInfo: {isDone: true},
         emergencyContactInfo: {isDone: true},
         experienceInfo: {isDone: true},
         documentInfo: {isDone: true},
         salaryInfo: {isDone: true}, },
       });
      }

    }
  }
  catch(error){
  console.log('Error:',error)
  }
}
  return (
  <>
  <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
    <fieldset disabled={isView} className="space-y-4">
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            {...register("employeeCode")}
            prefix={<UserIcon className="size-5" />}
            label="Employee Code"
            error={errors?.employeeCode?.message}
          />
          <Input
            {...register("employeeName")}
            prefix={<UserIcon className="size-5" />}
            label="Employee Name"
            error={errors?.employeeName?.message}
            placeholder="enter employee name"
          />
          <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
               Date of Join
              </label>
              <Controller
                control={control}
                name="dateOfJoin"
                render={({ field }) => {
                  let dateValue: Date | undefined;
                  if (field.value) {
                    dateValue = dayjs(field.value).toDate();
                  }
                  return (
                    <DatePicker
                      value={dateValue}
                      onChange={(dateArr: Date[]) => {
                        if (dateArr?.[0]) {
                          const newFormatted = dayjs(dateArr[0]).format("YYYY-MM-DD");
                          field.onChange(newFormatted);
                        } else {
                          field.onChange("");
                        }
                      }}
                      options={{ dateFormat: "d/m/Y", allowInput: true }}
                      placeholder="date of join"
                    />
                  );
                }}
              />
          </div>
          <Controller
            name="designationId"
            control={control}
            render={({ field }) => (
             <Combobox
                data={designationData}
                displayField="designation"
                value={
                    designationData.find(
                      (item) => item.designationId === field.value
                    ) || null
                  }
                onChange={(val: DesignationViewModel | null) => {
                  field.onChange(val?.designationId ?? null);
                }}
                placeholder="Select Designation"
                label="Designation"
                searchFields={["designation"]}
                highlight
              />
            )}
          />
          <Input
          {...register("officialEmail")}
          prefix={<EnvelopeIcon className="size-5" />}
          label="Official Email"
          placeholder="enter official email"
          error={errors?.officialEmail?.message}
          />
          <Input
            {...register("panNumber")}
             prefix={<CreditCardIcon className="size-5" />}
            label="PAN Number"
            error={errors?.panNumber?.message}
          />
          <Input
            {...register("aadharNumber")}
             prefix={<DocumentTextIcon className="size-5" />}
            label="Aadhar Number"
            error={errors?.aadharNumber?.message}
          />
          <Input
            {...register("uanNumber")}
             prefix={<DocumentTextIcon className="size-5" />}
            label="UAN Number"
            error={errors?.uanNumber?.message}
          />
          <Input
             {...register("attendanceCode")}
             label="Attendance Code"
             error={errors?.attendanceCode?.message}
          />

          <Switch {...register("ratingByAdmin")} label="Rating by Admin" classNames={{input:"lg:mt-4",labelText:"lg:mt-4"}}/>
          <Switch {...register("ratingByPerson")}   label="Rating by Person" />
          <Switch {...register("isRelieved")}   label="Is Relieved" />
        </div>
      </div>
    </fieldset>
    <div className="mt-8 flex justify-end space-x-3 ">
        <Button className="min-w-[7rem]">Cancel</Button>
        <Button type="submit" className="min-w-[7rem]" color="primary">
          Next
        </Button>
    </div>
  </form>
  </>
  );
}