import PrototypesIcon from '@assets/dualicons/attendance.svg?react'
import IdIcon from '@assets/nav-icons/id.svg?react'
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from '@constants/app.constant'

const ROOT_MASTERS = '/leave';
const path = (root: string, item: string) => `${root}${item}`;
export const leave = {
    id: 'leave',
    type: NAV_TYPE_ROOT,
    path: 'leave',
    title: 'Leave Information',
    Icon: PrototypesIcon,
    childs: [
        {
            id: 'leave.leaveentry',
            type: NAV_TYPE_ITEM,
            path: path(ROOT_MASTERS, '/leaveentry'),
            title: 'Leave Entry',
            Icon: IdIcon
        },

        {
            id: 'leave.leaveentrylist',
            type: NAV_TYPE_ITEM,
            path: path(ROOT_MASTERS, '/leaveentrylist'),
            title: 'Leave Entry List',
            Icon: IdIcon
        },
       
    ]
}