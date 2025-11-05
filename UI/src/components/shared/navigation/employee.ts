import PeopleIcon from '@assets/nav-icons/people.svg?react'
import IdIcon from '@assets/nav-icons/id.svg?react'
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from '@constants/app.constant'

const ROOT_MASTERS = '/employee';

const path = (root: string, item: string) => `${root}${item}`;

export const employee = {
    id: 'employees',
    type: NAV_TYPE_ROOT,
    path: 'employee',
    title: 'Employee',
    Icon: PeopleIcon,
    childs: [
        {
            id: 'employee.employeeList',
            type: NAV_TYPE_ITEM,
            path: path(ROOT_MASTERS, '/employeelist'),
            title: 'Employee List',
            Icon: IdIcon
        },

         {
            id: 'employee.employee',
            type: NAV_TYPE_ITEM,
            path: path(ROOT_MASTERS, '/employee'),
            title: 'Employee',
            Icon: IdIcon
        },
       
    ]
}