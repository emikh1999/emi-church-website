import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

type PageLink = { label: string } & (
  { path: string; fragment?: string; href?: never } |
  { href: string; path?: never; fragment?: never }
);

export interface PageImage {
  src: string;
  alt: string;
  poster?: boolean;
}

export interface PageCard {
  title: string;
  text?: string;
  image?: PageImage;
  link?: PageLink;
}

export interface PageSection {
  title: string;
  paragraphs?: string[];
  points?: string[];
  facts?: { label: string; value: string }[];
  cards?: PageCard[];
  links?: PageLink[];
  id?: string;
}

export interface PageContent {
  title: string;
  category: string;
  intro: string;
  image?: PageImage;
  links?: PageLink[];
  sections: PageSection[];
  lang?: 'en';
}

@Component({
  selector: 'emi-content-page',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './content-page.html',
  styleUrl: './content-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentPage {
  private readonly route = inject(ActivatedRoute);
  protected readonly page = toSignal(
    this.route.data.pipe(map(data => data['page'] as PageContent)),
    { requireSync: true },
  );
}
