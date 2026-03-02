import { Injectable } from '@angular/core';
import { Produit } from '../models/produit.model';

@Injectable({
  providedIn: 'root',
})
export class ProduitsService {

   private produits: Produit[] = [
    { id: 1, nom: "Ordinateur", prix: 450000, disponible: true },
    { id: 2, nom: "Souris", prix: 8000, disponible: true },
    { id: 3, nom: "Clavier", prix: 15000, disponible: false }
  ];

  getProduits(): Produit[] {
    return this.produits;
  }

  getProduitById(id: number): Produit | undefined {
    return this.produits.find(p => p.id === id);
  }

  ajouterProduit(produit: Produit): void {
    this.produits.push(produit);
  }

  supprimerProduit(id: number): void {
    this.produits = this.produits.filter(p => p.id !== id);
  }

}
