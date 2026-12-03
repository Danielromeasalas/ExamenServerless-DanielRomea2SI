import { asignarMedidaService, ReferenciaInexistenteError } from "./service.mjs";

export async function handler (event){
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const {medidaId, estado, observacion} = JSON.parse(event.body);
    try{
        const Incidencia_Medida = await asignarMedidaService(incidenciaId, medidaId, estado, observacion);
        return {statusCode: 201, body: JSON.stringify(Incidencia_Medida)};
    }catch (error){
        if (error instanceof ReferenciaInexistenteError){
            return {statusCode: 409, body: JSON.stringify ({message:
                'La medida correctiva ya esta asignada a esa incidencia'
            })};
        }
        throw error;
    }
}