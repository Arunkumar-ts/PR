import z from 'zod';

const leaveRequestValidation = z.object({
  employeeID: z.number({ required_error: 'Employee is required' }),
  dateOfLeave: z.preprocess(
    arg => new Date(arg as string),
    z.date({ required_error: 'Leave date is required' })
  ),
  leaveTypeID: z.number({ required_error: 'Leave Type is required' }),
  leaveSubTypeID: z.number({ required_error: 'Leave Sub Type is required' }),
  leaveSessionID: z.number().optional(),
  notes: z.string().optional(),
});

export default leaveRequestValidation;
