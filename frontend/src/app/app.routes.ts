import { Routes } from '@angular/router';
import { Registration } from './components/registration/registration';
import { Login } from './components/login/login';
import { CreatePoll } from './components/create-poll/create-poll';
import {  PollListComponent } from './components/poll-list/poll-list';
import { Home } from './components/home/home';

export const routes: Routes = [
    {path:'',component:Login, pathMatch:'full'},
    {path:'register', component:Registration },
    {path:'login', component:Login},
    {path:'create-poll',component:CreatePoll},
    {path:'poll-list', component: PollListComponent},
    {path:'home', component:Home}
];
