import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

// An Iconoir icon from its SVG source (icons.ts); the element itself is the icon box (.icon in site.css)
@Component({
  selector: 'app-icon',
  template: '',
  host: { class: 'icon', '[innerHTML]': 'html()', 'aria-hidden': 'true' },
})
export class Icon {
  readonly svg = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);
  // The icons are files of the site, not content, so they may be inserted as they are
  protected readonly html = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.svg()));
}
