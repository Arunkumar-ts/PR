import * as Yup from 'yup';

export const leaveSchema = Yup.object().shape({
  employeeId: Yup.number().typeError('Please select a valid employee')
  .required('Employee is required'),
  leaveDate: Yup.date().required('Leave date is required'),

  leaveTypeId: Yup.number()
    .transform((val: any) => (isNaN(val) ? undefined : val))
    .typeError('Please select a valid leave type')
    .required('Leave type is required'),

  leaveSubTypeId: Yup.number()
    .transform((val: any) => (isNaN(val) ? undefined : val))
    .typeError('Please select a valid leave subtype')
    .required('Leave subtype is required'),

   sessionId: Yup.number().transform((val: any) => (isNaN(val) ? undefined : val))
   .when("leaveSubTypeId", {
        is: (leaveSubTypeId: number) => leaveSubTypeId === 2,
        then: () => Yup.number().transform((val: any) => (isNaN(val) ? undefined : val))
        .required("Leave session is required"),
        otherwise: (schema: any) => schema,
    }),
  reason: Yup.string().required('Reason is required'),
});
