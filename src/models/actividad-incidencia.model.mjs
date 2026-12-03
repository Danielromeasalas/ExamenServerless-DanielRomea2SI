import {Table} from 'dynamodb-toolbox/table';
import {Entity} from 'dynamodb-toolbox/entity';
import {item} from 'dynamodb-toolbox/schema/item';
import {number} from 'dynamodb-toolbox/schema/number';
import {string} from 'dynamodb-toolbox/schema/string';
import {db} from '..dynamo.mjs';


export const TABLA_ACTIVIDADES = new Table({
    name: process.env.TABLA_ACTIVIDADES, documentClient:db,
    partitionKey: {name: 'ACTIVIDAD_ID', type: 'number'}
});

export const TABLA_INCIDENCIAS = new Table({
    name: process.env.TABLA_INCIDENCIAS, documentClient:db,
    partitionKey: {name: 'INCIDENCIA_ID', type: 'number'},
    indexes: {
        PorActividad: {
            type: 'global',
            partitionKey: {name: 'ACTIVIDAD_ID', type: 'number'},
            sortKey: {name: 'INCIDENCIA_ID', type: 'number'},
        }
    }
});

export const MODELO_ACTIVIDAD = new Entity ({
    name: 'Actividad', table: TABLA_ACTIVIDADES,
    entityAttribute: false, timestamps: false,
    schema: item ({
        actividadId: number().key().savedAs('ACTIVIDAD_ID'),
        nombre: string().savedAs('NOMBRE'),
        plazas: number().savedAs('PLAZAS'),
        seccion: string().savedAs('SECCION')
    })
});

export const MODELO_INCIDENCIA = new Entity ({
    name: 'Incidencia', table: TABLA_INCIDENCIAS,
    entityAttribute: false, timestamps: false,
    schema: item ({
        incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
        actividadId: number().savedAs('ACTIVIDAD_ID'),
        descripcion: string().savedAs('DESCRIPCION'),
        prioridad: string().savedAs('PRIORIDAD'),
        ubicacion: string().savedAs('UBICACION')
    })
});