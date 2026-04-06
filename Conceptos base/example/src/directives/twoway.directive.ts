import { Directive, EventEmitter, HostBinding, HostListener, Input, Output, SimpleChange } from '@angular/core';

@Directive({
  selector: 'input[paModel]',
  exportAs : "paModel"
})
export class PaModel {
  direction:string = "none";

  @Input("paModel")
  modelProperty:string | undefined = "";

  @HostBinding("value")
  fieldValue: string = ""

  ngOnChanges(changes: {[property:string]:SimpleChange}) {

  let change = changes['modelProperty'];
  if(change.currentValue != this.fieldValue){
    this.fieldValue = changes["modelProperty"].currentValue || "";
    this.direction = "Model";
  }
  }


  @Output("paModelChange")
  update = new EventEmitter<string>();

  @HostListener("input", ["$event"])
  updateValue(event:Event) {
    const input = event.target as HTMLInputElement | null;
    const newValue = input?.value ?? '';

    this.fieldValue = newValue;
    this.update.emit(newValue);
    this.direction = 'Element';
  }

}
