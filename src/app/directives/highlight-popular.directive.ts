import { Directive, ElementRef, Input, OnInit } from '@angular/core';

/**
 * Directive pour surligner les livres populaires (popularity >= 7)
 */
@Directive({
  selector: '[appHighlightPopular]',
  standalone: true
})
export class HighlightPopularDirective implements OnInit {
  @Input('appHighlightPopular') popularity: number = 0;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.popularity >= 7) {
      this.el.nativeElement.classList.add('popular-highlight');
      this.el.nativeElement.style.border = '2px solid #ec4899';
      this.el.nativeElement.style.boxShadow = '0 0 10px rgba(236, 72, 153, 0.3)';
    }
  }
}
