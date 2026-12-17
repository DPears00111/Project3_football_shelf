import { AuthPanel } from "@/components/auth-panel";
export const metadata = { title: "Sign in" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) { const { redirect } = await searchParams; return <AuthPanel mode="login" redirectTo={redirect || "/account"} />; }
