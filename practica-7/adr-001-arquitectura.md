# ADR-001: Estilo de arquitectura para el sistema

- **Estado:** Aceptado
- **Fecha:** 2026-11-30
- **Autor:** Jasson Reyes

## Contexto

Se debe construir una aplicación web con un equipo pequeño (1 a 4 personas), presupuesto limitado y un dominio que aún está en descubrimiento, por lo que los requisitos cambiarán con frecuencia. Se necesita lanzar rápido, mantener bajos los costos de operación y poder evolucionar el sistema sin reescribirlo. La carga esperada es moderada y no hay requisitos extremos de escalado independiente por componente.

## Opciones consideradas

### Opción 1: Monolito modular
Una sola aplicación desplegable, organizada internamente en módulos con fronteras claras.

- **Pros:** despliegue y depuración simples, transacciones locales, bajo costo de infraestructura, refactorizar es barato, curva de aprendizaje baja.
- **Contras:** se escala como una sola unidad; sin disciplina las fronteras entre módulos se erosionan; un fallo grave puede afectar a todo el sistema.

### Opción 2: Microservicios
Servicios pequeños e independientes, cada uno con su propio despliegue y datos.

- **Pros:** escalado y despliegue independientes, aislamiento de fallos, libertad tecnológica por servicio, equipos autónomos.
- **Contras:** alta complejidad operativa (red, observabilidad, orquestación), consistencia eventual, costo de infraestructura elevado, excesivo para un equipo pequeño.

### Opción 3: Serverless
Funciones y servicios administrados por un proveedor cloud, con ejecución bajo demanda.

- **Pros:** pago por uso, escalado automático, sin administrar servidores.
- **Contras:** dependencia del proveedor (vendor lock-in), arranques en frío, depuración y pruebas locales más difíciles, límites de ejecución y costos impredecibles con tráfico alto.

## Decisión

Se adopta un **monolito modular**. Es el estilo que mejor se ajusta al tamaño del equipo, al dominio cambiante y al presupuesto. Los módulos se comunicarán mediante interfaces explícitas, de modo que, si alguno necesita escalar por separado, pueda extraerse después a un servicio.

```mermaid
flowchart TD
    Cliente[Cliente web] --> API[Capa de entrada / API]
    subgraph Monolito[Monolito modular - un solo despliegue]
        API --> Usuarios[Módulo Usuarios]
        API --> Pedidos[Módulo Pedidos]
        API --> Catalogo[Módulo Catálogo]
        Pedidos --> Usuarios
        Pedidos --> Catalogo
    end
    Usuarios --> DB[(Base de datos)]
    Pedidos --> DB
    Catalogo --> DB
```

## Consecuencias

**Positivas**
- Desarrollo y despliegue rápidos con una sola unidad.
- Menor costo operativo y menor complejidad.
- Transacciones simples y consistentes.

**Negativas / riesgos**
- Escalado conjunto de toda la aplicación.
- Requiere disciplina para respetar las fronteras entre módulos.

**Mitigación**
- Reglas de dependencia entre módulos revisadas en code review.
- Revisar este ADR si el equipo o la carga crecen significativamente.
