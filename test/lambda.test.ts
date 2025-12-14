import { handler } from '../src/lambda/index';
import { APIGatewayProxyEvent } from 'aws-lambda';

// Mock event factory
const createMockEvent = (
  path: string,
  httpMethod: string = 'GET',
  body?: string,
  queryStringParameters?: Record<string, string>
): APIGatewayProxyEvent => ({
  body: body || null,
  headers: {},
  multiValueHeaders: {},
  httpMethod,
  isBase64Encoded: false,
  path,
  pathParameters: null,
  queryStringParameters: queryStringParameters || null,
  multiValueQueryStringParameters: null,
  stageVariables: null,
  requestContext: {
    accountId: '123456789012',
    apiId: 'test-api',
    authorizer: undefined,
    protocol: 'HTTP/1.1',
    httpMethod,
    path,
    stage: 'test',
    requestId: 'test-request-id',
    requestTime: '09/Apr/1998:12:34:56 +0000',
    requestTimeEpoch: 892742096,
    resourceId: 'test-resource',
    resourcePath: path,
    identity: {
      accessKey: null,
      accountId: null,
      apiKey: null,
      apiKeyId: null,
      caller: null,
      cognitoAuthenticationProvider: null,
      cognitoAuthenticationType: null,
      cognitoIdentityId: null,
      cognitoIdentityPoolId: null,
      principalOrgId: null,
      sourceIp: '127.0.0.1',
      user: null,
      userAgent: 'Custom User Agent String',
      userArn: null,
      clientCert: null,
    },
  },
  resource: path,
});

describe('Lambda Handler', () => {
  test('should return health check response', async () => {
    const event = createMockEvent('/health');
    const result = await handler(event);

    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toMatchObject({
      message: 'Service is healthy',
    });
  });

  test('should return hello world message', async () => {
    const event = createMockEvent('/hello');
    const result = await handler(event);

    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toMatchObject({
      message: 'Hello, World!',
      method: 'GET',
    });
  });

  test('should return personalized greeting with query parameter', async () => {
    const event = createMockEvent('/hello', 'GET', undefined, { name: 'John' });
    const result = await handler(event);

    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toMatchObject({
      message: 'Hello, John!',
      method: 'GET',
    });
  });

  test('should return personalized greeting with POST body', async () => {
    const event = createMockEvent('/hello', 'POST', JSON.stringify({ name: 'Jane' }));
    const result = await handler(event);

    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toMatchObject({
      message: 'Hello, Jane!',
      method: 'POST',
    });
  });

  test('should return 404 for unknown path', async () => {
    const event = createMockEvent('/unknown');
    const result = await handler(event);

    expect(result.statusCode).toBe(404);
    expect(JSON.parse(result.body)).toMatchObject({
      message: 'Not Found',
      path: '/unknown',
    });
  });
});