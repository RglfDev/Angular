import { Directive, Input, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appBuscador]',
})
export class Buscador {

  @Input('appBuscadorOf') items: any[] | null | undefined = []; 
  @Input('appBuscadorTexto') texto: string  = ''; 
  @Input('appBuscadorInstructor') instructor: string  = 'None';

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.render();
  }

  private render() {
    this.container.clear();
    
    // Filtrado: buscamos específicamente en la propiedad 'title' del curso
    const itemsFiltrados = (this.items || []).filter(item => 
      (item.title?.toLowerCase().includes(this.texto.toLowerCase())) &&
      (this.instructor === 'None' || (item.instructorName ?? '') === this.instructor)
    );

    itemsFiltrados.forEach((item, index) => {
      // Pasamos el item y el índice para que el 'let i = index' funcione
      this.container.createEmbeddedView(this.template, { 
        $implicit: item, 
        index: index 
      });
    });
  }

}
