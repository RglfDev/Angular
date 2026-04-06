export class Alien {
    constructor(
        public id?: number,
        public generales?: {
            nombre?: string;
            planeta?: string;
            edad?: number;
        },
        public tipo?: {
        tipoBiologico?: string;
        fuenteEnergia?: string;
        respiratorio?: string;
    },
    public habilidades?: {
        nombreHabilidad?: string;
        nivel?: number;
        categoria?: string;
    }[],
    public info?: {
        radiacion?: number;
        temperatura?: number;
        gravedad?: string;
    },
    ){}
    
}