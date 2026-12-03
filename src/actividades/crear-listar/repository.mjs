import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_ACTIVIDAD } from "../../models/actividad-incidencia.model.mjs";

export async function crearActividadRepository(actividad){
    await MODELO_ACTIVIDAD.build(EntityRepository).put(
        Actividad,
            {condition: {attr: 'clubId', exists: false}}
    );
}

export async function listarActividadesRepository(){
    const {Items = []} = await
    MODELO_ACTIVIDAD.build(EntityRepository).scan({consistent: true});
    return Items;
}