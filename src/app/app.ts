import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AjouterProduit } from './components/ajouter-produit/ajouter-produit';
import { ListeProduits } from './components/liste-produits/liste-produits';
import { DetailProduit } from './components/detail-produit/detail-produit';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AjouterProduit,ListeProduits,DetailProduit],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion-produit');
}
