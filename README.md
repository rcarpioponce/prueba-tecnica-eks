# Gateway POS API

## Diagramas

### Arquitectura del sistema
```mermaid
graph TD
	A[Usuario] -->|HTTP| B[API Gateway POS]
	B --> C[TokensController]
	C --> D[CreateTokenUseCase]
	C --> E[GetTokenUseCase]
	D --> F[DynamoDBTokenRepository]
	E --> F
	F --> G[DynamoDB]
	C --> H[registerAuditEvent]
	H --> I[RDS PostgreSQL]
```

### Infraestructura en AWS
```mermaid
graph LR
	subgraph AWS
		EKS((EKS Cluster))
		ALB((Application Load Balancer))
		POD((Pod: API))
		DDB[(DynamoDB)]
		RDS[(RDS PostgreSQL)]
		VPC((VPC))
		IAM((IAM Role))
		SECRETS((Secrets Manager))
	end
	ALB --> EKS
	EKS --> POD
	POD --> DDB
	POD --> RDS
	POD --> SECRETS
	POD --> IAM
	EKS --> VPC
```

## Descripción
API REST para tokenización de tarjetas, auditoría y consulta, siguiendo Clean Architecture y principios SOLID. Desplegable en AWS (EKS, DynamoDB, RDS PostgreSQL) y preparado para contenerización con Docker.

---

## Tecnologías y versiones utilizadas
| Herramienta         | Versión         |
|---------------------|-----------------|
| Node.js             | >=18.x          |
| TypeScript          | ^5.9.2          |
| Express             | ^5.1.0          |
| Jest                | ^30.1.3         |
| ts-jest             | ^29.4.1         |
| ts-node             | ^10.9.2         |
| @aws-sdk/client-dynamodb | ^3.888.0   |
| pg                  | ^8.16.3         |
| Docker              | >=20.x          |
| AWS EKS/Kubernetes  | >=1.27          |
| CloudFormation      | >=0.2.x         |
| nodemon             | ^3.1.10         |
| supertest           | ^7.1.4          |
| dotenv              | ^17.2.2         |

---

## Endpoints principales

### POST `/v1/tokens`
Crea un token seguro para una tarjeta.
**Componentes involucrados:**
- `validatePkMiddleware`: Valida el header `x-pk`.
- `TokensController.createToken`: Controlador principal.
- `CreateTokenUseCase`: Caso de uso para validación y generación de token.
- `UniqueTokenGenerator`: Genera token único.
- `DynamoDBTokenRepository`: Guarda el token en DynamoDB (campos encriptados).
- `registerAuditEvent`: Registra evento en PostgreSQL.
- **Headers:**
	- `x-pk`: Public Key permitida (obligatorio)
- **Body:**
```json
{
	"card_number": "4111111111111111",
	"cvv": "123",
	"expiration_month": 12,
	"expiration_year": 2026,
	"email": "usuario@gmail.com"
}
```
- **Validaciones:**
	- `card_number`: 13–16 dígitos, algoritmo Luhn
	- `cvv`: 3–4 dígitos
	- `expiration_month`: 1–12
	- `expiration_year`: año actual hasta +5
	- `email`: dominio permitido (gmail.com, hotmail.com, yahoo.es)
- **Respuesta:**
```json
{
	"token": "<token>"
}
```
- **Auditoría:** Evento registrado en PostgreSQL

---

### GET `/v1/tokens/:token`
Consulta los datos de un token (si no expiró).
**Componentes involucrados:**
- `validatePkMiddleware`: Valida el header `x-pk`.
- `TokensController.getToken`: Controlador principal.
- `GetTokenUseCase`: Caso de uso para consulta.
- `DynamoDBTokenRepository`: Recupera y desencripta los datos.
- `maskCardNumber`: Enmascara el número de tarjeta.
- `registerAuditEvent`: Registra evento en PostgreSQL.
- **Headers:**
	- `x-pk`: Public Key permitida (obligatorio)
- **Respuesta:**
```json
{
	"card_number": "411111******1111",
	"expiration_month": 12,
	"expiration_year": 2026,
	"email": "usuario@gmail.com"
}
```
- **Auditoría:** Evento registrado en PostgreSQL
- **404:** Si el token no existe o expiró

---

## Auditoría
- Todos los eventos de creación y consulta se registran en PostgreSQL con: `event_type`, `token`, `pk`, `ip`, `at`.

---

## Instalación y ejecución local
```bash
pnpm install
pnpm build
pnpm test
pnpm dev
```

---

## Explicación de comandos (package.json)

- **pnpm build**: Compila el código TypeScript y genera el build en la carpeta `dist`.
- **pnpm start**: Compila y ejecuta el servidor desde el build generado (`dist/interfaces/server.js`).
- **pnpm dev**: Ejecuta el servidor en modo desarrollo con recarga automática usando `nodemon` y `ts-node`.
- **pnpm test**: Ejecuta los tests con Jest.
- **pnpm test:coverage**: Ejecuta los tests y muestra el reporte de cobertura de código.

---

## Tests
- Ejecutar tests unitarios e integración:
```bash
pnpm test
```
- Cobertura recomendada >80%

---

## Ejemplo de uso con Postman
- Importa la colección con los endpoints y ejemplos.
- Configura variables para host, token y pk.

---

## Notas
- No se almacena ni retorna el CVV.
- Código limpio, modular y profesional.
- Documentación y despliegue automatizados.

## URLs desplegadas en EKS

- API Gateway POS:
  - POST http://44.212.52.32:32000/v1/tokens
  - GET  http://44.212.52.32:32000/v1/tokens/{token}

## Estructura de tablas

### DynamoDB: Tabla `Tokens`

| token (PK) | card_number | expiration_month | expiration_year | email | created_at | ttl |
|------------|-------------|------------------|-----------------|-------|------------|-----|
| string     | string      | number           | number          | string| timestamp  | number |

*PK = Partition Key (clave primaria)*

#### Ejemplo de registro DynamoDB

![Registro DynamoDB](docs/dynamodb-registro.png)

---

### PostgreSQL: Tabla `token_audit`

| id (PK) | event_type | token | pk | ip | at |
|---------|------------|-------|----|----|----|
| serial  | string     | string| string | string | timestamp |

*PK = Primary Key*

#### Ejemplo de registro PostgreSQL

![Registro PostgreSQL](docs/postgres-registro.png)