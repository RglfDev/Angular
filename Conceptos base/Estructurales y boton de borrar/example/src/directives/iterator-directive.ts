import { Directive, EmbeddedViewRef, Input, IterableChangeRecord, IterableDiffer, IterableDiffers, TemplateRef, ViewContainerRef, ViewRef } from '@angular/core';
 
@Directive({
  selector: '[paForOf]',
})
export class PaIteratorDirective {

  private differ : IterableDiffer<any> | undefined;
  private views: Map<any,PaIteratorContext> = new Map<any,PaIteratorContext>();
 
  constructor(private container: ViewContainerRef, private template: TemplateRef<Object>,
    private differs: IterableDiffers
  ) { }
 
  @Input ('paForOf')
  dataSource : any;


  ngOnInit(){
    this.differ = <IterableDiffer<any>> this.differs.find(this.dataSource).create();
  }

  ngDoCheck(){
    console.log("ngDoCheck Called");
    let changes = this.differ?.diff(this.dataSource);
    
    if(changes != null){
      let arr: IterableChangeRecord<any>[]  = [];
      changes.forEachAddedItem((record) => arr.push(record));
      arr.forEach(addition=>{
        if(addition.currentIndex != null){
          let context = new PaIteratorContext(addition.item, addition.currentIndex, this.dataSource.length);
          context.view = this.container.createEmbeddedView(this.template, context);
          this.views.set(addition.trackById, context);
        }
      })

      let removals = false;
      changes.forEachRemovedItem(removal =>{
        removals = true;
        let context = this.views.get(removal. trackById);
        if(context != null && context.view != null){
          this.container.remove(this.container.indexOf(context.view));
          this.views.delete(removal.trackById);
        }
      })

    }
    // this.updateContent();
  }

  // private updateContent() {
  //   this.container.clear();
  //   for(let i = 0; i < this.dataSource.length; i++) {
  //   this.container.createEmbeddedView(this.template,
  //      new PaIteratorContext(this.dataSource[i], i, this.dataSource.length));
  //   }
  // }
}

class PaIteratorContext {
  index: number = 0;
   odd:boolean = false;
    even:boolean = false;
     first : boolean = false;
      last: boolean = false;
       view!:ViewRef | null;
  constructor(public $implicit: any, public position:number, total:number) {
    this.setData(position,total)
  }

  setData(index: number, total: number) {
    this.index = index;
    this.odd = (index % 2) === 1;
    this.even = !this.odd;
    this.first = index === 0;
    this.last = index === total - 1;
  }
}
 

