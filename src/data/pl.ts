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
        about: 'O mnie',
        contact: 'Kontakt',
    },
    hero: {
        tagline: 'Branding i strony',
        lead: 'Logo, branding, strony i szablony do social mediów dla tych, którzy sprawiają, że świat jest piękniejszy.',
    },
    projects: {
        heading: 'Projekty',
        open: 'Zobacz projekt',
        next: 'Następny projekt',
        pause: 'Zatrzymaj film',
        play: 'Odtwórz film',
        gradients: {
            heading: 'Gradienty',
            text: 'Kolory powoli płyną jak światło świecy.',
            items: {
                plum: { name: 'Rytuał', colours: 'Śliwka, marsala, przygaszony róż i miedź' },
                olive: { name: 'Wiedza', colours: 'Oliwka, orzech, taupe i miedź' },
                cream: { name: 'Spokój', colours: 'Krem, porcelana, len, róż i miedź' },
            },
        },
        items: {
            cloudea: {
                status: 'Online',
                text: 'Świetne pazy i rezerwacja online w jednym miejscu. Studio paznokci w Zgorzelcu.\nStrona po polsku i niemiecku.',
                imageAlt: 'Strona główna Cloudea: ciemny owalny emblemat na perłowym tle',
                description:
                    'Logo łączy w sobie literę C oraz kształt paznokcia. Elementy przywodzą na myśl smugi lakieru do paznokci.',
                scope: ['Logo', 'Brand book', 'Strona internetowa', 'Szablony do social mediów'],
                gallery: {
                    emblem: 'Ciemny owalny emblemat Cloudea na perłowym tle',
                    logo: 'Logo z brand booka: pełne logo Cloudea Studio i osobno owalny emblemat',
                    colours:
                        'Paleta kolorów z brand booka: beż jako kolor główny, brąz jako drugi i błękit jako akcent',
                    typefaces:
                        'Kroje pisma z brand booka: Snell Roundhand i Jost, beżowe na brązowym tle',
                    website:
                        'Przewijanie strony Cloudea: perłowy pierwszy ekran, cennik, sekcja „Poznajmy się”, galeria i kontakt',
                    phones: 'Cennik i sekcja „Poznajmy się” na dwóch telefonach',
                    posts: 'Cztery posty do social mediów: okładka ze zdjęciem, cennik, slajd z tekstem i emblemat na perłowym tle',
                },
            },
            garnizen: {
                status: 'Już wkrótce',
                text: 'Spokojny kącik w internecie dla gabinetu kosmetyki i terapii ciała w Gdańsku.',
                imageAlt:
                    'Strona zapowiedzi Garnizen: białe logo na ziarnistym, bordowo-miedzianym gradiencie',
                description:
                    'Nowoczesny projekt strony internetowej, w pełni responsywny i wyrafinowany.',
                scope: ['Strona internetowa'],
                gallery: {
                    transition:
                        'Pierwszy ekran strony Garnizen zmienia się w łuk, który otwiera się na wnętrze gabinetu',
                    treatments:
                        'Dwa telefony: trzy karty zabiegów nasuwające się na siebie i cennik z pieczątką „Voucher”',
                },
            },
        },
    },
    services: {
        heading: 'Co mogę dla Ciebie zrobić?',
        priceFrom: 'od',
        items: {
            logo: {
                name: 'Projekt logo',
                text: 'Rozmawiamy o Twoich potrzebach i rysuję projekt Twojego logo. Poznaję Twój styl i dopracowuję produkt, który do Ciebie pasuje.',
            },
            brand: {
                name: 'Brand book i identyfikacja',
                text: 'Ustalamy wspólnie kolorystykę, style tekstu, faktury i efekty, które oddadzą klimat Twojego brandu. Na koniec dostajesz prosty przewodnik, w którym wszystko jest zebrane i opisane w jednym miejscu. Dzięki spójnemu brandingowi Twoja firma wyróżni się na tle innych i zapadnie w pamięć.',
            },
            website: {
                name: 'Strony internetowe',
                text: 'Jestem fullstack developerem z 10-letnim doświadczeniem komercyjnym. Sama zaprojektuję i napiszę Twoją stronę internetową. Dzięki temu wszystko będzie tak, jak chcesz, co do ostatniego przycisku. A kiedy strona będzie już działać, pomogę ze zmianami i poprawkami, support też mam w ofercie.',
            },
            social: {
                name: 'Szablony do social mediów',
                text: 'Projektuję też materiały do social mediów w Twoim stylu. Podmieniasz tylko zdjęcie i tekst, i wrzucasz.',
            },
        },
    },
    about: {
        heading: 'Cześć, jestem Paulina',
        work: 'Od 10 lat zawodowo tworzę strony internetowe jako fullstack developerka. Mam słabość do branży beauty, a najbardziej lubię projekty w klimacie wellness.\nTy robisz metamorfozy, a ja dbam o to, żeby w internecie wyglądały równie dobrze.',
        life: 'Po pracy surfuję i zachwycam się pieskami.',
        photoAlt:
            'Paulina w różowej czapce i okularach przeciwsłonecznych, na tle czerwonych kwiatów i nasłonecznionego kamiennego muru',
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
    notFound: { title: 'Nie ma takiej strony', back: 'Wróć na stronę główną' },
}
