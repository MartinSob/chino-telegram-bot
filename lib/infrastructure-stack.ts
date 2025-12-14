import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import { Construct } from 'constructs';
import * as path from 'path';

export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Lambda function
    const helloLambda = new lambda.Function(this, 'HelloLambda', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../src/lambda')),
      functionName: 'hello-world-function',
      description: 'A simple Hello World Lambda function',
      timeout: cdk.Duration.seconds(30),
      memorySize: 128,
      environment: {
        NODE_ENV: 'production',
      },
    });

    // API Gateway
    const api = new apigateway.RestApi(this, 'HelloApi', {
      restApiName: 'Hello World API',
      description: 'API Gateway for Hello World Lambda function',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization'],
      },
    });

    // Lambda integration
    const helloIntegration = new apigateway.LambdaIntegration(helloLambda, {
      requestTemplates: { 'application/json': '{ "statusCode": "200" }' },
    });

    // API Gateway resources and methods
    const helloResource = api.root.addResource('hello');
    helloResource.addMethod('GET', helloIntegration);
    helloResource.addMethod('POST', helloIntegration);

    // Add a health check endpoint
    const healthResource = api.root.addResource('health');
    healthResource.addMethod('GET', helloIntegration);

    // Output the API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
      exportName: 'HelloApiUrl',
    });

    // Output the Lambda function name
    new cdk.CfnOutput(this, 'LambdaFunctionName', {
      value: helloLambda.functionName,
      description: 'Lambda function name',
      exportName: 'HelloLambdaFunctionName',
    });
  }
}