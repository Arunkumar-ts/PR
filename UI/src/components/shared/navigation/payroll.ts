import PrototypesIcon from '@assets/dualicons/payroll.svg?react'
import IdIcon from '@assets/nav-icons/id.svg?react'
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from '@constants/app.constant'

const ROOT_MASTERS = '/payroll';
const path = (root: string, item: string) => `${root}${item}`;
export const payroll = {
    id: 'payroll',
    type: NAV_TYPE_ROOT,
    path: 'payroll',
    title: 'Payroll Information',
    Icon: PrototypesIcon,
    childs: [
        {
            id: 'payroll.payroll',
            type: NAV_TYPE_ITEM,
            path: path(ROOT_MASTERS, '/payroll'),
            title: 'Payroll Information',
            Icon: IdIcon
        },

       
       
    ]
}