import { Prisma } from '@prisma/client';

export type LeaveWithType = Prisma.LeaveRequestGetPayload<{
  include: { 
    LeaveType: true,
     LeaveSubType: true,
     Employee:{
      include:{
        designation: {
          select:{
            Designation:true
          }
        }
      }
     },
     Session:true};
}>;