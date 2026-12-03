import { crearMedidaRepository, listarMedidasRepository } from "./respository.mjs";

export async function crearMedidaService(nombre, categoria){
    const medidaId = Date.now();
    const medida = {medidaId, nombre, categoria};
    await crearMedidaService(medida);
    return medida;
}

export function listarMedidasService(){
    return listarMedidasRepository();
}