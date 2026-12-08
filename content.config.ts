import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const slots = ['intro', 'project-a', 'project-b', 'project-c', 'social', 'profile', 'about', 'portfolio', 'status', 'stack', 'theme', 'language', 'contact'] as const
const cardTypes = ['intro', 'project', 'social', 'profile', 'about', 'portfolio', 'status', 'stack', 'theme', 'language', 'contact'] as const

// Labels and descriptions are shown by Nuxt Studio in the editing forms. They are in Italian because Studio has no per-locale labels.
export default defineContentConfig({
    collections: {
        site: defineCollection({
            type: 'data',
            source: 'site.yml',
            schema: z.object({
                lang: z.string().default('en').editor({ label: 'Lingua predefinita', description: 'Codice di un file in content/lang (en, it…). Mostrata ai visitatori che non hanno ancora scelto una lingua.' }),
                theme: z.object({
                    default: z.enum(['dark', 'light']).default('dark').editor({ label: 'Tema predefinito', description: 'Il visitatore può cambiarlo solo se la griglia ha un blocco "theme".' }),
                }).editor({ label: 'Tema' }),
                profile: z.object({
                    name: z.string().editor({ label: 'Nome e cognome', description: 'Il nome viene usato nel saluto della card introduttiva.' }),
                    email: z.string().editor({ label: 'Email', description: 'Copiata dal pulsante nella card contatti.' }),
                    locationUrl: z.string().optional().editor({ label: 'Link della mappa', description: 'Aperto al clic sulla card disponibilità, per esempio un link di Google Maps. Lascia vuoto per rendere la card non cliccabile.' }),
                    mapImageLight: z.string().optional().editor({ input: 'media', label: 'Immagine mappa (tema chiaro)', description: 'Sfondo della card disponibilità.' }),
                    mapImageDark: z.string().optional().editor({ input: 'media', label: 'Immagine mappa (tema scuro)', description: 'Sfondo della card disponibilità.' }),
                    avatarImage: z.string().optional().editor({ input: 'media', label: 'Avatar', description: 'Piccola immagine rotonda accanto al saluto.' }),
                    profileImage: z.string().optional().editor({ input: 'media', label: 'Foto profilo', description: 'Foto grande nella card profilo.' }),
                }).editor({ label: 'Profilo', description: 'Dati che non cambiano con la lingua. I testi sono nei file delle lingue.' }),
                portfolio: z.object({
                    url: z.string().editor({ label: 'Link del portfolio', description: 'Aperto dalla card portfolio.' }),
                }).editor({ label: 'Card portfolio' }),
                socials: z.array(z.object({
                    label: z.string().editor({ label: 'Nome', description: 'Testo del link, per esempio GitHub.' }),
                    url: z.string().editor({ label: 'Link' }),
                    icon: z.enum(['github', 'linkedin', 'instagram', 'mail']).editor({ label: 'Icona' }),
                })).editor({ label: 'Link social', description: 'Mostrati nella card social, in questo ordine.' }),
                stack: z.array(z.string()).editor({ label: 'Stack', description: 'Slug di Simple Icons (vuedotjs, nuxt, figma…), vedi simpleicons.org. Mostrati nella card stack, in questo ordine.' }),
                // Filled at build time from `stack` (see nuxt.config.ts).
                stackIcons: z.array(z.object({ name: z.string(), path: z.string(), hex: z.string() })).default([]).editor({ hidden: true }),
                blocks: z.array(z.object({
                    slot: z.enum(slots).editor({ label: 'Posizione', description: 'Il posto nella griglia.' }),
                    type: z.enum(cardTypes).editor({ label: 'Card', description: 'La card mostrata in quel posto.' }),
                    project: z.string().optional().editor({ label: 'Progetto', description: 'Solo per la card "project": il nome di un file in content/projects, senza .yml.' }),
                })).editor({ label: 'Blocchi della griglia', description: 'Quale card va in ogni posto della griglia. Elimina un blocco per lasciare vuoto il suo posto.' }),
            }),
        }),
        projects: defineCollection({
            type: 'data',
            source: 'projects/*.yml',
            schema: z.object({
                title: z.string().editor({ label: 'Titolo', description: 'Usato nel testo del link letto dagli screen reader.' }),
                image: z.string().optional().editor({ input: 'media', label: 'Immagine', description: 'Riempie tutta la card del progetto.' }),
                projectUrl: z.string().optional().editor({ label: 'Link', description: 'Aperto al clic sulla card. Lascia vuoto per rendere la card non cliccabile.' }),
            }),
        }),
        // One file per language, named with its code (en.json, it.json...). Holds every text that changes with the language.
        i18n: defineCollection({
            type: 'data',
            source: 'lang/*.json',
            schema: z.object({
                name: z.string().editor({ label: 'Nome della lingua', description: 'Letto dagli screen reader nel selettore della lingua, per esempio Italiano.' }),
                seo: z.object({
                    title: z.string().editor({ label: 'Titolo della pagina', description: 'Mostrato nella scheda del browser e nei risultati di ricerca.' }),
                    description: z.string().editor({ input: 'textarea', label: 'Descrizione', description: 'Mostrata nei risultati di ricerca.' }),
                    ogDescription: z.string().optional().editor({ label: 'Descrizione per i social', description: 'Mostrata quando il link viene condiviso sui social. Lascia vuoto per usare la descrizione.' }),
                }).editor({ label: 'SEO' }),
                profile: z.object({
                    role: z.string().editor({ label: 'Ruolo', description: 'Evidenziato all\'inizio del testo introduttivo, per esempio Web & Frontend Developer.' }),
                    introduction: z.string().editor({ input: 'textarea', label: 'Testo introduttivo', description: 'Segue il ruolo nella card introduttiva.' }),
                    location: z.string().optional().editor({ label: 'Città', description: 'Mostrata nella card disponibilità.' }),
                    availability: z.string().optional().editor({ label: 'Disponibilità', description: 'Testo principale della card disponibilità. Lascia vuoto per usare il testo predefinito.' }),
                }).editor({ label: 'Introduzione e disponibilità' }),
                about: z.string().editor({ input: 'textarea', label: 'Testo "chi sono"', description: 'Testo principale della card "chi sono".' }),
                portfolio: z.object({
                    label: z.string().editor({ label: 'Titoletto', description: 'Etichetta in maiuscolo sopra il testo, per esempio PORTFOLIO.' }),
                    title: z.string().editor({ label: 'Testo', description: 'Per esempio: Scopri il mio portfolio principale.' }),
                }).editor({ label: 'Card portfolio' }),
                // Keyed by the file name in content/projects.
                projects: z.record(z.string(), z.object({
                    description: z.string().optional().editor({ label: 'Descrizione', description: 'Non mostrata nel layout attuale.' }),
                    imageAlt: z.string().optional().editor({ label: 'Descrizione dell\'immagine', description: 'Letta dagli screen reader al posto dell\'immagine.' }),
                })).default({}).editor({ label: 'Progetti', description: 'Una voce per progetto, con lo stesso nome del suo file in content/projects.' }),
                labels: z.object({
                    greeting: z.string().editor({ label: 'Saluto', description: '{name} viene sostituito con il tuo nome, per esempio Ciao, sono {name}.' }),
                    portraitAlt: z.string().editor({ label: 'Descrizione della foto', description: 'Letta dagli screen reader per l\'avatar e la foto profilo. {name} viene sostituito con il tuo nome.' }),
                    aboutTitle: z.string().editor({ label: 'Titolo della card "chi sono"' }),
                    contactTitle: z.string().editor({ label: 'Titolo della card contatti' }),
                    copyEmail: z.string().editor({ label: 'Pulsante copia email' }),
                    emailCopied: z.string().editor({ label: 'Messaggio email copiata', description: 'Mostrato sul pulsante dopo la copia.' }),
                    copyFailed: z.string().editor({ label: 'Messaggio copia non riuscita', description: 'Mostrato sul pulsante quando il browser non riesce a copiare.' }),
                    stackTitle: z.string().editor({ label: 'Titolo della card stack' }),
                    stackAriaLabel: z.string().editor({ label: 'Nome della lista stack', description: 'Letto dagli screen reader.' }),
                    availabilityTitle: z.string().editor({ label: 'Titolo della card disponibilità' }),
                    availabilityFallback: z.string().editor({ label: 'Testo di disponibilità predefinito', description: 'Usato quando il testo di disponibilità è vuoto.' }),
                    mapLinkLabel: z.string().editor({ label: 'Testo del link della mappa', description: 'Letto dagli screen reader. {location} viene sostituito con la città.' }),
                    projectLinkLabel: z.string().editor({ label: 'Testo del link del progetto', description: 'Letto dagli screen reader. {title} viene sostituito con il titolo del progetto.' }),
                    socialAriaLabel: z.string().editor({ label: 'Nome della lista social', description: 'Letto dagli screen reader.' }),
                    themeAriaLabel: z.string().editor({ label: 'Nome del selettore del tema', description: 'Letto dagli screen reader.' }),
                    languageAriaLabel: z.string().editor({ label: 'Nome del selettore della lingua', description: 'Letto dagli screen reader.' }),
                }).editor({ label: 'Testi fissi', description: 'Titoli, pulsanti e testi per gli screen reader.' }),
            }),
        }),
    },
})
