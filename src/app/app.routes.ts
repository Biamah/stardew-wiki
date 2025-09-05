import { Routes } from '@angular/router';
import { HomePage } from './pages/home/components/home-page/home-page';
import { ArticleList } from './pages/articles/components/article-list/article-list';
import { ArticleDetail } from './pages/article/components/article-detail/article-detail';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'articles', component: ArticleList },
  { path: 'article/:id', component: ArticleDetail },
  { path: '**', redirectTo: '' },
];
