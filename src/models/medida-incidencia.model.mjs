import {Table} from 'dynamodb-toolbox/table';
import {Entity} from 'dynamodb-toolbox/entity';
import {item} from 'dynamodb-toolbox/schema/item';
import {number} from 'dynamodb-toolbox/schema/number';
import {string} from 'dynamodb-toolbox/schema/string';
import {db} from '..dynamo.mjs';

export const TABLA_MEDIDAS_CORRECTIVAS = new Table({
    name: process.env.TABLA_MEDIDAS_CORRECTIVAS, documentClient:db,
    partitionKey: {name: 'MEDIDA_ID', type: 'number'}
});

export const TABLA_INCIDENCIA_MEDIDA = new Table({
    name: process.env.TABLA_INCIDENCIA_MEDIDA, documentClient:db,
    partitionKey: {name: 'INCIDENCIA_ID', type: 'number'},
    sortKey: {nombre: 'MEDIDA_ID', type: 'number'},
    indexes: {
        PorMedida: {
            type: 'global',
            partitionKey: {name: 'MEDIDA_ID', type: 'number'},
            sortKey: {name: 'INCIDENCIA_ID', type: 'number'},
        }
    }
});

export const MODELO_MEDIDA = new Entity({
    name: 'Medida',
    table: TABLA_MEDIDAS_CORRECTIVAS,
    entityAttribute: false,
    timestamps: false,
    schema: item ({
        medidaId: number().key().savedAs('MEDIDA_ID'),
        nombre: number().savedAs('NOMBRE'),
        categoria: string().savedAs('CATEGORIA')
    })
})

export const MODELO_MEDIDA_INCIDENCIA = new Entity({
    name: 'Incidencia_Medida',
    table: TABLA_INCIDENCIA_MEDIDA,
    entityAttribute: false,
    timestamps: false,
    schema: item ({
        incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
        medidaId: number().key().savedAs('MEDIDA_ID'),
        estado: string().savedAs('ESTADO'),
        observacion: string().savedAs('OBSERVACION')
    })
})