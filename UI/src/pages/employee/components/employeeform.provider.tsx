import { useReducer } from "react";
import { EmployeeFormContextProvider } from "./employeeform.context";

const initialState = {
  formData: {
    basicInfo: {
      employeeCode: "",
      employeeName: "",
      dateOfJoin: "",
      designationId: "",
      officialEmail: "",
      panNumber: "",
      aadharNumber: "",
      uanNumber: "",
      attendanceCode: "",
      ratingByAdmin: false,
      ratingByPerson: false,
      isRelieved: false,
    },
    personalInfo: {
        personalEmail: "",
        mobileNo: "",
        dateOfBirth: "",
        bloodGroup: "",
        maritalStatus: "",
        partnerName: "",
        fatherName: "",
        residentialAddress: "",
        permanentAddress: "",
        profilePicture: "",
        salary:0
    },
     bankInfo:{
      bankName:"",
      accountNumber:"",
      ifscCode:"",
      micrCode:""
    },
    educationInfo:[],
    emergencyContactInfo:[],
    experienceInfo:[],
    documentInfo:[],
    salaryInfo:[]
   
  },
  stepStatus: {
    basicInfo: {
      isDone: false,
    },
    personalInfo: {
      isDone: false,
    },
    bankInfo: {
      isDone: false,
    },
     educationInfo: {
      isDone: false,
    },
    emergencyContactInfo: {
      isDone: false,
    },
    experienceInfo: {
      isDone: false,
    },
     documentInfo: {
      isDone: false,
    },
     salaryInfo: {
      isDone: false,
    },
  },
};

type KYCFormState = typeof initialState;

type SetFormDataAction = {
  type: "SET_FORM_DATA";
  payload: Partial<KYCFormState["formData"]>;
};

type SetStepStatusAction = {
  type: "SET_STEP_STATUS";
  payload: Partial<KYCFormState["stepStatus"]>;
};

type KYCFormAction = SetFormDataAction | SetStepStatusAction;

const reducer = (state: KYCFormState, action: KYCFormAction): KYCFormState => {
  switch (action.type) {
    case "SET_FORM_DATA":
      return {
        ...state,
        formData: {
          ...state.formData,
          ...action.payload,
        },
      };
    case "SET_STEP_STATUS":
      return {
        ...state,
        stepStatus: {
          ...state.stepStatus,
          ...action.payload,
        },
      };
    default:
      return state;
  }
};

interface EmployeeFormProviderProps {
  children: React.ReactNode;
}

export function EmployeeFormProvider({ children }: EmployeeFormProviderProps) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = { state, dispatch };
  return (
    <EmployeeFormContextProvider value={value}>{children}</EmployeeFormContextProvider>
  );
}

