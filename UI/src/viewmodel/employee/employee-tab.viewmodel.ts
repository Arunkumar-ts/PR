export  interface EmployeeTabProp{
 setCurrentStep: (step: number) => void;
  isView: boolean;
  employeeId:number
}

export type EmployeeFormContextType<T> = {
  state: {
    formData: T;
  };
  dispatch: (action: any) => void;
};
export  interface BasicInfoFormData {
      employeeCode: string,    
      employeeName: string,
      dateOfJoin: string,
      designationId: number,
      officialEmail: string,
      panNumber: string,
      aadharNumber: string,
      uanNumber: string,
      attendanceCode: string,
      ratingByAdmin: boolean,
      ratingByPerson: boolean,
      isRelieved: boolean,
}

export  interface PersonalInfoFormData {
   personalEmail: string;
   mobileNo: string;
   dateOfBirth: string;
   bloodGroup: string;
   maritalStatus: string;
   partnerName: string;
   fatherName: string;
   residentialAddress: string;
   permanentAddress: string;
   profilePicture: string;
   salary:number
}
