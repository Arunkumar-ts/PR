import { BasicInfo } from "./BasicInfo";
import { PersonalInfo } from "./PersonalInfo";
import { EducationInfo } from "./EducationInfo";
import { EmergencyContactInfo } from "./EmergencyContact";
import { ExperienceInfo } from "./ExperienceInfo";
import { BankInfo } from "./BankInfo";
import { DocumentInfo } from "./DocumentInfo";
import { SalaryInfo } from "./SalaryInfo";

export const steps = [
  {
    key: "basicInfo",
    component: BasicInfo,
    label: "Basic Information",
  },
  {
    key: "personalInfo",
    component: PersonalInfo,
    label: "Personal Information",
  },
   {
    key: "educationInfo",
    component: EducationInfo,
    label: "Educational Information",
  },
   {
    key: "emergencyContactInfo",
    component: EmergencyContactInfo,
    label: "Emergency Contact Information",
  },
  {
    key: "experienceInfo",
    component: ExperienceInfo,
    label: "Experience Information",
  },
   {
    key: "bankInfo",
    component: BankInfo,
    label: "Bank Information",
  },
  {
    key: "documentInfo",
    component: DocumentInfo,
    label: "Document Information",
  },
  {
    key: "salaryInfo",
    component: SalaryInfo,
    label: "Salary Information",
  },
];

export const maritalStatusData = [
  {
      id: 0,
      name: "select",
      label: "---Select---",
      value: "",
    },
  {
    id: 1,
    name: "Married",
    label: "Married",
    value:"Married"
  },
  {
    id: 2,
    name: "Unmarried",
    label: "Unmarried",
    value:"Unmarried"
  }
]