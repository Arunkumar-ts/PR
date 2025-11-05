export default interface CreateLeaveTypeRequest{
    leaveTypeName:string
    totalProvided:number
    allowedPerMonth:number
    isActive:boolean
}