# AWS CDK Lambda + API Gateway Project

This project creates a serverless API using AWS CDK with:
- **Lambda Function**: A Node.js 18 function with TypeScript
- **API Gateway**: RESTful API with CORS enabled
- **Endpoints**: 
  - `GET /health` - Health check endpoint
  - `GET /hello` - Returns a greeting (supports ?name=John query parameter)
  - `POST /hello` - Returns a greeting (supports JSON body with name field)

## Project Structure

```
├── bin/
│   └── infrastructure.ts       # CDK app entry point
├── lib/
│   └── infrastructure-stack.ts # CDK stack definition
├── src/
│   └── lambda/
│       └── index.ts           # Lambda function code
├── test/
│   ├── lambda.test.ts         # Lambda function tests
│   ├── setup-env.ts           # Test environment setup
│   └── setup-mocks.ts         # AWS SDK mocks
├── cdk.json                   # CDK configuration
├── package.json               # Node.js dependencies
└── tsconfig.json              # TypeScript configuration
```

## Prerequisites

- Node.js 18+ (recommended)
- AWS CLI configured with appropriate credentials
- AWS CDK CLI: `npm install -g aws-cdk`

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Run tests**:
   ```bash
   npm test
   ```

4. **Synthesize CloudFormation template** (verify CDK code):
   ```bash
   npx cdk synth
   ```

5. **Deploy to AWS**:
   ```bash
   npx cdk deploy
   ```

6. **Clean up** (destroy the stack):
   ```bash
   npx cdk destroy
   ```

## API Usage

After deployment, you'll get an API Gateway URL in the output. You can test the endpoints:

### Health Check
```bash
curl https://YOUR_API_ID.execute-api.REGION.amazonaws.com/prod/health
```

### Hello World (GET)
```bash
# Basic greeting
curl https://YOUR_API_ID.execute-api.REGION.amazonaws.com/prod/hello

# Personalized greeting
curl "https://YOUR_API_ID.execute-api.REGION.amazonaws.com/prod/hello?name=John"
```

### Hello World (POST)
```bash
curl -X POST https://YOUR_API_ID.execute-api.REGION.amazonaws.com/prod/hello \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane"}'
```
1. Add the project name to the env file
1. Add the project repository to the /bin/infrastructure.ts file.

## Useful commands

- `npm run build` compile typescript to js
- `npm run watch` watch for changes and compile
- `npm run test` perform the jest unit tests
- `npx cdk deploy` deploy this stack to your default AWS account/region
- `npx cdk diff` compare deployed stack with current state
- `npx cdk synth` emits the synthesized CloudFormation template

## Folder structure

    .
    ├── bin/infrastructure.ts           # Definition of the Stack
    ├── lib
    │   ├── api
    │   │   ├── api-gateway.ts          # Definition of the API Gateway
    │   │   └── routes                  # Definition of each route
    │   ├── lambda
    │   ├── scheduler                   # Definition of triggering events
    │   └── tables                      # Definition of tables
    └── src
        ├── core
        │   ├── constants               # General constants used in many parts of the project
        │   ├── dummy                   # Entity folder
        │   │   ├── __test__
        │   │   ├── services            # Specific services for this entity
        │   │   └── types               # Very specific types for this function that won't be usefull for other
        │   │                             function
        │   ├── external-services       # Requests to external services and other AWS resources
        │   │   └── auth-validate
        │   ├── functions               # Functions that are useful for various lambdas
        │   ├── repositories            # Connections to DBs
        │   └── types                   # General types used in many parts of the project
        └── functions
            ├── auth/auth.lambda.ts     # Lambda authorizer for security of the API
            ├── events                  # Functions triggered by events like SQS or EventBridge
            └── rest                    # Functions triggered by requests
                └── dummy
                    ├── __test__
                    ├── schema
                    └── get.ts

## How to run a lambda locally

To run the project locally you will need to install [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html).
Then, we must build the project and generate the new template. To do this, run the following command:

```bash
npx cdk synth
```

After that, we need to invoke the function that we want using the following command:

```bash
sam local invoke <FunctionName> --no-event -t ./cdk.out/<StackName>.template.json
```

Where first, we need to locate the template file, which is under the `/cdk.out` folder. Inside this template find the function that you want to execute.

> Important: Be sure to find the actual function and not a policy or role or something else. You can make sure of it by checkin that the resource has this type:
>
> ```json
> {
>   ...
>   "Type": "AWS::Lambda::Function"
>   ...
> }
> ```
