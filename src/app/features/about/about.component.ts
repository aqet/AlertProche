import { Component, OnInit, OnDestroy, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../core/services/auth.service';
import { PwaInstallService } from '../../core/services/pwa-install.service';
import { InstallModalComponent } from '../../shared/components/install-modal/install-modal.component';
import { PlatformSupportModalComponent } from '../../shared/components/platform-support-modal/platform-support-modal.component';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, InstallModalComponent, PlatformSupportModalComponent, TranslateModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit, OnDestroy {
  isAuth = computed(() => this.auth.isAuthenticated());
  supportModalOpen = signal(false);

  constructor(
    public auth: AuthService,
    public pwa: PwaInstallService,
    private seo: SeoService,
  ) {}

  ngOnInit(): void {
    this.seo.update({
      title:       'Comment fonctionne AlertProche – Signalement citoyen mondial',
      description: 'Découvrez AlertProche : comment signaler une disparition ou un abus, activer le SOS géolocalisé, publier de façon anonyme et rejoindre une communauté citoyenne mondiale.',
      url:         'https://alertproche.com/a-propos',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type':    'WebPage',
          name:       'A propos – AlertProche',
          url:        'https://alertproche.com/a-propos',
          isPartOf:   { '@id': 'https://alertproche.com/#website' },
        },
        {
          '@context': 'https://schema.org',
          '@type':    'FAQPage',
          mainEntity: [
            {
              '@type':          'Question',
              name:             'Comment signaler une disparition ou un abus sur AlertProche ?',
              acceptedAnswer:   { '@type': 'Answer', text: 'Depuis la page d\'accueil, appuyez sur "Publier un signalement". Vous pouvez joindre une photo, enregistrer un message vocal ou remplir le formulaire manuellement. L\'IA analyse et modère le contenu automatiquement.' },
            },
            {
              '@type':          'Question',
              name:             'Le bouton SOS fonctionne-t-il sans connexion ?',
              acceptedAnswer:   { '@type': 'Answer', text: 'Le SOS nécessite une connexion pour envoyer la position GPS en temps réel à vos personnes de confiance. En cas de faible réseau, la dernière position connue est transmise.' },
            },
            {
              '@type':          'Question',
              name:             'Puis-je publier de façon anonyme ?',
              acceptedAnswer:   { '@type': 'Answer', text: 'Oui. Lors de la création d\'un signalement, activez l\'option "Publier anonymement". Votre identité ne sera pas visible des autres utilisateurs.' },
            },
            {
              '@type':          'Question',
              name:             'AlertProche est-il gratuit ?',
              acceptedAnswer:   { '@type': 'Answer', text: 'Oui, AlertProche est entièrement gratuit pour les citoyens. La plateforme est accessible sur navigateur web et en application Android.' },
            },
            {
              '@type':          'Question',
              name:             'Comment ajouter une personne de confiance pour le SOS ?',
              acceptedAnswer:   { '@type': 'Answer', text: 'Dans votre profil, rendez-vous dans la section "Personnes de confiance", recherchez un utilisateur par pseudo et envoyez-lui une invitation. Une fois acceptée, elle recevra vos alertes SOS.' },
            },
          ],
        },
      ],
    });
  }

  ngOnDestroy(): void {
    this.seo.reset();
  }

  openInstallModal(event: Event): void {
    event.preventDefault();
    this.pwa.handleInstallClick();
  }
}
