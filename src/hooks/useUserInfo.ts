import { useAuth } from "react-oidc-context";

export interface UserInfo {
  role: "partner" | "retailer" | "guest";
  orgId: string | null;
  fullGroupName: string | null;
  email?: string;
}

export const useUserInfo = (): UserInfo => {
  const auth = useAuth();
  const groups = auth.user?.profile["cognito:groups"] as string[] | undefined;

  // Find the first group matching your naming convention
  const activeGroup = groups?.find(
    (g) => g.startsWith("partner-") || g.startsWith("retailer-"),
  );

  if (!activeGroup) {
    return {
      role: "guest",
      orgId: null,
      fullGroupName: null,
      email: auth.user?.profile?.email,
    };
  }

  const [role] = activeGroup.split("-");

  return {
    role: role as "partner" | "retailer",
    orgId: activeGroup,
    fullGroupName: activeGroup,
    email: auth.user?.profile?.email,
  };
};
