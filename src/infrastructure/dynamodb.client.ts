import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { fromIni } from "@aws-sdk/credential-provider-ini";


const client = new DynamoDBClient({
  region: process.env.AWS_REGION,
  credentials: fromIni({ profile: "retoeks-meaws" }),
  endpoint: process.env.DYNAMODB_ENDPOINT, // opcional, solo para desarrollo/local
});

export default client;
