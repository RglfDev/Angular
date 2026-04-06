import { Directive, Input, SimpleChange, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrolista]',
})
export class FiltrolistaDirective {


  @Input('appFiltrolistaOf') items: any[] = [];
  @Input('appFiltrolistaTexto') texto: string = '';
  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { }

  ngOnChanges(changes:SimpleChanges):void{
      this.render();
  }

  private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item =>
      item.toString().toLowerCase().includes(this.texto.toLowerCase())
    )

    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    });
  }

}
