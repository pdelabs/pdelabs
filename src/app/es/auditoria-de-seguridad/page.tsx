import SecurityRoute, { securityMetadata } from "@/sections/Security/SecurityRoute";

export const metadata = securityMetadata("es");

export default function AuditoriaDeSeguridadPage() {
    return <SecurityRoute locale="es" />;
}
