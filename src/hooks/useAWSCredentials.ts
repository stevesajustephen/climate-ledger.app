import { useState, useEffect } from "react";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-providers";
import type { AWSCredentials } from "../types/aws";
import { AWS_CONFIG } from "../config/constants";

export const useAWSCredentials = (idToken: string | undefined) => {
  const [credentials, setCredentials] = useState<AWSCredentials | null>(null);

  useEffect(() => {
    if (!idToken) return;

    const fetchCreds = async () => {
      try {
        const provider = fromCognitoIdentityPool({
          clientConfig: { region: AWS_CONFIG.REGION },
          identityPoolId: AWS_CONFIG.IDENTITY_POOL_ID,
          logins: {
            [`cognito-idp.${AWS_CONFIG.REGION}.amazonaws.com/${AWS_CONFIG.USER_POOL_ID}`]:
              idToken,
          },
        });
        const creds = await provider();
        setCredentials(creds as AWSCredentials);
      } catch (err) {
        console.error("Failed to fetch AWS credentials", err);
      }
    };

    fetchCreds();
  }, [idToken]);

  return credentials;
};
