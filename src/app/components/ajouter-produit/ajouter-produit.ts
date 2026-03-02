import { Component } from '@angular/core';
import { Produit } from '../../models/produit.model';
import { inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProduitsService } from '../../services/produits';

@Component({
  selector: 'app-ajouter-produit',
  imports: [FormsModule,RouterLink],
  templateUrl: './ajouter-produit.html',
  styleUrl: './ajouter-produit.css',
})
export class AjouterProduit {
    private produitsService = inject(ProduitsService);
  private router = inject(Router);

  nom: string = '';
  prix: number = 0;

  onAjouter(): void {
    if (this.nom && this.prix > 0) {
      const nouveauxProduits = this.produitsService.getProduits();
      const nouvelId = nouveauxProduits.length > 0
        ? Math.max(...nouveauxProduits.map(p => p.id)) + 1
        : 1;

      const nouveauProduit: Produit = {
        id: nouvelId,
        nom: this.nom,
        prix: this.prix,
        disponible: true
      };

      this.produitsService.ajouterProduit(nouveauProduit);
      this.nom = '';
      this.prix = 0;
      this.router.navigate(['/liste']);
    }
  }

}
