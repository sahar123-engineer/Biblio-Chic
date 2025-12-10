import { Directive, ElementRef, Input, OnInit, HostListener } from '@angular/core';

/**
 * Directive personnalisée pour ajouter une classe au survol
 */
@Directive({
  selector: '[appHoverEffect]',
  standalone: true
})
export class HoverEffectDirective implements OnInit {
  @Input() hoverClass: string = 'hover:shadow-lg hover:scale-105';
  @Input() transitionClass: string = 'transition-all duration-300';

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.el.nativeElement.classList.add(this.transitionClass);
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.classList.add('shadow-lg', 'scale-105');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.classList.remove('shadow-lg', 'scale-105');
  }
}
