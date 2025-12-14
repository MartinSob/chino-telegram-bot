import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { Logger } from '@aws-lambda-powertools/logger';

const logger = new Logger();

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  logger.info('Lambda function invoked', { event });

  try {
    const { httpMethod, path, queryStringParameters, body } = event;
    
    // Handle different endpoints
    if (path === '/health') {
      return {
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
          message: 'Service is healthy',
          timestamp: new Date().toISOString(),
        }),
      };
    }
    
    if (path === '/hello') {
      let responseMessage = 'Hello, World!';
      
      if (httpMethod === 'POST' && body) {
        try {
          const parsedBody = JSON.parse(body);
          const name = parsedBody.name;
          if (name) {
            responseMessage = `Hello, ${name}!`;
          }
        } catch (error) {
          logger.error('Error parsing request body', { error });
        }
      } else if (httpMethod === 'GET' && queryStringParameters?.name) {
        responseMessage = `Hello, ${queryStringParameters.name}!`;
      }
      
      return {
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
          message: responseMessage,
          method: httpMethod,
          timestamp: new Date().toISOString(),
        }),
      };
    }
    
    // Default response for unknown paths
    return {
      statusCode: 404,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        message: 'Not Found',
        path,
      }),
    };
    
  } catch (error) {
    logger.error('Unexpected error', { error });
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        message: 'Internal Server Error',
        error: error instanceof Error ? error.message : 'Unknown error',
      }),
    };
  }
};