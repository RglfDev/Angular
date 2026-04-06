import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appFiltrarLista]',
})
export class FiltrarListaDirective implements OnChanges {


@Input('appFiltrarListaOf') items: any[] = [];
@Input('appFiltrarListaTexto') texto: string = '';

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }


  ngOnChanges(changes:SimpleChanges): void {
    this.render();
  }


  private render(){
    this.container.clear();
    const itemsFiltrados = this.items.filter(item => item.toString().toLowerCase().includes(this.texto.toLowerCase()));

    itemsFiltrados.forEach(item => {
      this.container.createEmbeddedView(this.template, { $implicit: item });
    }
    )
  }





}
