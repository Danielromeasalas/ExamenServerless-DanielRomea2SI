import { modificarPropiedadService } from "./repository.mjs";

export async function handler (event){
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const {propiedad} = JSON.parse(event.body);
    const resultado = await modificarPropiedadService(incidenciaId, propiedad);
    return {statusCode: 200, body: JSON.stringify(resultado)}
}