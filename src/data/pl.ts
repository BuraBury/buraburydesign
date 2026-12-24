import type { Texts } from './texts.ts'

export const pl: Texts = {
    meta: {
        title: 'BuraBury design | Branding i strony dla branży beauty',
        description:
            'Logo, branding, strony i szablony do social mediów dla tych, którzy sprawiają, że świat jest piękniejszy.',
        imageAlt:
            'Kremowy emblemat BB na ziarnistym, ciemnym gradiencie z pomarańczową i fioletową poświatą',
    },
    nav: {
        label: 'Menu',
        open: 'Otwórz menu',
        close: 'Zamknij menu',
        language: 'Język',
        projects: 'Projekty',
        services: 'Usługi',
        contact: 'Kontakt',
    },
    hero: {
        tagline: 'Branding i strony',
        lead: 'Logo, branding, strony i szablony do social mediów dla tych, którzy sprawiają, że świat jest piękniejszy.',
    },
    projects: {
        heading: 'Moje projekty',
        cloudea: {
            status: 'Online',
            text: 'Ceny, ładne paznokcie i rezerwacja w jednym miejscu. Dla studia paznokci w Zgorzelcu, po polsku i niemiecku.',
            imageAlt: 'Strona główna Cloudea: ciemny owalny emblemat na perłowym tle',
        },
        garnizen: {
            status: 'Już wkrótce',
            text: 'Spokojny kącik w internecie dla gabinetu kosmetyki i terapii ciała w Gdańsku.',
            imageAlt:
                'Strona zapowiedzi Garnizen: białe logo na ziarnistym, bordowo-miedzianym gradiencie',
        },
    },
    services: {
        heading: 'Co mogę dla Ciebie zrobić?',
        items: {
            logo: {
                name: 'Projekt logo',
                text: 'Rysuję Twoje logo od zera, po porządnej rozmowie o Tobie i Twoim stylu.',
            },
            brand: {
                name: 'Brand book i identyfikacja',
                text: 'Dobieram kolory i fonty, łapię klimat i zbieram wszystko w jednym prostym przewodniku. Mogę też zaprojektować pasujący cennik, karty podarunkowe i wizytówki.',
            },
            website: {
                name: 'Strony internetowe',
                text: 'Sama projektuję i koduję Twoją stronę, więc wszystko pasuje do Twojej marki, co do ostatniego przycisku. A kiedy strona już działa, nie znikam: pomagam ze zmianami i poprawkami.',
            },
            social: {
                name: 'Szablony do social mediów',
                text: 'Projektuję posty i stories w Twoim stylu. Podmieniasz tylko zdjęcie i tekst, i wrzucasz.',
            },
        },
    },
    about: {
        heading: 'Cześć, tu Paulina',
        work: 'Tworzę strony internetowe i mam słabość do branży beauty. Ty robisz metamorfozy, a ja dbam o to, żeby w internecie wyglądały równie dobrze.',
        life: 'Kiedy nie pracuję, surfuję. Kocham też psy, więc musisz mi wysłać zdjęcia swojego.',
        photoAlt:
            'Paulina w różowej czapce i okularach przeciwsłonecznych, na tle czerwonych kwiatów i nasłonecznionego kamiennego muru',
        instagram: 'Obserwuj mnie na Instagramie',
        github: 'Zobacz mój kod na GitHubie',
    },
    contact: {
        heading: 'Robimy coś razem?',
        lead: 'Na start wystarczy luźny pomysł.',
        fields: {
            name: 'Twoje imię',
            email: 'E-mail',
            services: 'Czego potrzebujesz?',
            message: 'Wiadomość',
        },
        errors: {
            name: { missing: 'Podaj swoje imię' },
            email: {
                missing: 'Podaj swój e-mail',
                invalid: 'Sprawdź adres e-mail, coś się nie zgadza',
            },
            message: {
                missing: 'Napisz mi kilka słów',
                tooLong: 'Trochę za długo, zmieść się w 500 słowach',
            },
        },
        send: 'Wyślij wiadomość',
        sending: 'Wysyłam…',
        failed: 'Nie udało się wysłać. Spróbuj jeszcze raz albo napisz na',
        sent: {
            title: 'Dzięki za kontakt',
            heading: 'Mam Twojego maila!',
            text: 'Odpiszę najszybciej, jak się da. Do usłyszenia.',
        },
    },
    footer: { mail: 'mail', madeIn: 'Zrobione w Polsce' },
    notFound: { title: 'Nie ma takiej strony', back: 'Wróć na stronę główną' },
}
