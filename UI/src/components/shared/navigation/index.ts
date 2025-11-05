import { dashboards } from "./dashboards";
import {master} from './master'
import { leave } from './leave'
import { employee } from "./employee";
import { payroll } from "./payroll";
export const navigation = [
    dashboards,
    master,
    leave,
    employee,
    payroll
];

export { baseNavigation } from './baseNavigation'
