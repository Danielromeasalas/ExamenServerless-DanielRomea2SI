import { buscarIncidenciaRepository, buscarMedidaRepository, asignarMedidaRepository } from "./repository.mjs";

export class ReferenciaInexistenteError extends Error{}

export async function asignarMedidaService(incidenciaId, medidaId, estado, observacion){

    const incidencia = await buscarIncidenciaRepository(incidenciaId);
    const medida = await buscarMedidaRepository(medidaId);
    if (!incidencia || !medida){
        throw new ReferenciaInexistenteError('No existe la incidencia o la medida correctiva')
    }
    return asignarMedidaRepository (incidenciaId, medidaId, estado, observacion)
}