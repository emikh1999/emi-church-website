import { Routes } from '@angular/router';
import { ContentPage } from './content-page';
import { HomePage } from './home';
import { primaryPages } from './primary-pages';
import { ministryPages } from './ministry-pages';
import { faithPages } from './faith-pages';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'EMI 高雄教會｜性別友善・多元共融' },
  ...Object.entries({ ...primaryPages, ...ministryPages, ...faithPages }).map(([path, page]) => ({
    path,
    component: ContentPage,
    title: `${page.title}｜EMI 教會`,
    data: { page },
  })),
  { path: 'kaohsiung', pathMatch: 'full', redirectTo: '' },
  { path: '**', redirectTo: '' },
];
