import { EntityRepository } from "dynamodb-toolbox";
import { MODELO_INCIDENCIA, MODELO_ACTIVIDAD } from "../../models/actividad-incidencia.model.mjs";

export async function crearIncidenciaRepository(incidencia){
    const {Items = []} = await
    MODELO_INCIDENCIA.build(EntityRepository).scan(
        {consistent:true}
    );
    return Items;
}

export async function listarIncidenciasRepository(){
    const {Items = []} = await
    MODELO_INCIDENCIA.build(EntityRepository).scan({consistent: true});
    return Items;
}