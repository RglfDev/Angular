import { Directive, Input, input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appMostrarPanel]',
})
export class MostrarPanelDirective {

  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

  private visible : boolean = false;

  @Input()
  set appMostrarPanel(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if(!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
