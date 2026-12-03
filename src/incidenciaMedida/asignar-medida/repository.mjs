import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_INCIDENCIA } from "../../models/actividad-incidencia.model.mjs";
import { MODELO_MEDIDA, MODELO_MEDIDA_INCIDENCIA } from '../../models/medida-incidencia.model.mjs'

export async function buscarIncidenciaRepository(incidenciaId){
    const {Item} = await MODELO_INCIDENCIA.build(EntityRepository).get(
        {incidenciaId},
        {consistent: true}
    );
    return Item;
}

export async function buscarMedidaRepository(medidaId){
    const {Item} = await MODELO_MEDIDA.build(EntityRepository).get(
        {medidaId},
        {consistent: true}
    );
    return Item;
}

export async function asignarMedidaRepository(incidenciaId, medidaId, estado, observacion){
    const asignacion = {incidenciaId, medidaId, estado, observacion};
    await MODELO_MEDIDA_INCIDENCIA.build(EntityRepository).put(
        asignacion,
        {condition: {attr: 'incidenciaId', exists:false}}
    );
    return asignacion;
}