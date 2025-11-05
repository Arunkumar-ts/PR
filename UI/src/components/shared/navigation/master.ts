import PrototypesIcon from '@assets/dualicons/prototypes.svg?react'
import IdIcon from '@assets/nav-icons/id.svg?react'
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from '@constants/app.constant'

const ROOT_MASTERS = '/master';

const path = (root: string, item: string) => `${root}${item}`;

export const master = {
    id: 'masters',
    type: NAV_TYPE_ROOT,
    path: 'master',
    title: 'Master',
    Icon: PrototypesIcon,
    childs: [
        {
            id: 'master.holiday',
            type: NAV_TYPE_ITEM,
            path: path(ROOT_MASTERS, '/holiday'),
            title: 'Holiday',
            Icon: IdIcon
        },
       
    ]
}