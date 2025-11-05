import z from 'zod'

const holidayValidation = z.object({
    holidayName: z.string().nonempty("Holiday name is required"),
    dateOfHoliday: z.date({ required_error: "Holiday date is required" }),
});

export default holidayValidation