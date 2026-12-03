import { crearIncidenciaRepository, listarIncidenciasRepository } from "./repository.mjs";

export async function crearIncidenciaService(actividadId, descripcion, prioridad, ubicacion){
    const incidenciaId = Date.now();
    const incidencia = {incidenciaId, actividadId, descripcion, prioridad, ubicacion};
    await crearIncidenciaRepository(incidencia);
    return incidencia;
}

export function listarIncidenciasService(){
    return listarIncidenciasRepository();
}