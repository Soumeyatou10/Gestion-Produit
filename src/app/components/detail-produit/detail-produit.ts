import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produit } from '../../models/produit.model';
import { ProduitsService } from '../../services/produits';
import { NgClass, NgIf, NgFor, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detail-produit',
  imports: [NgIf,NgClass,NgFor,RouterLink,DecimalPipe],
  templateUrl: './detail-produit.html',
  styleUrl: './detail-produit.css',
})
export class DetailProduit {
   private produitsService = inject(ProduitsService);
  private route = inject(ActivatedRoute);

  produit: Produit | undefined = undefined;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.produit = this.produitsService.getProduitById(id);
  }

}
