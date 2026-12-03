import { crearActividadRepository, listarActividadesRepository } from "./repository.mjs";

export async function crearActividadService(nombre, plazas, seccion){
    const actividadId = Date.now();
    const actividad = {actividadId, nombre, plazas, seccion};
    await crearActividadRepository(actividad);
    return actividad;
}

export function listarActividadesService(){
    return listarActividadesRepository();
}