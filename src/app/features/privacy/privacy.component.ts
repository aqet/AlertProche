import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.css']
})
export class PrivacyComponent implements OnInit, OnDestroy {
  lastUpdated = 'Juin 2026';

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title:       'Politique de confidentialite – AlertProche',
      description: 'Consultez la politique de confidentialite d\'AlertProche : donnees collectees, droits des utilisateurs, anonymat et securite des alertes citoyennes.',
      url:         'https://alertproche.com/confidentialite',
    });
  }

  ngOnDestroy(): void {
    this.seo.reset();
  }
}
