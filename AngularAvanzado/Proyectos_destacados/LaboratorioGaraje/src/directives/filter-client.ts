import { Directive, Input, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

// Directiva personalizada para filtrar clientes por nombre y prioridad,
//  mostrando una plantilla alternativa (sin resultados) si no se encuentran resultados.

@Directive({
  selector: '[appFilterClient]',
})
export class FilterClientDirective {

  // Inputs para recibir la lista de clientes, el texto de búsqueda, la prioridad y la plantilla alternativa
  @Input('appFilterClientOf') items: any[] = []; 
  @Input('appFilterClient') text: string = ''; 
  @Input('appFilterClientPriority') priorityText: string = '';
  @Input('appFilterClientElse') elseTemplate?: TemplateRef<any>

  // Constructor para inyectar la plantilla y el contenedor de vistas
  constructor(private template: TemplateRef<any>, private container: ViewContainerRef) { } 

  // Método que se ejecuta cuando cambian los inputs, llamando al método de renderizado
  ngOnChanges(changes: SimpleChanges): void { 
    this.render(); 
  } 

  //Metodo privado para renderizar la vista filtrada o la plantilla alternativa
  private render() { 
    //Primero limpiamos el contenedor de vistas para evitar duplicados y residuales
    this.container.clear(); 
    
    // Filtramos los clientes según el texto de búsqueda y la prioridad, ignorando mayúsculas
    const itemsFiltrados = this.items.filter(item => 
      (!this.text || item.client.toLowerCase().includes(this.text.toLowerCase())) && 
      (!this.priorityText || item.priority.toLowerCase() === this.priorityText.toLowerCase())
    ); 
    
    // Si hay resultados filtrados, renderizamos la plantilla para cada uno, pasando el cliente como contexto
    if (itemsFiltrados.length > 0) {
      itemsFiltrados.forEach(item => {
        this.container.createEmbeddedView(this.template, { $implicit: item });
      });
      // Si no hay resultados, renderizamos la plantilla alternativa (else) si está definida
    } else if (this.elseTemplate) {
      this.container.createEmbeddedView(this.elseTemplate);
    }
  }


}
