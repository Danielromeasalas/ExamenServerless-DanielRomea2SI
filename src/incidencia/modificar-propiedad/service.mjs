import { modificarPropiedadRepository } from "./repository.mjs";

export function modificarPropiedadService (incidenciaId, propiedad){
    return modificarPropiedadRepository(incidenciaId, propiedad);
}