import { Navigate } from "react-router";
import { DynamicLayout } from "@components/shared/layouts/DynamicLayout";

const protectedRoutes = {
  id: "protected",
  children: [
    {
      Component: DynamicLayout,
      children: [
        {
          index: true,
          element: <Navigate to="/dashboards" />,
        },
        {
          path: "dashboards",
          children: [
            {
              index: true,
              element: <Navigate to="/dashboards/home" />,
            },
            {
              path: "home",
              lazy: async () => ({
                Component: (await import("@pages/dashboards/home/index"))
                  .default,
              }),
            },
          ],
        },
        {
          path: "master",
          children: [
            {
              index: true,
              element: <Navigate to="/master/holiday" />,
            },
            {
              path: "holiday",
              lazy: async () => ({
                Component: (await import("@pages/holiday/Holiday")).default,
              }),
            },
          ],
        },
        {
          path: "employee",
          children: [
            {
              index: true,
              element: <Navigate to="/employee" />,
            },
            {
              path: "EmployeeList",
              lazy: async () => ({
                Component: (await import("@pages/employee/employeelist"))
                  .default,
              }),
            },
            {
              path: "employee/:id?/:isView?",
              lazy: async () => ({
                Component: (await import("@pages/employee/Employee")).default,
              }),
            },
          ],
        },
        {
          path: "leave",
          children: [
            {
              index: true,
              element: <Navigate to="/leave/leaveentry" />,
            },
            {
              path: "leaveentry",
              lazy: async () => ({
                Component: (await import("@pages/leave")).default,
              }),
            },
            {
              path: "leaveentry/:id",
              lazy: async () => ({
                Component: (await import("@pages/leave")).default,
              }),
            },
            {
              path: "leaveentrylist",
              lazy: async () => ({
                Component: (await import("@pages/leave/LeaveEntryList"))
                  .default,
              }),
            },
          ],
        },
        {
          path: "Payroll",
          children: [
            {
              index: true,
              element: <Navigate to="/payroll/payroll" />,
            },
            {
              path: "payroll",
              lazy: async () => ({
                Component: (await import("@pages/payroll/payroll")).default,
              }),
            },
            {
              path: "viewpayslip/:id?",
              lazy: async () => ({
                Component: (await import("@pages/payroll/ViewPayslip")).default,
              }),
            },
          ],
        },
      ],
    },
    // The app layout supports only the main layout. Avoid using it for other layouts.
  ],
};

export { protectedRoutes };
