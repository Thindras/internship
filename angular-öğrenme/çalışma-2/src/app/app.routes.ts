import { Routes } from '@angular/router';
import { Admin } from './components/admin/admin';
import { DataBinding } from './components/data-binding/data-binding';
import { User } from './components/user/user';
import { AttDirective } from './components/att-directive/att-directive';

export const routes: Routes = [
    {
        path: 'admin',
        component: Admin
    },
    {
        path: 'data-binding',
        component: DataBinding
    },
    {
        path: 'user',
        component: User
    },
    {
        path: 'Attribute-dir',
        component: AttDirective
    }
];
