import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Aboutus } from './components/aboutus/aboutus';
import { Book } from './components/book/book';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"aboutus",
        component:Aboutus
    },
     {
        path:"book",
        component:Book
    }
];
