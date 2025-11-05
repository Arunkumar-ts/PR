import z from 'zod'

const leavetypeValidation = z.object({
  leaveTypeName: z.string().min(1, "Leave type Name is required"),
  totalProvided: z.preprocess(val => Number(val), z.number().positive("Total provided must be greater than zero")),
  allowedPerMonth: z.preprocess(val => Number(val), z.number().positive("Allowed per month must be greater than zero")),
});

export default leavetypeValidation