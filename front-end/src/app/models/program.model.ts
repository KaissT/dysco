import { Disorder } from "./disorder.model";
import { Movement } from "./movement.model";

export interface Program{
    id:number;
    ownerChildId?: number;
    name:string;
    targets:Disorder[];
    image:string;
    defaultTime:number;
    movements?: Movement[];
}