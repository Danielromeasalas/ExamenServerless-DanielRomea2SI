import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_MEDIDA } from "../../models/medida-incidencia.model.mjs";

export async function crearMedidaRepository(medida){
    await MODELO_MEDIDA.build(EntityRepository).put(
        medida,
        {condition: {attr: 'monitorId', exists:false}}
    );
}

export async function listarMedidasRepository(){
    const {Items = []} = await MODELO_MEDIDA.build(EntityRepository).scan(
        {consistent: true}
    );
    return Items;
}