import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";
import { Alien } from "./model/alien.model";


export enum MODES{
    CREATE,EDIT
}


export interface StateUpdate{
    id?: number;
    mode: MODES;
    selectedAlien?: Alien;
}

@Injectable({
    providedIn: 'root'
})

export class SharedStateService {
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;
    private selectedAlien?: Alien;
    private searchSubject = new Subject<string>();
    searchChanges = this.searchSubject.asObservable();

    private capacitySubject = new Subject<number>();
    public readonly capacityChanges: Observable<number> = this.capacitySubject;

    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    get id(): number | undefined {return this.idValue}
    get mode():MODES {return this.modeValue}

    changes: Observable <StateUpdate>;

    update(mode:MODES, id?: number, alien?: Alien){
        this.modeValue = mode;
        this.idValue = id;
        this.selectedAlien = alien;
        (this.changes as Subject<StateUpdate>).next
            ({mode: this.modeValue, id: this.idValue, selectedAlien: this.selectedAlien});

    }

    searchTerm(filter: string) {
    this.searchSubject.next(filter);
    }

    

}