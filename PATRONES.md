# Patrones utilizados en Gateway POS API

## Patrón de arquitectura

### Clean Architecture (Arquitectura Limpia)

La Clean Architecture separa el sistema en capas independientes, donde el dominio y la lógica de negocio son el núcleo. Las dependencias siempre apuntan hacia el dominio, permitiendo que los detalles de infraestructura (bases de datos, frameworks, APIs externas) puedan cambiar sin afectar el núcleo de negocio.

**Ventajas:**
- Alta mantenibilidad y escalabilidad.
- Facilidad para realizar pruebas unitarias e integración.
- Adaptable a cambios tecnológicos.

#### Diagrama Clean Architecture
```mermaid
graph TD
    ExternalServices[External Services: DB, AWS] --> Infrastructure[Infrastructure / Repositories]
    Infrastructure --> Application[Application / UseCases]
    Application --> Domain[Domain / Entities]
    Interfaces[Interfaces / Controllers] --> Application
```

### Hexagonal Architecture (Arquitectura Hexagonal)

La arquitectura hexagonal (Ports & Adapters) promueve que la aplicación sea independiente de los detalles externos. El núcleo de negocio se comunica con el exterior a través de "puertos" (interfaces) y "adaptadores" (implementaciones concretas).

**Ventajas:**
- Permite cambiar adaptadores (por ejemplo, de DynamoDB a PostgreSQL) sin modificar el núcleo.
- Facilita la integración de tests y simulaciones.

#### Diagrama Hexagonal
```mermaid
graph LR
    Core[Dominio / Núcleo de negocio] -- Puerto --> Adapter1[DynamoDB]
    Core -- Puerto --> Adapter2[RDS PostgreSQL]
    Core -- Puerto --> Adapter3[API HTTP]
    Core -- Puerto --> Adapter4[Tests]
```

---

## Patrones de diseño

### Principios SOLID
- **S**: Single Responsibility Principle (Cada clase tiene una única responsabilidad).
- **O**: Open/Closed Principle (Abierto para extensión, cerrado para modificación).
- **L**: Liskov Substitution Principle (Las subclases pueden sustituir a la clase base).
- **I**: Interface Segregation Principle (Interfaces específicas y pequeñas).
- **D**: Dependency Inversion Principle (Depender de abstracciones, no de implementaciones).

### Inyección de Dependencias
- Se utiliza para desacoplar componentes y facilitar el testeo.
- Los casos de uso y repositorios reciben sus dependencias por constructor o por interfaces.

---

## Ejemplo de estructura de carpetas
```text
src/
  domain/         # Entidades y lógica de negocio
  application/    # Casos de uso
  infrastructure/ # Repositorios, servicios externos
  interfaces/     # Controladores, routers, entrada/salida
```

---

## Beneficios
- Código limpio, mantenible y fácil de extender.
- Facilidad para realizar pruebas unitarias e integración.
- Adaptable a cambios tecnológicos sin afectar el núcleo de negocio.

---

> Para más detalles, revisa la estructura de carpetas y los comentarios en el código fuente.
