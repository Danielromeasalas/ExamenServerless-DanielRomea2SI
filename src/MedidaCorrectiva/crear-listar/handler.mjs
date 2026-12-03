import { crearMedidaService } from "./service.mjs";

export async function crearHandler(event){
    const {nombre, categoria} = JSON.parse(event.body);
    const medida = await crearMedidaService(nombre, categoria);
    return {statusCode: 201, body: JSON.stringify(medida)}
}