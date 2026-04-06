//Modelo de datos para una orden de reparación

export interface RepairOrder {
    id:number;
    client: string;
    vehicle: string;
    type: string;
    basePrice: number;
    priority: "low" | "medium" | "high";
}
