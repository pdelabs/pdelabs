import { Locale } from "./config";
import { HOME_MESSAGES } from "./home";
import { PAGE_MESSAGES } from "./pages";

/**
 * Shared chrome (buttons, contact, footer) and the merged dictionary.
 * Homepage and /security copy lives in home.ts; /ai, /work and /blog in pages.ts.
 *
 * Conventions inside a string:
 *   **bold**  → wrapped in <Strong> by the <Rich> renderer
 *   \n\n      → a paragraph break (<br/><br/>)
 */
export type Messages = Record<string, any>;

const en: Messages = {
    buttons: { scheduleCall: "Schedule a call now", scheduleCallShort: "Schedule a call" },
    contact: {
        heading1: "We love to take on new challenges,",
        heading2: "tell us yours.",
        whatsapp: "Message us on WhatsApp",
        takeOffline: "Or\nif you prefer taking it offline, write us\nvia email",
        form: {
            fullName: "Full Name",
            namePlaceholder: "Your name",
            email: "Your company email",
            emailPlaceholder: "user@companyemail.com",
            project: "Tell us about your project",
            projectPlaceholder: "What do you want to accomplish?",
            within24: "We will get back to you in less than **24 hs.**",
            send: "Send",
            loading: "Loading",
        },
        toast: {
            sentTitle: "Email sent!",
            sentDesc: "We will get back to you in less than 24hs",
            errorTitle: "There was an error sending email",
        },
    },
    footer: {
        createTogether: "Let's create together,",
        colBrand: "Punta del Este labs",
        colMedia: "Media",
        colInfo: "Info",
        links: {
            home: "Home",
            ai: "AI agents",
            security: "Security audits",
            work: "Work",
            blog: "Blog",
            contact: "Contact",
        },
        tagline: "AI and security, from the beach.",
        rights: "All rights reserved.",
    },
};

const es: Messages = {
    buttons: { scheduleCall: "Agendá una llamada", scheduleCallShort: "Agendá una llamada" },
    contact: {
        heading1: "Nos encanta asumir nuevos desafíos,",
        heading2: "contanos el tuyo.",
        whatsapp: "Escribinos por WhatsApp",
        takeOffline: "O\nsi preferís hacerlo por otro medio, escribinos\npor email",
        form: {
            fullName: "Nombre completo",
            namePlaceholder: "Tu nombre",
            email: "Tu email corporativo",
            emailPlaceholder: "usuario@tuempresa.com",
            project: "Contanos sobre tu proyecto",
            projectPlaceholder: "¿Qué querés lograr?",
            within24: "Te respondemos en menos de **24 hs.**",
            send: "Enviar",
            loading: "Enviando",
        },
        toast: {
            sentTitle: "¡Email enviado!",
            sentDesc: "Te respondemos en menos de 24 hs",
            errorTitle: "Hubo un error al enviar el email",
        },
    },
    footer: {
        createTogether: "Creemos algo juntos,",
        colBrand: "Punta del Este labs",
        colMedia: "Redes",
        colInfo: "Info",
        links: {
            home: "Inicio",
            ai: "Agentes de IA",
            security: "Auditorías de seguridad",
            work: "Proyectos",
            blog: "Blog",
            contact: "Contacto",
        },
        tagline: "IA y seguridad, desde la playa.",
        rights: "Todos los derechos reservados.",
    },
};

const pt: Messages = {
    buttons: { scheduleCall: "Agende uma call", scheduleCallShort: "Agende uma call" },
    contact: {
        heading1: "Adoramos abraçar novos desafios,",
        heading2: "conte o seu pra gente.",
        whatsapp: "Fale com a gente no WhatsApp",
        takeOffline: "Ou\nse preferir de outro jeito, escreva pra gente\npor email",
        form: {
            fullName: "Nome completo",
            namePlaceholder: "Seu nome",
            email: "Seu email corporativo",
            emailPlaceholder: "usuario@suaempresa.com",
            project: "Conte sobre seu projeto",
            projectPlaceholder: "O que você quer alcançar?",
            within24: "Respondemos em menos de **24 h.**",
            send: "Enviar",
            loading: "Enviando",
        },
        toast: {
            sentTitle: "Email enviado!",
            sentDesc: "Respondemos em menos de 24h",
            errorTitle: "Ocorreu um erro ao enviar o email",
        },
    },
    footer: {
        createTogether: "Vamos criar algo juntos,",
        colBrand: "Punta del Este labs",
        colMedia: "Redes",
        colInfo: "Info",
        links: {
            home: "Início",
            ai: "Agentes de IA",
            security: "Auditorias de segurança",
            work: "Projetos",
            blog: "Blog",
            contact: "Contato",
        },
        tagline: "IA e segurança, direto da praia.",
        rights: "Todos os direitos reservados.",
    },
};

export const MESSAGES: Record<Locale, Messages> = {
    en: { ...en, ...HOME_MESSAGES.en, ...PAGE_MESSAGES.en },
    es: { ...es, ...HOME_MESSAGES.es, ...PAGE_MESSAGES.es },
    pt: { ...pt, ...HOME_MESSAGES.pt, ...PAGE_MESSAGES.pt },
};
