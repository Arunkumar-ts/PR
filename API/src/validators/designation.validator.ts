import z from 'zod'

const designationValidation = z.object({
    designation: z.string().min(1, "Designation is required"),
    isActive: z.coerce.boolean({ required_error: "Active is required" }),
});

export default designationValidation