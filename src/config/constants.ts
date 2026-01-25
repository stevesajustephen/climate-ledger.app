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
  AUTHORITY: string;
}

export const AWS_CONFIG: AwsConfig = {
  REGION: import.meta.env.VITE_AWS_REGION,
  USER_POOL_ID: import.meta.env.VITE_USER_POOL_ID,
  CLIENT_ID: import.meta.env.VITE_COGNITO_CLIENT_ID,
  IDENTITY_POOL_ID: import.meta.env.VITE_IDENTITY_POOL_ID,
  COGNITO_DOMAIN: import.meta.env.VITE_COGNITO_DOMAIN,
  REDIRECT_URI: window.location.origin + "/",
  BUCKET_NAME: import.meta.env.VITE_BUCKET_NAME,
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  STAGE: import.meta.env.VITE_STAGE,
  AUTHORITY: import.meta.env.VITE_COGNITO_AUTHORITY,
};
