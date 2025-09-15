# Prueba Técnica – API REST Gateway POS

## Descripción
Implementación de una API REST en Node.js (TypeScript) siguiendo arquitectura limpia/hexagonal y principios SOLID. El proyecto cumple con Clean Code y está preparado para despliegue en AWS usando Docker, ECR y EKS.

---

## Requerimientos

### Endpoints

#### POST `/v1/tokens`
- Header obligatorio: `x-pk` (validar existencia, formato y que sea uno de los PK permitidos).
- Body:
  - `card_number`: 13–16 dígitos, validación con algoritmo Luhn.
  - `cvv`: 3–4 dígitos.
  - `expiration_month`: 1–12.
  - `expiration_year`: año actual hasta +5.
  - `email`: 5–100 caracteres, dominio permitido: gmail.com, hotmail.com, yahoo.es.
- Genera token único, aleatorio, alfanumérico de 16 caracteres.
- Guarda en DynamoDB con TTL de 15 min (no se almacena ni devuelve el CVV).

#### GET `/v1/tokens/:token`
- Valida header `x-pk`.
- Busca token en DynamoDB (si no expiró).
- Devuelve:
  - `card_number` enmascarado (primeros 6 y últimos 4).
  - `expiration_month`, `expiration_year`, `email`.
- 404 si no existe o expiró.

### Auditoría
- Registrar eventos en RDS PostgreSQL (create/read) con: event_type, token, pk, ip, at.

### Infraestructura
- Contenerización con Docker.
- Imagen subida a ECR.
- Despliegue en EKS (Kubernetes):
  - Namespace, ServiceAccount (IRSA para DynamoDB).
  - ConfigMap, Secret, Deployment, Service (NodePort o ClusterIP).
  - (Opcional) Ingress con ALB.
- Uso de DynamoDB TTL nativo.
- Tests unitarios e integración con Jest (cobertura >80%).

---

## Principios de desarrollo
- Clean Code: código legible, mantenible, sin duplicidad, con nombres claros y comentarios solo donde aporten valor.
- SOLID: separación de responsabilidades, inyección de dependencias, interfaces claras, clases cohesivas.
- No almacenar ni loggear el CVV.

---

## Instalación y ejecución local

```bash
pnpm install # o npm install
npm run build
npm run test
npm run start:dev
```

---

## Despliegue en AWS

1. Construir imagen Docker:
   ```bash
   docker build -t gateway-pos-api .
   ```
2. Subir a ECR:
   ```bash
   # Autenticación y push (ajustar a tu repositorio)
   aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account>.dkr.ecr.<region>.amazonaws.com
   docker tag gateway-pos-api:latest <account>.dkr.ecr.<region>.amazonaws.com/gateway-pos-api:latest
   docker push <account>.dkr.ecr.<region>.amazonaws.com/gateway-pos-api:latest
   ```
3. Desplegar en EKS:
   - Aplicar manifiestos de Kubernetes (`kubectl apply -f k8s/`).
   - Configurar IRSA para acceso a DynamoDB.
   - (Opcional) Configurar Ingress y ALB.

---

## Ejemplos curl

### Crear token
```bash
curl -X POST http://localhost:3000/v1/tokens \
  -H "x-pk: <pk>" \
  -H "Content-Type: application/json" \
  -d '{
    "card_number": "4111111111111111",
    "cvv": "123",
    "expiration_month": 12,
    "expiration_year": 2026,
    "email": "usuario@gmail.com"
  }'
```

### Consultar token
```bash
curl -X GET http://localhost:3000/v1/tokens/<token> \
  -H "x-pk: <pk>"
```

---

## Diagrama de arquitectura

![Diagrama de arquitectura](docs/arquitectura.png)

---

## Tests
- Ejecutar tests unitarios e integración:
  ```bash
  npm run test
  ```
- Cobertura recomendada >80%.

---

## Uso con GitHub Copilot
- Seguir los principios SOLID y Clean Code en cada archivo.
- Usar comentarios para explicar decisiones arquitectónicas.
- Mantener la separación de capas (domain, application, infrastructure, interfaces).
- Proveer ejemplos y documentación clara.
- Validar que no se almacene ni loggee el CVV.

---

## Notas
- Usar pnpm o npm.
- Proveer `npm run build` y `npm run test` en package.json.
- Mantener la documentación actualizada.
