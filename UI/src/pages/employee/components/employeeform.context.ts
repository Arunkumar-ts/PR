import { createSafeContext } from "@utils/createSafeContext";

export const [EmployeeFormContextProvider, useEmployeeFormContext] = createSafeContext(
    "useKYCFormContext must be used within a KYCFormContextProvider",
);