import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";

export enum MODES{
    CREATE,EDIT
}

export interface StateUpdate{
    id?: number;
    mode: MODES;
    selectedAnimal?: any;
}

@Injectable({
    providedIn: 'root'
})

    // Este servicio se utiliza para compartir el estado de la aplicación entre diferentes componentes, 
    // especialmente para manejar la navegación entre modos de creación y edición de especies.
export class SharedStateService {
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;

    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    get id(): number | undefined {return this.idValue}
    get mode():MODES {return this.modeValue}

    changes: Observable <StateUpdate>;

    update(mode:MODES, id?: number, specie?: any){
        this.modeValue = mode;
        this.idValue = id;
        (this.changes as Subject<StateUpdate>).next({mode: this.modeValue, id: this.idValue, selectedAnimal: specie});
    }


}