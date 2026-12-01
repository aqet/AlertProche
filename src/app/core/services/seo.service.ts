import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

export interface SeoConfig {
  title: string;
  description: string;
  url?: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: object | object[];
}

const BASE_URL = 'https://alertproche.com';
const DEFAULT_IMAGE = `${BASE_URL}/icons/web-app-manifest-512x512.png`;
const SITE_NAME = 'AlertProche';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private meta     = inject(Meta);
  private title    = inject(Title);
  private document = inject(DOCUMENT);

  /** Applique toutes les balises SEO pour une page. */
  update(config: SeoConfig): void {
    const fullTitle = config.title.includes(SITE_NAME)
      ? config.title
      : `${config.title} – ${SITE_NAME}`;

    const url   = config.url   ?? BASE_URL;
    const image = config.image ?? DEFAULT_IMAGE;
    const type  = config.type  ?? 'website';

    // <title>
    this.title.setTitle(fullTitle);

    // <meta name="description">
    this.meta.updateTag({ name: 'description', content: config.description });

    // <link rel="canonical">
    this.setCanonical(url);

    // Open Graph
    this.meta.updateTag({ property: 'og:title',       content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url',         content: url });
    this.meta.updateTag({ property: 'og:image',       content: image });
    this.meta.updateTag({ property: 'og:type',        content: type });
    this.meta.updateTag({ property: 'og:site_name',   content: SITE_NAME });

    // Twitter Card
    this.meta.updateTag({ name: 'twitter:card',        content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title',       content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image',       content: image });

    // JSON-LD
    if (config.jsonLd) {
      this.setJsonLd(config.jsonLd);
    }
  }

  /** Remet les valeurs par défaut (appelé dans ngOnDestroy des pages dynamiques). */
  reset(): void {
    this.update({
      title:       `${SITE_NAME} – Signalez, Alertez, Agissez ensemble`,
      description: "AlertProche est une plateforme citoyenne mondiale pour signaler des disparitions, abus et urgences. Publiez une alerte, activez le SOS, et mobilisez votre communauté.",
      url:         BASE_URL,
    });
    this.removePageJsonLd();
  }

  // ── Canonical ────────────────────────────────────────────────────────────
  private setCanonical(url: string): void {
    const head = this.document.head;
    let link: HTMLLinkElement | null = head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  // ── JSON-LD dynamique ────────────────────────────────────────────────────
  private setJsonLd(data: object | object[]): void {
    this.removePageJsonLd();
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.id   = 'page-jsonld';
    script.text = JSON.stringify(Array.isArray(data) ? data : [data]);
    this.document.head.appendChild(script);
  }

  private removePageJsonLd(): void {
    const existing = this.document.getElementById('page-jsonld');
    if (existing) existing.remove();
  }
}
