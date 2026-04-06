import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appPanelinfo]',
})
export class PanelinfoDirective {

  private visible = false;
  constructor(private template:TemplateRef<any>,private container:ViewContainerRef) { }

  @Input()
  set appPanelinfo(condition: boolean) {
    if (condition && !this.visible) {
      this.container.createEmbeddedView(this.template);
      this.visible = true;
    } else if (!condition && this.visible) {
      this.container.clear();
      this.visible = false;
    }
  }

}
