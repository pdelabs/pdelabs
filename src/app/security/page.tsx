import SecurityRoute, { securityMetadata } from "@/sections/Security/SecurityRoute";

export const metadata = securityMetadata("en");

export default function SecurityPage() {
    return <SecurityRoute locale="en" />;
}
