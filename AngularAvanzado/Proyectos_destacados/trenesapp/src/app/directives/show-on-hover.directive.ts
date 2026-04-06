import { Directive, TemplateRef, ViewContainerRef, HostListener, ElementRef } from '@angular/core';
 
@Directive({
  selector: '[showOnHover]',
  standalone: true,
})
export class ShowOnHoverDirective {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.display = 'none';
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.display = 'block';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.display = 'none';
  }
}