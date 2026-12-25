import { ownerName } from './links.ts'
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
        lead: 'Logo, branding, strony i szablony do social mediów dla tych, którzy sprawiają, że świat jest piękniejszy.',
        invite: 'Porozmawiajmy',
    },
    projects: {
        heading: 'projekty',
        open: 'Zobacz projekt',
        next: 'Następny projekt',
        contactPrompt: 'Podoba Ci się?',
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
                text: 'Śliczne paznokcie i rezerwacja online w jednym miejscu. Studio paznokci w Zgorzelcu.\nStrona po polsku i niemiecku.',
                imageAlt: 'Strona główna Cloudea: ciemny owalny emblemat na perłowym tle',
                description:
                    'Logo łączy w sobie literę C oraz kształt paznokcia. Elementy przywodzą na myśl smugi lakieru do paznokci. Strona działa po polsku i niemiecku. Wizytę można zarezerwować online poprzez stronę.',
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
                    'Nowoczesny projekt strony internetowej, w pełni responsywny i wyrafinowany. Projekt strony nawiązuje do wnętrza gabinetu. Jej kolory i elementy graficzne odpowiadają barwom ścian i deskom na suficie.',
                scope: ['Strona internetowa'],
                gallery: {
                    hero: 'Pierwszy ekran strony Garnizen: białe logo na ziarnistym, bordowo-miedzianym gradiencie',
                    transition:
                        'Pierwszy ekran strony Garnizen zmienia się w łuk, który otwiera się na wnętrze gabinetu',
                    treatments: 'Trzy karty zabiegów nasuwające się na siebie na telefonie',
                    prices: 'Cennik Garnizen na ekranie laptopa i na telefonie, z pieczątką „Voucher”',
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
        work: 'Stoję za studiem projektowym bura.bury. Dopasowuję się do potrzeb każdego klienta i mam jeden cel: najlepszy branding, projekt i wdrożenie strony, jakie można mieć.\nSpecjalizuję się w branży beauty.',
        life: 'Po pracy surfuję i zachwycam się pieskami.',
        photoAlt:
            'Paulina w różowej czapce i okularach przeciwsłonecznych, na tle czerwonych kwiatów i nasłonecznionego kamiennego muru',
    },
    contact: {
        invite: 'Porozmawiajmy',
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
    privacy: {
        link: 'Prywatność',
        title: 'Polityka prywatności',
        description: 'Co dzieje się z Twoimi danymi, kiedy piszesz do mnie przez tę stronę.',
        updated: 'Ostatnia aktualizacja: 25 grudnia 2026',
        controller: `Nazywam się ${ownerName} i prowadzę BuraBury design. Jestem administratorką danych osobowych, które wysyłasz mi przez tę stronę. W ich sprawie napisz na`,
        sections: [
            {
                heading: 'Jakie dane zbieram',
                text: 'Kiedy korzystasz z formularza, dostaję Twoje imię, adres e-mail, zaznaczone usługi i treść wiadomości. Podanie danych jest dobrowolne, ale bez imienia, e-maila i wiadomości nie mogę odpisać.\nFormularz używa też przez chwilę Twojego adresu IP, żeby nikt nie wysyłał zbyt wielu wiadomości naraz. Adres IP nie jest dołączany do wiadomości.',
            },
            {
                heading: 'Po co mi one',
                text: 'Używam Twoich danych, żeby Ci odpisać i, jeśli chcesz, przygotować ofertę. Podstawą prawną są działania na Twoje żądanie przed zawarciem umowy (art. 6 ust. 1 lit. b RODO) oraz mój prawnie uzasadniony interes, czyli odpowiadanie na wiadomości i ochrona formularza przed nadużyciami (art. 6 ust. 1 lit. f RODO).\nNie wysyłam newsletterów, nie sprzedaję danych i nie podejmuję wobec Ciebie zautomatyzowanych decyzji.',
            },
            {
                heading: 'Kto pomaga mi je przetwarzać',
                text: 'Strona działa na serwerach Cloudflare, a wiadomości trafiają do mojej skrzynki Gmail, którą prowadzi Google. Obie firmy mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, w tym w Stanach Zjednoczonych, z zabezpieczeniami wymaganymi przez RODO.',
            },
            {
                heading: 'Jak długo je przechowuję',
                text: 'Przechowuję Twoją wiadomość tak długo, jak potrzebuję jej, żeby odpisać i porozmawiać o projekcie. Jeśli zaczniemy współpracę, dane wymagane przez prawo, na przykład podatkowe, przechowuję tak długo, jak ono nakazuje.',
            },
            {
                heading: 'Twoje prawa',
                text: 'Możesz poprosić o kopię swoich danych, ich poprawienie, usunięcie, ograniczenie przetwarzania lub przeniesienie. Możesz też sprzeciwić się ich przetwarzaniu. Wystarczy mail.\nJeśli uważasz, że przetwarzam Twoje dane niezgodnie z prawem, możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (UODO).',
            },
            {
                heading: 'Pliki cookie',
                text: 'Nie zapisuję na tej stronie plików cookie i nie korzystam z narzędzi analitycznych.',
            },
        ],
    },
    notFound: { title: 'Nie ma takiej strony', back: 'Wróć na stronę główną' },
}
