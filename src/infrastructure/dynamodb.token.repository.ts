import { TokenRepository } from '../domain/repositories/token.repository';
import { Token } from '../domain/entities/token.entity';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { PutItemCommand, GetItemCommand } from '@aws-sdk/client-dynamodb';
import dotenv from 'dotenv';
dotenv.config();
import { encrypt, decrypt } from '../interfaces/helpers/crypto.helper';

export class DynamoDBTokenRepository implements TokenRepository {
  private readonly client: DynamoDBClient;
  private readonly tableName = 'Tokens';

  constructor() {
    const endpoint = process.env.DYNAMODB_ENDPOINT;
    this.client = new DynamoDBClient(endpoint ? { endpoint, region: 'us-east-1' } : { region: 'us-east-1' });
  }

  async save(token: Token): Promise<void> {
    const params = {
      TableName: this.tableName,
      Item: {
        token: { S: token.token },
        card_number: { S: encrypt(token.card_number) },
        expiration_month: { S: encrypt(token.expiration_month.toString()) },
        expiration_year: { S: encrypt(token.expiration_year.toString()) },
        email: { S: encrypt(token.email) },
        created_at: { N: token.created_at.toString() },
        ttl: { N: ((Date.now() / 1000) + 900).toString() } // 15 min TTL
      }
    };
    try {
      await this.client.send(new PutItemCommand(params));
    } catch (err) {
      console.error('Error DynamoDB save:', err);
      throw err;
    }
  }

  async findByToken(token: string): Promise<Token | null> {
    const params = {
      TableName: this.tableName,
      Key: {
        token: { S: token }
      }
    };
    const result = await this.client.send(new GetItemCommand(params));
    if (!result.Item) return null;
    const now = Math.floor(Date.now() / 1000);
    const ttl = Number(result.Item.ttl?.N);
    if (!ttl || now > ttl) return null;
    return {
      token: result.Item.token.S ?? '',
      card_number: decrypt(result.Item.card_number.S ?? ''),
      expiration_month: Number(decrypt(result.Item.expiration_month.S ?? '')),
      expiration_year: Number(decrypt(result.Item.expiration_year.S ?? '')),
      email: decrypt(result.Item.email.S ?? ''),
      created_at: Number(result.Item.created_at.N)
    };
  }
}
