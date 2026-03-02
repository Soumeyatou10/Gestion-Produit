import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ProduitsService } from '../../services/produits';
import { Produit } from '../../models/produit.model';
import { RouterLink } from '@angular/router';
import { DecimalPipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-liste-produits',
  imports: [NgFor, NgIf,RouterLink, DecimalPipe],
  templateUrl: './liste-produits.html',
  styleUrl: './liste-produits.css',
})
export class ListeProduits {
  private produitsService = inject(ProduitsService);
  produits: Produit[] = [];

  ngOnInit(): void {
    this.produits = this.produitsService.getProduits();
  }

  onSupprimer(id: number): void {
    this.produitsService.supprimerProduit(id);
    this.produits = this.produitsService.getProduits();
  }

}
