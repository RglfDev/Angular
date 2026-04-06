import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";
import { Course } from "../model/course.model";

//El servicio, la parte mas importante de esta aplicacion:
//  - Gestiona el estado compartido entre los componentes
//  - Gestiona tambien los eventos de búsqueda y filtrado de capacidad, usando subjects para que 
//    los componentes puedan suscribirse a estos cambios y actualizarse en tiempo real.
//  - Tambien gestiona el cusro seleccionado para mostrarlos cuando se selecciona una fila en la tabla.


// Enumeración para definir los modos de operación del formulario (creación y edición)
export enum MODES{
    CREATE,EDIT
}

// Interfaz para definir la estructura de los objetos de actualización de estado, que incluyen el modo actual, el ID del curso seleccionado y el curso seleccionado.
export interface StateUpdate{
    id?: number;
    mode: MODES;
    selectedCourse?: Course;
}

// Servicio inyectable que se proporciona en la raíz de la aplicación, lo que significa que 
// puede ser utilizado por cualquier componente en la aplicación.
@Injectable({
    providedIn: 'root'
})

export class SharedStateService {
    //Variables para almacenar el modo actual, el ID del curso seleccionado y el curso seleccionado.
    private modeValue: MODES = MODES.EDIT;
    private idValue?: number = 0;
    private selectedCourse?: Course;

    // Subjects para gestionar los eventos de búsqueda y filtrado de capacidad. Estos subjects van a permitir que
    // los componentes se suscriban a estos eventos y se actualicen en tiempo real cuando el usuario realice una búsqueda o cambie el filtro de capacidad.
    //El termino asObservable lo he utilizado para poner estos subjects como observables, lo que permite a los componentes suscribirse a ellos sin que puedan emitir
    // valores ellos. Asi se mantiene el control sobre ellos y evita futuros problemas
    private searchSubject = new Subject<string>();
    searchChanges = this.searchSubject.asObservable();

    //Aqui he hecho lo mismo, pero sin usar asObservable, haciendo que el subject sea public y solo de lectura para que los componentes puedan suscribirse a él
    //  pero no emitir valores directamente.
    private capacitySubject = new Subject<number>();
    public readonly capacityChanges: Observable<number> = this.capacitySubject;

    // Constructor del servicio, donde se inicializan los subjects y se configuran las observables para los cambios de estado.
    constructor(){
        this.changes = new Subject<StateUpdate>();
    }

    // Getters para obtener el ID del curso seleccionado y el modo actual, que pueden ser utilizados por los componentes.
    get id(): number | undefined {return this.idValue}
    get mode():MODES {return this.modeValue}

    // Observable para los cambios de estado, que los componentes pueden suscribirse para recibir actualizaciones cuando el estado cambie.
    changes: Observable <StateUpdate>;

    // Método para actualizar el estado compartido, que recibe el nuevo modo, el ID del curso seleccionado y el curso seleccionado,
    //  y emite un nuevo objeto de actualización de estado a través del subject de cambios.
    update(mode:MODES, id?: number, course?: Course){
        this.modeValue = mode;
        this.idValue = id;
        (this.changes as Subject<StateUpdate>).next
            ({mode: this.modeValue, id: this.idValue, selectedCourse: course});

    }

    // Métodos para emitir eventos de búsqueda y filtrado de capacidad, que reciben el nuevo valor de búsqueda o capacidad
    //  y emiten ese valor a través de los subjects correspondientes.
    searchTerm(filter: string) {
    this.searchSubject.next(filter);
    }

    filterCapacity(capacity: number) {
    this.capacitySubject.next(capacity);
    }

}