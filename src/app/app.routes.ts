import { Routes } from '@angular/router';
import { ListeProduits } from './components/liste-produits/liste-produits';
import { AjouterProduit } from './components/ajouter-produit/ajouter-produit';
import { DetailProduit } from './components/detail-produit/detail-produit';

export const routes: Routes = [
  { path: '', redirectTo: 'liste', pathMatch: 'full' },
  { path: 'liste', component: ListeProduits},
  { path: 'ajouter', component: AjouterProduit },
  { path: 'detail/:id', component: DetailProduit },
  { path: '**', redirectTo: 'liste' }
];
