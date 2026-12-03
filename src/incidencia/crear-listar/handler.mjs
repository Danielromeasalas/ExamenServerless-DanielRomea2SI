import { crearIncidenciaService, listarIncidenciasService } from "./service.mjs";

export async function crearHandler(event){
    const {actividadId, descripcion, prioridad, ubicacion} = JSON.parse(event.body);
    const incidencia = await crearIncidenciaService(actividadId, descripcion, prioridad, ubicacion);
    return {statusCode: 200, body: JSON.stringify(incidencia)};
}

export async function listarHandler(){
    const incidencias = await listarIncidenciasService();
    return {statusCode: 200, body: JSON.stringify(incidencias)};
}