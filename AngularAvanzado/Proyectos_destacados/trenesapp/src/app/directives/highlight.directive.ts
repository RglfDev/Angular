import { Directive, ElementRef, HostListener, Input } from '@angular/core';
 
@Directive({
  selector: '[highlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input('highlight') color: string = 'lightblue';
 
  constructor(private el: ElementRef) { }
 
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.color;
  }
 
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}

