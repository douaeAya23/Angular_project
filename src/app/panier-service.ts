import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PanierService {
  articles = signal<{ id: number; nom: string; prix: number }[]>([]);

  nombreArticles = computed(() => this.articles().length);

  totalPrix = computed(() => this.articles().reduce((total, produit) => total + produit.prix, 0));

  ajouter(produit: { id: number; nom: string; prix: number }) {
    this.articles.update((liste) => [...liste, produit]);
  }

  supprimer(produitId: number) {
    this.articles.update((liste) => liste.filter((produit) => produit.id !== produitId));
  }
}
