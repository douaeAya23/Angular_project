import { Component, inject, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { PanierService } from '../panier-service';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
})
export class Catalogue {
  panier = inject(PanierService);
  produits = signal<{ id: number; nom: string; prix: number }[]>([
    { id: 1, nom: 'Casque audio', prix: 249 },

    { id: 2, nom: 'Souris sans fil', prix: 89 },

    { id: 3, nom: 'Clavier mécanique', prix: 399 },

    { id: 4, nom: 'Tapis de souris', prix: 49 },
  ]);

  ajouter(produitId: number) {
    const produit = this.produits().find((produit) => produit.id === produitId);

    if (produit) {
      this.panier.ajouter(produit);
    }
  }
}
