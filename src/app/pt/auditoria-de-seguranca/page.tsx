import SecurityRoute, { securityMetadata } from "@/sections/Security/SecurityRoute";

export const metadata = securityMetadata("pt");

export default function AuditoriaDeSegurancaPage() {
    return <SecurityRoute locale="pt" />;
}
