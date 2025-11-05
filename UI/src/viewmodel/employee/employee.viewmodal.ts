 export interface EmployeeViewModal {
      uid: number;
      name: string;
      code: string;
      avatar?: ImageData | null;
      isOnline: boolean;
      position: string;
      phone: string;
      email: string;
      dateofjoin: Date;
}