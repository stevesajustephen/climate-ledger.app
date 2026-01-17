export interface AwsConfig {
  REGION: string;
  USER_POOL_ID: string;
  CLIENT_ID: string;
  IDENTITY_POOL_ID: string;
  COGNITO_DOMAIN: string;
  REDIRECT_URI: string;
  BUCKET_NAME: string;
  API_BASE_URL: string;
  STAGE: string;
}
export const AWS_CONFIG: AwsConfig = {
  REGION: "eu-north-1",
  USER_POOL_ID: "eu-north-1_gvANccqnL",
  CLIENT_ID: "3q8ppl3tv93gkp4iuqi74sl7o0",
  IDENTITY_POOL_ID: "eu-north-1:6bd38041-14eb-4d7d-97da-918fd8220876",
  COGNITO_DOMAIN:
    "https://climate-ledger-auth-unique.auth.eu-north-1.amazoncognito.com",
  REDIRECT_URI: "http://localhost:5173/",
  BUCKET_NAME: "evidence-bucket-798627561871",
  API_BASE_URL: "https://p5lmub9sy5.execute-api.eu-north-1.amazonaws.com",
  STAGE: "prod",
};
