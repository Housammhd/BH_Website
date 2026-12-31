/**
 * ============================================================================
 * Bara'ah Maya — Trilingual Static Portfolio, E-Commerce & CMS-Lite Engine
 * Languages: Czech (cs — default), Arabic (ar — full RTL), English (en)
 * Pure modern vanilla JavaScript (zero build step, GitHub Pages ready)
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Configuration & Storage Keys
     -------------------------------------------------------------------------- */
  const ADMIN_PASSCODE = '3142718'; // Playful nod to π (3.14) and e (2.718)
  const STORAGE_DATA_KEY = 'atelier_gallery_data_v3';
  const STORAGE_CART_KEY = 'atelier_cart_v1';
  const STORAGE_CURRENCY_KEY = 'atelier_currency_v1';
  const STORAGE_LANG_KEY = 'atelier_lang_v1';
  const SESSION_ADMIN_KEY = 'atelier_admin_unlocked_v1';
  const SUPPORTED_LANGS = ['cs', 'ar', 'en'];

  /* --------------------------------------------------------------------------
     2. Complete Trilingual UI Dictionary (Czech Default, Arabic RTL, English)
     -------------------------------------------------------------------------- */
  const UI_STRINGS = {
    cs: {
      pageTitleHomeSuffix: 'Originální malby a matematická estetika',
      pageTitleVideosPrefix: 'Videa a lekce',
      nav: {
        gallery: 'Galerie',
        about: 'O mně',
        videos: 'Videa a lekce',
        contact: 'Kontakt',
        cart: 'Košík',
        admin: 'Správa',
        account: 'Účet / Přihlásit'
      },
      hero: {
        secondaryLink: 'Příběh umělkyně a učitelky',
        inspectPrompt: 'Prohlédnout tahy štětce a příběh'
      },
      cred: {
        c1Title: 'Originál 1/1',
        c1Desc: 'Signované oleje a kombinovaná technika na lnu',
        c2Title: '12+ let',
        c2Desc: 'Výuky matematiky a vizuální geometrie',
        c3Title: 'Osobní přístup',
        c3Desc: 'Soukromé prohlídky a tvorba na zakázku',
        c4Title: 'Pojištěné bedny',
        c4Desc: 'Sledovaná přeprava po EU i celém světě'
      },
      gallery: {
        kicker: 'Výstava a sběratelský e-shop',
        heading: 'Vybrané obrazy',
        lead: 'Kliknutím na libovolný obraz otevřete pohyblivé a zvětšitelné prohlížecí okno — porovnejte více děl vedle sebe a prozkoumejte strukturu plátna i tahy štětce zblízka.',
        filterAll: 'Všechna díla',
        filterAvailable: 'K dispozici',
        filterSold: 'Prodáno',
        filterCourses: 'Digitální kurzy',
        multiWindowHint: 'Podpora více oken současně',
        empty: 'Tomuto filtru zatím neodpovídají žádná díla.',
        viewDetails: 'Detail díla',
        inspect: 'Prohlédnout',
        addToCart: 'Přidat do košíku',
        inCart: 'V košíku',
        inquire: 'Poptat',
        statusAvailable: 'K dispozici',
        statusSold: 'Prodáno',
        statusCourse: 'Digitální kurz',
        typePainting: 'Originální obraz',
        typeCourse: 'Digitální kurz'
      },
      lightbox: {
        reset: 'Obnovit',
        maximizeTitle: 'Maximalizovat / Obnovit',
        closeLabel: 'Zavřít okno',
        year: 'Rok',
        dimensions: 'Rozměry',
        duration: 'Délka',
        medium: 'Technika',
        mathNoteHeading: 'Geometrická a matematická poznámka',
        soldInquire: 'Prodáno — poptat podobné dílo'
      },
      about: {
        kicker: 'Biografie · Ateliér a výuka',
        fig1: "Obr. 01 — Bara'ah Maya · Výtvarnice, matematička a pedagožka.",
        fig2: 'Obr. 02 — Ateliérová šablona proporcí: dělení zlatého obdélníku a ohnisková spirála používaná v podkresbách.',
        dtPractice: 'Tvorba',
        ddPractice: 'Olej, studený vosk, minerální pigmenty a plátkové zlato na belgickém lnu',
        dtMath: 'Matematika',
        ddMath: 'Výuka matematiky · 12+ let školní i individuální praxe',
        dtProvenance: 'Pravost',
        ddProvenance: 'Podepsaný certifikát pravosti ke každému originálnímu dílu',
        dtLessons: 'Lekce',
        ddLessonsLink: 'Prohlédnout videa z ateliéru a matematiky'
      },
      contact: {
        kicker: 'Dotazy a zakázky',
        heading: 'Napište mi',
        lead: 'Ať už si přejete rezervovat originální obraz, probrat tvorbu na zakázku do vašeho interiéru, nebo se zeptat na lekce matematiky, odpovídám osobně.',
        emailLabel: 'Přímý e-mail',
        locationLabel: 'Působiště',
        hoursLabel: 'Prohlídky a doprava',
        nameLabel: 'Vaše jméno',
        namePlaceholder: 'Anna Dvořáková',
        emailInputLabel: 'E-mailová adresa',
        topicLabel: 'Předmět',
        topicAcquisition: 'Koupě obrazu',
        topicCommission: 'Zakázková tvorba',
        topicLessons: 'Lekce matematiky a workshopy',
        topicPress: 'Výstava / média',
        topicGeneral: 'Obecný dotaz',
        messageLabel: 'Zpráva',
        messagePlaceholder: 'Napište název obrazu, rozměry prostoru nebo váš dotaz...',
        replyNote: 'Obvykle odpovídám do 1–2 pracovních dnů.',
        submitBtn: 'Odeslat zprávu',
        sentDirect: 'Děkuji, {name}. Vaše zpráva ohledně „{topic}“ byla odeslána.',
        sentCloud: 'Děkuji, {name}. Vaše zpráva ohledně „{topic}“ byla bezpečně uložena pro Bara\'ah Maya.',
        sentLocalBefore: 'Děkuji, ',
        sentLocalAfter: '. Váš dotaz byl zaznamenán. Pro okamžité odeslání e-mailem ',
        openEmailApp: 'otevřete svůj e-mailový klient',
        prefillAvailable: 'Dobrý den Bara\'ah, ráda/rád bych se informoval(a) o obraze „{title}“ ({catalogNo}, {dimensions}).',
        prefillSold: 'Dobrý den Bara\'ah, zaujal mě obraz „{title}“ ({catalogNo}) ve vašem archivu a rád(a) bych probral(a) podobnou zakázku.'
      },
      videos: {
        kicker: 'YouTube videa · Proces malby a vizuální matematika',
        heading: 'Videa a lekce',
        subtitle: 'Klidné časosběry od malířského stojanu spolu s vizuálními procházkami geometrií, zlatou proporcí a matematickou intuicí. Sledujte přímo zde bez opuštění galerie.',
        filterAll: 'Všechna videa',
        catPainting: 'Proces malby',
        catMath: 'Matematické koncepty',
        catStudio: 'Zápisky z ateliéru',
        returnGallery: 'Zpět do galerie obrazů',
        empty: 'V této kategorii zatím nejsou žádná videa. Nová YouTube videa můžete kdykoli přidat ve správě.',
        invalidYoutube: 'Neplatné ID YouTube videa'
      },
      cart: {
        title: 'Váš košík',
        subtotal: 'Mezisoučet',
        checkoutBtn: 'Přejít k objednávce',
        emptyTitle: 'Váš košík je momentálně prázdný',
        emptyDesc: 'Vyberte si v galerii originální obraz a rezervujte jej pro svou sbírku.',
        physicalLabel: 'Fyzický originál · 1/1',
        digitalLabel: 'Digitální kurz',
        remove: 'Odebrat',
        alreadyInCart: '„{title}“ je originál 1/1 a už je ve vašem košíku.',
        addedToast: 'Dílo „{title}“ bylo přidáno do košíku.'
      },
      checkout: {
        title: 'Objednávka sběratele',
        summaryHeading: 'Shrnutí objednávky',
        physicalShort: 'Fyzický originál',
        digitalShort: 'Digitální kurz',
        estimatedTotal: 'Odhadovaná cena celkem',
        nameLabel: 'Celé jméno',
        namePlaceholder: 'Jan Svoboda',
        emailLabel: 'E-mailová adresa',
        shippingNoticeTitle: 'Balení a pojištěná přeprava originálu:',
        shippingNoticeBody: 'Originální obrazy zasílám napnuté v zakázkových dřevěných bednách. Přesnou cenu kurýra a fakturu potvrdím před odesláním.',
        addressLabel: 'Ulice a číslo popisné',
        addressPlaceholder: 'Korunní 42',
        cityLabel: 'Město a PSČ',
        cityPlaceholder: '120 00 Praha',
        countryLabel: 'Země',
        countryDefault: 'Česká republika',
        shippingNoteLabel: 'Poznámka k rámování či doručení (volitelné)',
        shippingNotePlaceholder: 'Např. zájem o dubový stínový rám nebo osobní vyzvednutí',
        digitalNoticeTitle: 'Přístup k digitálnímu kurzu:',
        digitalNoticeBody: 'Odkaz ke stažení a přihlašovací údaje budou odeslány na uvedený e-mail.',
        gatewayStubNote: 'Platební brána připravena k napojení — odešle souhrn rezervace.',
        confirmBtn: 'Potvrdit rezervaci objednávky',
        refPrefix: 'Číslo rezervace',
        thankYou: 'Děkuji, {name}',
        confirmationBody: 'Souhrn vaší rezervace je připraven. Než bude připojena online platební brána (Stripe, PayPal, GoPay nebo Comgate), odešlete prosím předvyplněný e-mail níže nebo zkopírujte shrnutí, abych s vámi mohla osobně domluvit pojištěnou dopravu a platbu.',
        savedCloudNote: 'Vaše rezervace byla zároveň automaticky uložena do systému ateliéru — brzy se vám osobně ozvu.',
        sendEmailBtn: 'Odeslat objednávku e-mailem',
        copySummaryBtn: 'Kopírovat shrnutí',
        closeBtn: 'Zavřít',
        copiedToast: 'Shrnutí objednávky bylo zkopírováno.',
        copyFallbackToast: 'Označte a zkopírujte text shrnutí výše.',
        summaryLines: {
          header: 'Rezervace objednávky',
          collector: 'Sběratel',
          shipping: 'Doručení',
          note: 'Poznámka',
          selectedWorks: 'Vybraná díla:',
          total: 'Celkem'
        }
      },
      admin: {
        authTitle: 'Přístup do správy',
        googleIntro: 'Přihlaste se účtem Google pro živou synchronizaci všech úprav přes Firebase pro všechny návštěvníky.',
        googleSignInBtn: 'Přihlásit přes Google (Firebase živě)',
        orLocalPasscode: 'nebo lokální náhled kódem',
        googleSignInError: 'Přihlášení přes Google se nezdařilo ({code}). Zkontrolujte nastavení Authentication ve Firebase Console.',
        googleUnauthorizedDomain: 'Doména „{host}“ zatím není povolena ve Firebase. Přidejte ji v Firebase Console → Authentication → Settings → Authorized domains.',
        googlePopupBlocked: 'Prohlížeč zablokoval vyskakovací okno Google. Povolte vyskakovací okna pro tuto stránku nebo použijte přihlášení e-mailem níže.',
        googlePopupClosed: 'Okno Google se zavřelo před dokončením ({code}). V náhledu v rámu (iframe) otevřete stránku v nové záložce prohlížeče nebo použijte přihlášení e-mailem a heslem níže.',
        emailLoginToggle: 'Přihlásit e-mailem a heslem Firebase (bez vyskakovacího okna)',
        emailPasswordPlaceholder: 'Heslo účtu Firebase',
        emailLoginBtn: 'Přihlásit do Firebase',
        emailLoginError: 'Přihlášení e-mailem se nezdařilo ({code}).',
        verifyEmailBtn: 'Ověřit e-mail',
        verifyEmailSent: 'Ověřovací e-mail byl odeslán — potvrďte odkaz v e-mailu a obnovte stránku.',
        googleSignedInToast: 'Přihlášeno k Firebase jako {email} — změny se ukládají živě pro všechny návštěvníky.',
        googleSignedOutToast: 'Odhlášeno z Firebase.',
        signOutBtn: 'Odhlásit',
        cloudLiveLabel: 'Firebase živě (barahamhd):',
        cloudLocalLabel: 'Lokální režim (změny vidíte jen vy) — přihlaste se jako administrátor (mayabaraha@gmail.com) pro živé publikování:',
        passcodeLabel: 'Přístupový kód',
        passcodePlaceholder: 'Zadejte číselný kód',
        sessionNote: 'Lokální relace prohlížeče',
        unlockBtn: 'Odemknout',
        wrongPasscode: 'Nesprávný přístupový kód. Zkuste to znovu.',
        dashboardTitle: 'Správa obsahu (CMS-Lite)',
        downloadJsonShort: 'Stáhnout JSON',
        tabArtworks: 'Díla a e-shop',
        tabContent: 'Obsah a vzhled',
        tabVideos: 'Videa',
        tabInbox: 'Objednávky a zprávy',
        tabSync: 'Firebase a záloha',
        catalogItems: 'Položky v katalogu',
        newArtworkBtn: '+ Nové dílo',
        editBtn: 'Upravit',
        deleteBtn: 'Smazat',
        confirmDeleteBtn: 'Potvrdit?',
        addArtworkHeading: 'Přidat nový obraz nebo kurz',
        editArtworkHeading: 'Upravit dílo',
        editLangLabel: 'Jazyk formuláře:',
        translateNowBtn: 'Přeložit do ostatních jazyků',
        translatingBtn: 'Překládám…',
        autoTranslateCheckbox: 'Automaticky přeložit zbývající jazyky (CS / AR / EN) při uložení',
        replaceTranslateCheckbox: 'Při úpravě přeložit změny také do ostatních jazyků',
        translateSuccess: 'Přeloženo do ostatních jazyků — můžete zkontrolovat záložky CS / AR / EN.',
        translateFallback: 'Přeloženo lokálním slovníkem (zkontrolujte a případně upravte záložky CS / AR / EN).',
        translateNothing: 'Nejprve vyplňte text v aktuálním jazyce.',
        titleLabel: 'Název',
        typeLabel: 'Kategorie produktu',
        typePaintingOpt: 'Fyzický obraz',
        typeCourseOpt: 'Digitální kurz',
        availabilityLabel: 'Dostupnost',
        catalogNoLabel: 'Katalogové číslo',
        yearLabel: 'Rok',
        dimensionsLabel: 'Rozměry (nebo délka)',
        mediumLabel: 'Technika',
        priceCzkLabel: 'Cena (CZK)',
        priceEurLabel: 'Cena (EUR)',
        uploadImageLabel: 'Nahrát fotografii obrazu (okamžitý náhled)',
        imageUrlLabel: 'Nebo cesta / URL obrázku (doporučeno pro GitHub Pages)',
        mathNoteLabel: 'Matematická / geometrická poznámka (volitelné)',
        storyLabel: 'Příběh / popis díla',
        shippingNoteLabel: 'Poznámka k dopravě / doručení',
        cancelEditBtn: 'Zrušit úpravu',
        saveChangesBtn: 'Uložit změny',
        addToGalleryBtn: 'Přidat do galerie',
        artworkRemoved: 'Dílo bylo odstraněno z katalogu.',
        artworkUpdated: 'Dílo bylo aktualizováno.',
        artworkAdded: 'Nové dílo bylo publikováno lokálně.',
        imageLoaded: 'Obrázek byl načten pro okamžitý náhled.',
        imageError: 'Vybraný obrázek se nepodařilo načíst.',
        themeLabel: 'Vybraný barevný akcent galerie',
        themeLapis: 'Hluboký lapis',
        themeForest: 'Lesní inkoust',
        themeUmber: 'Bronzová umbra',
        themeCinnabar: 'Benátský rumělkový',
        siteTitleLabel: 'Název webu / jméno umělkyně',
        siteEmailLabel: 'Kontaktní e-mail',
        uploadAvatarLabel: 'Nahrát nový avatar umělkyně',
        avatarUrlLabel: 'Nebo cesta / URL avataru',
        heroKickerLabel: 'Podtitulek nad nadpisem (Hero)',
        heroHeadingLabel: 'Hlavní nadpis (Hero)',
        heroSubtitleLabel: 'Úvodní odstavec (Hero)',
        aboutHeadingLabel: 'Nadpis sekce O mně',
        aboutLeadLabel: 'Úvodní citát (O mně)',
        aboutParagraphsLabel: 'Odstavce O mně (oddělte prázdným řádkem)',
        locationLabel: 'Působiště',
        studioHoursLabel: 'Prohlídky a doprava',
        formspreeLabel: 'Formspree Endpoint URL (volitelné)',
        showCoursesLabel: 'Kategorie Digitální kurzy v e-shopu',
        coursesHiddenOpt: 'Skryto (pouze obrazy)',
        coursesVisibleOpt: 'Viditelné v galerii a e-shopu',
        featuredPaintingLabel: 'Hlavní obraz v úvodní sekci',
        localChangesNote: 'Změny se okamžitě projeví v prohlížeči.',
        saveContentBtn: 'Uložit obsah a vzhled',
        contentSaved: 'Obsah webu a vzhled byly aktualizovány.',
        avatarLoaded: 'Avatar byl načten — uložte formulář pro použití.',
        embeddedVideos: 'Vložená videa',
        newVideoBtn: '+ Nové video',
        addVideoHeading: 'Přidat YouTube video',
        editVideoHeading: 'Upravit video',
        videoTitleLabel: 'Název videa',
        videoCategoryLabel: 'Kategorie',
        videoDurationLabel: 'Délka',
        videoDateLabel: 'Datum',
        videoYoutubeLabel: 'YouTube URL nebo ID videa',
        videoDescLabel: 'Popis videa',
        saveVideoBtn: 'Uložit video',
        addVideoBtn: 'Přidat video',
        videoRemoved: 'Video bylo odstraněno.',
        videoUpdated: 'Video bylo aktualizováno.',
        videoAdded: 'Video bylo přidáno na stránku Videa a lekce.',
        invalidYoutubeToast: 'Zadejte prosím platnou YouTube URL nebo 11znakové ID.',
        syncHeading: 'Trvalé zveřejnění na GitHub Pages',
        syncBody: 'Živé úpravy se automaticky ukládají do localStorage pro okamžitý náhled. Aby byly změny viditelné pro všechny návštěvníky na GitHub Pages, stáhněte aktualizovaný soubor gallery-data.json a nahraďte jej ve svém GitHub repozitáři.',
        syncStatusLabel: 'Stav:',
        syncStatusLocal: 'V tomto prohlížeči jsou aktivní neuložené lokální úpravy',
        syncStatusRepo: 'Odpovídá souboru gallery-data.json v repozitáři',
        downloadJsonBtn: 'Stáhnout aktualizovaná data webu (JSON)',
        importJsonBtn: 'Importovat gallery-data.json',
        resetLocalBtn: 'Obnovit výchozí data',
        downloadedToast: 'Soubor gallery-data.json byl stažen — nahrajte jej do GitHub repozitáře.',
        importedToast: 'Soubor gallery-data.json byl úspěšně importován.',
        invalidJsonToast: 'Neplatný formát souboru gallery-data.json.',
        restoredToast: 'Výchozí data z repozitáře byla obnovena.',
        quotaToast: 'Kapacita úložiště je plná. Použijte cestu k obrázku nebo stáhněte JSON.',
        uploadingImage: 'Nahrávám obrázek…',
        imageUploadedStorage: 'Obrázek byl nahrán do Firebase Storage.',
        imageCompressedCloud: 'Obrázek byl optimalizován pro uložení do Firebase Firestore.',
        cloudSavedToast: 'Uloženo do Firebase — změna je okamžitě viditelná pro všechny návštěvníky.',
        cloudDeletedToast: 'Odstraněno z Firebase pro všechny návštěvníky.',
        cloudErrorToast: 'Zápis do Firebase byl zamítnut (zkontrolujte publikovaná pravidla Firestore v projektu barahamhd).',
        cloudSyncHeading: 'Živá databáze Firebase (barahamhd)',
        cloudSyncBody: 'Když jste přihlášeni jako administrátor (mayabaraha@gmail.com), každá změna obrazů, textů, vzhledu i videí se automaticky uloží do Firestore a ihned se zobrazí všem návštěvníkům.',
        cloudConnectedStatus: 'Připojeno k živé databázi Firestore',
        cloudEmptyStatus: 'Databáze Firestore je prázdná — klikněte níže pro první nahrání katalogu',
        cloudOfflineStatus: 'Firestore zatím není dostupný — vytvořte databázi Cloud Firestore v projektu barahamhd (do té doby se zobrazují data z gallery-data.json).',
        cloudPublishBtn: 'Nahrát celý aktuální katalog do Firebase',
        cloudPublishing: 'Nahrávám do Firebase…',
        cloudPublishedToast: 'Celý katalog, obsah i videa byly nahrány do Firebase a jsou živě pro všechny návštěvníky.',
        cloudPublishSuccessDetail: 'Nahráno do Firestore: nastavení webu, {products} děl, {videos} videí. Změny jsou nyní živě v každém prohlížeči.',
        cloudPublishPermissionDetail: 'Firestore zápis zamítl ({step} · {code}) jako {email}. Ujistěte se, že jste v Firebase Console → Firestore Database → Rules (projekt barahamhd) vložili celý aktuální soubor firestore.rules a klikli na Publish.',
        cloudPublishErrorDetail: 'Nahrání selhalo ({step}): {detail}',
        inboxOrdersTitle: 'Rezervace objednávek',
        inboxInquiriesTitle: 'Kontaktní zprávy',
        inboxSignInRequired: 'Pro zobrazení soukromých objednávek a zpráv sběratelů se prosím přihlaste účtem administrátora (mayabaraha@gmail.com).',
        inboxRefreshBtn: 'Obnovit',
        inboxEmptyOrders: 'Zatím žádné objednávky v databázi.',
        inboxEmptyInquiries: 'Zatím žádné zprávy z kontaktního formuláře.',
        inboxStatusUpdated: 'Stav byl aktualizován.',
        inboxDeleted: 'Záznam byl odstraněn.',
        inboxLoadError: 'Nepodařilo se načíst schránku (zkontrolujte oprávnění administrátora v pravidlech Firestore).',
        statusNew: 'Nové',
        statusConfirmed: 'Potvrzeno',
        statusPaid: 'Zaplaceno',
        statusShipped: 'Odesláno',
        statusCancelled: 'Zrušeno',
        statusReplied: 'Zodpovězeno',
        statusArchived: 'Archivováno'
      }
    },

    ar: {
      pageTitleHomeSuffix: 'لوحات أصلية وجماليات الرياضيات',
      pageTitleVideosPrefix: 'فيديوهات ودروس',
      nav: {
        gallery: 'المعرض',
        about: 'عني',
        videos: 'فيديوهات ودروس',
        contact: 'تواصل',
        cart: 'السلة',
        admin: 'الإدارة',
        account: 'الحساب / دخول'
      },
      hero: {
        secondaryLink: 'قصة الفنانة والمعلمة',
        inspectPrompt: 'تأمل ضربات الفرشاة والقصة'
      },
      cred: {
        c1Title: 'أصل فريد ١/١',
        c1Desc: 'لوحات زيتية ومواد مختلطة موقّعة على الكتان',
        c2Title: '+١٢ عاماً',
        c2Desc: 'في تدريس الرياضيات والهندسة البصرية',
        c3Title: 'لقاء شخصي',
        c3Desc: 'زيارات خاصة وأعمال فنية حسب الطلب',
        c4Title: 'شحن مؤمّن',
        c4Desc: 'صناديق خشبية مخصصة مع تتبّع دولي'
      },
      gallery: {
        kicker: 'المعرض الفني ومتجر المقتنيات',
        heading: 'لوحات مختارة',
        lead: 'اضغط على أي لوحة لفتح نافذة معاينة متحركة وقابلة للتكبير — يمكنك فتح عدة لوحات معاً وتأمل نسيج الكتان وضربات الفرشاة عن قرب.',
        filterAll: 'جميع الأعمال',
        filterAvailable: 'متاح للاقتناء',
        filterSold: 'أعمال مباعة',
        filterCourses: 'دورات رقمية',
        multiWindowHint: 'يدعم فتح عدة نوافذ معاً',
        empty: 'لا توجد أعمال مطابقة لهذا التصنيف حالياً.',
        viewDetails: 'عرض التفاصيل',
        inspect: 'معاينة',
        addToCart: 'أضف إلى السلة',
        inCart: 'في السلة',
        inquire: 'استفسار',
        statusAvailable: 'متاح',
        statusSold: 'مباع',
        statusCourse: 'دورة رقمية',
        typePainting: 'لوحة أصلية',
        typeCourse: 'دورة رقمية'
      },
      lightbox: {
        reset: 'إعادة ضبط',
        maximizeTitle: 'تكبير / استعادة',
        closeLabel: 'إغلاق النافذة',
        year: 'السنة',
        dimensions: 'الأبعاد',
        duration: 'المدة',
        medium: 'التقنية',
        mathNoteHeading: 'ملاحظة هندسية ورياضية',
        soldInquire: 'مباع — استفسر عن عمل مشابه'
      },
      about: {
        kicker: 'السيرة الذاتية · المرسم والتدريس',
        fig1: 'شكل ٠١ — براءة مايا · فنانة تشكيلية، عالمة رياضيات ومعلمة.',
        fig2: 'شكل ٠٢ — مخطط النسب في المرسم: تقسيم المستطيل الذهبي واللولب البؤري المستخدم في التخطيطات الأولية.',
        dtPractice: 'الممارسة',
        ddPractice: 'ألوان زيتية وشمع بارد وأصباغ معدنية وورق ذهب على الكتان البلجيكي',
        dtMath: 'الرياضيات',
        ddMath: 'تدريس الرياضيات · أكثر من ١٢ عاماً في التعليم والإرشاد',
        dtProvenance: 'الأصالة',
        ddProvenance: 'شهادة أصالة موقّعة مرفقة مع كل عمل فني أصلي',
        dtLessons: 'الدروس',
        ddLessonsLink: 'تصفّح فيديوهات المرسم والرياضيات'
      },
      contact: {
        kicker: 'استفسارات المقتنيات والأعمال الخاصة',
        heading: 'تواصل معي',
        lead: 'سواء رغبت في حجز لوحة أصلية، أو مناقشة عمل فني مخصص لمساحتك، أو الاستفسار عن دروس الرياضيات، يسعدني الرد عليك شخصياً.',
        emailLabel: 'البريد الإلكتروني المباشر',
        locationLabel: 'الموقع',
        hoursLabel: 'الزيارات والشحن',
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'ليلى حسن',
        emailInputLabel: 'البريد الإلكتروني',
        topicLabel: 'الموضوع',
        topicAcquisition: 'اقتناء لوحة أصلية',
        topicCommission: 'طلب لوحة مخصصة',
        topicLessons: 'دروس رياضيات وورش عمل',
        topicPress: 'معرض / صحافة',
        topicGeneral: 'رسالة عامة',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'اكتب اسم اللوحة أو أبعاد المساحة أو سؤالك هنا...',
        replyNote: 'عادةً ما أرد خلال ١–٢ يوم عمل.',
        submitBtn: 'إرسال الرسالة',
        sentDirect: 'شكراً لك يا {name}. تم إرسال رسالتك بخصوص «{topic}».',
        sentCloud: 'شكراً لك يا {name}. تم حفظ رسالتك بخصوص «{topic}» بأمان لدى براءة ميا.',
        sentLocalBefore: 'شكراً لك يا ',
        sentLocalAfter: '. تم حفظ استفسارك محلياً. للإرسال الفوري عبر البريد الإلكتروني ',
        openEmailApp: 'افتح تطبيق البريد لديك',
        prefillAvailable: 'مرحباً براءة، أود الاستفسار عن لوحة «{title}» ({catalogNo}، {dimensions}).',
        prefillSold: 'مرحباً براءة، أعجبتني لوحة «{title}» ({catalogNo}) في الأرشيف وأود مناقشة عمل مخصص بروح مشابهة.'
      },
      videos: {
        kicker: 'مكتبة يوتيوب · خطوات الرسم والرياضيات البصرية',
        heading: 'فيديوهات ودروس',
        subtitle: 'لقطات هادئة من أمام الحامل الفني إلى جانب شروحات بصرية للهندسة والنسبة الذهبية والحدس الرياضي. شاهد مباشرة من داخل الموقع.',
        filterAll: 'كل الفيديوهات',
        catPainting: 'خطوات الرسم',
        catMath: 'مفاهيم رياضية',
        catStudio: 'يوميات المرسم',
        returnGallery: 'العودة إلى معرض اللوحات',
        empty: 'لا توجد فيديوهات في هذا القسم بعد. يمكنك إضافة فيديوهات يوتيوب جديدة من لوحة الإدارة.',
        invalidYoutube: 'معرّف فيديو يوتيوب غير صالح'
      },
      cart: {
        title: 'سلة المقتنيات',
        subtotal: 'المجموع الفرعي',
        checkoutBtn: 'إتمام الطلب',
        emptyTitle: 'سلة المقتنيات فارغة حالياً',
        emptyDesc: 'اختر لوحة أصلية من المعرض لحجزها ضمن مجموعتك الخاصة.',
        physicalLabel: 'لوحة أصلية · ١/١',
        digitalLabel: 'دورة رقمية',
        remove: 'إزالة',
        alreadyInCart: 'لوحة «{title}» عمل فريد ١/١ وهي موجودة بالفعل في السلة.',
        addedToast: 'تمت إضافة «{title}» إلى السلة.'
      },
      checkout: {
        title: 'إتمام طلب الاقتناء',
        summaryHeading: 'ملخص الطلب',
        physicalShort: 'لوحة أصلية',
        digitalShort: 'دورة رقمية',
        estimatedTotal: 'الإجمالي التقديري',
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'طارق منصور',
        emailLabel: 'البريد الإلكتروني',
        shippingNoticeTitle: 'تغليف وشحن اللوحات الأصلية:',
        shippingNoticeBody: 'تُشحن اللوحات الأصلية مشدودة داخل صناديق خشبية مخصصة ومؤمّنة. يتم تأكيد تكلفة الشحن والفاتورة قبل الإرسال.',
        addressLabel: 'عنوان الشحن',
        addressPlaceholder: 'الشارع ورقم المبنى',
        cityLabel: 'المدينة والرمز البريدي',
        cityPlaceholder: 'براغ 120 00',
        countryLabel: 'الدولة',
        countryDefault: 'جمهورية التشيك',
        shippingNoteLabel: 'ملاحظات الإطار أو التوصيل (اختياري)',
        shippingNotePlaceholder: 'مثال: رغبة في إطار خشب بلوط أو استلام شخصي',
        digitalNoticeTitle: 'الوصول للدورات الرقمية:',
        digitalNoticeBody: 'سيتم إرسال رابط المشاهدة والتحميل مباشرة إلى بريدك الإلكتروني.',
        gatewayStubNote: 'بوابة الدفع جاهزة للربط لاحقاً — يُنشئ ملخص حجز للطلب.',
        confirmBtn: 'تأكيد حجز الطلب',
        refPrefix: 'رقم المرجع',
        thankYou: 'شكراً لك يا {name}',
        confirmationBody: 'تم إعداد ملخص الحجز الخاص بك. نظراً لأن المتجر يعمل بشكل ثابت قبل ربط بوابة الدفع (Stripe أو PayPal أو GoPay)، يرجى إرسال البريد الجاهز أدناه أو نسخ الملخص لتأكيد الشحن المؤمّن والدفع شخصياً.',
        savedCloudNote: 'تم أيضاً حفظ حجزك تلقائياً في قاعدة بيانات المرسم — سأتواصل معك شخصياً قريباً.',
        sendEmailBtn: 'إرسال الطلب عبر البريد',
        copySummaryBtn: 'نسخ الملخص',
        closeBtn: 'إغلاق',
        copiedToast: 'تم نسخ ملخص الطلب بنجاح.',
        copyFallbackToast: 'حدد نص الملخص أعلاه لنسخه.',
        summaryLines: {
          header: 'حجز طلب اقتناء',
          collector: 'المقتني',
          shipping: 'عنوان الشحن',
          note: 'ملاحظة',
          selectedWorks: 'الأعمال المختارة:',
          total: 'الإجمالي'
        }
      },
      admin: {
        authTitle: 'دخول لوحة الإدارة',
        googleIntro: 'سجّل الدخول بحساب Google لمزامنة جميع التعديلات مباشرة عبر Firebase لجميع الزوار.',
        googleSignInBtn: 'تسجيل الدخول عبر Google (مزامنة Firebase)',
        orLocalPasscode: 'أو المعاينة المحلية برمز المرسم',
        googleSignInError: 'تعذّر تسجيل الدخول عبر Google ({code}). تحقق من إعدادات Authentication في Firebase Console.',
        googleUnauthorizedDomain: 'النطاق "{host}" غير مُضاف بعد في Firebase. أضِفه في Firebase Console ← Authentication ← Settings ← Authorized domains.',
        googlePopupBlocked: 'قام المتصفح بحظر نافذة تسجيل دخول Google. اسمح بالنوافذ المنبثقة أو استخدم الدخول بالبريد وكلمة المرور أدناه.',
        googlePopupClosed: 'أُغلقت نافذة Google فوراً ({code}). افتح الموقع في تبويب متصفح مستقل أو استخدم الدخول بالبريد وكلمة المرور أدناه.',
        emailLoginToggle: 'تسجيل الدخول بالبريد وكلمة مرور Firebase (بدون نافذة منبثقة)',
        emailPasswordPlaceholder: 'كلمة مرور حساب Firebase',
        emailLoginBtn: 'دخول إلى Firebase',
        emailLoginError: 'تعذّر تسجيل الدخول بالبريد ({code}).',
        verifyEmailBtn: 'تأكيد البريد',
        verifyEmailSent: 'تم إرسال رابط التأكيد إلى بريدك الإلكتروني — افتح الرابط ثم حدّث الصفحة.',
        googleSignedInToast: 'تم تسجيل الدخول إلى Firebase كـ {email} — تُحفظ التعديلات مباشرة لجميع الزوار.',
        googleSignedOutToast: 'تم تسجيل الخروج من Firebase.',
        signOutBtn: 'تسجيل الخروج',
        cloudLiveLabel: 'Firebase متصل مباشرة (barahamhd):',
        cloudLocalLabel: 'وضع محلي (تظهر التعديلات لك فقط) — سجّل الدخول كمدير (mayabaraha@gmail.com) للنشر المباشر:',
        passcodeLabel: 'رمز الدخول',
        passcodePlaceholder: 'أدخل الرمز الرقمي',
        sessionNote: 'جلسة محلية في المتصفح',
        unlockBtn: 'فتح لوحة الإدارة',
        wrongPasscode: 'رمز الدخول غير صحيح. حاول مرة أخرى.',
        dashboardTitle: 'لوحة إدارة المحتوى (CMS-Lite)',
        downloadJsonShort: 'تنزيل JSON',
        tabArtworks: 'الأعمال والمتجر',
        tabContent: 'المحتوى والمظهر',
        tabVideos: 'الفيديوهات',
        tabInbox: 'الطلبات والرسائل',
        tabSync: 'Firebase والنسخ الاحتياطي',
        catalogItems: 'عناصر الكتالوج',
        newArtworkBtn: '+ عمل جديد',
        editBtn: 'تعديل',
        deleteBtn: 'حذف',
        confirmDeleteBtn: 'تأكيد؟',
        addArtworkHeading: 'إضافة لوحة جديدة أو دورة',
        editArtworkHeading: 'تعديل العمل',
        editLangLabel: 'لغة التحرير:',
        translateNowBtn: 'ترجمة إلى اللغات الأخرى',
        translatingBtn: 'جارٍ الترجمة…',
        autoTranslateCheckbox: 'ترجمة اللغات الأخرى تلقائياً (CS / AR / EN) عند الحفظ',
        replaceTranslateCheckbox: 'ترجمة التعديلات تلقائياً إلى اللغات الأخرى عند الحفظ',
        translateSuccess: 'تمت الترجمة إلى اللغات الأخرى — يمكنك مراجعة تبويبات CS / AR / EN.',
        translateFallback: 'تمت الترجمة عبر القاموس المدمج (يمكنك مراجعة تبويبات CS / AR / EN وتعديلها).',
        translateNothing: 'اكتب النص في اللغة الحالية أولاً قبل الترجمة.',
        titleLabel: 'العنوان',
        typeLabel: 'نوع المنتج',
        typePaintingOpt: 'لوحة فنية أصلية',
        typeCourseOpt: 'دورة رقمية',
        availabilityLabel: 'التوفر',
        catalogNoLabel: 'رقم الكتالوج',
        yearLabel: 'السنة',
        dimensionsLabel: 'الأبعاد (أو المدة)',
        mediumLabel: 'التقنية والخامة',
        priceCzkLabel: 'السعر (CZK)',
        priceEurLabel: 'السعر (EUR)',
        uploadImageLabel: 'رفع صورة اللوحة (معاينة فورية)',
        imageUrlLabel: 'أو مسار / رابط الصورة (موصى به لـ GitHub Pages)',
        mathNoteLabel: 'ملاحظة هندسية أو رياضية (اختياري)',
        storyLabel: 'قصة / وصف العمل',
        shippingNoteLabel: 'ملاحظة الشحن أو التسليم',
        cancelEditBtn: 'إلغاء التعديل',
        saveChangesBtn: 'حفظ التغييرات',
        addToGalleryBtn: 'إضافة إلى المعرض',
        artworkRemoved: 'تم حذف العمل من الكتالوج.',
        artworkUpdated: 'تم تحديث العمل بنجاح.',
        artworkAdded: 'تم نشر العمل الجديد محلياً.',
        imageLoaded: 'تم تحميل الصورة للمعاينة الفورية.',
        imageError: 'تعذّر قراءة ملف الصورة المختار.',
        themeLabel: 'اللون المميز للمعرض',
        themeLapis: 'أزرق لازوردي',
        themeForest: 'أخضر غابي',
        themeUmber: 'برونزي دافئ',
        themeCinnabar: 'أحمر قرمزي',
        siteTitleLabel: 'عنوان الموقع / اسم الفنانة',
        siteEmailLabel: 'البريد الإلكتروني للتواصل',
        uploadAvatarLabel: 'رفع صورة شخصية (أفاتار) جديدة',
        avatarUrlLabel: 'أو مسار / رابط الصورة الشخصية',
        heroKickerLabel: 'السطر التعريفي (Hero)',
        heroHeadingLabel: 'العنوان الرئيسي (Hero)',
        heroSubtitleLabel: 'النص التمهيدي (Hero)',
        aboutHeadingLabel: 'عنوان قسم «عني»',
        aboutLeadLabel: 'الاقتباس الافتتاحي (عني)',
        aboutParagraphsLabel: 'فقرات «عني» (افصل الفقرات بسطر فارغ)',
        locationLabel: 'الموقع',
        studioHoursLabel: 'الزيارات والشحن',
        formspreeLabel: 'رابط Formspree (اختياري)',
        showCoursesLabel: 'قسم الدورات الرقمية في المتجر',
        coursesHiddenOpt: 'مخفي (اللوحات فقط)',
        coursesVisibleOpt: 'ظاهر في المعرض والمتجر',
        featuredPaintingLabel: 'اللوحة البارزة في الواجهة الرئيسية',
        localChangesNote: 'تُطبّق التعديلات فوراً في المتصفح.',
        saveContentBtn: 'حفظ المحتوى والمظهر',
        contentSaved: 'تم تحديث محتوى الموقع والمظهر.',
        avatarLoaded: 'تم تحميل الصورة الشخصية — اضغط حفظ للتطبيق.',
        embeddedVideos: 'الفيديوهات المضمّنة',
        newVideoBtn: '+ فيديو جديد',
        addVideoHeading: 'إضافة فيديو يوتيوب',
        editVideoHeading: 'تعديل الفيديو',
        videoTitleLabel: 'عنوان الفيديو',
        videoCategoryLabel: 'التصنيف',
        videoDurationLabel: 'المدة',
        videoDateLabel: 'التاريخ',
        videoYoutubeLabel: 'رابط يوتيوب أو معرّف الفيديو',
        videoDescLabel: 'وصف الفيديو',
        saveVideoBtn: 'حفظ الفيديو',
        addVideoBtn: 'إضافة الفيديو',
        videoRemoved: 'تم حذف الفيديو.',
        videoUpdated: 'تم تحديث الفيديو.',
        videoAdded: 'تمت إضافة الفيديو إلى صفحة الفيديوهات.',
        invalidYoutubeToast: 'يرجى إدخال رابط يوتيوب صحيح أو معرّف من ١١ حرفاً.',
        syncHeading: 'النشر الدائم على GitHub Pages',
        syncBody: 'تُحفظ التعديلات الفورية تلقائياً في localStorage للمعاينة المباشرة. لجعل التغييرات ظاهرة لجميع الزوار على GitHub Pages، قم بتنزيل ملف gallery-data.json المحدّث أدناه ورفعه إلى مستودع GitHub.',
        syncStatusLabel: 'الحالة:',
        syncStatusLocal: 'توجد تعديلات محلية نشطة في هذا المتصفح',
        syncStatusRepo: 'مطابق لملف gallery-data.json في المستودع',
        downloadJsonBtn: 'تنزيل بيانات الموقع المحدّثة (JSON)',
        importJsonBtn: 'استيراد gallery-data.json',
        resetLocalBtn: 'استعادة البيانات الافتراضية',
        downloadedToast: 'تم تنزيل gallery-data.json — ارفعه إلى مستودع GitHub للنشر.',
        importedToast: 'تم استيراد gallery-data.json بنجاح.',
        invalidJsonToast: 'تنسيق ملف gallery-data.json غير صالح.',
        restoredToast: 'تمت استعادة البيانات الافتراضية.',
        quotaToast: 'امتلأت سعة التخزين المحلي. استخدم مسار ملف أو قم بتنزيل JSON.',
        uploadingImage: 'جارٍ رفع الصورة…',
        imageUploadedStorage: 'تم رفع الصورة إلى Firebase Storage.',
        imageCompressedCloud: 'تم ضغط الصورة وتجهيزها للحفظ المباشر في Firebase Firestore.',
        cloudSavedToast: 'تم الحفظ في Firebase — التحديث ظاهر الآن تلقائياً لجميع الزوار.',
        cloudDeletedToast: 'تم الحذف من Firebase لجميع الزوار.',
        cloudErrorToast: 'تم رفض الكتابة في Firebase (تأكد من نشر أحدث قواعد firestore.rules في مشروع barahamhd).',
        cloudSyncHeading: 'قاعدة بيانات Firebase المباشرة (barahamhd)',
        cloudSyncBody: 'عند تسجيل الدخول كمدير (mayabaraha@gmail.com)، يتم حفظ أي تعديل في اللوحات أو النصوص أو المظهر أو الفيديوهات مباشرة في Firestore ويظهر فوراً لكل زائر.',
        cloudConnectedStatus: 'متصل بقاعدة بيانات Firestore المباشرة',
        cloudEmptyStatus: 'قاعدة بيانات Firestore فارغة حالياً — اضغط أدناه لنشر الكتالوج لأول مرة',
        cloudOfflineStatus: 'قاعدة بيانات Firestore غير متاحة حالياً — يرجى إنشاء Cloud Firestore في مشروع barahamhd (يتم عرض gallery-data.json مؤقتاً).',
        cloudPublishBtn: 'نشر الكتالوج الحالي بالكامل إلى Firebase',
        cloudPublishing: 'جارٍ النشر إلى Firebase…',
        cloudPublishedToast: 'تم نشر جميع اللوحات والمحتوى والفيديوهات إلى Firebase بنجاح.',
        cloudPublishSuccessDetail: 'تم النشر في Firestore: إعدادات الموقع، {products} عملاً، {videos} فيديو. التعديلات ظاهرة الآن في جميع المتصفحات.',
        cloudPublishPermissionDetail: 'رفض Firestore الكتابة ({step} · {code}) بالحساب {email}. تأكد من فتح Firebase Console ← Firestore Database ← Rules في مشروع barahamhd، ولصق كامل ملف firestore.rules الجديد، ثم الضغط على Publish.',
        cloudPublishErrorDetail: 'فشل النشر ({step}): {detail}',
        inboxOrdersTitle: 'حجوزات الطلبات',
        inboxInquiriesTitle: 'رسائل التواصل',
        inboxSignInRequired: 'يرجى تسجيل الدخول بحساب المدير (mayabaraha@gmail.com) لعرض الطلبات والرسائل الخاصة.',
        inboxRefreshBtn: 'تحديث',
        inboxEmptyOrders: 'لا توجد طلبات مسجلة في قاعدة البيانات بعد.',
        inboxEmptyInquiries: 'لا توجد رسائل من نموذج التواصل بعد.',
        inboxStatusUpdated: 'تم تحديث الحالة.',
        inboxDeleted: 'تم حذف السجل.',
        inboxLoadError: 'تعذّر تحميل صندوق الوارد (تحقق من صلاحيات المدير في قواعد Firestore).',
        statusNew: 'جديد',
        statusConfirmed: 'مؤكد',
        statusPaid: 'مدفوع',
        statusShipped: 'تم الشحن',
        statusCancelled: 'ملغي',
        statusReplied: 'تم الرد',
        statusArchived: 'مؤرشف'
      }
    },

    en: {
      pageTitleHomeSuffix: 'Original Paintings & Mathematical Aesthetics',
      pageTitleVideosPrefix: 'Videos & Lessons',
      nav: {
        gallery: 'Gallery',
        about: 'About',
        videos: 'Videos & Lessons',
        contact: 'Contact',
        cart: 'Cart',
        admin: 'Admin',
        account: 'Account / Sign In'
      },
      hero: {
        secondaryLink: 'Artist & Educator Story',
        inspectPrompt: 'Inspect brushwork & story'
      },
      cred: {
        c1Title: 'Original 1/1',
        c1Desc: 'Signed oil & mixed media on archival linen',
        c2Title: '12+ Years',
        c2Desc: 'Teaching mathematics & visual geometry',
        c3Title: 'Personal Studio',
        c3Desc: 'Private viewings & custom commissions',
        c4Title: 'Insured Crates',
        c4Desc: 'Tracked shipping across EU & worldwide'
      },
      gallery: {
        kicker: 'Exhibition & Collector Web-Shop',
        heading: 'Selected Paintings',
        lead: 'Click any painting to open a movable, zoomable inspection window—compare multiple works side by side and examine linen weave and brushwork up close.',
        filterAll: 'All Works',
        filterAvailable: 'Available',
        filterSold: 'Sold Archive',
        filterCourses: 'Digital Courses',
        multiWindowHint: 'Multiple windows supported',
        empty: 'No artworks match this filter yet.',
        viewDetails: 'View Details',
        inspect: 'Inspect',
        addToCart: 'Add to Cart',
        inCart: 'In Cart',
        inquire: 'Inquire',
        statusAvailable: 'Available',
        statusSold: 'Sold',
        statusCourse: 'Digital Course',
        typePainting: 'Original Painting',
        typeCourse: 'Digital Course'
      },
      lightbox: {
        reset: 'Reset',
        maximizeTitle: 'Maximize / Restore',
        closeLabel: 'Close window',
        year: 'Year',
        dimensions: 'Dimensions',
        duration: 'Duration',
        medium: 'Medium',
        mathNoteHeading: 'Geometric & Mathematical Note',
        soldInquire: 'Sold — Inquire About Similar Work'
      },
      about: {
        kicker: 'Biography · Studio & Classroom',
        fig1: "Fig. 01 — Bara'ah Maya · Fine artist, mathematician, and educator.",
        fig2: 'Fig. 02 — Studio armature template: golden-rectangle subdivision and focal spiral used in underdrawing studies.',
        dtPractice: 'Practice',
        ddPractice: 'Oil, cold wax, mineral pigment & gold leaf on Belgian linen',
        dtMath: 'Mathematics',
        ddMath: 'Mathematics Education · 12+ years classroom & private mentoring',
        dtProvenance: 'Provenance',
        ddProvenance: 'Signed Certificate of Authenticity included with every original work',
        dtLessons: 'Lessons',
        ddLessonsLink: 'Browse studio & math videos'
      },
      contact: {
        kicker: 'Studio Inquiries & Commissions',
        heading: 'Get in Touch',
        lead: 'Whether you would like to reserve an original painting, discuss a custom commission tailored to your space, or inquire about mathematics lessons, I reply personally.',
        emailLabel: 'Direct Email',
        locationLabel: 'Location',
        hoursLabel: 'Viewings & Shipping',
        nameLabel: 'Your Name',
        namePlaceholder: 'Anna Dvořáková',
        emailInputLabel: 'Email Address',
        topicLabel: 'Subject',
        topicAcquisition: 'Painting Acquisition',
        topicCommission: 'Custom Commission',
        topicLessons: 'Math Lessons & Workshops',
        topicPress: 'Exhibition / Press Inquiry',
        topicGeneral: 'General Message',
        messageLabel: 'Message',
        messagePlaceholder: 'Share the painting title, room dimensions, or question you have in mind...',
        replyNote: 'Typically answered within 1–2 studio days.',
        submitBtn: 'Send Message',
        sentDirect: 'Thank you, {name}. Your message regarding "{topic}" has been sent.',
        sentCloud: 'Thank you, {name}. Your message regarding "{topic}" has been safely delivered to Bara\'ah Maya.',
        sentLocalBefore: 'Thank you, ',
        sentLocalAfter: '. Your inquiry is recorded locally. To deliver immediately via email, ',
        openEmailApp: 'open in your email app',
        prefillAvailable: 'Hello Bara\'ah, I would like to inquire about "{title}" ({catalogNo}, {dimensions}).',
        prefillSold: 'Hello Bara\'ah, I admired "{title}" ({catalogNo}) in your archive and would love to discuss a related commission.'
      },
      videos: {
        kicker: 'YouTube Video Hub · Studio Process & Visual Mathematics',
        heading: 'Videos & Lessons',
        subtitle: 'Quiet time-lapses from the easel alongside visual walks through geometry, golden proportion, and mathematical intuition. Watch directly below without leaving the site.',
        filterAll: 'All Videos',
        catPainting: 'Painting Process',
        catMath: 'Math Concepts',
        catStudio: 'Studio Notes',
        returnGallery: 'Return to Painting Gallery',
        empty: 'No videos in this category yet. Add new YouTube embeds anytime from the Admin dashboard.',
        invalidYoutube: 'Invalid YouTube Video ID'
      },
      cart: {
        title: 'Your Collection Cart',
        subtotal: 'Subtotal',
        checkoutBtn: 'Proceed to Checkout',
        emptyTitle: 'Your cart is currently empty',
        emptyDesc: 'Select an original painting from the gallery to reserve it for your collection.',
        physicalLabel: 'Physical Painting · 1/1 Original',
        digitalLabel: 'Digital Course',
        remove: 'Remove',
        alreadyInCart: '"{title}" is a 1/1 original and is already in your cart.',
        addedToast: 'Added "{title}" to cart.'
      },
      checkout: {
        title: 'Collector Checkout',
        summaryHeading: 'Order Summary',
        physicalShort: 'Physical Original',
        digitalShort: 'Digital Course',
        estimatedTotal: 'Estimated Total',
        nameLabel: 'Full Name',
        namePlaceholder: 'Jan Svoboda',
        emailLabel: 'Email Address',
        shippingNoticeTitle: 'Physical Artwork Crating & Insured Delivery:',
        shippingNoticeBody: 'Original paintings ship stretched in custom wood crates. Exact courier quote and invoice are confirmed prior to dispatch.',
        addressLabel: 'Shipping Street Address',
        addressPlaceholder: 'Korunní 42',
        cityLabel: 'City & Postal Code',
        cityPlaceholder: '120 00 Prague',
        countryLabel: 'Country',
        countryDefault: 'Czech Republic',
        shippingNoteLabel: 'Framing or Delivery Notes (Optional)',
        shippingNotePlaceholder: 'e.g., Interested in oak floater frame or studio pickup',
        digitalNoticeTitle: 'Digital Course Access:',
        digitalNoticeBody: 'Course download & streaming credentials will be sent directly to your email address above.',
        gatewayStubNote: 'Payment gateway stub active — submits an order reservation summary.',
        confirmBtn: 'Confirm Order Reservation',
        refPrefix: 'Reference',
        thankYou: 'Thank You, {name}',
        confirmationBody: 'Your reservation summary has been prepared. Before connecting Stripe, PayPal, or GoPay, please send the pre-filled inquiry email below (or copy the summary) so I can finalize insured shipping and payment details personally.',
        savedCloudNote: 'Your reservation has also been automatically saved to the studio inbox — I will follow up personally soon.',
        sendEmailBtn: 'Send Order Inquiry via Email',
        copySummaryBtn: 'Copy Summary',
        closeBtn: 'Close',
        copiedToast: 'Order summary copied to clipboard.',
        copyFallbackToast: 'Select and copy the summary text above.',
        summaryLines: {
          header: 'Order Reservation',
          collector: 'Collector',
          shipping: 'Shipping',
          note: 'Note',
          selectedWorks: 'Selected Works:',
          total: 'Total'
        }
      },
      admin: {
        authTitle: 'Studio Admin Access',
        googleIntro: 'Sign in with Google to automatically sync every change live via Firebase for all visitors.',
        googleSignInBtn: 'Sign in with Google (Live Firebase)',
        orLocalPasscode: 'or local preview with passcode',
        googleSignInError: 'Google sign-in failed ({code}). Check your Authentication settings in Firebase Console.',
        googleUnauthorizedDomain: 'Domain "{host}" is not authorized in Firebase yet. Add it in Firebase Console → Authentication → Settings → Authorized domains.',
        googlePopupBlocked: 'Your browser blocked the Google sign-in popup. Allow popups for this site or use Firebase Email & Password below.',
        googlePopupClosed: 'The Google window closed before finishing ({code}). If you are inside an embedded preview, open this app in a standalone browser tab or use Firebase Email & Password below.',
        emailLoginToggle: 'Sign in with Firebase Email & Password (no popup)',
        emailPasswordPlaceholder: 'Firebase account password',
        emailLoginBtn: 'Sign in to Firebase',
        emailLoginError: 'Email sign-in failed ({code}).',
        verifyEmailBtn: 'Verify Email',
        verifyEmailSent: 'Verification email sent — click the link in your inbox, then refresh.',
        googleSignedInToast: 'Signed in to Firebase as {email} — changes publish live for all visitors.',
        googleSignedOutToast: 'Signed out of Firebase.',
        signOutBtn: 'Sign Out',
        cloudLiveLabel: 'Firebase Live (barahamhd):',
        cloudLocalLabel: 'Local preview mode (visible only to you) — sign in as Admin (mayabaraha@gmail.com) to publish live:',
        passcodeLabel: 'Studio Passcode',
        passcodePlaceholder: 'Enter numeric passcode',
        sessionNote: 'Local browser session',
        unlockBtn: 'Unlock Studio',
        wrongPasscode: 'Incorrect studio passcode. Please try again.',
        dashboardTitle: 'CMS-Lite Dashboard',
        downloadJsonShort: 'Download JSON',
        tabArtworks: 'Artworks & Shop',
        tabContent: 'Site Content & Theme',
        tabVideos: 'Videos Hub',
        tabInbox: 'Orders & Inquiries',
        tabSync: 'Firebase & Backup',
        catalogItems: 'Catalog Items',
        newArtworkBtn: '+ New Artwork',
        editBtn: 'Edit',
        deleteBtn: 'Delete',
        confirmDeleteBtn: 'Confirm?',
        addArtworkHeading: 'Add New Painting or Course',
        editArtworkHeading: 'Edit Artwork',
        editLangLabel: 'Editing language:',
        translateNowBtn: 'Translate to Other Languages',
        translatingBtn: 'Translating…',
        autoTranslateCheckbox: 'Automatically translate empty languages (CS / AR / EN) on save',
        replaceTranslateCheckbox: 'Also translate updated text to the other languages on save',
        translateSuccess: 'Translated into the other languages — review the CS / AR / EN tabs.',
        translateFallback: 'Applied offline glossary translation — please review the CS / AR / EN tabs.',
        translateNothing: 'Enter text in the active language tab first.',
        titleLabel: 'Title',
        typeLabel: 'Product Category',
        typePaintingOpt: 'Physical Painting',
        typeCourseOpt: 'Digital Course',
        availabilityLabel: 'Availability',
        catalogNoLabel: 'Catalog Number',
        yearLabel: 'Year',
        dimensionsLabel: 'Dimensions (or Duration)',
        mediumLabel: 'Medium',
        priceCzkLabel: 'Price (CZK)',
        priceEurLabel: 'Price (EUR)',
        uploadImageLabel: 'Upload Painting Image (Instant Preview)',
        imageUrlLabel: 'Or Image Path / URL (Recommended for GitHub Pages)',
        mathNoteLabel: 'Mathematical / Geometric Note (Optional)',
        storyLabel: 'Story / Description Paragraph',
        shippingNoteLabel: 'Shipping / Delivery Note',
        cancelEditBtn: 'Cancel Edit',
        saveChangesBtn: 'Save Changes',
        addToGalleryBtn: 'Add to Gallery',
        artworkRemoved: 'Artwork removed from catalog.',
        artworkUpdated: 'Artwork updated.',
        artworkAdded: 'New artwork published locally.',
        imageLoaded: 'Image loaded for instant preview.',
        imageError: 'Could not read the selected image file.',
        themeLabel: 'Curated Gallery Accent Theme',
        themeLapis: 'Deep Lapis',
        themeForest: 'Forest Ink',
        themeUmber: 'Bronze Umber',
        themeCinnabar: 'Venetian Cinnabar',
        siteTitleLabel: 'Website / Artist Title',
        siteEmailLabel: 'Contact Email',
        uploadAvatarLabel: 'Upload New Artist Avatar',
        avatarUrlLabel: 'Or Avatar Image Path / URL',
        heroKickerLabel: 'Hero Kicker',
        heroHeadingLabel: 'Hero Heading',
        heroSubtitleLabel: 'Hero Subtitle',
        aboutHeadingLabel: 'About Me Heading',
        aboutLeadLabel: 'About Me Pull Quote',
        aboutParagraphsLabel: 'About Me Paragraphs (Separate paragraphs with a blank line)',
        locationLabel: 'Location',
        studioHoursLabel: 'Viewings & Shipping',
        formspreeLabel: 'Formspree Endpoint URL (Optional)',
        showCoursesLabel: 'Digital Courses Shop Category',
        coursesHiddenOpt: 'Hidden (Paintings Only)',
        coursesVisibleOpt: 'Visible in Gallery & Shop',
        featuredPaintingLabel: 'Hero Featured Painting',
        localChangesNote: 'Changes apply immediately in your browser.',
        saveContentBtn: 'Save Site Content & Theme',
        contentSaved: 'Site content and appearance updated.',
        avatarLoaded: 'Avatar loaded — click Save to apply.',
        embeddedVideos: 'Embedded Videos',
        newVideoBtn: '+ New Video',
        addVideoHeading: 'Add YouTube Video',
        editVideoHeading: 'Edit Video',
        videoTitleLabel: 'Video Title',
        videoCategoryLabel: 'Category',
        videoDurationLabel: 'Duration',
        videoDateLabel: 'Date',
        videoYoutubeLabel: 'YouTube URL or Video ID',
        videoDescLabel: 'Description',
        saveVideoBtn: 'Save Video',
        addVideoBtn: 'Add Video',
        videoRemoved: 'Video removed.',
        videoUpdated: 'Video updated.',
        videoAdded: 'Video added to Videos & Lessons.',
        invalidYoutubeToast: 'Please enter a valid YouTube URL or 11-character Video ID.',
        syncHeading: 'Publish Permanently to GitHub Pages',
        syncBody: 'Live edits are saved automatically in localStorage for instant previewing. To make your changes visible to every visitor on GitHub Pages, download the updated gallery-data.json file below and replace the file in your GitHub repository.',
        syncStatusLabel: 'Status:',
        syncStatusLocal: 'Unsynced local edits active in this browser',
        syncStatusRepo: 'Matching repository gallery-data.json',
        downloadJsonBtn: 'Download Updated Site Data (JSON)',
        importJsonBtn: 'Import gallery-data.json',
        resetLocalBtn: 'Reset Local Edits',
        downloadedToast: 'Downloaded gallery-data.json — commit it to your GitHub repo to publish.',
        importedToast: 'Imported gallery-data.json successfully.',
        invalidJsonToast: 'Invalid gallery-data.json format.',
        restoredToast: 'Restored default repository data.',
        quotaToast: 'Storage quota reached. Use an image path/URL or download JSON.',
        uploadingImage: 'Uploading image…',
        imageUploadedStorage: 'Image uploaded to Firebase Storage.',
        imageCompressedCloud: 'Image optimized for live Firebase Firestore sync.',
        cloudSavedToast: 'Saved to Firebase — live for every visitor immediately.',
        cloudDeletedToast: 'Deleted from Firebase for all visitors.',
        cloudErrorToast: 'Firebase write was rejected (publish the latest firestore.rules in Firebase Console for barahamhd).',
        cloudSyncHeading: 'Live Firebase Backend (barahamhd)',
        cloudSyncBody: 'When signed in as Admin (mayabaraha@gmail.com), every artwork, site text, theme, and video edit saves directly to Firestore and updates automatically for all visitors.',
        cloudConnectedStatus: 'Connected to live Firestore database',
        cloudEmptyStatus: 'Firestore is empty — click below to publish your catalog live',
        cloudOfflineStatus: 'Firestore is not reachable yet — create a Cloud Firestore database in project barahamhd (showing gallery-data.json in the meantime).',
        cloudPublishBtn: 'Publish Current Catalog to Firebase',
        cloudPublishing: 'Publishing to Firebase…',
        cloudPublishedToast: 'All artworks, site content, and videos are now live in Firebase for every visitor.',
        cloudPublishSuccessDetail: 'Published to Firestore: site settings, {products} artworks/courses, {videos} videos. Changes are now live on every browser.',
        cloudPublishPermissionDetail: 'Firestore rejected the write ({step} · {code}) as {email}. In Firebase Console → Firestore Database → Rules for barahamhd, replace everything with the latest firestore.rules and click Publish.',
        cloudPublishErrorDetail: 'Publish failed ({step}): {detail}',
        inboxOrdersTitle: 'Order Reservations',
        inboxInquiriesTitle: 'Contact Messages',
        inboxSignInRequired: 'Please sign in with the Admin account (mayabaraha@gmail.com) to view private collector orders and inquiries.',
        inboxRefreshBtn: 'Refresh',
        inboxEmptyOrders: 'No collector orders recorded yet.',
        inboxEmptyInquiries: 'No contact form inquiries recorded yet.',
        inboxStatusUpdated: 'Status updated.',
        inboxDeleted: 'Entry deleted.',
        inboxLoadError: 'Could not load inbox (verify Admin access in Firestore rules).',
        statusNew: 'New',
        statusConfirmed: 'Confirmed',
        statusPaid: 'Paid',
        statusShipped: 'Shipped',
        statusCancelled: 'Cancelled',
        statusReplied: 'Replied',
        statusArchived: 'Archived'
      }
    }
  };

  /* --------------------------------------------------------------------------
     3. Embedded Trilingual Default Data (Mirrors gallery-data.json)
     -------------------------------------------------------------------------- */
  const DEFAULT_DATA = {
    site: {
      title: { cs: "Bara'ah Maya", ar: 'براءة مايا', en: "Bara'ah Maya" },
      artistName: { cs: "Bara'ah Maya", ar: 'براءة مايا', en: "Bara'ah Maya" },
      avatarImage: './assets/aistudio/BH_for_Linkedin_6b3c54d9.jpeg',
      heroKicker: {
        cs: 'Originální malby a matematická estetika',
        ar: 'لوحات أصلية وجماليات الرياضيات',
        en: 'Original Paintings & Mathematical Aesthetics'
      },
      heroHeading: {
        cs: 'Kde se tah štětce setkává s tichou geometrií',
        ar: 'حيث تلتقي ضربات الفرشاة بهدوء الهندسة',
        en: 'Where Brushwork Meets Quiet Geometry'
      },
      heroSubtitle: {
        cs: 'Originální olejomalby na přírodním lnu formované více než desetiletím výuky matematiky — zkoumající zlaté proporce, harmonickou rezonanci a hmatatelné světlo.',
        ar: 'لوحات زيتية أصلية على الكتان الخام، صاغتها أكثر من عشر سنوات في تدريس الرياضيات — تستكشف النسب الذهبية، التناغم الموجي، والضوء الملموس.',
        en: 'Original oil paintings on raw linen shaped by a decade of teaching mathematics—exploring golden proportions, harmonic resonance, and tactile light.'
      },
      heroCtaText: { cs: 'Prozkoumat galerii', ar: 'استكشف المعرض', en: 'Explore the Gallery' },
      heroFeaturedId: 'art-01',
      aboutHeading: {
        cs: 'Ruka malířky, oko matematičky',
        ar: 'يد فنانة، وعين عالمة رياضيات',
        en: "A Painter's Hand, a Mathematician's Eye"
      },
      aboutLead: {
        cs: 'Než se pigment vůbec dotkne syrového lnu, začíná každé plátno otázkou proporce — jak logaritmická spirála dýchá v impastovém horizontu nebo jak prvočíselné intervaly ztiší celý prostor.',
        ar: 'قبل أن يلامس اللون نسيج الكتان الخام، تبدأ كل لوحة بسؤال عن التناسب — كيف يتنفس اللولب اللوغاريتمي وسط أفق غني بالملمس، وكيف تمنح فواصل الأعداد الأولية سكوناً للمكان.',
        en: 'Before pigment ever touches raw linen, each canvas begins with a question of proportion—how a logarithmic spiral breathes inside an impasto horizon, or how prime intervals quiet a room.'
      },
      aboutParagraphs: {
        cs: [
          'Jsem nezávislá výtvarnice tvořící především olejem, studeným voskem a přírodními minerálními pigmenty na ručně šepsovaném belgickém lnu. Vedle ateliérové tvorby se více než dvanáct let věnuji výuce matematiky a studiu geometrie, matematické analýzy a teorie čísel.',
          'Malba a matematika jsou pro mě dvěma jazyky pro vnímání skrytého řádu. Ve výuce pomáhám studentům vidět důkazy jako vizuální příběhy; v ateliéru nechávám expresivní strukturu špachtle zjemňovat přesnost kružnic, vlnové interference a mnohostěnného světla.',
          'Každý originální obraz odchází z ateliéru signovaný, ošetřený ochranným lakem a doplněný podepsaným certifikátem pravosti s poznámkou o geometrické konstrukci kompozice.'
        ],
        ar: [
          'أنا فنانة تشكيلية مستقلة أعمل أساساً بالألوان الزيتية والشمع البارد والأصباغ المعدنية الطبيعية على الكتان البلجيكي المُجهّز يدوياً. وإلى جانب عملي في المرسم، أمضيت أكثر من اثني عشر عاماً في تدريس الرياضيات ودراسة الهندسة والتفاضل والتكامل ونظرية الأعداد.',
          'بالنسبة لي، الرسم والرياضيات لغتان توأمتان لإدراك النظام الخفي في العالم. في قاعة الدرس، أساعد الطلاب على رؤية البراهين كقصص بصرية؛ وفي المرسم، أترك الملمس الغني لسكين الرسم يُليّن صرامة الأقواس الهندسية وتداخل الموجات وضوء المجسمات.',
          'تغادر كل لوحة أصلية المرسم موقّعة ومحمية بطبقة ورنيش أرشيفية، ومرفقة بشهادة أصالة موقّعة توثّق البنية الهندسية التي قامت عليها اللوحة.'
        ],
        en: [
          'I am a self-employed fine artist working primarily in oil, cold wax, and raw mineral pigments on hand-primed Belgian linen. Alongside my studio practice, I have spent over twelve years as a mathematics educator and lifelong student of geometry, calculus, and number theory.',
          'To me, painting and mathematics are twin languages for noticing hidden order. In the classroom, I help students see proofs as visual stories; in the studio, I let expressive palette-knife texture soften the rigor of compass arcs, wave interference, and polyhedral light.',
          'Every original painting leaves the studio signed, varnished, and accompanied by a signed Certificate of Authenticity noting the geometric construction behind the composition.'
        ]
      },
      contactEmail: 'studio@baraahmaya.art',
      contactLocation: {
        cs: 'Praha · Česká republika',
        ar: 'براغ · جمهورية التشيك',
        en: 'Prague · Czech Republic'
      },
      studioHours: {
        cs: 'Návštěvy po předchozí domluvě · Pojištěná přeprava v dřevěných bednách po celém světě',
        ar: 'الزيارات بموعد مسبق · شحن مؤمّن في صناديق خشبية إلى جميع أنحاء العالم',
        en: 'Visits by private appointment · Worldwide insured crate shipping'
      },
      defaultLanguage: 'cs',
      currencyDefault: 'CZK',
      exchangeRateEurToCzk: 25,
      accentTheme: 'lapis',
      showCourses: false,
      formspreeEndpoint: ''
    },
    products: [
      {
        id: 'art-01',
        catalogNo: 'No. 01',
        type: 'painting',
        title: { cs: 'Studie zlatého slunovratu', ar: 'دراسة الانقلاب الذهبي', en: 'Golden Solstice Study' },
        year: '2026',
        medium: {
          cs: 'Olej, pálený okr a 23k plátkové zlato na surovém lnu',
          ar: 'ألوان زيتية، صبغة المغرة المحروقة وورق ذهب عيار ٢٣ على كتان خام',
          en: 'Oil, burnt ochre pigment & 23k gold leaf on raw linen'
        },
        dimensions: '90 × 68 cm',
        priceCZK: 28500,
        priceEUR: 1140,
        available: true,
        featured: true,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_golden_solstice_1798605364486.jpg',
        mathNote: {
          cs: 'Konstruováno na vnořených děleních φ = (1 + √5)/2 s ručně hlazenými logaritmickými oblouky.',
          ar: 'بُنيت اللوحة على تقسيمات النسبة الذهبية φ = (1 + √5)/2 مع أقواس لوغاريتمية مذهّبة يدوياً.',
          en: 'Constructed on nested φ = (1 + √5)/2 divisions with hand-burnished logarithmic arcs.'
        },
        story: {
          cs: 'Malováno během šesti týdnů zimního ranního světla. Studie zlatého slunovratu vyvažuje surová vlákna nešepsovaného lnu proti rozmáchlým impastovým tahům pruské modři a teplé pálené sieny. Jemná spirála z 23karátového zlata ukotvuje pravý dolní horizont a připomíná, jak se přírodní eroze a matematická proporce setkávají v rovnováze.',
          ar: 'رُسمت على مدى ستة أسابيع في ضوء الصباح الشتوي، وتوازن «دراسة الانقلاب الذهبي» بين ألياف الكتان الخام وضربات كثيفة من الأزرق البروسي والمغرة الدافئة. يرسّخ لولب دقيق من ورق الذهب عيار ٢٣ الأفق السفلي الأيمن، مستحضراً التقاء التآكل الطبيعي بالتناسب الرياضي في لحظة اتزان.',
          en: 'Painted across six weeks of winter morning light, Golden Solstice Study balances raw, unprimed linen fibers against sweeping impasto strokes of Prussian blue and warm burnt sienna. A delicate 23-karat gold leaf spiral anchors the lower-right horizon, recalling how natural erosion and mathematical proportion converge at equilibrium.'
        },
        shippingNote: {
          cs: 'Zasíláno napnuté na rámu v zakázkové dřevěné přepravní bedně s plným pojištěním.',
          ar: 'تُشحن مشدودة وجاهزة للتعليق داخل صندوق خشبي مخصص مع تأمين شامل أثناء النقل.',
          en: 'Ships stretched and wired in a custom wooden art crate with full transit insurance.'
        }
      },
      {
        id: 'art-02',
        catalogNo: 'No. 02',
        type: 'painting',
        title: { cs: 'Lapisové harmonie II', ar: 'تناغمات اللازورد ٢', en: 'Lapis Harmonics II' },
        year: '2026',
        medium: {
          cs: 'Olej a studený vosk na šepsované březové desce',
          ar: 'ألوان زيتية وشمع بارد على لوح خشب بتولا مُجهّز',
          en: 'Oil & cold wax medium on gessoed birch panel'
        },
        dimensions: '60 × 80 cm',
        priceCZK: 22000,
        priceEUR: 880,
        available: true,
        featured: false,
        aspectRatio: '3:4',
        image: './src/assets/images/painting_lapis_harmonics_1798605364732.jpg',
        mathNote: {
          cs: 'Ryté křídově bílé křivky sledují superpozici sinusových vln y = sin(kx) + ½sin(2kx).',
          ar: 'الخطوط البيضاء المحفورة تتبع تراكب موجات الجيب y = sin(kx) + ½sin(2kx).',
          en: 'Incised chalk-white curves trace superposed sine waves y = sin(kx) + ½sin(2kx).'
        },
        story: {
          cs: 'Inspirováno Fourierovými řadami a večerním světlem na modrošedých kamenných fasádách. Tato vertikální deska vrství dvanáct průsvitných lazur ultramarínu, indiga a teplé pergamenové slonoviny.',
          ar: 'استلهمت هذه اللوحة العمودية من متسلسلات فورييه وضوء المساء على الواجهات الحجرية الزرقاء، حيث تتراكب اثنتا عشرة طبقة شفافة من اللازورد والنيلي والعاج الدافئ.',
          en: 'Inspired by Fourier series and evening light across blue stone facades, this vertical panel layers twelve translucent glazes of ultramarine, indigo, and warm parchment ivory.'
        },
        shippingNote: {
          cs: 'Připraveno k zavěšení na zapuštěném březovém rámu; zasíláno v archivním ochranném obalu.',
          ar: 'جاهزة للتعليق على إطار خشبي غائر؛ تُشحن في تغليف أرشيفي مبطّن.',
          en: 'Ready to hang on recessed birch cradle; shipped in archival foam-lined art packaging.'
        }
      },
      {
        id: 'art-03',
        catalogNo: 'No. 03',
        type: 'painting',
        title: { cs: 'České mnohostěny', ar: 'متعددات السطوح البوهيمية', en: 'Bohemian Polyhedra' },
        year: '2025',
        medium: {
          cs: 'Olej na ručně šepsovaném belgickém lnu',
          ar: 'ألوان زيتية على كتان بلجيكي مُجهّز يدوياً',
          en: 'Oil on hand-primed Belgian linen'
        },
        dimensions: '75 × 56 cm',
        priceCZK: 24800,
        priceEUR: 990,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_bohemian_polyhedra_1798605367469.jpg',
        mathNote: {
          cs: 'Tichý dialog mezi pravidelným dvacetistěnem (V − E + F = 2), koulí a proporčním kružítkem.',
          ar: 'حوار هادئ بين المجسم العشريني المنتظم (V − E + F = 2) والكرة والفرجار النسبي النحاسي.',
          en: 'A quiet dialogue between the regular icosahedron (V − E + F = 2), sphere, and proportional divider.'
        },
        story: {
          cs: 'Současná pocta renesančním zátiším z ateliéru. České mnohostěny shromažďují tři předměty z mého učitelského stolu — ručně foukaný český skleněný dvacetistěn, teplou alabastrovou kouli a mosazné proporční kružítko.',
          ar: 'تحية معاصرة لطبيعة المراسم الصامتة في عصر النهضة، تجمع اللوحة ثلاثة أشياء من مكتب التدريس الخاص بي: مجسم عشريني من الزجاج البوهيمي، وكرة من المرمر الدافئ، وفرجار نسبي نحاسي عتيق.',
          en: 'A contemporary nod to Renaissance studio still lifes, Bohemian Polyhedra gathers three objects from my teaching desk—a hand-blown Bohemian glass icosahedron, a warm alabaster sphere, and a brass proportional divider.'
        },
        shippingNote: {
          cs: 'Zasíláno napnuté na muzejních klínových lištách s certifikátem pravosti.',
          ar: 'تُشحن مشدودة على إطار خشبي متحفي مع شهادة أصالة موقّعة.',
          en: 'Ships stretched on museum-grade kiln-dried pine bars with Certificate of Authenticity.'
        }
      },
      {
        id: 'art-04',
        catalogNo: 'No. 04',
        type: 'painting',
        title: { cs: 'Eulerovo nokturno', ar: 'ليلية أويلر', en: "Euler's Nocturne" },
        year: '2025',
        medium: {
          cs: 'Olej na archivním lnu (kašírováno na desce)',
          ar: 'ألوان زيتية على كتان أرشيفي مثبّت على لوح',
          en: 'Oil on unstretched archival linen (mounted on panel)'
        },
        dimensions: '50 × 66 cm',
        priceCZK: 18500,
        priceEUR: 740,
        available: false,
        featured: false,
        aspectRatio: '3:4',
        image: './src/assets/images/painting_euler_nocturne_1798605367092.jpg',
        mathNote: {
          cs: 'Soustředné noční vlnky odrážejí periodický kruhový pohyb na komplexní jednotkové kružnici e^(iθ).',
          ar: 'التموجات الدائرية المتراكزة تستحضر الحركة الدورية على دائرة الوحدة المركّبة e^(iθ).',
          en: 'Concentric nocturnal ripples echo periodic circular motion on the complex unit circle e^(iθ).'
        },
        story: {
          cs: 'Namalováno podle soumrakových skic u řeky. Eulerovo nokturno rozjímá nad tichou rotační symetrií a zlatými vlnkami pod srpkem měsíce.',
          ar: 'رُسمت من تخطيطات الغسق على ضفة النهر، وتتأمل «ليلية أويلر» سكون التماثل الدوراني وتموجات الضوء الذهبي تحت الهلال.',
          en: "Painted from sketches made along the river at dusk, Euler's Nocturne meditates on quiet rotational symmetry and pale-gold ripples under a slender crescent moon."
        },
        shippingNote: {
          cs: 'Soukromá sbírka, Vídeň. Zakázky v příbuzné barevnosti na vyžádání.',
          ar: 'ضمن مجموعة خاصة في فيينا. يمكن طلب أعمال مخصصة بروح لونية مشابهة.',
          en: 'Private Collection, Vienna. Commissions in a related palette available upon request.'
        }
      },
      {
        id: 'art-05',
        catalogNo: 'No. 05',
        type: 'painting',
        title: { cs: 'Botanická teselace', ar: 'تبليط نباتي', en: 'Tessellation Botanica' },
        year: '2026',
        medium: {
          cs: 'Olejová lazura, přírodní umbra a archivní grafit na surovém lnu',
          ar: 'طبقات زيتية شفافة وأومبر طبيعي وغرافيت أرشيفي على كتان خام',
          en: 'Oil glaze, raw umber & archival graphite on raw linen'
        },
        dimensions: '80 × 60 cm',
        priceCZK: 21200,
        priceEUR: 850,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_tessellation_botanica_1798605366025.jpg',
        mathNote: {
          cs: 'Fylotaxní úhel rozbíhavosti spirály ≈ 137,5° ve spojení s rovnoramenným růstem komůrek loděnky.',
          ar: 'زاوية التباعد الحلزوني النباتي ≈ ١٣٧٫٥° مقترنة بنمو حجرات النوتيلوس اللوغاريتمي.',
          en: 'Phyllotaxis spiral divergence angle ≈ 137.5° paired with equiangular chamber growth.'
        },
        story: {
          cs: 'Botanický růst se řídí tichou matematickou úsporností. Původní konstrukční čáry tužkou a kružítkem zůstávají viditelné pod lazurami šalvějové zeleně, umbry a bronzu.',
          ar: 'يتّبع النمو النباتي اقتصاداً رياضياً هادئاً، حيث تبقى خطوط الإنشاء الهندسي بالقلم الرصاص والفرجار مرئية تحت الطبقات الشفافة من الأخضر المريمي والبرونز.',
          en: 'Botanical growth follows quiet mathematical economy. Initial compass-and-straightedge graphite construction lines remain visible beneath washes of forest sage, raw umber, and bronze.'
        },
        shippingNote: {
          cs: 'Ošetřeno matným UV archivním lakem; celosvětová sledovaná přeprava.',
          ar: 'محمية بورنيش أرشيفي غير لامع مقاوم للأشعة؛ شحن دولي مع رقم تتبّع.',
          en: 'Sealed with matte UV archival varnish; ships worldwide with tracked courier.'
        }
      },
      {
        id: 'art-06',
        catalogNo: 'No. 06',
        type: 'painting',
        title: { cs: 'Prvočíselné horizonty', ar: 'آفاق الأعداد الأولية', en: 'Prime Horizons' },
        year: '2025',
        medium: {
          cs: 'Silné olejové impasto špachtlí na surovém lnu',
          ar: 'ألوان زيتية كثيفة بسكين الرسم على كتان خام',
          en: 'Heavy impasto oil on raw linen canvas'
        },
        dimensions: '70 × 70 cm',
        priceCZK: 19600,
        priceEUR: 785,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_prime_horizons_1798605367325.jpg',
        mathNote: {
          cs: 'Šířky svislých i vodorovných polí odpovídají proporcím posloupnosti prvočísel 2, 3, 5, 7, 11.',
          ar: 'تتناسب أعراض الأعمدة الأفقية والرأسية مع متتالية الأعداد الأولية ٢، ٣، ٥، ٧، ١١.',
          en: 'Vertical and horizontal column widths correspond proportionally to the sequence 2, 3, 5, 7, 11.'
        },
        story: {
          cs: 'Vytvořeno výhradně širokými ocelovými špachtlemi. Prvočíselné horizonty převádějí rytmus prvočísel do teplých architektonických ploch benátské červeně, břidlicového indiga a sieny.',
          ar: 'بُنيت اللوحة بالكامل باستخدام سكاكين الرسم الفولاذية العريضة لترجمة إيقاع الأعداد الأولية إلى كتل لونية دافئة من الأحمر البندقي والنيلي والترابي.',
          en: 'Built strictly with wide steel palette knives, Prime Horizons translates the rhythm of prime numbers into warm architectural slabs of Venetian red, slate indigo, and raw sienna.'
        },
        shippingNote: {
          cs: 'Připraveno k zavěšení bez rámu nebo na přání v dubovém stínovém rámu.',
          ar: 'جاهزة للتعليق دون إطار أو داخل إطار بلوط طبيعي عائم حسب الطلب.',
          en: 'Ready to hang unframed or in a natural oak floater frame upon request.'
        }
      },
      {
        id: 'course-01',
        catalogNo: 'Course 01',
        type: 'course',
        title: { cs: 'Geometrie kompozice pro malíře', ar: 'هندسة التكوين للرسامين', en: 'Geometry of Composition for Painters' },
        year: '2026',
        medium: {
          cs: 'Online videokurz vlastním tempem · 8 HD lekcí + PDF pracovní listy',
          ar: 'دورة فيديو رقمية ذاتية الوتيرة · ٨ دروس عالية الدقة + أوراق عمل PDF',
          en: 'Self-paced Digital Video Course · 8 HD Lessons + PDF Worksheets'
        },
        dimensions: '4,5 hod.',
        priceCZK: 2400,
        priceEUR: 96,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_golden_solstice_1798605364486.jpg',
        mathNote: {
          cs: 'Zlaté obdélníky, harmonické osnovy, mřížky √2 a přirozená kompoziční rovnováha.',
          ar: 'تغطي المستطيلات الذهبية والشبكات التوافقية وجذر ٢ والتوازن البصري العضوي.',
          en: 'Covers golden rectangles, harmonic armatures, root-2 grids, and organic focal balance.'
        },
        story: {
          cs: 'Praktický kurz natočený v ateliéru, který malířům ukazuje, jak využívat klasické geometrické osnovy bez ztráty uvolněnosti tahu.',
          ar: 'دورة عملية مصوّرة في المرسم توضح للرسامين كيفية استخدام البنى الهندسية الكلاسيكية دون تقييد عفوية ضربات الفرشاة.',
          en: 'A practical, studio-filmed course showing painters how to use classical geometric armatures without stiffening their brushwork.'
        },
        shippingNote: {
          cs: 'Okamžitý digitální přístup doručený e-mailem po dokončení objednávky.',
          ar: 'يُرسل رابط الوصول الرقمي الفوري عبر البريد الإلكتروني فور إتمام الطلب.',
          en: 'Instant digital access link delivered via email upon purchase.'
        }
      },
      {
        id: 'course-02',
        catalogNo: 'Course 02',
        type: 'course',
        title: { cs: 'Vizuální matematická analýza a intuice', ar: 'التفاضل والتكامل البصري والحدس الرياضي', en: 'Visual Calculus & Mathematical Intuition' },
        year: '2026',
        medium: {
          cs: 'Digitální série lekcí · 10 ilustrovaných přednášek + průvodce příklady',
          ar: 'سلسلة دروس رقمية · ١٠ محاضرات مصوّرة + دليل تمارين',
          en: 'Digital Lesson Series · 10 Illustrated Lectures + Problem Guide'
        },
        dimensions: '6 hod.',
        priceCZK: 1950,
        priceEUR: 78,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_lapis_harmonics_1798605364732.jpg',
        mathNote: {
          cs: 'Limity, derivace, integrály a Fourierovy vlny vysvětlené pomocí ručně kreslené geometrie.',
          ar: 'النهايات والمشتقات والتكاملات وموجات فورييه مشروحة بالرسم الهندسي اليدوي.',
          en: 'Limits, derivatives, integrals, and Fourier waves taught through hand-drawn visual geometry.'
        },
        story: {
          cs: 'Určeno zvídavým studentům i tvořivým dospělým, kteří chtějí skutečně pochopit, proč diferenciální a integrální počet funguje.',
          ar: 'مُصمّمة للطلاب الفضوليين والعقول المبدعة الراغبة في فهم جوهر التفاضل والتكامل بصرياً بدلاً من حفظ القوانين الصماء.',
          en: 'Designed for curious adults, high school students, and creative minds who want to truly understand why calculus works.'
        },
        shippingNote: {
          cs: 'Okamžitý digitální přístup doručený e-mailem po dokončení objednávky.',
          ar: 'يُرسل رابط الوصول الرقمي الفوري عبر البريد الإلكتروني فور إتمام الطلب.',
          en: 'Instant digital access link delivered via email upon purchase.'
        }
      }
    ],
    videos: [
      {
        id: 'vid-01',
        title: {
          cs: 'Nanášení plátkového zlata podél Fibonacciho spirály na surový len',
          ar: 'تذهيب لولب فيبوناتشي بورق الذهب على الكتان الخام',
          en: 'Laying Gold Leaf Along a Fibonacci Spiral on Raw Linen'
        },
        category: 'Painting Process',
        duration: '12:18',
        date: { cs: 'Březen 2026', ar: 'مارس ٢٠٢٦', en: 'March 2026' },
        youtubeId: 'M7lc1UVf-VE',
        description: {
          cs: 'Klidný časosběr z ateliéru s komentářem: jak šepsuji belgický len, rýsuji kružítkem oblouky uhlem a pokládám 23karátové zlato na strukturované lazury páleného okru.',
          ar: 'فيلم هادئ من داخل المرسم مع شرح تفصيلي لطريقة تجهيز الكتان البلجيكي ورسم الأقواس بالفحم ووضع ورق الذهب عيار ٢٣ فوق طبقات الزيت.',
          en: 'A quiet studio time-lapse and commentary showing how I prime raw Belgian linen, map compass arcs in charcoal, and apply 23k gold leaf over textured burnt ochre oil glazes.'
        }
      },
      {
        id: 'vid-02',
        title: {
          cs: 'Proč Eulerova identita působí jako obraz',
          ar: 'لماذا تشبه متطابقة أويلر لوحة فنية',
          en: "Why Euler's Identity Feels Like a Painting"
        },
        category: 'Math Concepts',
        duration: '14:45',
        date: { cs: 'Únor 2026', ar: 'فبراير ٢٠٢٦', en: 'February 2026' },
        youtubeId: 'mvmuCPvRoWQ',
        description: {
          cs: 'Intuitivní vizuální průvodce rovnicí e^(iπ) + 1 = 0 skrze rotaci, růst a symetrii — kresleno krok za krokem na ateliérový papír.',
          ar: 'رحلة بصرية بديهية في معادلة e^(iπ) + 1 = 0 عبر الدوران والنمو والتماثل، مرسومة خطوة بخطوة على ورق المرسم.',
          en: 'An intuitive visual walk through e^(iπ) + 1 = 0 using rotation, growth, and symmetry—drawn step by step on studio paper so every symbol becomes tangible.'
        }
      },
      {
        id: 'vid-03',
        title: {
          cs: 'Míchání studeného vosku a ultramarínových lazur pro hloubku prostoru',
          ar: 'مزج الشمع البارد وطبقات اللازورد لخلق عمق بصري',
          en: 'Mixing Cold Wax & Ultramarine Glazes for Atmospheric Depth'
        },
        category: 'Painting Process',
        duration: '09:52',
        date: { cs: 'Leden 2026', ar: 'يناير ٢٠٢٦', en: 'January 2026' },
        youtubeId: 'aqz-KE-bpKQ',
        description: {
          cs: 'Jak médium studeného vosku proměňuje olejový pigment v zářivý matný povrch ideální pro rytí jemných geometrických linií a vlnových struktur.',
          ar: 'كيف يحوّل وسيط الشمع البارد الصبغة الزيتية إلى سطح مخملي مضيء مثالي لحفر الخطوط الهندسية الدقيقة.',
          en: 'How cold wax medium transforms oil pigment into a luminous, matte surface ideal for incising fine geometric lines and standing-wave textures.'
        }
      }
    ]
  };

  /* --------------------------------------------------------------------------
     4. Application State
     -------------------------------------------------------------------------- */
  const state = {
    lang: 'cs', // Czech default
    data: cloneDeep(DEFAULT_DATA),
    hasLocalOverride: false,
    currency: 'CZK',
    activeFilter: 'all',
    activeVideoFilter: 'all',
    cart: [],
    openWindows: new Map(),
    topZIndex: 62,
    adminTab: 'artworks',
    adminEditLang: 'cs',
    editingProductId: null,
    editingVideoId: null,
    pendingDeleteId: null,
    productDraft: null,
    contentDraft: null,
    videoDraft: null,
    firebaseUser: null,
    userProfile: null,
    isAdmin: false,
    authTab: 'signin',
    cloudConnected: false,
    cloudSiteLoaded: false,
    cloudProductsLoaded: false,
    cloudVideosLoaded: false,
    cloudProductCount: 0,
    cloudVideoCount: 0,
    lastPublishStatus: null,
    unsubscribeCloud: null,
    inboxOrders: [],
    inboxInquiries: [],
    inboxLoading: false,
    inboxError: ''
  };

  const AUTH_UI_STRINGS = {
    cs: {
      modalTitle: 'Účet a přihlášení',
      tabSignIn: 'Přihlásit se',
      tabSignUp: 'Vytvořit účet',
      tabAdmin: 'Administrátor',
      signInIntro: 'Přihlaste se svým uživatelským jménem (nebo e-mailem) a heslem uloženým ve Firebase.',
      usernameOrEmailLabel: 'Uživatelské jméno nebo e-mail',
      usernameOrEmailPlaceholder: 'např. anna_novak nebo email@domena.cz',
      usernameLabel: 'Uživatelské jméno',
      usernamePlaceholder: 'např. jana_galerie (3–24 znaků)',
      usernameHint: 'Písmena, číslice, tečka, podtržítko nebo pomlčka.',
      displayNameLabel: 'Zobrazované jméno',
      contactEmailLabel: 'Kontaktní e-mail',
      optionalPlaceholder: 'Volitelné',
      passwordLabel: 'Heslo',
      passwordPlaceholder: 'Zadejte heslo',
      passwordMinPlaceholder: 'Alespoň 6 znaků',
      confirmPasswordLabel: 'Potvrzení hesla',
      confirmPasswordPlaceholder: 'Zopakujte heslo',
      signInBtn: 'Přihlásit se',
      createAccountBtn: 'Vytvořit účet',
      switchToSignUp: 'Nemáte účet? Vytvořte si ho',
      switchToSignIn: 'Již máte účet? Přihlaste se',
      switchToAdmin: 'Přihlášení administrátora',
      adminIntro: 'Správa galerie, cen, objednávek a živé publikování přes Firebase pro účet administrátora (mayabaraha@gmail.com).',
      adminEmailLabel: 'E-mail administrátora',
      adminSignInBtn: 'Přihlásit jako administrátor',
      forgotPasswordBtn: 'Zapomenuté heslo?',
      backToVisitorBtn: 'Zpět na přihlášení návštěvníka',
      moreAdminOptions: 'Další možnosti administrátora (Google / lokální kód)',
      memberSubtitle: 'Váš účet je přihlášen přes Firebase.',
      saveProfileBtn: 'Uložit profil',
      memberRoleLabel: 'Člen',
      adminRoleLabel: 'Administrátor',
      adminShortLabel: 'Správa (Admin)',
      invalidUsernameLength: 'Uživatelské jméno musí mít 3 až 24 znaků.',
      invalidUsernameFormat: 'Použijte jen písmena (a–z), číslice, tečku, podtržítko nebo pomlčku (bez dvojité tečky).',
      reservedUsername: 'Toto uživatelské jméno je rezervováno. Zvolte jiné.',
      usernameTaken: 'Toto uživatelské jméno je již obsazené. Zvolte prosím jiné.',
      passwordMismatch: 'Zadaná hesla se neshodují.',
      weakPassword: 'Heslo musí mít alespoň 6 znaků.',
      invalidCredentials: 'Nesprávné uživatelské jméno/e-mail nebo heslo.',
      operationNotAllowed: 'V Firebase Console zapněte: Authentication → Sign-in method → Email/Password.',
      tooManyRequests: 'Příliš mnoho pokusů. Počkejte prosím chvíli a zkuste to znovu.',
      signInError: 'Přihlášení se nezdařilo ({code}).',
      accountCreatedToast: 'Účet @{username} byl vytvořen ve Firebase.',
      signedInMemberToast: 'Přihlášeno jako @{username}.',
      notAdminWarning: 'Přihlášeno jako @{username} — přístup administrátora je vyhrazen pro mayabaraha@gmail.com.',
      resetEnterEmail: 'Nejprve zadejte e-mail administrátora výše.',
      resetSentToast: 'Odkaz pro obnovení hesla byl odeslán na {email}.',
      profileSavedToast: 'Profil byl uložen.',
      profileSaveError: 'Profil se nepodařilo uložit. Zkontrolujte pravidla Firestore.',
      refreshVerifyBtn: 'Obnovit stav',
      verifyRefreshedToast: 'E-mail je ověřen — živé úpravy jsou aktivní.',
      verifyStillPendingToast: 'E-mail zatím není ověřen. Klikněte na odkaz ve své poště a zkuste znovu.',
      working: 'Pracuji…'
    },
    ar: {
      modalTitle: 'الحساب وتسجيل الدخول',
      tabSignIn: 'تسجيل الدخول',
      tabSignUp: 'إنشاء حساب',
      tabAdmin: 'المدير',
      signInIntro: 'سجّل الدخول باستخدام اسم المستخدم (أو البريد الإلكتروني) وكلمة المرور المحفوظة في Firebase.',
      usernameOrEmailLabel: 'اسم المستخدم أو البريد الإلكتروني',
      usernameOrEmailPlaceholder: 'مثال: sara_art أو email@domain.com',
      usernameLabel: 'اسم المستخدم',
      usernamePlaceholder: 'مثال: sara_gallery (3–24 حرفاً)',
      usernameHint: 'أحرف إنجليزية، أرقام، نقطة، شرطة سفلية أو شرطة.',
      displayNameLabel: 'الاسم الظاهر',
      contactEmailLabel: 'بريد التواصل',
      optionalPlaceholder: 'اختياري',
      passwordLabel: 'كلمة المرور',
      passwordPlaceholder: 'أدخل كلمة المرور',
      passwordMinPlaceholder: '6 أحرف على الأقل',
      confirmPasswordLabel: 'تأكيد كلمة المرور',
      confirmPasswordPlaceholder: 'أعد كتابة كلمة المرور',
      signInBtn: 'تسجيل الدخول',
      createAccountBtn: 'إنشاء حساب',
      switchToSignUp: 'ليس لديك حساب؟ أنشئ حساباً جديداً',
      switchToSignIn: 'لديك حساب بالفعل؟ سجّل الدخول',
      switchToAdmin: 'تسجيل دخول المدير',
      adminIntro: 'إدارة المعرض والأسعار والطلبات والنشر المباشر عبر Firebase لحساب المديرة (mayabaraha@gmail.com).',
      adminEmailLabel: 'بريد المدير الإلكتروني',
      adminSignInBtn: 'دخول كمدير',
      forgotPasswordBtn: 'نسيت كلمة المرور؟',
      backToVisitorBtn: 'العودة لدخول الزوار',
      moreAdminOptions: 'خيارات إضافية للمدير (Google / الرمز المحلي)',
      memberSubtitle: 'حسابك متصل الآن عبر Firebase.',
      saveProfileBtn: 'حفظ الملف',
      memberRoleLabel: 'عضو',
      adminRoleLabel: 'المدير',
      adminShortLabel: 'الإدارة (المدير)',
      invalidUsernameLength: 'يجب أن يتراوح اسم المستخدم بين 3 و24 حرفاً.',
      invalidUsernameFormat: 'استخدم أحرفاً إنجليزية أو أرقاماً أو (.) أو (_) أو (-) فقط.',
      reservedUsername: 'اسم المستخدم هذا محجوز. اختر اسماً آخر.',
      usernameTaken: 'اسم المستخدم هذا مستخدم بالفعل. اختر اسماً آخر.',
      passwordMismatch: 'كلمتا المرور غير متطابقتين.',
      weakPassword: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.',
      invalidCredentials: 'اسم المستخدم/البريد الإلكتروني أو كلمة المرور غير صحيحة.',
      operationNotAllowed: 'فعّل في Firebase Console: Authentication ← Sign-in method ← Email/Password.',
      tooManyRequests: 'محاولات كثيرة جداً. يرجى الانتظار قليلاً ثم المحاولة مجدداً.',
      signInError: 'تعذّر تسجيل الدخول ({code}).',
      accountCreatedToast: 'تم إنشاء الحساب @{username} وحفظه في Firebase.',
      signedInMemberToast: 'تم تسجيل الدخول كـ @{username}.',
      notAdminWarning: 'تم الدخول كـ @{username} — صلاحيات الإدارة مخصصة لحساب mayabaraha@gmail.com.',
      resetEnterEmail: 'أدخل بريد المدير الإلكتروني أعلاه أولاً.',
      resetSentToast: 'تم إرسال رابط إعادة تعيين كلمة المرور إلى {email}.',
      profileSavedToast: 'تم حفظ الملف الشخصي.',
      profileSaveError: 'تعذّر حفظ الملف. تحقق من قواعد Firestore.',
      refreshVerifyBtn: 'تحديث الحالة',
      verifyRefreshedToast: 'تم تأكيد البريد الإلكتروني — التعديلات المباشرة مفعّلة.',
      verifyStillPendingToast: 'لم يتم تأكيد البريد بعد. افتح الرابط في بريدك ثم أعد المحاولة.',
      working: 'جارٍ التنفيذ…'
    },
    en: {
      modalTitle: 'Account & Sign In',
      tabSignIn: 'Sign In',
      tabSignUp: 'Create Account',
      tabAdmin: 'Admin',
      signInIntro: 'Sign in with your username (or email) and password saved in Firebase.',
      usernameOrEmailLabel: 'Username or email',
      usernameOrEmailPlaceholder: 'e.g. anna_art or email@domain.com',
      usernameLabel: 'Username',
      usernamePlaceholder: 'e.g. anna_gallery (3–24 chars)',
      usernameHint: 'Letters, numbers, dot, underscore, or hyphen.',
      displayNameLabel: 'Display name',
      contactEmailLabel: 'Contact email',
      optionalPlaceholder: 'Optional',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      passwordMinPlaceholder: 'At least 6 characters',
      confirmPasswordLabel: 'Confirm password',
      confirmPasswordPlaceholder: 'Repeat password',
      signInBtn: 'Sign In',
      createAccountBtn: 'Create Account',
      switchToSignUp: 'No account yet? Create one',
      switchToSignIn: 'Already have an account? Sign in',
      switchToAdmin: 'Administrator sign-in',
      adminIntro: 'Manage artworks, prices, orders, and live Firebase publishing as Administrator (mayabaraha@gmail.com).',
      adminEmailLabel: 'Administrator email',
      adminSignInBtn: 'Sign in as Administrator',
      forgotPasswordBtn: 'Forgot password?',
      backToVisitorBtn: 'Back to visitor sign-in',
      moreAdminOptions: 'More admin options (Google / local passcode)',
      memberSubtitle: 'Your account is signed in with Firebase.',
      saveProfileBtn: 'Save Profile',
      memberRoleLabel: 'Member',
      adminRoleLabel: 'Administrator',
      adminShortLabel: 'Admin Studio',
      invalidUsernameLength: 'Username must be between 3 and 24 characters.',
      invalidUsernameFormat: 'Use letters, numbers, dots, underscores, or hyphens only (no double dots).',
      reservedUsername: 'That username is reserved. Please pick another one.',
      usernameTaken: 'That username is already taken. Please choose another.',
      passwordMismatch: 'Passwords do not match.',
      weakPassword: 'Password must be at least 6 characters.',
      invalidCredentials: 'Incorrect username/email or password.',
      operationNotAllowed: 'Enable Email/Password in Firebase Console → Authentication → Sign-in method.',
      tooManyRequests: 'Too many attempts. Please wait a moment and try again.',
      signInError: 'Sign-in failed ({code}).',
      accountCreatedToast: 'Account @{username} created and saved in Firebase.',
      signedInMemberToast: 'Signed in as @{username}.',
      notAdminWarning: 'Signed in as @{username} — administrator access is reserved for mayabaraha@gmail.com.',
      resetEnterEmail: 'Enter your administrator email above first.',
      resetSentToast: 'Password reset link sent to {email}.',
      profileSavedToast: 'Profile saved.',
      profileSaveError: 'Could not save profile. Check your Firestore rules.',
      refreshVerifyBtn: 'Refresh Status',
      verifyRefreshedToast: 'Email verified — live cloud publishing is active.',
      verifyStillPendingToast: 'Email is not verified yet. Open the link in your inbox, then try again.',
      working: 'Working…'
    }
  };
  UI_STRINGS.cs.auth = AUTH_UI_STRINGS.cs;
  UI_STRINGS.ar.auth = AUTH_UI_STRINGS.ar;
  UI_STRINGS.en.auth = AUTH_UI_STRINGS.en;

  /* --------------------------------------------------------------------------
     5. Localization & Translation Helpers
     -------------------------------------------------------------------------- */
  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Lookup UI dictionary key, e.g., t('gallery.heading') */
  function t(path, vars) {
    const dict = UI_STRINGS[state.lang] || UI_STRINGS.cs;
    const parts = path.split('.');
    let cur = dict;
    for (const part of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, part)) {
        cur = cur[part];
      } else {
        cur = null;
        break;
      }
    }
    if (cur == null) {
      // Fallback to Czech, then English
      let fb = UI_STRINGS.cs;
      for (const part of parts) fb = fb && fb[part];
      cur = fb != null ? fb : path;
    }
    if (typeof cur === 'string' && vars) {
      return cur.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : ''));
    }
    return cur;
  }

  /** Resolve a localized data field ({ cs, ar, en } or plain string) */
  function loc(value, lang) {
    const target = lang || state.lang;
    if (value == null) return '';
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value;
    if (typeof value === 'object') {
      return value[target] || value.cs || value.en || value.ar || '';
    }
    return String(value);
  }

  /** Ensure a value is normalized to { cs, ar, en } */
  function toLocalizedObj(value, fallback) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return {
        cs: value.cs || '',
        ar: value.ar || '',
        en: value.en || ''
      };
    }
    const str = typeof value === 'string' ? value : fallback || '';
    return { cs: str, ar: str, en: str };
  }

  function toLocalizedParagraphs(value) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return {
        cs: Array.isArray(value.cs) ? value.cs : [],
        ar: Array.isArray(value.ar) ? value.ar : [],
        en: Array.isArray(value.en) ? value.en : []
      };
    }
    const arr = Array.isArray(value) ? value : [];
    return { cs: arr.slice(), ar: arr.slice(), en: arr.slice() };
  }

  function translateVideoCategoryLabel(cat) {
    if (cat === 'Painting Process') return t('videos.catPainting');
    if (cat === 'Math Concepts') return t('videos.catMath');
    if (cat === 'Studio Notes') return t('videos.catStudio');
    return cat || '';
  }

  /**
   * Client-side auto-translator for Admin CMS item insertion/replacement.
   * Uses MyMemory public CORS endpoint (works directly on static GitHub Pages)
   * with a resilient fine-art/math glossary fallback if offline.
   */
  const GLOSSARY_FALLBACK = {
    'cs->en': [
      ['olej na plátně', 'oil on canvas'],
      ['olej na lnu', 'oil on linen'],
      ['studený vosk', 'cold wax'],
      ['plátkové zlato', 'gold leaf'],
      ['zlatý řez', 'golden ratio'],
      ['spirála', 'spiral'],
      ['obraz', 'painting'],
      ['k dispozici', 'available'],
      ['prodáno', 'sold']
    ],
    'cs->ar': [
      ['olej na plátně', 'ألوان زيتية على قماش'],
      ['olej na lnu', 'ألوان زيتية على كتان'],
      ['studený vosk', 'شمع بارد'],
      ['plátkové zlato', 'ورق ذهب'],
      ['zlatý řez', 'النسبة الذهبية'],
      ['spirála', 'لولب'],
      ['obraz', 'لوحة'],
      ['k dispozici', 'متاح'],
      ['prodáno', 'مباع']
    ],
    'en->cs': [
      ['oil on canvas', 'olej na plátně'],
      ['oil on linen', 'olej na lnu'],
      ['cold wax', 'studený vosk'],
      ['gold leaf', 'plátkové zlato'],
      ['golden ratio', 'zlatý řez'],
      ['spiral', 'spirála'],
      ['painting', 'obraz']
    ],
    'en->ar': [
      ['oil on canvas', 'ألوان زيتية على قماش'],
      ['oil on linen', 'ألوان زيتية على كتان'],
      ['cold wax', 'شمع بارد'],
      ['gold leaf', 'ورق ذهب'],
      ['golden ratio', 'النسبة الذهبية'],
      ['spiral', 'لولب'],
      ['painting', 'لوحة']
    ],
    'ar->cs': [
      ['ألوان زيتية على قماش', 'olej na plátně'],
      ['ألوان زيتية على كتان', 'olej na lnu'],
      ['شمع بارد', 'studený vosk'],
      ['ورق ذهب', 'plátkové zlato'],
      ['النسبة الذهبية', 'zlatý řez'],
      ['لوحة', 'obraz']
    ],
    'ar->en': [
      ['ألوان زيتية على قماش', 'oil on canvas'],
      ['ألوان زيتية على كتان', 'oil on linen'],
      ['شمع بارد', 'cold wax'],
      ['ورق ذهب', 'gold leaf'],
      ['النسبة الذهبية', 'golden ratio'],
      ['لوحة', 'painting']
    ]
  };

  function applyOfflineGlossary(text, fromLang, toLang) {
    let out = text;
    const pairs = GLOSSARY_FALLBACK[`${fromLang}->${toLang}`] || [];
    for (const [src, dst] of pairs) {
      out = out.replace(new RegExp(src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), dst);
    }
    return out;
  }

  async function translateText(text, fromLang, toLang) {
    const trimmed = String(text || '').trim();
    if (!trimmed || fromLang === toLang) return { text: trimmed, online: true };

    // Split long multi-paragraph strings so URL stays within safe query length
    const chunks = trimmed.split(/\n\n+/);
    const translatedChunks = [];
    let allOnline = true;

    for (const chunk of chunks) {
      const piece = chunk.slice(0, 480);
      try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(piece)}&langpair=${fromLang}|${toLang}`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5500);
        const resp = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (resp.ok) {
          const json = await resp.json();
          const candidate = json && json.responseData && json.responseData.translatedText;
          if (candidate && typeof candidate === 'string' && !/MYMEMORY WARNING/i.test(candidate)) {
            translatedChunks.push(candidate);
            continue;
          }
        }
        allOnline = false;
        translatedChunks.push(applyOfflineGlossary(chunk, fromLang, toLang));
      } catch (_) {
        allOnline = false;
        translatedChunks.push(applyOfflineGlossary(chunk, fromLang, toLang));
      }
    }

    return { text: translatedChunks.join('\n\n'), online: allOnline };
  }

  function formatMoney(amount, currency) {
    const num = Math.round(Number(amount) || 0);
    const locale = state.lang === 'ar' ? 'ar-EG' : state.lang === 'en' ? 'en-IE' : 'cs-CZ';
    if (currency === 'EUR') {
      return `€${num.toLocaleString(locale)}`;
    }
    const czkLabel = state.lang === 'ar' ? 'كرونة' : 'Kč';
    return `${num.toLocaleString(locale)} ${czkLabel}`;
  }

  function getProductPrice(product, currency) {
    const rate = Number(state.data.site.exchangeRateEurToCzk) || 25;
    if (currency === 'EUR') {
      return Number(product.priceEUR) || Math.round((Number(product.priceCZK) || 0) / rate);
    }
    return Number(product.priceCZK) || Math.round((Number(product.priceEUR) || 0) * rate);
  }

  function extractYouTubeId(input) {
    const raw = String(input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
    const match = raw.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 3000);
  }

  /* --------------------------------------------------------------------------
     6. Data Loading & Persistence
     -------------------------------------------------------------------------- */
  async function loadSiteData() {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.site && Array.isArray(parsed.products)) {
          state.data = normalizeData(parsed);
          state.hasLocalOverride = true;
        }
      }
    } catch (_) {}

    if (!state.hasLocalOverride && window.location.protocol.startsWith('http')) {
      try {
        const resp = await fetch('./gallery-data.json', { cache: 'no-cache' });
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.site && Array.isArray(json.products)) {
            state.data = normalizeData(json);
          }
        }
      } catch (_) {}
    }

    // Default strictly to Czech ('cs') unless user explicitly chose another language
    try {
      const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      state.lang = SUPPORTED_LANGS.includes(savedLang)
        ? savedLang
        : state.data.site.defaultLanguage || 'cs';
    } catch (_) {
      state.lang = 'cs';
    }
    state.adminEditLang = state.lang;

    try {
      const savedCurrency = localStorage.getItem(STORAGE_CURRENCY_KEY);
      state.currency = savedCurrency === 'EUR' || savedCurrency === 'CZK'
        ? savedCurrency
        : state.data.site.currencyDefault || 'CZK';
    } catch (_) {
      state.currency = state.data.site.currencyDefault || 'CZK';
    }

    try {
      const savedCart = JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || '[]');
      if (Array.isArray(savedCart)) {
        state.cart = savedCart.filter((item) => item && item.id && item.qty > 0);
      }
    } catch (_) {
      state.cart = [];
    }
  }

  function normalizeData(raw) {
    const mergedSite = Object.assign({}, DEFAULT_DATA.site, raw.site || {});
    return {
      site: mergedSite,
      products: Array.isArray(raw.products) ? raw.products : cloneDeep(DEFAULT_DATA.products),
      videos: Array.isArray(raw.videos) ? raw.videos : cloneDeep(DEFAULT_DATA.videos)
    };
  }

  function saveSiteDataToLocal() {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(state.data));
      state.hasLocalOverride = true;
      return true;
    } catch (_) {
      showToast(t('admin.quotaToast'));
      return false;
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
    } catch (_) {}
  }

  /* --------------------------------------------------------------------------
     6b. Live Firebase Bridge (Project: barahamhd)
     Subscribes all visitors to real-time Firestore updates while falling back
     gracefully to gallery-data.json until the artist publishes to Firestore.
     -------------------------------------------------------------------------- */
  let firebaseBridgeInitialized = false;

  function applyCloudSiteUpdate(cloudSite, meta) {
    if (meta && meta.hasPendingWrites) return;
    if (!cloudSite || typeof cloudSite !== 'object') {
      state.cloudSiteLoaded = false;
      if (document.getElementById('adminModal')?.classList.contains('is-open') && state.adminTab === 'sync') {
        renderAdminTab();
      }
      return;
    }
    state.cloudConnected = true;
    state.cloudSiteLoaded = true;
    state.data.site = Object.assign({}, DEFAULT_DATA.site, state.data.site, cloudSite);
    applyThemeAndSiteCopy();
    if (document.getElementById('adminModal')?.classList.contains('is-open') && state.adminTab === 'sync') {
      renderAdminTab();
    }
  }

  function applyCloudProductsUpdate(cloudProducts, meta) {
    if (meta && meta.hasPendingWrites) return;
    if (!Array.isArray(cloudProducts)) return;
    state.cloudConnected = true;
    state.cloudProductCount = cloudProducts.length;
    // Keep gallery-data.json fallback until Firestore has at least one product
    // (or once Firestore has already taken over this session so deletions reflect live)
    if (cloudProducts.length === 0 && !state.cloudProductsLoaded) {
      if (document.getElementById('adminModal')?.classList.contains('is-open') && state.adminTab === 'sync') {
        renderAdminTab();
      }
      return;
    }
    state.cloudProductsLoaded = true;
    state.data.products = cloudProducts;
    applyThemeAndSiteCopy();
    refreshOpenLightboxWindows();
    if (
      document.getElementById('adminModal')?.classList.contains('is-open') &&
      (state.adminTab === 'artworks' || state.adminTab === 'sync')
    ) {
      // Only refresh list if not actively typing in a form field
      const activeTag = document.activeElement?.tagName;
      if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
        renderAdminTab();
      }
    }
  }

  function applyCloudVideosUpdate(cloudVideos, meta) {
    if (meta && meta.hasPendingWrites) return;
    if (!Array.isArray(cloudVideos)) return;
    state.cloudConnected = true;
    state.cloudVideoCount = cloudVideos.length;
    if (cloudVideos.length === 0 && !state.cloudVideosLoaded) return;
    state.cloudVideosLoaded = true;
    state.data.videos = cloudVideos;
    applyThemeAndSiteCopy();
    if (
      document.getElementById('adminModal')?.classList.contains('is-open') &&
      (state.adminTab === 'videos' || state.adminTab === 'sync')
    ) {
      const activeTag = document.activeElement?.tagName;
      if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
        renderAdminTab();
      }
    }
  }

  function isLocalPasscodeUnlocked() {
    try {
      return sessionStorage.getItem(SESSION_ADMIN_KEY) === 'true';
    } catch (_) {
      return false;
    }
  }

  function isUserAdmin(user) {
    if (!user) return false;
    const fb = window.AtelierFirebase;
    if (fb && typeof fb.isAdminUser === 'function') return fb.isAdminUser(user);
    const email = String(user.email || '').trim().toLowerCase();
    return email === 'mayabaraha@gmail.com' || email === 'housamm81@gmail.com';
  }

  function getAccountHandle(user, profile) {
    if (profile && profile.username) return profile.username;
    const fb = window.AtelierFirebase;
    if (user?.email && fb && typeof fb.extractUsernameFromAuthEmail === 'function') {
      const u = fb.extractUsernameFromAuthEmail(user.email);
      if (u) return u;
    }
    if (user?.displayName) return user.displayName;
    if (user?.email) return user.email.split('@')[0];
    return 'member';
  }

  function syncAccountLabels() {
    let label = t('nav.account');
    let signedIn = false;
    if (state.isAdmin || isLocalPasscodeUnlocked()) {
      label = t('auth.adminShortLabel');
      signedIn = true;
    } else if (state.firebaseUser) {
      label = `@${getAccountHandle(state.firebaseUser, state.userProfile)}`;
      signedIn = true;
    }
    document.querySelectorAll('[data-bind="account-label"]').forEach((el) => {
      el.textContent = label;
      el.classList.toggle('is-signed-in', signedIn);
    });
  }

  function setAuthMessage(errMsg, successMsg) {
    const errEl = document.getElementById('adminAuthError');
    const okEl = document.getElementById('adminAuthSuccess');
    if (errEl) {
      errEl.hidden = !errMsg;
      errEl.textContent = errMsg || '';
    }
    if (okEl) {
      okEl.hidden = !successMsg;
      okEl.textContent = successMsg || '';
    }
  }

  function switchAuthTab(tabName) {
    const next = ['signin', 'signup', 'admin'].includes(tabName) ? tabName : 'signin';
    state.authTab = next;
    document.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      const active = btn.dataset.authTab === next;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-auth-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.authPanel !== next;
    });
    setAuthMessage('', '');
  }

  function populateMemberAccountView() {
    const formsView = document.getElementById('authFormsView');
    const memberView = document.getElementById('memberAccountView');
    if (formsView) formsView.hidden = true;
    if (memberView) memberView.hidden = false;

    const handle = getAccountHandle(state.firebaseUser, state.userProfile);
    const usernameEl = document.getElementById('memberProfileUsername');
    const roleEl = document.getElementById('memberProfileRole');
    const displayInput = document.getElementById('memberDisplayNameInput');
    const emailInput = document.getElementById('memberContactEmailInput');
    const fbEl = document.getElementById('memberProfileFeedback');

    if (usernameEl) usernameEl.textContent = `@${handle}`;
    if (roleEl) roleEl.textContent = t('auth.memberRoleLabel');
    if (displayInput) displayInput.value = state.userProfile?.displayName || state.firebaseUser?.displayName || handle;
    if (emailInput) {
      const realEmail =
        state.userProfile?.contactEmail ||
        (state.firebaseUser?.email && !window.AtelierFirebase?.isMemberAuthEmail?.(state.firebaseUser.email)
          ? state.firebaseUser.email
          : '');
      emailInput.value = realEmail;
    }
    if (fbEl) fbEl.hidden = true;
  }

  function showAuthFormsView(tabName) {
    const formsView = document.getElementById('authFormsView');
    const memberView = document.getElementById('memberAccountView');
    if (formsView) formsView.hidden = false;
    if (memberView) memberView.hidden = true;
    switchAuthTab(tabName || state.authTab || 'signin');
  }

  function bindFirebaseBridge(fb) {
    if (!fb || firebaseBridgeInitialized) return;
    firebaseBridgeInitialized = true;

    fb.onConnectionStateChange?.((connState) => {
      state.cloudConnectionState = connState;
      if (connState === 'online') state.cloudConnected = true;
      if (document.getElementById('adminModal')?.classList.contains('is-open') && state.adminTab === 'sync') {
        renderAdminTab();
      }
    });

    fb.onAuthChange(async (user) => {
      state.firebaseUser = user || null;
      state.isAdmin = Boolean(user && isUserAdmin(user));
      state.userProfile = null;

      if (user && state.isAdmin) {
        try {
          sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
        } catch (_) {}
      }

      if (user && !state.isAdmin) {
        state.userProfile = await fb.loadMyProfile?.(user.uid);
        if (document.getElementById('adminAuthModal')?.classList.contains('is-open')) {
          populateMemberAccountView();
        }
      }

      syncAccountLabels();
      renderAdminCloudBar();
      if (document.getElementById('adminModal')?.classList.contains('is-open')) {
        if (state.adminTab === 'inbox') {
          loadAndRenderInbox();
        } else if (state.adminTab === 'sync') {
          renderAdminTab();
        }
      }
    });

    state.unsubscribeCloud = fb.subscribePublicData({
      onSite: applyCloudSiteUpdate,
      onProducts: applyCloudProductsUpdate,
      onVideos: applyCloudVideosUpdate,
      onError: (err, op, path) => {
        console.warn(`Firestore listener (${op} ${path}):`, err?.message || err);
      }
    });

    window.addEventListener('pagehide', () => {
      if (typeof state.unsubscribeCloud === 'function') {
        state.unsubscribeCloud();
        state.unsubscribeCloud = null;
      }
    });
  }

  function initFirebaseBridge() {
    if (window.AtelierFirebase) {
      bindFirebaseBridge(window.AtelierFirebase);
    } else {
      window.addEventListener(
        'atelier-firebase-ready',
        (ev) => {
          bindFirebaseBridge(ev.detail || window.AtelierFirebase);
        },
        { once: true }
      );
    }
  }

  function formatAuthError(err) {
    const code = String(err?.code || 'unknown');
    if (code === 'auth/invalid-username-length') return t('auth.invalidUsernameLength');
    if (code === 'auth/invalid-username-format') return t('auth.invalidUsernameFormat');
    if (code === 'auth/reserved-username') return t('auth.reservedUsername');
    if (code === 'auth/username-already-in-use' || code === 'auth/email-already-in-use') return t('auth.usernameTaken');
    if (code === 'auth/weak-password') return t('auth.weakPassword');
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return t('auth.invalidCredentials');
    }
    if (code === 'auth/operation-not-allowed') return t('auth.operationNotAllowed');
    if (code === 'auth/too-many-requests') return t('auth.tooManyRequests');
    if (code === 'auth/unauthorized-domain') {
      return t('admin.googleUnauthorizedDomain', { host: window.location.hostname || 'current-domain' });
    }
    if (code === 'auth/popup-blocked') return t('admin.googlePopupBlocked');
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request' || code === 'auth/internal-error') {
      return t('admin.googlePopupClosed', { code });
    }
    return t('auth.signInError', { code });
  }

  function formatGoogleAuthError(err) {
    return formatAuthError(err);
  }

  async function triggerGoogleAdminSignIn(errorTargetEl) {
    const fb = window.AtelierFirebase;
    if (!fb) {
      const msg = t('auth.signInError', { code: 'firebase-not-loaded' });
      if (errorTargetEl) {
        errorTargetEl.hidden = false;
        errorTargetEl.textContent = msg;
      } else {
        showToast(msg);
      }
      return null;
    }
    try {
      const cred = await fb.signInWithGoogle();
      const user = cred?.user || fb.getCurrentUser();
      state.firebaseUser = user || null;
      state.isAdmin = Boolean(user && isUserAdmin(user));
      if (user) {
        if (state.isAdmin) {
          try {
            sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
          } catch (_) {}
          showToast(t('admin.googleSignedInToast', { email: user.email || 'Admin' }));
        } else {
          showToast(t('auth.notAdminWarning', { username: getAccountHandle(user, state.userProfile) }));
        }
        if (errorTargetEl) errorTargetEl.hidden = true;
        syncAccountLabels();
      }
      return user;
    } catch (err) {
      console.warn('Google sign-in failed:', err?.code || err?.message || err);
      const msg = formatGoogleAuthError(err);
      if (errorTargetEl) {
        errorTargetEl.hidden = false;
        errorTargetEl.textContent = msg;
      } else {
        showToast(msg);
      }
      return null;
    }
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    state.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (_) {}
    applyThemeAndSiteCopy();
    refreshOpenLightboxWindows();
    if (document.getElementById('adminModal')?.classList.contains('is-open')) {
      renderAdminTab();
    }
  }

  /* --------------------------------------------------------------------------
     7. Hydrate Language, Direction (RTL/LTR), Theme & Static Copy
     -------------------------------------------------------------------------- */
  function applyThemeAndSiteCopy() {
    const s = state.data.site;
    const isRtl = state.lang === 'ar';

    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', s.accentTheme || 'lapis');

    // Sync language switcher active buttons
    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      const active = btn.dataset.langSwitch === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Hydrate all static UI strings
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    const siteTitle = loc(s.title);
    document.querySelectorAll('[data-bind="site-title"]').forEach((el) => {
      el.textContent = siteTitle;
    });
    syncAccountLabels();

    if (s.avatarImage) {
      document.querySelectorAll('[data-bind="artist-avatar"]').forEach((img) => {
        if (!img.dataset.avatarFallbackBound) {
          img.dataset.avatarFallbackBound = '1';
          img.addEventListener('error', () => {
            if (img.dataset.avatarFallbackTried) return;
            img.dataset.avatarFallbackTried = '1';
            if (img.getAttribute('src')?.includes('./assets/aistudio/')) {
              img.src = img.getAttribute('src').replace('./assets/aistudio/', './public/assets/aistudio/');
            }
          });
        }
        img.src = s.avatarImage;
        img.alt = siteTitle;
      });
    }

    const footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());

    if (document.body.dataset.page === 'home') {
      document.title = `${siteTitle} — ${t('pageTitleHomeSuffix')}`;
      setText('heroKicker', loc(s.heroKicker));
      setText('heroHeading', loc(s.heroHeading));
      setText('heroSubtitle', loc(s.heroSubtitle));
      setText('heroCtaBtn', loc(s.heroCtaText));
      setText('aboutHeading', loc(s.aboutHeading));
      setText('aboutLead', loc(s.aboutLead));
      setText('contactLocationText', loc(s.contactLocation));
      setText('contactHoursText', loc(s.studioHours));

      const emailLink = document.getElementById('contactEmailLink');
      if (emailLink) {
        emailLink.textContent = s.contactEmail;
        emailLink.href = `mailto:${s.contactEmail}`;
      }

      const proseEl = document.getElementById('aboutProse');
      if (proseEl) {
        const parasObj = toLocalizedParagraphs(s.aboutParagraphs);
        const paragraphs = parasObj[state.lang].length
          ? parasObj[state.lang]
          : parasObj.cs.length
          ? parasObj.cs
          : parasObj.en;
        proseEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      }

      const featured =
        state.data.products.find((p) => p.id === s.heroFeaturedId) ||
        state.data.products.find((p) => p.featured && p.type === 'painting') ||
        state.data.products.find((p) => p.type === 'painting') ||
        state.data.products[0];

      if (featured) {
        const heroImg = document.getElementById('heroFeaturedImg');
        if (heroImg) {
          heroImg.src = featured.image;
          heroImg.alt = `${loc(featured.title)} — ${loc(featured.medium)}`;
        }
        setText('heroFeaturedTitle', loc(featured.title));
        setText('heroFeaturedDims', featured.dimensions);
        setText('heroFeaturedMeta', `${featured.catalogNo} · ${featured.year}`);
        const heroBtn = document.getElementById('heroFeaturedBtn');
        if (heroBtn) heroBtn.dataset.productId = featured.id;
      }

      const coursesBtn = document.getElementById('coursesFilterBtn');
      if (coursesBtn) {
        const hasCourses = state.data.products.some((p) => p.type === 'course');
        coursesBtn.hidden = !(s.showCourses && hasCourses);
        if (coursesBtn.hidden && state.activeFilter === 'course') {
          state.activeFilter = 'all';
        }
      }

      syncCurrencyButtons();
      renderGallery();
    }

    if (document.body.dataset.page === 'videos') {
      document.title = `${t('pageTitleVideosPrefix')} — ${siteTitle}`;
      renderVideos();
    }

    renderCart();
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }

  function syncCurrencyButtons() {
    document.querySelectorAll('[data-currency]').forEach((btn) => {
      const isActive = btn.dataset.currency === state.currency;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /* --------------------------------------------------------------------------
     8. Paintings Gallery & Shop Rendering
     -------------------------------------------------------------------------- */
  function renderGallery() {
    const grid = document.getElementById('artworkGrid');
    if (!grid) return;

    const showCourses = Boolean(state.data.site.showCourses);
    const items = state.data.products.filter((item) => {
      if (!showCourses && item.type === 'course') return false;
      if (state.activeFilter === 'available') return item.type === 'painting' && item.available;
      if (state.activeFilter === 'sold') return item.type === 'painting' && !item.available;
      if (state.activeFilter === 'course') return item.type === 'course';
      return true;
    });

    if (items.length === 0) {
      grid.innerHTML = `<div class="empty-state"><p>${escapeHtml(t('gallery.empty'))}</p></div>`;
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const title = loc(item.title);
        const medium = loc(item.medium);
        const priceFormatted = formatMoney(getProductPrice(item, state.currency), state.currency);
        const statusText =
          item.type === 'course'
            ? t('gallery.statusCourse')
            : item.available
            ? t('gallery.statusAvailable')
            : t('gallery.statusSold');
        const statusClass = item.available ? 'status-available-text' : 'status-sold-text';
        const inCart = state.cart.some((c) => c.id === item.id);
        const actionLabel = !item.available
          ? t('gallery.inquire')
          : inCart && item.type === 'painting'
          ? t('gallery.inCart')
          : t('gallery.addToCart');

        return `
          <article class="artwork-card" data-product-id="${escapeHtml(item.id)}">
            <div class="artwork-frame" data-open-lightbox="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="${escapeHtml(title)}">
              <div class="artwork-fallback" aria-hidden="true">
                <span class="mono" style="font-size:0.75rem;">${escapeHtml(item.catalogNo)}</span>
                <span class="artwork-fallback-title">${escapeHtml(title)}</span>
              </div>
              <img
                class="artwork-img"
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(title)} — ${escapeHtml(medium)}"
                loading="lazy"
                referrerpolicy="no-referrer"
                onerror="this.style.display='none'"
              />
              <div class="artwork-hover-overlay">
                <div class="overlay-top-meta">
                  <span class="overlay-title">${escapeHtml(title)}</span>
                  <span class="overlay-price">${escapeHtml(priceFormatted)}</span>
                </div>
                <div class="overlay-actions">
                  <button type="button" class="overlay-btn" data-open-lightbox="${escapeHtml(item.id)}">
                    ${escapeHtml(t('gallery.viewDetails'))}
                  </button>
                  <button
                    type="button"
                    class="overlay-btn overlay-btn-primary"
                    data-quick-action="${item.available ? 'cart' : 'inquire'}"
                    data-product-id="${escapeHtml(item.id)}"
                  >
                    ${escapeHtml(actionLabel)}
                  </button>
                </div>
              </div>
            </div>

            <div class="artwork-info">
              <div class="artwork-meta-line">
                <span class="mono">${escapeHtml(item.catalogNo)}</span>
                <span aria-hidden="true">·</span>
                <span class="mono">${escapeHtml(item.dimensions)}</span>
                <span aria-hidden="true">·</span>
                <span class="${statusClass}">${escapeHtml(statusText)}</span>
              </div>
              <div class="artwork-title-row">
                <button type="button" class="artwork-title-btn" data-open-lightbox="${escapeHtml(item.id)}">
                  ${escapeHtml(title)}
                </button>
                <span class="artwork-price">${escapeHtml(priceFormatted)}</span>
              </div>
              <p class="artwork-medium">${escapeHtml(medium)}</p>
              <div class="artwork-mobile-actions">
                <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-open-lightbox="${escapeHtml(item.id)}">
                  ${escapeHtml(t('gallery.inspect'))}
                </button>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  style="flex:1;"
                  data-quick-action="${item.available ? 'cart' : 'inquire'}"
                  data-product-id="${escapeHtml(item.id)}"
                >
                  ${escapeHtml(actionLabel)}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     9. Movable, Scalable Multi-Window Floating Lightbox
     -------------------------------------------------------------------------- */
  function buildLightboxInnerHtml(product) {
    const title = loc(product.title);
    const medium = loc(product.medium);
    const story = loc(product.story);
    const mathNote = loc(product.mathNote);
    const shippingNote = loc(product.shippingNote);
    const primaryCurrency = state.currency;
    const secondaryCurrency = primaryCurrency === 'CZK' ? 'EUR' : 'CZK';
    const primaryPrice = formatMoney(getProductPrice(product, primaryCurrency), primaryCurrency);
    const secondaryPrice = formatMoney(getProductPrice(product, secondaryCurrency), secondaryCurrency);
    const typeLabel = product.type === 'course' ? t('gallery.typeCourse') : t('gallery.typePainting');

    return `
      <header class="lightbox-titlebar" data-drag-handle>
        <div class="lightbox-titlebar-left">
          <span class="lightbox-win-cat">${escapeHtml(product.catalogNo)}</span>
          <span class="lightbox-win-title">${escapeHtml(title)}</span>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="win-ctrl-btn" data-win-action="reset">${escapeHtml(t('lightbox.reset'))}</button>
          <button type="button" class="win-ctrl-btn" data-win-action="maximize" title="${escapeHtml(t('lightbox.maximizeTitle'))}">&#9723;</button>
          <button type="button" class="win-ctrl-btn win-ctrl-close" data-win-action="close" aria-label="${escapeHtml(t('lightbox.closeLabel'))}">&times;</button>
        </div>
      </header>

      <div class="lightbox-body">
        <div class="lightbox-canvas-pane" data-canvas-pane>
          <img
            class="lightbox-zoom-img"
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(title)}"
            referrerpolicy="no-referrer"
            draggable="false"
          />
          <div class="lightbox-zoom-bar" role="group">
            <button type="button" class="win-ctrl-btn" data-zoom="out" aria-label="-">&minus;</button>
            <span class="zoom-readout" data-zoom-readout>100%</span>
            <button type="button" class="win-ctrl-btn" data-zoom="in" aria-label="+">+</button>
            <button type="button" class="win-ctrl-btn" data-zoom="reset">1:1</button>
          </div>
        </div>

        <div class="lightbox-info-pane">
          <div>
            <div class="artwork-meta-line" style="margin-bottom:0.35rem;">
              <span class="mono">${escapeHtml(product.catalogNo)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(typeLabel)}</span>
              <span aria-hidden="true">·</span>
              <span class="${product.available ? 'status-available-text' : 'status-sold-text'}">
                ${escapeHtml(product.available ? t('gallery.statusAvailable') : t('gallery.statusSold'))}
              </span>
            </div>
            <h3 class="lightbox-artwork-heading">${escapeHtml(title)}</h3>
          </div>

          <dl class="lightbox-meta-list">
            <div class="lightbox-meta-item">
              <dt>${escapeHtml(t('lightbox.year'))}</dt>
              <dd class="mono">${escapeHtml(product.year || '—')}</dd>
            </div>
            <div class="lightbox-meta-item">
              <dt>${escapeHtml(product.type === 'course' ? t('lightbox.duration') : t('lightbox.dimensions'))}</dt>
              <dd class="mono">${escapeHtml(product.dimensions || '—')}</dd>
            </div>
            <div class="lightbox-meta-item">
              <dt>${escapeHtml(t('lightbox.medium'))}</dt>
              <dd>${escapeHtml(medium || '—')}</dd>
            </div>
          </dl>

          <p class="lightbox-story">${escapeHtml(story)}</p>

          ${
            mathNote
              ? `<div class="lightbox-math-note">
                   <strong>${escapeHtml(t('lightbox.mathNoteHeading'))}</strong>
                   <span>${escapeHtml(mathNote)}</span>
                 </div>`
              : ''
          }

          ${
            shippingNote
              ? `<p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${escapeHtml(shippingNote)}</p>`
              : ''
          }

          <div class="lightbox-purchase-bar">
            <div class="lightbox-price-line">
              <span class="lightbox-price-primary">${escapeHtml(primaryPrice)}</span>
              <span class="lightbox-price-secondary">${escapeHtml(secondaryPrice)}</span>
            </div>
            ${
              product.available
                ? `<button type="button" class="btn btn-primary" data-win-add-cart="${escapeHtml(product.id)}">
                     ${escapeHtml(t('gallery.addToCart'))}
                   </button>`
                : `<button type="button" class="btn btn-secondary" data-win-inquire="${escapeHtml(product.id)}">
                     ${escapeHtml(t('lightbox.soldInquire'))}
                   </button>`
            }
          </div>
        </div>
      </div>

      <div class="resize-handle resize-handle-e" data-resize="e" aria-hidden="true"></div>
      <div class="resize-handle resize-handle-s" data-resize="s" aria-hidden="true"></div>
      <div class="resize-handle resize-handle-sw" data-resize="sw" aria-hidden="true"></div>
      <div class="resize-handle resize-handle-se" data-resize="se" aria-hidden="true"></div>
    `;
  }

  function openLightboxWindow(productId) {
    const product = state.data.products.find((p) => p.id === productId);
    const stage = document.getElementById('lightboxStage');
    if (!product || !stage) return;

    if (state.openWindows.has(productId)) {
      focusWindow(state.openWindows.get(productId).el);
      return;
    }

    const offsetIndex = state.openWindows.size % 5;
    const defaultWidth = Math.min(920, window.innerWidth - 48);
    const defaultHeight = Math.min(620, window.innerHeight - 64);
    const defaultLeft = Math.max(
      20,
      Math.min(
        window.innerWidth - defaultWidth - 20,
        Math.round((window.innerWidth - defaultWidth) / 2) + offsetIndex * 28
      )
    );
    const defaultTop = Math.max(
      20,
      Math.min(
        window.innerHeight - defaultHeight - 20,
        Math.round((window.innerHeight - defaultHeight) / 2) + offsetIndex * 24
      )
    );

    const winEl = document.createElement('section');
    winEl.className = 'lightbox-window';
    winEl.setAttribute('role', 'dialog');
    winEl.setAttribute('aria-label', loc(product.title));
    winEl.dataset.productId = product.id;
    winEl.style.left = `${defaultLeft}px`;
    winEl.style.top = `${defaultTop}px`;
    winEl.style.width = `${defaultWidth}px`;
    winEl.style.height = `${defaultHeight}px`;
    winEl.innerHTML = buildLightboxInnerHtml(product);

    const winState = {
      id: product.id,
      el: winEl,
      zoom: 1,
      panX: 0,
      panY: 0,
      defaults: { left: defaultLeft, top: defaultTop, width: defaultWidth, height: defaultHeight }
    };

    stage.appendChild(winEl);
    state.openWindows.set(product.id, winState);
    focusWindow(winEl);
    wireLightboxInteractions(winState);
  }

  function refreshOpenLightboxWindows() {
    state.openWindows.forEach((winState, id) => {
      const product = state.data.products.find((p) => p.id === id);
      if (!product) {
        closeLightboxWindow(id);
        return;
      }
      winState.el.innerHTML = buildLightboxInnerHtml(product);
      wireLightboxInteractions(winState);
      const zoomImg = winState.el.querySelector('.lightbox-zoom-img');
      const zoomReadout = winState.el.querySelector('[data-zoom-readout]');
      if (zoomImg) {
        zoomImg.style.transform = `translate(${winState.panX}px, ${winState.panY}px) scale(${winState.zoom})`;
      }
      if (zoomReadout) {
        zoomReadout.textContent = `${Math.round(winState.zoom * 100)}%`;
      }
    });
  }

  function focusWindow(winEl) {
    state.topZIndex += 1;
    winEl.style.zIndex = String(state.topZIndex);
  }

  function closeLightboxWindow(productId) {
    const winState = state.openWindows.get(productId);
    if (!winState) return;
    winState.el.remove();
    state.openWindows.delete(productId);
  }

  function wireLightboxInteractions(winState) {
    const winEl = winState.el;
    const titlebar = winEl.querySelector('[data-drag-handle]');
    const canvasPane = winEl.querySelector('[data-canvas-pane]');
    const zoomImg = winEl.querySelector('.lightbox-zoom-img');
    const zoomReadout = winEl.querySelector('[data-zoom-readout]');

    function applyZoomTransform(isDraggingPan) {
      if (winState.zoom <= 1) {
        winState.panX = 0;
        winState.panY = 0;
      }
      zoomImg.classList.toggle('is-dragging', Boolean(isDraggingPan));
      zoomImg.style.transform = `translate(${winState.panX}px, ${winState.panY}px) scale(${winState.zoom})`;
      zoomReadout.textContent = `${Math.round(winState.zoom * 100)}%`;
      canvasPane.classList.toggle('is-pannable', winState.zoom > 1);
    }

    function setZoom(nextZoom) {
      winState.zoom = Math.max(1, Math.min(4, Math.round(nextZoom * 100) / 100));
      applyZoomTransform(false);
    }

    if (!winEl.dataset.listenersAttached) {
      winEl.dataset.listenersAttached = 'true';
      winEl.addEventListener('pointerdown', () => focusWindow(winEl));

      winEl.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-win-action]');
        if (actionBtn) {
          const action = actionBtn.dataset.winAction;
          if (action === 'close') closeLightboxWindow(winState.id);
          else if (action === 'maximize') winEl.classList.toggle('is-maximized');
          else if (action === 'reset') {
            winEl.classList.remove('is-maximized');
            winEl.style.left = `${winState.defaults.left}px`;
            winEl.style.top = `${winState.defaults.top}px`;
            winEl.style.width = `${winState.defaults.width}px`;
            winEl.style.height = `${winState.defaults.height}px`;
            winState.panX = 0;
            winState.panY = 0;
            winState.zoom = 1;
            const img = winEl.querySelector('.lightbox-zoom-img');
            const rd = winEl.querySelector('[data-zoom-readout]');
            if (img) img.style.transform = 'translate(0px, 0px) scale(1)';
            if (rd) rd.textContent = '100%';
          }
          return;
        }

        const zoomBtn = e.target.closest('[data-zoom]');
        if (zoomBtn) {
          const img = winEl.querySelector('.lightbox-zoom-img');
          const rd = winEl.querySelector('[data-zoom-readout]');
          const cp = winEl.querySelector('[data-canvas-pane]');
          const dir = zoomBtn.dataset.zoom;
          if (dir === 'in') winState.zoom = Math.min(4, Math.round((winState.zoom + 0.35) * 100) / 100);
          else if (dir === 'out') winState.zoom = Math.max(1, Math.round((winState.zoom - 0.35) * 100) / 100);
          else if (dir === 'reset') {
            winState.zoom = 1;
            winState.panX = 0;
            winState.panY = 0;
          }
          if (winState.zoom <= 1) {
            winState.panX = 0;
            winState.panY = 0;
          }
          if (img) img.style.transform = `translate(${winState.panX}px, ${winState.panY}px) scale(${winState.zoom})`;
          if (rd) rd.textContent = `${Math.round(winState.zoom * 100)}%`;
          if (cp) cp.classList.toggle('is-pannable', winState.zoom > 1);
          return;
        }

        const addCartBtn = e.target.closest('[data-win-add-cart]');
        if (addCartBtn) {
          addToCart(addCartBtn.dataset.winAddCart);
          return;
        }

        const inquireBtn = e.target.closest('[data-win-inquire]');
        if (inquireBtn) {
          const prod = state.data.products.find((p) => p.id === inquireBtn.dataset.winInquire);
          closeLightboxWindow(winState.id);
          prefillContactInquiry(prod);
        }
      });
    }

    titlebar.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      winEl.classList.toggle('is-maximized');
    });

    titlebar.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || window.innerWidth <= 768) return;
      if (winEl.classList.contains('is-maximized')) return;
      e.preventDefault();
      focusWindow(winEl);
      const startX = e.clientX;
      const startY = e.clientY;
      const rect = winEl.getBoundingClientRect();

      function onMove(ev) {
        const nextLeft = Math.max(-rect.width + 120, Math.min(window.innerWidth - 120, rect.left + (ev.clientX - startX)));
        const nextTop = Math.max(8, Math.min(window.innerHeight - 52, rect.top + (ev.clientY - startY)));
        winEl.style.left = `${nextLeft}px`;
        winEl.style.top = `${nextTop}px`;
      }
      function onUp() {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    winEl.querySelectorAll('[data-resize]').forEach((handle) => {
      handle.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 768) return;
        e.preventDefault();
        e.stopPropagation();
        winEl.classList.remove('is-maximized');
        focusWindow(winEl);

        const dir = handle.dataset.resize;
        const startX = e.clientX;
        const startY = e.clientY;
        const rect = winEl.getBoundingClientRect();
        const minW = 460;
        const minH = 380;

        function onMove(ev) {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          if (dir.includes('e')) {
            winEl.style.width = `${Math.max(minW, Math.min(window.innerWidth - rect.left - 12, rect.width + dx))}px`;
          }
          if (dir.includes('s')) {
            winEl.style.height = `${Math.max(minH, Math.min(window.innerHeight - rect.top - 12, rect.height + dy))}px`;
          }
          if (dir.includes('w')) {
            const clampedDx = Math.min(rect.width - minW, Math.max(-rect.left + 12, dx));
            winEl.style.left = `${rect.left + clampedDx}px`;
            winEl.style.width = `${rect.width - clampedDx}px`;
          }
        }
        function onUp() {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        }
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    canvasPane.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        setZoom(winState.zoom + (e.deltaY < 0 ? 0.25 : -0.25));
      },
      { passive: false }
    );

    canvasPane.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.lightbox-zoom-bar') || winState.zoom <= 1) return;
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const origPanX = winState.panX;
      const origPanY = winState.panY;

      function onMove(ev) {
        const limit = (winState.zoom - 1) * 260;
        winState.panX = Math.max(-limit, Math.min(limit, origPanX + (ev.clientX - startX)));
        winState.panY = Math.max(-limit, Math.min(limit, origPanY + (ev.clientY - startY)));
        applyZoomTransform(true);
      }
      function onUp() {
        applyZoomTransform(false);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  }

  function prefillContactInquiry(product) {
    const topic = document.getElementById('contactTopic');
    const msg = document.getElementById('contactMessage');
    const section = document.getElementById('contact');
    if (product && msg) {
      if (topic) topic.value = product.available ? 'acquisition' : 'commission';
      msg.value = t(product.available ? 'contact.prefillAvailable' : 'contact.prefillSold', {
        title: loc(product.title),
        catalogNo: product.catalogNo,
        dimensions: product.dimensions
      });
    }
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      if (msg) setTimeout(() => msg.focus(), 400);
    }
  }

  /* --------------------------------------------------------------------------
     10. Shopping Cart Drawer & Modular handleCheckout
     -------------------------------------------------------------------------- */
  function addToCart(productId) {
    const product = state.data.products.find((p) => p.id === productId);
    if (!product || !product.available) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      if (product.type === 'painting') {
        showToast(t('cart.alreadyInCart', { title: loc(product.title) }));
        openCartDrawer();
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ id: product.id, qty: 1 });
    }

    saveCart();
    renderCart();
    renderGallery();
    showToast(t('cart.addedToast', { title: loc(product.title) }));
    openCartDrawer();
  }

  function updateCartQuantity(productId, delta) {
    const idx = state.cart.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    const product = state.data.products.find((p) => p.id === productId);
    const nextQty = state.cart[idx].qty + delta;

    if (nextQty <= 0) state.cart.splice(idx, 1);
    else if (product && product.type === 'painting') state.cart[idx].qty = 1;
    else state.cart[idx].qty = nextQty;

    saveCart();
    renderCart();
    renderGallery();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((i) => i.id !== productId);
    saveCart();
    renderCart();
    renderGallery();
  }

  function getHydratedCartItems() {
    return state.cart
      .map((entry) => {
        const product = state.data.products.find((p) => p.id === entry.id);
        if (!product) return null;
        return {
          product,
          qty: product.type === 'painting' ? 1 : entry.qty,
          unitPriceCZK: getProductPrice(product, 'CZK'),
          unitPriceEUR: getProductPrice(product, 'EUR')
        };
      })
      .filter(Boolean);
  }

  function renderCart() {
    const countEl = document.getElementById('headerCartCount');
    const container = document.getElementById('cartItemsContainer');
    const subtotalPrimaryEl = document.getElementById('cartSubtotalPrimary');
    const subtotalSecondaryEl = document.getElementById('cartSubtotalSecondary');
    const checkoutBtn = document.getElementById('proceedCheckoutBtn');

    const items = getHydratedCartItems();
    const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
    if (countEl) countEl.textContent = `(${totalCount})`;

    const totalCZK = items.reduce((sum, item) => sum + item.unitPriceCZK * item.qty, 0);
    const totalEUR = items.reduce((sum, item) => sum + item.unitPriceEUR * item.qty, 0);

    const primaryCurrency = state.currency;
    const secondaryCurrency = primaryCurrency === 'CZK' ? 'EUR' : 'CZK';
    if (subtotalPrimaryEl) {
      subtotalPrimaryEl.textContent = formatMoney(primaryCurrency === 'CZK' ? totalCZK : totalEUR, primaryCurrency);
    }
    if (subtotalSecondaryEl) {
      subtotalSecondaryEl.textContent = `≈ ${formatMoney(secondaryCurrency === 'CZK' ? totalCZK : totalEUR, secondaryCurrency)}`;
    }
    if (checkoutBtn) checkoutBtn.disabled = items.length === 0;

    if (!container) return;
    if (items.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--ink-secondary);">
          <p style="margin:0 0 0.5rem;font-family:var(--font-display);font-size:1.35rem;color:var(--ink-primary);">${escapeHtml(t('cart.emptyTitle'))}</p>
          <p style="margin:0;font-size:0.88rem;">${escapeHtml(t('cart.emptyDesc'))}</p>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map(({ product, qty }) => {
        const title = loc(product.title);
        const linePrice = formatMoney(getProductPrice(product, primaryCurrency) * qty, primaryCurrency);
        const isPainting = product.type === 'painting';
        return `
          <div class="cart-item">
            <img class="cart-item-thumb" src="${escapeHtml(product.image)}" alt="${escapeHtml(title)}" referrerpolicy="no-referrer" />
            <div>
              <h3 class="cart-item-title">${escapeHtml(title)}</h3>
              <div class="cart-item-meta">
                <span>${escapeHtml(isPainting ? t('cart.physicalLabel') : t('cart.digitalLabel'))}</span>
                <span aria-hidden="true"> · </span>
                <span class="mono">${escapeHtml(linePrice)}</span>
              </div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(product.id)}" aria-label="-">&minus;</button>
                  <span class="qty-value">${qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(product.id)}" ${isPainting ? 'disabled' : ''} aria-label="+">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-cart-remove="${escapeHtml(product.id)}">${escapeHtml(t('cart.remove'))}</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openCartDrawer() {
    document.getElementById('cartBackdrop')?.classList.add('is-open');
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
  }

  function closeCartDrawer() {
    document.getElementById('cartBackdrop')?.classList.remove('is-open');
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  /**
   * MODULAR PAYMENT INTEGRATION ENTRY POINT: handleCheckout(cartItems, customerData)
   * Plug Stripe Payment Links, PayPal Checkout, or Czech GoPay/Comgate redirect here.
   */
  async function handleCheckout(cartItems, customerData) {
    const orderRef = `BM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const currency = state.currency;
    const totalCZK = cartItems.reduce((s, item) => s + item.unitPriceCZK * item.qty, 0);
    const totalEUR = cartItems.reduce((s, item) => s + item.unitPriceEUR * item.qty, 0);

    const order = {
      orderRef,
      createdAt: new Date().toISOString(),
      lang: state.lang,
      currency,
      totalCZK,
      totalEUR,
      customer: customerData,
      savedToCloud: false,
      items: cartItems.map(({ product, qty, unitPriceCZK, unitPriceEUR }) => ({
        id: product.id,
        catalogNo: product.catalogNo,
        type: product.type,
        title: loc(product.title),
        qty,
        unitPriceCZK,
        unitPriceEUR
      }))
    };

    if (window.AtelierFirebase) {
      try {
        const res = await window.AtelierFirebase.submitOrder(order);
        if (res && res.saved) {
          order.savedToCloud = true;
        }
      } catch (_) {
        // Non-blocking fallback so collector always receives order summary & mailto
      }
    }

    return order;
  }

  function openCheckoutModal() {
    const items = getHydratedCartItems();
    if (items.length === 0) return;

    closeCartDrawer();
    const modal = document.getElementById('checkoutModal');
    const body = document.getElementById('checkoutModalBody');
    if (!modal || !body) return;

    const hasPhysical = items.some((i) => i.product.type === 'painting');
    const hasDigital = items.some((i) => i.product.type === 'course');
    const primaryCurrency = state.currency;
    const totalPrimary = items.reduce(
      (sum, item) => sum + getProductPrice(item.product, primaryCurrency) * item.qty,
      0
    );

    body.innerHTML = `
      <div>
        <h3 style="margin:0 0 0.75rem;font-family:var(--font-display);font-size:1.3rem;">${escapeHtml(t('checkout.summaryHeading'))}</h3>
        <ul class="checkout-summary-list">
          ${items
            .map(
              ({ product, qty }) => `
              <li>
                <span>
                  <strong>${escapeHtml(loc(product.title))}</strong>
                  <span style="color:var(--ink-muted);font-size:0.82rem;">
                    (${escapeHtml(product.type === 'painting' ? t('checkout.physicalShort') : `${t('checkout.digitalShort')} × ${qty}`)})
                  </span>
                </span>
                <span class="mono">${escapeHtml(formatMoney(getProductPrice(product, primaryCurrency) * qty, primaryCurrency))}</span>
              </li>
            `
            )
            .join('')}
          <li style="font-weight:600;">
            <span>${escapeHtml(t('checkout.estimatedTotal'))}</span>
            <span class="mono">${escapeHtml(formatMoney(totalPrimary, primaryCurrency))}</span>
          </li>
        </ul>
      </div>

      <form id="checkoutForm">
        <div class="form-grid">
          <div class="form-field">
            <label class="form-label" for="buyerName">${escapeHtml(t('checkout.nameLabel'))}</label>
            <input class="form-input" id="buyerName" name="name" type="text" required placeholder="${escapeHtml(t('checkout.namePlaceholder'))}" />
          </div>
          <div class="form-field">
            <label class="form-label" for="buyerEmail">${escapeHtml(t('checkout.emailLabel'))}</label>
            <input class="form-input" id="buyerEmail" name="email" type="email" required placeholder="collector@example.com" />
          </div>

          ${
            hasPhysical
              ? `
                <div class="form-field full-width">
                  <div class="shipping-notice-box">
                    <strong>${escapeHtml(t('checkout.shippingNoticeTitle'))}</strong> ${escapeHtml(t('checkout.shippingNoticeBody'))}
                  </div>
                </div>
                <div class="form-field full-width">
                  <label class="form-label" for="buyerAddress">${escapeHtml(t('checkout.addressLabel'))}</label>
                  <input class="form-input" id="buyerAddress" name="address" type="text" required placeholder="${escapeHtml(t('checkout.addressPlaceholder'))}" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="buyerCity">${escapeHtml(t('checkout.cityLabel'))}</label>
                  <input class="form-input" id="buyerCity" name="city" type="text" required placeholder="${escapeHtml(t('checkout.cityPlaceholder'))}" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="buyerCountry">${escapeHtml(t('checkout.countryLabel'))}</label>
                  <input class="form-input" id="buyerCountry" name="country" type="text" required value="${escapeHtml(t('checkout.countryDefault'))}" />
                </div>
                <div class="form-field full-width">
                  <label class="form-label" for="buyerShippingNote">${escapeHtml(t('checkout.shippingNoteLabel'))}</label>
                  <input class="form-input" id="buyerShippingNote" name="shippingNote" type="text" placeholder="${escapeHtml(t('checkout.shippingNotePlaceholder'))}" />
                </div>
              `
              : ''
          }

          ${
            hasDigital
              ? `
                <div class="form-field full-width">
                  <div class="shipping-notice-box">
                    <strong>${escapeHtml(t('checkout.digitalNoticeTitle'))}</strong> ${escapeHtml(t('checkout.digitalNoticeBody'))}
                  </div>
                </div>
              `
              : ''
          }
        </div>

        <div class="form-footer">
          <span class="form-note">${escapeHtml(t('checkout.gatewayStubNote'))}</span>
          <button type="submit" class="btn btn-primary">${escapeHtml(t('checkout.confirmBtn'))}</button>
        </div>
      </form>
    `;

    openModal('checkoutModal');

    const form = document.getElementById('checkoutForm');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const fd = new FormData(form);
      const customerData = {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        city: String(fd.get('city') || '').trim(),
        country: String(fd.get('country') || '').trim(),
        shippingNote: String(fd.get('shippingNote') || '').trim()
      };

      const order = await handleCheckout(items, customerData);

      state.cart = [];
      saveCart();
      renderCart();
      renderGallery();

      const sl = t('checkout.summaryLines');
      const summaryPlain = [
        `${sl.header} ${order.orderRef}`,
        `${sl.collector}: ${customerData.name} (${customerData.email})`,
        customerData.address ? `${sl.shipping}: ${customerData.address}, ${customerData.city}, ${customerData.country}` : '',
        customerData.shippingNote ? `${sl.note}: ${customerData.shippingNote}` : '',
        '',
        sl.selectedWorks,
        ...order.items.map(
          (it) =>
            `- ${it.title} (${it.catalogNo}) × ${it.qty} — ${formatMoney(
              order.currency === 'CZK' ? it.unitPriceCZK * it.qty : it.unitPriceEUR * it.qty,
              order.currency
            )}`
        ),
        '',
        `${sl.total}: ${formatMoney(order.currency === 'CZK' ? order.totalCZK : order.totalEUR, order.currency)}`
      ]
        .filter(Boolean)
        .join('\n');

      const mailtoHref = `mailto:${encodeURIComponent(state.data.site.contactEmail)}?subject=${encodeURIComponent(
        `${sl.header} ${order.orderRef} — ${loc(state.data.site.title)}`
      )}&body=${encodeURIComponent(summaryPlain)}`;

      body.innerHTML = `
        <div class="confirmation-box">
          <div class="confirmation-ref">${escapeHtml(t('checkout.refPrefix'))} ${escapeHtml(order.orderRef)}</div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.65rem;">${escapeHtml(t('checkout.thankYou', { name: customerData.name }))}</h3>
          ${
            order.savedToCloud
              ? `<div class="shipping-notice-box" style="margin:0;">${escapeHtml(t('checkout.savedCloudNote'))}</div>`
              : ''
          }
          <p style="margin:0;color:var(--ink-secondary);font-size:0.94rem;">${escapeHtml(t('checkout.confirmationBody'))}</p>
          <pre style="margin:0;padding:1rem;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:4px;font-family:var(--font-mono);font-size:0.78rem;white-space:pre-wrap;overflow-x:auto;">${escapeHtml(summaryPlain)}</pre>
          <div class="sync-actions">
            <a class="btn btn-primary" href="${mailtoHref}">${escapeHtml(t('checkout.sendEmailBtn'))}</a>
            <button type="button" class="btn btn-secondary" id="copyOrderSummaryBtn">${escapeHtml(t('checkout.copySummaryBtn'))}</button>
            <button type="button" class="btn btn-ghost" data-close-modal="checkoutModal">${escapeHtml(t('checkout.closeBtn'))}</button>
          </div>
        </div>
      `;

      document.getElementById('copyOrderSummaryBtn')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(summaryPlain).then(
          () => showToast(t('checkout.copiedToast')),
          () => showToast(t('checkout.copyFallbackToast'))
        );
      });
    });
  }

  /* --------------------------------------------------------------------------
     11. Videos & Lessons Page (videos.html)
     -------------------------------------------------------------------------- */
  function renderVideos() {
    const grid = document.getElementById('videoGrid');
    if (!grid) return;

    const videos = (state.data.videos || []).filter((v) => {
      if (state.activeVideoFilter === 'all') return true;
      return v.category === state.activeVideoFilter;
    });

    if (videos.length === 0) {
      grid.innerHTML = `<div class="empty-state"><p>${escapeHtml(t('videos.empty'))}</p></div>`;
      return;
    }

    grid.innerHTML = videos
      .map((video) => {
        const safeId = extractYouTubeId(video.youtubeId);
        const title = loc(video.title);
        const desc = loc(video.description);
        const dateStr = loc(video.date);
        return `
          <article class="video-card">
            <div class="video-embed-wrap">
              ${
                safeId
                  ? `<iframe
                       src="https://www.youtube-nocookie.com/embed/${escapeHtml(safeId)}?rel=0"
                       title="${escapeHtml(title)}"
                       loading="lazy"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                       allowfullscreen
                     ></iframe>`
                  : `<div class="artwork-fallback"><span>${escapeHtml(t('videos.invalidYoutube'))}</span></div>`
              }
            </div>
            <div class="video-card-body">
              <div class="artwork-meta-line">
                <span>${escapeHtml(translateVideoCategoryLabel(video.category))}</span>
                <span aria-hidden="true">·</span>
                <span class="mono">${escapeHtml(video.duration || '')}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(dateStr)}</span>
              </div>
              <h2 class="video-card-title">${escapeHtml(title)}</h2>
              <p class="video-card-desc">${escapeHtml(desc)}</p>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     12. Contact Form
     -------------------------------------------------------------------------- */
  function wireContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('contactFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const fd = new FormData(form);
      const endpoint = (state.data.site.formspreeEndpoint || '').trim();
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const topicSelect = document.getElementById('contactTopic');
      const topicText = topicSelect?.options[topicSelect.selectedIndex]?.text || String(fd.get('topic') || '');
      const message = String(fd.get('message') || '').trim();

      let savedCloud = false;
      if (window.AtelierFirebase) {
        try {
          const res = await window.AtelierFirebase.submitInquiry({
            name,
            email,
            topic: topicText,
            message,
            lang: state.lang
          });
          if (res && res.saved) savedCloud = true;
        } catch (_) {}
      }

      if (endpoint && /^https:\/\/formspree\.io\/f\//.test(endpoint)) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: fd
          });
          if (res.ok) {
            feedback.hidden = false;
            feedback.textContent = t('contact.sentDirect', { name, topic: topicText });
            form.reset();
            return;
          }
        } catch (_) {}
      }

      if (savedCloud) {
        feedback.hidden = false;
        feedback.textContent = t('contact.sentCloud', { name, topic: topicText });
        form.reset();
        return;
      }

      const mailto = `mailto:${encodeURIComponent(state.data.site.contactEmail)}?subject=${encodeURIComponent(
        `[${topicText}] ${name}`
      )}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;

      feedback.hidden = false;
      feedback.innerHTML = `
        ${escapeHtml(t('contact.sentLocalBefore'))}<strong>${escapeHtml(name)}</strong>${escapeHtml(t('contact.sentLocalAfter'))}
        <a href="${mailto}" style="color:var(--accent);text-decoration:underline;">${escapeHtml(t('contact.openEmailApp'))}</a>.
      `;
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     13. Password-Protected Admin CMS-Lite Panel WITH Built-In Translation
     Every insert or edit of an artwork, site copy, or video offers:
      - Trilingual tabs (Čeština / العربية / English)
      - One-click "Translate to Other Languages" button
      - "Auto-translate other languages on save" option
     -------------------------------------------------------------------------- */
  function openAdminFlow(preferredTab) {
    if (state.isAdmin || isLocalPasscodeUnlocked()) {
      openAdminDashboard();
      return;
    }
    if (state.firebaseUser && !state.isAdmin) {
      populateMemberAccountView();
      openModal('adminAuthModal');
      return;
    }
    showAuthFormsView(typeof preferredTab === 'string' ? preferredTab : 'signin');
    openModal('adminAuthModal');
    setTimeout(() => {
      if (state.authTab === 'admin') {
        document.getElementById('adminEmailInput')?.focus();
      } else if (state.authTab === 'signup') {
        document.getElementById('authSignUpUsername')?.focus();
      } else {
        document.getElementById('authSignInIdentity')?.focus();
      }
    }, 60);
  }

  function renderAdminCloudBar() {
    const bar = document.getElementById('adminCloudBar');
    if (!bar) return;

    if (state.firebaseUser && state.isAdmin) {
      const email = state.firebaseUser.email || state.firebaseUser.displayName || 'Admin';
      bar.innerHTML = `
        <div class="admin-cloud-status">
          <strong>${escapeHtml(t('admin.cloudLiveLabel'))}</strong>
          <span class="mono">${escapeHtml(email)}</span>
        </div>
        <div class="admin-cloud-bar-actions">
          <button type="button" class="btn btn-ghost btn-sm" id="adminCloudSignOutBtn">
            ${escapeHtml(t('admin.signOutBtn'))}
          </button>
        </div>
      `;
      document.getElementById('adminCloudSignOutBtn')?.addEventListener('click', async () => {
        try {
          await window.AtelierFirebase?.signOutAdmin();
          try {
            sessionStorage.removeItem(SESSION_ADMIN_KEY);
          } catch (_) {}
          state.firebaseUser = null;
          state.userProfile = null;
          state.isAdmin = false;
          state.inboxOrders = [];
          state.inboxInquiries = [];
          syncAccountLabels();
          closeModal('adminModal');
          showToast(t('admin.googleSignedOutToast'));
        } catch (_) {}
      });
    } else {
      bar.innerHTML = `
        <div class="admin-cloud-status">
          <span>${escapeHtml(t('admin.cloudLocalLabel'))}</span>
        </div>
        <div class="admin-cloud-bar-actions">
          <button type="button" class="btn btn-primary btn-sm" id="adminCloudSignInBtn">
            ${escapeHtml(t('auth.adminSignInBtn'))}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="adminLockLocalBtn">
            ${escapeHtml(t('admin.signOutBtn'))}
          </button>
        </div>
      `;
      document.getElementById('adminCloudSignInBtn')?.addEventListener('click', () => {
        closeModal('adminModal');
        showAuthFormsView('admin');
        openModal('adminAuthModal');
        setTimeout(() => document.getElementById('adminEmailInput')?.focus(), 60);
      });
      document.getElementById('adminLockLocalBtn')?.addEventListener('click', () => {
        try {
          sessionStorage.removeItem(SESSION_ADMIN_KEY);
        } catch (_) {}
        syncAccountLabels();
        closeModal('adminModal');
      });
    }
  }

  function openAdminDashboard() {
    closeModal('adminAuthModal');
    state.adminEditLang = state.lang;
    initDraftsForCurrentTab();
    renderAdminCloudBar();
    renderAdminTab();
    openModal('adminModal');
  }

  function createEmptyProductDraft() {
    return {
      id: null,
      catalogNo: `No. 0${state.data.products.length + 1}`,
      type: 'painting',
      available: true,
      year: String(new Date().getFullYear()),
      dimensions: '',
      priceCZK: 18000,
      priceEUR: 720,
      image: '',
      featured: false,
      aspectRatio: '4:3',
      title: { cs: '', ar: '', en: '' },
      medium: { cs: '', ar: '', en: '' },
      mathNote: { cs: '', ar: '', en: '' },
      story: { cs: '', ar: '', en: '' },
      shippingNote: {
        cs: 'Zasíláno napnuté v pojištěné dřevěné bedně.',
        ar: 'تُشحن مشدودة داخل صندوق خشبي مؤمّن.',
        en: 'Ships stretched in an insured wooden art crate.'
      }
    };
  }

  function createProductDraftFromItem(item) {
    return {
      id: item.id,
      catalogNo: item.catalogNo || '',
      type: item.type || 'painting',
      available: Boolean(item.available),
      year: item.year || '',
      dimensions: item.dimensions || '',
      priceCZK: Number(item.priceCZK) || 0,
      priceEUR: Number(item.priceEUR) || 0,
      image: item.image || '',
      featured: Boolean(item.featured),
      aspectRatio: item.aspectRatio || '4:3',
      title: toLocalizedObj(item.title),
      medium: toLocalizedObj(item.medium),
      mathNote: toLocalizedObj(item.mathNote),
      story: toLocalizedObj(item.story),
      shippingNote: toLocalizedObj(item.shippingNote)
    };
  }

  function createContentDraft() {
    const s = state.data.site;
    const paras = toLocalizedParagraphs(s.aboutParagraphs);
    return {
      accentTheme: s.accentTheme || 'lapis',
      contactEmail: s.contactEmail || '',
      avatarImage: s.avatarImage || '',
      formspreeEndpoint: s.formspreeEndpoint || '',
      showCourses: Boolean(s.showCourses),
      heroFeaturedId: s.heroFeaturedId || '',
      title: toLocalizedObj(s.title),
      heroKicker: toLocalizedObj(s.heroKicker),
      heroHeading: toLocalizedObj(s.heroHeading),
      heroSubtitle: toLocalizedObj(s.heroSubtitle),
      aboutHeading: toLocalizedObj(s.aboutHeading),
      aboutLead: toLocalizedObj(s.aboutLead),
      aboutParagraphsText: {
        cs: paras.cs.join('\n\n'),
        ar: paras.ar.join('\n\n'),
        en: paras.en.join('\n\n')
      },
      contactLocation: toLocalizedObj(s.contactLocation),
      studioHours: toLocalizedObj(s.studioHours)
    };
  }

  function createEmptyVideoDraft() {
    return {
      id: null,
      category: 'Painting Process',
      duration: '10:00',
      youtubeId: '',
      title: { cs: '', ar: '', en: '' },
      date: {
        cs: new Date().toLocaleDateString('cs-CZ', { month: 'long', year: 'numeric' }),
        ar: new Date().toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' }),
        en: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      },
      description: { cs: '', ar: '', en: '' }
    };
  }

  function createVideoDraftFromItem(v) {
    return {
      id: v.id,
      category: v.category || 'Painting Process',
      duration: v.duration || '',
      youtubeId: v.youtubeId || '',
      title: toLocalizedObj(v.title),
      date: toLocalizedObj(v.date),
      description: toLocalizedObj(v.description)
    };
  }

  function initDraftsForCurrentTab() {
    if (state.adminTab === 'artworks') {
      const existing = state.editingProductId
        ? state.data.products.find((p) => p.id === state.editingProductId)
        : null;
      state.productDraft = existing ? createProductDraftFromItem(existing) : createEmptyProductDraft();
    } else if (state.adminTab === 'content') {
      state.contentDraft = createContentDraft();
    } else if (state.adminTab === 'videos') {
      const existing = state.editingVideoId
        ? state.data.videos.find((v) => v.id === state.editingVideoId)
        : null;
      state.videoDraft = existing ? createVideoDraftFromItem(existing) : createEmptyVideoDraft();
    }
  }

  function renderAdminLangToolbar(btnId) {
    const active = state.adminEditLang;
    return `
      <div class="admin-translate-bar">
        <div class="admin-lang-pills" role="group" aria-label="${escapeHtml(t('admin.editLangLabel'))}">
          <span style="font-size:0.78rem;color:var(--ink-muted);margin-inline-end:0.35rem;">${escapeHtml(t('admin.editLangLabel'))}</span>
          <button type="button" class="admin-lang-btn ${active === 'cs' ? 'is-active' : ''}" data-edit-lang="cs">Čeština (CS)</button>
          <button type="button" class="admin-lang-btn ${active === 'ar' ? 'is-active' : ''}" data-edit-lang="ar">العربية (AR)</button>
          <button type="button" class="admin-lang-btn ${active === 'en' ? 'is-active' : ''}" data-edit-lang="en">English (EN)</button>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="${btnId}">
          ${escapeHtml(t('admin.translateNowBtn'))}
        </button>
      </div>
    `;
  }

  function renderAdminTab() {
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.adminTab === state.adminTab);
    });

    renderAdminCloudBar();
    const container = document.getElementById('adminTabContent');
    if (!container) return;

    if (state.adminTab === 'artworks') renderAdminArtworksTab(container);
    else if (state.adminTab === 'content') renderAdminContentTab(container);
    else if (state.adminTab === 'videos') renderAdminVideosTab(container);
    else if (state.adminTab === 'inbox') renderAdminInboxTab(container);
    else if (state.adminTab === 'sync') renderAdminSyncTab(container);
  }

  /* ---- Admin Tab 1: Artworks & Shop ---- */
  function renderAdminArtworksTab(container) {
    if (!state.productDraft) initDraftsForCurrentTab();
    const d = state.productDraft;
    const elang = state.adminEditLang;
    const isEdit = Boolean(d.id);
    const dirAttr = elang === 'ar' ? 'dir="rtl"' : 'dir="ltr"';

    container.innerHTML = `
      <div class="admin-layout-split">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
            <strong style="font-size:0.95rem;">${escapeHtml(t('admin.catalogItems'))} (${state.data.products.length})</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="adminNewProductBtn">${escapeHtml(t('admin.newArtworkBtn'))}</button>
          </div>
          <div class="admin-list">
            ${state.data.products
              .map(
                (p) => `
                <div class="admin-list-row">
                  <img class="admin-thumb" src="${escapeHtml(p.image)}" alt="" referrerpolicy="no-referrer" />
                  <div style="min-width:0;">
                    <div class="admin-row-title">${escapeHtml(loc(p.title))}</div>
                    <div class="admin-row-meta mono">
                      ${escapeHtml(p.catalogNo)} · ${escapeHtml(p.type === 'course' ? t('gallery.statusCourse') : t('gallery.typePainting'))} · ${escapeHtml(formatMoney(p.priceCZK, 'CZK'))} · ${escapeHtml(p.available ? t('gallery.statusAvailable') : t('gallery.statusSold'))}
                    </div>
                  </div>
                  <div class="admin-row-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-admin-edit-product="${escapeHtml(p.id)}">${escapeHtml(t('admin.editBtn'))}</button>
                    <button type="button" class="btn btn-danger btn-sm" data-admin-delete-product="${escapeHtml(p.id)}">
                      ${escapeHtml(state.pendingDeleteId === p.id ? t('admin.confirmDeleteBtn') : t('admin.deleteBtn'))}
                    </button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="admin-form-box">
          <h3 style="margin:0 0 0.85rem;font-family:var(--font-display);font-size:1.35rem;">
            ${isEdit ? `${escapeHtml(t('admin.editArtworkHeading'))}: ${escapeHtml(loc(d.title))}` : escapeHtml(t('admin.addArtworkHeading'))}
          </h3>

          ${renderAdminLangToolbar('translateProductBtn')}

          <form id="adminProductForm">
            <div class="form-grid">
              <div class="form-field full-width">
                <label class="form-label" for="prodTitle">${escapeHtml(t('admin.titleLabel'))} (${elang.toUpperCase()})</label>
                <input class="form-input" ${dirAttr} id="prodTitle" name="title" type="text" required value="${escapeHtml(d.title[elang])}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodType">${escapeHtml(t('admin.typeLabel'))}</label>
                <select class="form-select" id="prodType" name="type">
                  <option value="painting" ${d.type === 'painting' ? 'selected' : ''}>${escapeHtml(t('admin.typePaintingOpt'))}</option>
                  <option value="course" ${d.type === 'course' ? 'selected' : ''}>${escapeHtml(t('admin.typeCourseOpt'))}</option>
                </select>
              </div>

              <div class="form-field">
                <label class="form-label" for="prodAvailable">${escapeHtml(t('admin.availabilityLabel'))}</label>
                <select class="form-select" id="prodAvailable" name="available">
                  <option value="true" ${d.available ? 'selected' : ''}>${escapeHtml(t('gallery.statusAvailable'))}</option>
                  <option value="false" ${!d.available ? 'selected' : ''}>${escapeHtml(t('gallery.statusSold'))}</option>
                </select>
              </div>

              <div class="form-field">
                <label class="form-label" for="prodCatalogNo">${escapeHtml(t('admin.catalogNoLabel'))}</label>
                <input class="form-input mono" id="prodCatalogNo" name="catalogNo" type="text" value="${escapeHtml(d.catalogNo)}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodYear">${escapeHtml(t('admin.yearLabel'))}</label>
                <input class="form-input mono" id="prodYear" name="year" type="text" value="${escapeHtml(d.year)}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodDimensions">${escapeHtml(t('admin.dimensionsLabel'))}</label>
                <input class="form-input mono" id="prodDimensions" name="dimensions" type="text" required value="${escapeHtml(d.dimensions)}" placeholder="80 × 60 cm" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodMedium">${escapeHtml(t('admin.mediumLabel'))} (${elang.toUpperCase()})</label>
                <input class="form-input" ${dirAttr} id="prodMedium" name="medium" type="text" required value="${escapeHtml(d.medium[elang])}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodPriceCZK">${escapeHtml(t('admin.priceCzkLabel'))}</label>
                <input class="form-input mono" id="prodPriceCZK" name="priceCZK" type="number" min="0" required value="${d.priceCZK}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodPriceEUR">${escapeHtml(t('admin.priceEurLabel'))}</label>
                <input class="form-input mono" id="prodPriceEUR" name="priceEUR" type="number" min="0" required value="${d.priceEUR}" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodImageFile">${escapeHtml(t('admin.uploadImageLabel'))}</label>
                <input class="form-input" id="prodImageFile" type="file" accept="image/*" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodImageUrl">${escapeHtml(t('admin.imageUrlLabel'))}</label>
                <input class="form-input mono" id="prodImageUrl" name="image" type="text" required value="${escapeHtml(d.image)}" placeholder="./images/painting.jpg" />
                <img class="admin-upload-preview" id="prodImagePreview" src="${escapeHtml(d.image)}" alt="" ${d.image ? '' : 'hidden'} referrerpolicy="no-referrer" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodMathNote">${escapeHtml(t('admin.mathNoteLabel'))} (${elang.toUpperCase()})</label>
                <input class="form-input" ${dirAttr} id="prodMathNote" name="mathNote" type="text" value="${escapeHtml(d.mathNote[elang])}" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodStory">${escapeHtml(t('admin.storyLabel'))} (${elang.toUpperCase()})</label>
                <textarea class="form-textarea" ${dirAttr} id="prodStory" name="story" required>${escapeHtml(d.story[elang])}</textarea>
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodShippingNote">${escapeHtml(t('admin.shippingNoteLabel'))} (${elang.toUpperCase()})</label>
                <input class="form-input" ${dirAttr} id="prodShippingNote" name="shippingNote" type="text" value="${escapeHtml(d.shippingNote[elang])}" />
              </div>
            </div>

            <label class="admin-auto-translate-row">
              <input type="checkbox" id="prodAutoTranslateOnSave" ${isEdit ? '' : 'checked'} />
              <span>${escapeHtml(isEdit ? t('admin.replaceTranslateCheckbox') : t('admin.autoTranslateCheckbox'))}</span>
            </label>

            <div class="form-footer">
              ${isEdit ? `<button type="button" class="btn btn-ghost btn-sm" id="cancelEditProductBtn">${escapeHtml(t('admin.cancelEditBtn'))}</button>` : '<span></span>'}
              <button type="submit" class="btn btn-primary" id="saveProductSubmitBtn">${escapeHtml(isEdit ? t('admin.saveChangesBtn') : t('admin.addToGalleryBtn'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    function syncProductDraftFromForm() {
      const form = document.getElementById('adminProductForm');
      if (!form) return;
      const fd = new FormData(form);
      d.type = String(fd.get('type') || 'painting');
      d.available = String(fd.get('available')) === 'true';
      d.catalogNo = String(fd.get('catalogNo') || '').trim();
      d.year = String(fd.get('year') || '').trim();
      d.dimensions = String(fd.get('dimensions') || '').trim();
      d.priceCZK = Number(fd.get('priceCZK')) || 0;
      d.priceEUR = Number(fd.get('priceEUR')) || 0;
      d.image = String(fd.get('image') || '').trim();
      d.title[elang] = String(fd.get('title') || '').trim();
      d.medium[elang] = String(fd.get('medium') || '').trim();
      d.mathNote[elang] = String(fd.get('mathNote') || '').trim();
      d.story[elang] = String(fd.get('story') || '').trim();
      d.shippingNote[elang] = String(fd.get('shippingNote') || '').trim();
    }

    async function translateProductDraftFields(forceOverwrite) {
      syncProductDraftFromForm();
      const sourceLang = state.adminEditLang;
      const fields = ['title', 'medium', 'mathNote', 'story', 'shippingNote'];
      const hasAny = fields.some((f) => d[f][sourceLang]);
      if (!hasAny) {
        showToast(t('admin.translateNothing'));
        return false;
      }

      const targets = SUPPORTED_LANGS.filter((l) => l !== sourceLang);
      let allOnline = true;
      for (const targetLang of targets) {
        for (const field of fields) {
          const srcText = d[field][sourceLang];
          if (!srcText) continue;
          if (!forceOverwrite && d[field][targetLang]) continue;
          const res = await translateText(srcText, sourceLang, targetLang);
          if (!res.online) allOnline = false;
          d[field][targetLang] = res.text;
        }
      }
      return allOnline;
    }

    // Switch form editing language (CS / AR / EN)
    container.querySelectorAll('[data-edit-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncProductDraftFromForm();
        state.adminEditLang = btn.dataset.editLang;
        renderAdminTab();
      });
    });

    // One-click "Translate to Other Languages" button
    const translateBtn = document.getElementById('translateProductBtn');
    translateBtn?.addEventListener('click', async () => {
      translateBtn.disabled = true;
      translateBtn.textContent = t('admin.translatingBtn');
      const online = await translateProductDraftFields(true);
      renderAdminTab();
      showToast(online ? t('admin.translateSuccess') : t('admin.translateFallback'));
    });

    const czkInput = document.getElementById('prodPriceCZK');
    const eurInput = document.getElementById('prodPriceEUR');
    czkInput?.addEventListener('input', () => {
      const rate = Number(state.data.site.exchangeRateEurToCzk) || 25;
      if (eurInput && czkInput.value) eurInput.value = String(Math.round(Number(czkInput.value) / rate));
    });

    const urlInput = document.getElementById('prodImageUrl');
    const previewImg = document.getElementById('prodImagePreview');
    urlInput?.addEventListener('input', () => {
      if (urlInput.value.trim()) {
        previewImg.src = urlInput.value.trim();
        previewImg.hidden = false;
      } else {
        previewImg.hidden = true;
      }
    });

    document.getElementById('prodImageFile')?.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      showToast(t('admin.uploadingImage'));
      try {
        const result = await handleAdminImageUpload(file, 'artworks', d.id || 'art');
        urlInput.value = result.url;
        previewImg.src = result.url;
        previewImg.hidden = false;
        d.image = result.url;
        if (result.mode === 'storage') showToast(t('admin.imageUploadedStorage'));
        else if (result.mode === 'firestore') showToast(t('admin.imageCompressedCloud'));
        else showToast(t('admin.imageLoaded'));
      } catch (_) {
        showToast(t('admin.imageError'));
      }
    });

    document.getElementById('adminNewProductBtn')?.addEventListener('click', () => {
      state.editingProductId = null;
      state.pendingDeleteId = null;
      state.productDraft = createEmptyProductDraft();
      renderAdminTab();
    });

    document.getElementById('cancelEditProductBtn')?.addEventListener('click', () => {
      state.editingProductId = null;
      state.productDraft = createEmptyProductDraft();
      renderAdminTab();
    });

    container.querySelectorAll('[data-admin-edit-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editingProductId = btn.dataset.adminEditProduct;
        state.pendingDeleteId = null;
        initDraftsForCurrentTab();
        renderAdminTab();
      });
    });

    container.querySelectorAll('[data-admin-delete-product]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.adminDeleteProduct;
        if (state.pendingDeleteId !== id) {
          state.pendingDeleteId = id;
          renderAdminTab();
          return;
        }
        state.data.products = state.data.products.filter((p) => p.id !== id);
        if (state.editingProductId === id) {
          state.editingProductId = null;
          state.productDraft = createEmptyProductDraft();
        }
        state.pendingDeleteId = null;
        closeLightboxWindow(id);
        saveSiteDataToLocal();
        applyThemeAndSiteCopy();
        renderAdminTab();

        if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
          try {
            await window.AtelierFirebase.deleteProduct(id);
            showToast(t('admin.cloudDeletedToast'));
            return;
          } catch (_) {
            showToast(t('admin.cloudErrorToast'));
            return;
          }
        }
        showToast(t('admin.artworkRemoved'));
      });
    });

    document.getElementById('adminProductForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!form.reportValidity()) return;

      syncProductDraftFromForm();
      const autoTranslate = document.getElementById('prodAutoTranslateOnSave')?.checked;
      const submitBtn = document.getElementById('saveProductSubmitBtn');

      if (autoTranslate) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t('admin.translatingBtn');
        }
        await translateProductDraftFields(isEdit);
      } else {
        // Fill any completely empty languages with active language text so no blank card renders
        ['title', 'medium', 'mathNote', 'story', 'shippingNote'].forEach((f) => {
          SUPPORTED_LANGS.forEach((l) => {
            if (!d[f][l] && d[f][elang]) d[f][l] = d[f][elang];
          });
        });
      }

      const record = {
        id: isEdit ? d.id : `art-${Date.now()}`,
        catalogNo: d.catalogNo || `No. ${state.data.products.length + 1}`,
        type: d.type,
        title: cloneDeep(d.title),
        year: d.year,
        medium: cloneDeep(d.medium),
        dimensions: d.dimensions,
        priceCZK: d.priceCZK,
        priceEUR: d.priceEUR,
        available: d.available,
        featured: d.featured,
        aspectRatio: d.aspectRatio || '4:3',
        image: d.image,
        mathNote: cloneDeep(d.mathNote),
        story: cloneDeep(d.story),
        shippingNote: cloneDeep(d.shippingNote)
      };

      let sortOrder = 0;
      if (isEdit) {
        const idx = state.data.products.findIndex((p) => p.id === d.id);
        if (idx !== -1) {
          state.data.products[idx] = record;
          sortOrder = idx;
        }
      } else {
        state.data.products.unshift(record);
        sortOrder = 0;
      }

      if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
        try {
          if (submitBtn) submitBtn.disabled = true;
          record.image = await ensureImageCloudSafe(record.image, 'artworks', record.id);
          await window.AtelierFirebase.saveProduct(record, sortOrder);
          saveSiteDataToLocal();
          state.editingProductId = null;
          state.productDraft = createEmptyProductDraft();
          applyThemeAndSiteCopy();
          refreshOpenLightboxWindows();
          renderAdminTab();
          showToast(t('admin.cloudSavedToast'));
          return;
        } catch (_) {
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          refreshOpenLightboxWindows();
          renderAdminTab();
          showToast(t('admin.cloudErrorToast'));
          return;
        }
      }

      if (saveSiteDataToLocal()) {
        state.editingProductId = null;
        state.productDraft = createEmptyProductDraft();
        applyThemeAndSiteCopy();
        refreshOpenLightboxWindows();
        renderAdminTab();
        showToast(isEdit ? t('admin.artworkUpdated') : t('admin.artworkAdded'));
      }
    });
  }

  /* ---- Admin Tab 2: Site Content & Theme ---- */
  function renderAdminContentTab(container) {
    if (!state.contentDraft) initDraftsForCurrentTab();
    const d = state.contentDraft;
    const elang = state.adminEditLang;
    const dirAttr = elang === 'ar' ? 'dir="rtl"' : 'dir="ltr"';
    const themes = [
      { id: 'lapis', label: t('admin.themeLapis'), color: '#1E3A8A' },
      { id: 'forest', label: t('admin.themeForest'), color: '#14532D' },
      { id: 'umber', label: t('admin.themeUmber'), color: '#78350F' },
      { id: 'cinnabar', label: t('admin.themeCinnabar'), color: '#9A3412' }
    ];

    container.innerHTML = `
      ${renderAdminLangToolbar('translateContentBtn')}

      <form id="adminContentForm">
        <div class="form-grid">
          <div class="form-field full-width">
            <label class="form-label">${escapeHtml(t('admin.themeLabel'))}</label>
            <div class="theme-swatches">
              ${themes
                .map(
                  (th) => `
                  <button type="button" class="theme-swatch-btn ${d.accentTheme === th.id ? 'is-active' : ''}" data-select-theme="${th.id}">
                    <span class="swatch-chip" style="background:${th.color};"></span>
                    <span class="swatch-label">${escapeHtml(th.label)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
            <input type="hidden" name="accentTheme" id="adminThemeInput" value="${escapeHtml(d.accentTheme)}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteTitleInput">${escapeHtml(t('admin.siteTitleLabel'))} (${elang.toUpperCase()})</label>
            <input class="form-input" ${dirAttr} id="siteTitleInput" name="title" type="text" required value="${escapeHtml(d.title[elang])}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteEmailInput">${escapeHtml(t('admin.siteEmailLabel'))}</label>
            <input class="form-input" id="siteEmailInput" name="contactEmail" type="email" required value="${escapeHtml(d.contactEmail)}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteAvatarFile">${escapeHtml(t('admin.uploadAvatarLabel'))}</label>
            <input class="form-input" id="siteAvatarFile" type="file" accept="image/*" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteAvatarUrl">${escapeHtml(t('admin.avatarUrlLabel'))}</label>
            <input class="form-input mono" id="siteAvatarUrl" name="avatarImage" type="text" value="${escapeHtml(d.avatarImage)}" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteHeroKicker">${escapeHtml(t('admin.heroKickerLabel'))} (${elang.toUpperCase()})</label>
            <input class="form-input" ${dirAttr} id="siteHeroKicker" name="heroKicker" type="text" value="${escapeHtml(d.heroKicker[elang])}" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteHeroHeading">${escapeHtml(t('admin.heroHeadingLabel'))} (${elang.toUpperCase()})</label>
            <input class="form-input" ${dirAttr} id="siteHeroHeading" name="heroHeading" type="text" required value="${escapeHtml(d.heroHeading[elang])}" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteHeroSubtitle">${escapeHtml(t('admin.heroSubtitleLabel'))} (${elang.toUpperCase()})</label>
            <textarea class="form-textarea" ${dirAttr} id="siteHeroSubtitle" name="heroSubtitle" style="min-height:84px;">${escapeHtml(d.heroSubtitle[elang])}</textarea>
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteAboutHeading">${escapeHtml(t('admin.aboutHeadingLabel'))} (${elang.toUpperCase()})</label>
            <input class="form-input" ${dirAttr} id="siteAboutHeading" name="aboutHeading" type="text" value="${escapeHtml(d.aboutHeading[elang])}" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteAboutLead">${escapeHtml(t('admin.aboutLeadLabel'))} (${elang.toUpperCase()})</label>
            <textarea class="form-textarea" ${dirAttr} id="siteAboutLead" name="aboutLead" style="min-height:76px;">${escapeHtml(d.aboutLead[elang])}</textarea>
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteAboutParagraphs">${escapeHtml(t('admin.aboutParagraphsLabel'))} (${elang.toUpperCase()})</label>
            <textarea class="form-textarea" ${dirAttr} id="siteAboutParagraphs" name="aboutParagraphs" style="min-height:150px;">${escapeHtml(d.aboutParagraphsText[elang])}</textarea>
          </div>

          <div class="form-field">
            <label class="form-label" for="siteLocationInput">${escapeHtml(t('admin.locationLabel'))} (${elang.toUpperCase()})</label>
            <input class="form-input" ${dirAttr} id="siteLocationInput" name="contactLocation" type="text" value="${escapeHtml(d.contactLocation[elang])}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteHoursInput">${escapeHtml(t('admin.studioHoursLabel'))} (${elang.toUpperCase()})</label>
            <input class="form-input" ${dirAttr} id="siteHoursInput" name="studioHours" type="text" value="${escapeHtml(d.studioHours[elang])}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteFormspreeInput">${escapeHtml(t('admin.formspreeLabel'))}</label>
            <input class="form-input mono" id="siteFormspreeInput" name="formspreeEndpoint" type="url" value="${escapeHtml(d.formspreeEndpoint)}" placeholder="https://formspree.io/f/yourId" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteShowCourses">${escapeHtml(t('admin.showCoursesLabel'))}</label>
            <select class="form-select" id="siteShowCourses" name="showCourses">
              <option value="false" ${!d.showCourses ? 'selected' : ''}>${escapeHtml(t('admin.coursesHiddenOpt'))}</option>
              <option value="true" ${d.showCourses ? 'selected' : ''}>${escapeHtml(t('admin.coursesVisibleOpt'))}</option>
            </select>
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteFeaturedId">${escapeHtml(t('admin.featuredPaintingLabel'))}</label>
            <select class="form-select" id="siteFeaturedId" name="heroFeaturedId">
              ${state.data.products
                .filter((p) => p.type === 'painting')
                .map(
                  (p) =>
                    `<option value="${escapeHtml(p.id)}" ${d.heroFeaturedId === p.id ? 'selected' : ''}>${escapeHtml(loc(p.title))}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <label class="admin-auto-translate-row">
          <input type="checkbox" id="contentAutoTranslateOnSave" />
          <span>${escapeHtml(t('admin.replaceTranslateCheckbox'))}</span>
        </label>

        <div class="form-footer">
          <span class="form-note">${escapeHtml(t('admin.localChangesNote'))}</span>
          <button type="submit" class="btn btn-primary" id="saveContentSubmitBtn">${escapeHtml(t('admin.saveContentBtn'))}</button>
        </div>
      </form>
    `;

    function syncContentDraftFromForm() {
      const form = document.getElementById('adminContentForm');
      if (!form) return;
      const fd = new FormData(form);
      d.accentTheme = String(fd.get('accentTheme') || 'lapis');
      d.contactEmail = String(fd.get('contactEmail') || '').trim();
      d.avatarImage = String(fd.get('avatarImage') || '').trim();
      d.formspreeEndpoint = String(fd.get('formspreeEndpoint') || '').trim();
      d.showCourses = String(fd.get('showCourses')) === 'true';
      d.heroFeaturedId = String(fd.get('heroFeaturedId') || '');
      d.title[elang] = String(fd.get('title') || '').trim();
      d.heroKicker[elang] = String(fd.get('heroKicker') || '').trim();
      d.heroHeading[elang] = String(fd.get('heroHeading') || '').trim();
      d.heroSubtitle[elang] = String(fd.get('heroSubtitle') || '').trim();
      d.aboutHeading[elang] = String(fd.get('aboutHeading') || '').trim();
      d.aboutLead[elang] = String(fd.get('aboutLead') || '').trim();
      d.aboutParagraphsText[elang] = String(fd.get('aboutParagraphs') || '').trim();
      d.contactLocation[elang] = String(fd.get('contactLocation') || '').trim();
      d.studioHours[elang] = String(fd.get('studioHours') || '').trim();
    }

    async function translateContentDraftFields() {
      syncContentDraftFromForm();
      const src = state.adminEditLang;
      const fields = [
        'heroKicker',
        'heroHeading',
        'heroSubtitle',
        'aboutHeading',
        'aboutLead',
        'aboutParagraphsText',
        'contactLocation',
        'studioHours'
      ];
      const targets = SUPPORTED_LANGS.filter((l) => l !== src);
      let allOnline = true;
      for (const targetLang of targets) {
        for (const f of fields) {
          if (!d[f][src]) continue;
          const res = await translateText(d[f][src], src, targetLang);
          if (!res.online) allOnline = false;
          d[f][targetLang] = res.text;
        }
      }
      return allOnline;
    }

    container.querySelectorAll('[data-edit-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncContentDraftFromForm();
        state.adminEditLang = btn.dataset.editLang;
        renderAdminTab();
      });
    });

    const translateBtn = document.getElementById('translateContentBtn');
    translateBtn?.addEventListener('click', async () => {
      translateBtn.disabled = true;
      translateBtn.textContent = t('admin.translatingBtn');
      const online = await translateContentDraftFields();
      renderAdminTab();
      showToast(online ? t('admin.translateSuccess') : t('admin.translateFallback'));
    });

    container.querySelectorAll('[data-select-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.selectTheme;
        d.accentTheme = theme;
        document.getElementById('adminThemeInput').value = theme;
        document.documentElement.setAttribute('data-theme', theme);
        container.querySelectorAll('[data-select-theme]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.selectTheme === theme)
        );
      });
    });

    document.getElementById('siteAvatarFile')?.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      showToast(t('admin.uploadingImage'));
      try {
        const result = await handleAdminImageUpload(file, 'site', 'avatar');
        const inp = document.getElementById('siteAvatarUrl');
        if (inp) inp.value = result.url;
        d.avatarImage = result.url;
        if (result.mode === 'storage') showToast(t('admin.imageUploadedStorage'));
        else showToast(t('admin.avatarLoaded'));
      } catch (_) {
        showToast(t('admin.imageError'));
      }
    });

    document.getElementById('adminContentForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      syncContentDraftFromForm();
      const autoTranslate = document.getElementById('contentAutoTranslateOnSave')?.checked;
      const submitBtn = document.getElementById('saveContentSubmitBtn');
      if (autoTranslate) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t('admin.translatingBtn');
        }
        await translateContentDraftFields();
      }

      const splitParas = (txt) =>
        String(txt || '')
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);

      Object.assign(state.data.site, {
        title: cloneDeep(d.title),
        artistName: cloneDeep(d.title),
        contactEmail: d.contactEmail,
        avatarImage: d.avatarImage || DEFAULT_DATA.site.avatarImage,
        heroKicker: cloneDeep(d.heroKicker),
        heroHeading: cloneDeep(d.heroHeading),
        heroSubtitle: cloneDeep(d.heroSubtitle),
        aboutHeading: cloneDeep(d.aboutHeading),
        aboutLead: cloneDeep(d.aboutLead),
        aboutParagraphs: {
          cs: splitParas(d.aboutParagraphsText.cs),
          ar: splitParas(d.aboutParagraphsText.ar),
          en: splitParas(d.aboutParagraphsText.en)
        },
        contactLocation: cloneDeep(d.contactLocation),
        studioHours: cloneDeep(d.studioHours),
        formspreeEndpoint: d.formspreeEndpoint,
        accentTheme: d.accentTheme,
        showCourses: d.showCourses,
        heroFeaturedId: d.heroFeaturedId
      });

      if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
        try {
          if (submitBtn) submitBtn.disabled = true;
          state.data.site.avatarImage = await ensureImageCloudSafe(state.data.site.avatarImage, 'site', 'avatar');
          await window.AtelierFirebase.saveSiteSettings(state.data.site);
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          renderAdminTab();
          showToast(t('admin.cloudSavedToast'));
          return;
        } catch (_) {
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          renderAdminTab();
          showToast(t('admin.cloudErrorToast'));
          return;
        }
      }

      saveSiteDataToLocal();
      applyThemeAndSiteCopy();
      renderAdminTab();
      showToast(t('admin.contentSaved'));
    });
  }

  /* ---- Admin Tab 3: Videos Hub ---- */
  function renderAdminVideosTab(container) {
    if (!state.videoDraft) initDraftsForCurrentTab();
    const d = state.videoDraft;
    const elang = state.adminEditLang;
    const isEdit = Boolean(d.id);
    const dirAttr = elang === 'ar' ? 'dir="rtl"' : 'dir="ltr"';

    container.innerHTML = `
      <div class="admin-layout-split">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
            <strong style="font-size:0.95rem;">${escapeHtml(t('admin.embeddedVideos'))} (${state.data.videos.length})</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="adminNewVideoBtn">${escapeHtml(t('admin.newVideoBtn'))}</button>
          </div>
          <div class="admin-list">
            ${state.data.videos
              .map(
                (v) => `
                <div class="admin-list-row" style="grid-template-columns:minmax(0,1fr) auto;">
                  <div style="min-width:0;">
                    <div class="admin-row-title">${escapeHtml(loc(v.title))}</div>
                    <div class="admin-row-meta mono">${escapeHtml(translateVideoCategoryLabel(v.category))} · ${escapeHtml(v.duration)} · ID: ${escapeHtml(v.youtubeId)}</div>
                  </div>
                  <div class="admin-row-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-video="${escapeHtml(v.id)}">${escapeHtml(t('admin.editBtn'))}</button>
                    <button type="button" class="btn btn-danger btn-sm" data-delete-video="${escapeHtml(v.id)}">
                      ${escapeHtml(state.pendingDeleteId === v.id ? t('admin.confirmDeleteBtn') : t('admin.deleteBtn'))}
                    </button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="admin-form-box">
          <h3 style="margin:0 0 0.85rem;font-family:var(--font-display);font-size:1.35rem;">
            ${escapeHtml(isEdit ? t('admin.editVideoHeading') : t('admin.addVideoHeading'))}
          </h3>

          ${renderAdminLangToolbar('translateVideoBtn')}

          <form id="adminVideoForm">
            <div class="form-grid">
              <div class="form-field full-width">
                <label class="form-label" for="vidTitle">${escapeHtml(t('admin.videoTitleLabel'))} (${elang.toUpperCase()})</label>
                <input class="form-input" ${dirAttr} id="vidTitle" name="title" type="text" required value="${escapeHtml(d.title[elang])}" />
              </div>
              <div class="form-field">
                <label class="form-label" for="vidCategory">${escapeHtml(t('admin.videoCategoryLabel'))}</label>
                <select class="form-select" id="vidCategory" name="category">
                  <option value="Painting Process" ${d.category === 'Painting Process' ? 'selected' : ''}>${escapeHtml(t('videos.catPainting'))}</option>
                  <option value="Math Concepts" ${d.category === 'Math Concepts' ? 'selected' : ''}>${escapeHtml(t('videos.catMath'))}</option>
                  <option value="Studio Notes" ${d.category === 'Studio Notes' ? 'selected' : ''}>${escapeHtml(t('videos.catStudio'))}</option>
                </select>
              </div>
              <div class="form-field">
                <label class="form-label" for="vidDuration">${escapeHtml(t('admin.videoDurationLabel'))}</label>
                <input class="form-input mono" id="vidDuration" name="duration" type="text" value="${escapeHtml(d.duration)}" />
              </div>
              <div class="form-field full-width">
                <label class="form-label" for="vidYoutube">${escapeHtml(t('admin.videoYoutubeLabel'))}</label>
                <input class="form-input mono" id="vidYoutube" name="youtubeId" type="text" required value="${escapeHtml(d.youtubeId)}" placeholder="https://www.youtube.com/watch?v=..." />
              </div>
              <div class="form-field full-width">
                <label class="form-label" for="vidDesc">${escapeHtml(t('admin.videoDescLabel'))} (${elang.toUpperCase()})</label>
                <textarea class="form-textarea" ${dirAttr} id="vidDesc" name="description" style="min-height:96px;">${escapeHtml(d.description[elang])}</textarea>
              </div>
            </div>

            <label class="admin-auto-translate-row">
              <input type="checkbox" id="videoAutoTranslateOnSave" ${isEdit ? '' : 'checked'} />
              <span>${escapeHtml(isEdit ? t('admin.replaceTranslateCheckbox') : t('admin.autoTranslateCheckbox'))}</span>
            </label>

            <div class="form-footer">
              <span></span>
              <button type="submit" class="btn btn-primary" id="saveVideoSubmitBtn">${escapeHtml(isEdit ? t('admin.saveVideoBtn') : t('admin.addVideoBtn'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    function syncVideoDraftFromForm() {
      const form = document.getElementById('adminVideoForm');
      if (!form) return;
      const fd = new FormData(form);
      d.category = String(fd.get('category') || 'Painting Process');
      d.duration = String(fd.get('duration') || '').trim();
      d.youtubeId = String(fd.get('youtubeId') || '').trim();
      d.title[elang] = String(fd.get('title') || '').trim();
      d.description[elang] = String(fd.get('description') || '').trim();
    }

    async function translateVideoDraftFields(forceOverwrite) {
      syncVideoDraftFromForm();
      const src = state.adminEditLang;
      const fields = ['title', 'description'];
      if (!fields.some((f) => d[f][src])) {
        showToast(t('admin.translateNothing'));
        return false;
      }
      const targets = SUPPORTED_LANGS.filter((l) => l !== src);
      let allOnline = true;
      for (const targetLang of targets) {
        for (const f of fields) {
          if (!d[f][src]) continue;
          if (!forceOverwrite && d[f][targetLang]) continue;
          const res = await translateText(d[f][src], src, targetLang);
          if (!res.online) allOnline = false;
          d[f][targetLang] = res.text;
        }
      }
      return allOnline;
    }

    container.querySelectorAll('[data-edit-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncVideoDraftFromForm();
        state.adminEditLang = btn.dataset.editLang;
        renderAdminTab();
      });
    });

    const translateBtn = document.getElementById('translateVideoBtn');
    translateBtn?.addEventListener('click', async () => {
      translateBtn.disabled = true;
      translateBtn.textContent = t('admin.translatingBtn');
      const online = await translateVideoDraftFields(true);
      renderAdminTab();
      showToast(online ? t('admin.translateSuccess') : t('admin.translateFallback'));
    });

    document.getElementById('adminNewVideoBtn')?.addEventListener('click', () => {
      state.editingVideoId = null;
      state.videoDraft = createEmptyVideoDraft();
      renderAdminTab();
    });

    container.querySelectorAll('[data-edit-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editingVideoId = btn.dataset.editVideo;
        initDraftsForCurrentTab();
        renderAdminTab();
      });
    });

    container.querySelectorAll('[data-delete-video]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteVideo;
        if (state.pendingDeleteId !== id) {
          state.pendingDeleteId = id;
          renderAdminTab();
          return;
        }
        state.data.videos = state.data.videos.filter((v) => v.id !== id);
        state.pendingDeleteId = null;
        if (state.editingVideoId === id) {
          state.editingVideoId = null;
          state.videoDraft = createEmptyVideoDraft();
        }
        saveSiteDataToLocal();
        applyThemeAndSiteCopy();
        renderAdminTab();

        if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
          try {
            await window.AtelierFirebase.deleteVideo(id);
            showToast(t('admin.cloudDeletedToast'));
            return;
          } catch (_) {
            showToast(t('admin.cloudErrorToast'));
            return;
          }
        }
        showToast(t('admin.videoRemoved'));
      });
    });

    document.getElementById('adminVideoForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      syncVideoDraftFromForm();
      const ytId = extractYouTubeId(d.youtubeId);
      if (!ytId) {
        showToast(t('admin.invalidYoutubeToast'));
        return;
      }

      const autoTranslate = document.getElementById('videoAutoTranslateOnSave')?.checked;
      const submitBtn = document.getElementById('saveVideoSubmitBtn');
      if (autoTranslate) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t('admin.translatingBtn');
        }
        await translateVideoDraftFields(isEdit);
      } else {
        ['title', 'description'].forEach((f) => {
          SUPPORTED_LANGS.forEach((l) => {
            if (!d[f][l] && d[f][elang]) d[f][l] = d[f][elang];
          });
        });
      }

      const record = {
        id: isEdit ? d.id : `vid-${Date.now()}`,
        title: cloneDeep(d.title),
        category: d.category,
        duration: d.duration,
        date: cloneDeep(d.date),
        youtubeId: ytId,
        description: cloneDeep(d.description)
      };

      let sortOrder = 0;
      if (isEdit) {
        const idx = state.data.videos.findIndex((v) => v.id === d.id);
        if (idx !== -1) {
          state.data.videos[idx] = record;
          sortOrder = idx;
        }
      } else {
        state.data.videos.unshift(record);
        sortOrder = 0;
      }

      if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
        try {
          if (submitBtn) submitBtn.disabled = true;
          await window.AtelierFirebase.saveVideo(record, sortOrder);
          state.editingVideoId = null;
          state.videoDraft = createEmptyVideoDraft();
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          renderAdminTab();
          showToast(t('admin.cloudSavedToast'));
          return;
        } catch (_) {
          state.editingVideoId = null;
          state.videoDraft = createEmptyVideoDraft();
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          renderAdminTab();
          showToast(t('admin.cloudErrorToast'));
          return;
        }
      }

      state.editingVideoId = null;
      state.videoDraft = createEmptyVideoDraft();
      saveSiteDataToLocal();
      applyThemeAndSiteCopy();
      renderAdminTab();
      showToast(isEdit ? t('admin.videoUpdated') : t('admin.videoAdded'));
    });
  }

  /* ---- Admin Tab 4: Collector Orders & Contact Inquiries Inbox ---- */
  function formatInboxDate(ts) {
    if (!ts) return '';
    try {
      const locale = state.lang === 'ar' ? 'ar-EG' : state.lang === 'en' ? 'en-GB' : 'cs-CZ';
      return new Date(ts).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (_) {
      return '';
    }
  }

  async function loadAndRenderInbox() {
    if (!state.firebaseUser || !state.isAdmin || !window.AtelierFirebase) return;
    state.inboxLoading = true;
    state.inboxError = '';
    const container = document.getElementById('adminTabContent');
    if (container && state.adminTab === 'inbox') renderAdminInboxView(container);

    try {
      const { orders, inquiries } = await window.AtelierFirebase.loadAdminInbox();
      state.inboxOrders = orders || [];
      state.inboxInquiries = inquiries || [];
    } catch (_) {
      state.inboxError = t('admin.inboxLoadError');
    } finally {
      state.inboxLoading = false;
      if (container && state.adminTab === 'inbox') renderAdminInboxView(container);
    }
  }

  function renderAdminInboxTab(container) {
    renderAdminInboxView(container);
    if (state.firebaseUser && state.isAdmin && !state.inboxLoading && state.inboxOrders.length === 0 && state.inboxInquiries.length === 0 && !state.inboxError) {
      loadAndRenderInbox();
    }
  }

  function renderAdminInboxView(container) {
    if (!state.firebaseUser || !state.isAdmin) {
      container.innerHTML = `
        <div class="sync-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.45rem;">${escapeHtml(t('admin.tabInbox'))}</h3>
          <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;">${escapeHtml(t('admin.inboxSignInRequired'))}</p>
          <div class="sync-actions">
            <button type="button" class="btn btn-primary" id="inboxSignInBtn">${escapeHtml(t('auth.adminSignInBtn'))}</button>
          </div>
        </div>
      `;
      document.getElementById('inboxSignInBtn')?.addEventListener('click', () => {
        closeModal('adminModal');
        showAuthFormsView('admin');
        openModal('adminAuthModal');
        setTimeout(() => document.getElementById('adminEmailInput')?.focus(), 60);
      });
      return;
    }

    const orderStatuses = [
      { id: 'new', label: t('admin.statusNew') },
      { id: 'confirmed', label: t('admin.statusConfirmed') },
      { id: 'paid', label: t('admin.statusPaid') },
      { id: 'shipped', label: t('admin.statusShipped') },
      { id: 'cancelled', label: t('admin.statusCancelled') }
    ];

    const inquiryStatuses = [
      { id: 'new', label: t('admin.statusNew') },
      { id: 'replied', label: t('admin.statusReplied') },
      { id: 'archived', label: t('admin.statusArchived') }
    ];

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;flex-wrap:wrap;">
        <div style="font-size:0.88rem;color:var(--ink-secondary);">
          ${state.inboxError ? `<span style="color:var(--danger);">${escapeHtml(state.inboxError)}</span>` : ''}
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="inboxRefreshBtn" ${state.inboxLoading ? 'disabled' : ''}>
          ${escapeHtml(t('admin.inboxRefreshBtn'))}
        </button>
      </div>

      <div class="inbox-grid">
        <div>
          <h3 style="margin:0 0 0.75rem;font-family:var(--font-display);font-size:1.35rem;">
            ${escapeHtml(t('admin.inboxOrdersTitle'))} (${state.inboxOrders.length})
          </h3>
          ${
            state.inboxOrders.length === 0
              ? `<p style="color:var(--ink-muted);font-size:0.9rem;">${escapeHtml(t('admin.inboxEmptyOrders'))}</p>`
              : `<div style="display:flex;flex-direction:column;gap:0.75rem;">
                  ${state.inboxOrders
                    .map(
                      (ord) => `
                    <article class="inbox-card">
                      <div class="inbox-card-head">
                        <strong class="mono">${escapeHtml(ord.orderRef || ord.id)}</strong>
                        <span class="mono" style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(formatInboxDate(ord._ts))}</span>
                      </div>
                      <div class="inbox-card-meta">
                        <strong>${escapeHtml(ord.customerName)}</strong> · <a href="mailto:${escapeHtml(ord.customerEmail)}" style="color:var(--accent);">${escapeHtml(ord.customerEmail)}</a>
                      </div>
                      ${
                        ord.shippingAddress
                          ? `<div class="inbox-card-meta">${escapeHtml([ord.shippingAddress, ord.shippingCity, ord.shippingCountry].filter(Boolean).join(', '))}</div>`
                          : ''
                      }
                      <div class="inbox-card-body">
                        ${(Array.isArray(ord.items) ? ord.items : []).map((line) => `<div>• ${escapeHtml(line)}</div>`).join('')}
                        ${ord.shippingNote ? `<div style="margin-top:0.35rem;color:var(--ink-muted);">${escapeHtml(ord.shippingNote)}</div>` : ''}
                      </div>
                      <div class="inbox-card-actions">
                        <select class="form-select inbox-status-select" data-order-status="${escapeHtml(ord.id)}">
                          ${orderStatuses
                            .map((st) => `<option value="${st.id}" ${ord.status === st.id ? 'selected' : ''}>${escapeHtml(st.label)}</option>`)
                            .join('')}
                        </select>
                        <button type="button" class="btn btn-danger btn-sm" data-delete-order="${escapeHtml(ord.id)}">
                          ${escapeHtml(state.pendingDeleteId === `ord:${ord.id}` ? t('admin.confirmDeleteBtn') : t('admin.deleteBtn'))}
                        </button>
                      </div>
                    </article>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>

        <div>
          <h3 style="margin:0 0 0.75rem;font-family:var(--font-display);font-size:1.35rem;">
            ${escapeHtml(t('admin.inboxInquiriesTitle'))} (${state.inboxInquiries.length})
          </h3>
          ${
            state.inboxInquiries.length === 0
              ? `<p style="color:var(--ink-muted);font-size:0.9rem;">${escapeHtml(t('admin.inboxEmptyInquiries'))}</p>`
              : `<div style="display:flex;flex-direction:column;gap:0.75rem;">
                  ${state.inboxInquiries
                    .map(
                      (inq) => `
                    <article class="inbox-card">
                      <div class="inbox-card-head">
                        <strong>${escapeHtml(inq.topic || t('contact.topicGeneral'))}</strong>
                        <span class="mono" style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(formatInboxDate(inq._ts))}</span>
                      </div>
                      <div class="inbox-card-meta">
                        <strong>${escapeHtml(inq.name)}</strong> · <a href="mailto:${escapeHtml(inq.email)}" style="color:var(--accent);">${escapeHtml(inq.email)}</a>
                      </div>
                      <div class="inbox-card-body">${escapeHtml(inq.message)}</div>
                      <div class="inbox-card-actions">
                        <select class="form-select inbox-status-select" data-inquiry-status="${escapeHtml(inq.id)}">
                          ${inquiryStatuses
                            .map((st) => `<option value="${st.id}" ${inq.status === st.id ? 'selected' : ''}>${escapeHtml(st.label)}</option>`)
                            .join('')}
                        </select>
                        <button type="button" class="btn btn-danger btn-sm" data-delete-inquiry="${escapeHtml(inq.id)}">
                          ${escapeHtml(state.pendingDeleteId === `inq:${inq.id}` ? t('admin.confirmDeleteBtn') : t('admin.deleteBtn'))}
                        </button>
                      </div>
                    </article>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>
      </div>
    `;

    document.getElementById('inboxRefreshBtn')?.addEventListener('click', loadAndRenderInbox);

    container.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const id = sel.dataset.orderStatus;
        try {
          await window.AtelierFirebase.updateOrderStatus(id, sel.value);
          const item = state.inboxOrders.find((o) => o.id === id);
          if (item) item.status = sel.value;
          showToast(t('admin.inboxStatusUpdated'));
        } catch (_) {
          showToast(t('admin.cloudErrorToast'));
        }
      });
    });

    container.querySelectorAll('[data-delete-order]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteOrder;
        const key = `ord:${id}`;
        if (state.pendingDeleteId !== key) {
          state.pendingDeleteId = key;
          renderAdminInboxView(container);
          return;
        }
        try {
          await window.AtelierFirebase.deleteOrder(id);
          state.inboxOrders = state.inboxOrders.filter((o) => o.id !== id);
          state.pendingDeleteId = null;
          renderAdminInboxView(container);
          showToast(t('admin.inboxDeleted'));
        } catch (_) {
          showToast(t('admin.cloudErrorToast'));
        }
      });
    });

    container.querySelectorAll('[data-inquiry-status]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const id = sel.dataset.inquiryStatus;
        try {
          await window.AtelierFirebase.updateInquiryStatus(id, sel.value);
          const item = state.inboxInquiries.find((i) => i.id === id);
          if (item) item.status = sel.value;
          showToast(t('admin.inboxStatusUpdated'));
        } catch (_) {
          showToast(t('admin.cloudErrorToast'));
        }
      });
    });

    container.querySelectorAll('[data-delete-inquiry]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteInquiry;
        const key = `inq:${id}`;
        if (state.pendingDeleteId !== key) {
          state.pendingDeleteId = key;
          renderAdminInboxView(container);
          return;
        }
        try {
          await window.AtelierFirebase.deleteInquiry(id);
          state.inboxInquiries = state.inboxInquiries.filter((i) => i.id !== id);
          state.pendingDeleteId = null;
          renderAdminInboxView(container);
          showToast(t('admin.inboxDeleted'));
        } catch (_) {
          showToast(t('admin.cloudErrorToast'));
        }
      });
    });
  }

  /* ---- Admin Tab 5: Firebase Live Sync & JSON Backup ---- */
  function parseCloudErrorInfo(err) {
    const raw = err instanceof Error ? err.message : String(err || 'unknown');
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          message: String(parsed.error || raw),
          code: parsed.code ? String(parsed.code) : '',
          path: parsed.path ? String(parsed.path) : '',
          email: parsed.authInfo?.email ? String(parsed.authInfo.email) : '',
          emailVerified: parsed.authInfo?.emailVerified
        };
      }
    } catch (_) {}
    return {
      message: raw,
      code: err && typeof err === 'object' && err.code ? String(err.code) : '',
      path: '',
      email: state.firebaseUser?.email || '',
      emailVerified: state.firebaseUser?.emailVerified
    };
  }

  function renderAdminSyncTab(container) {
    const connState = state.cloudConnectionState || window.AtelierFirebase?.getConnectionState?.() || 'connecting';
    const hasConfirmedCloud = state.cloudSiteLoaded || state.cloudProductsLoaded;
    const cloudStatus = hasConfirmedCloud
      ? `${t('admin.cloudConnectedStatus')} (${state.cloudProductCount} · ${state.cloudVideoCount})`
      : connState === 'offline'
      ? t('admin.cloudOfflineStatus')
      : t('admin.cloudEmptyStatus');
    const pubStatus = state.lastPublishStatus;

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:1.25rem;">
        <div class="sync-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.45rem;">${escapeHtml(t('admin.cloudSyncHeading'))}</h3>
          <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;">${escapeHtml(t('admin.cloudSyncBody'))}</p>
          <div class="artwork-meta-line">
            <span>${escapeHtml(t('admin.syncStatusLabel'))}</span>
            <strong>${escapeHtml(cloudStatus)}</strong>
          </div>
          <div class="sync-actions">
            <button type="button" class="btn btn-primary" id="publishAllToFirebaseBtn">${escapeHtml(t('admin.cloudPublishBtn'))}</button>
          </div>
          ${
            pubStatus
              ? `<div class="form-feedback ${pubStatus.ok ? 'is-success' : ''}" id="publishCloudFeedback" role="status" style="margin-top:0.5rem;">${escapeHtml(pubStatus.message)}</div>`
              : `<div class="form-feedback" id="publishCloudFeedback" hidden role="status" style="margin-top:0.5rem;"></div>`
          }
        </div>

        <div class="sync-card">
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.45rem;">${escapeHtml(t('admin.syncHeading'))}</h3>
          <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;">${escapeHtml(t('admin.syncBody'))}</p>
          <div class="artwork-meta-line">
            <span>${escapeHtml(t('admin.syncStatusLabel'))}</span>
            <strong>${escapeHtml(state.hasLocalOverride ? t('admin.syncStatusLocal') : t('admin.syncStatusRepo'))}</strong>
          </div>
          <div class="sync-actions">
            <button type="button" class="btn btn-secondary" id="downloadJsonBtn">${escapeHtml(t('admin.downloadJsonBtn'))}</button>
            <label class="btn btn-secondary" style="cursor:pointer;">
              ${escapeHtml(t('admin.importJsonBtn'))}
              <input type="file" id="importJsonInput" accept="application/json,.json" hidden />
            </label>
            <button type="button" class="btn btn-danger" id="resetLocalDataBtn">${escapeHtml(t('admin.resetLocalBtn'))}</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('publishAllToFirebaseBtn')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      if (!state.firebaseUser || !state.isAdmin) {
        closeModal('adminModal');
        showAuthFormsView('admin');
        openModal('adminAuthModal');
        setTimeout(() => document.getElementById('adminEmailInput')?.focus(), 60);
        return;
      }

      btn.disabled = true;
      btn.textContent = t('admin.cloudPublishing');
      state.lastPublishStatus = null;
      let currentStep = 'settings/site';
      try {
        const fb = window.AtelierFirebase;
        const siteCopy = cloneDeep(state.data.site);
        siteCopy.avatarImage = await ensureImageCloudSafe(siteCopy.avatarImage, 'site', 'avatar');
        await fb.saveSiteSettings(siteCopy);

        const publishedProductIds = [];
        for (let i = 0; i < state.data.products.length; i += 1) {
          const prodCopy = cloneDeep(state.data.products[i]);
          currentStep = `products/${prodCopy.id || i + 1}`;
          btn.textContent = `${t('admin.cloudPublishing')} (${i + 1}/${state.data.products.length})`;
          prodCopy.image = await ensureImageCloudSafe(prodCopy.image, 'artworks', prodCopy.id || `art-${i + 1}`);
          const savedId = await fb.saveProduct(prodCopy, i);
          if (savedId) publishedProductIds.push(savedId);
          state.data.products[i].image = prodCopy.image;
        }
        await fb.pruneCollectionDocs?.('products', publishedProductIds);

        const publishedVideoIds = [];
        for (let i = 0; i < state.data.videos.length; i += 1) {
          const vidCopy = state.data.videos[i];
          currentStep = `videos/${vidCopy.id || i + 1}`;
          const savedId = await fb.saveVideo(vidCopy, i);
          if (savedId) publishedVideoIds.push(savedId);
        }
        await fb.pruneCollectionDocs?.('videos', publishedVideoIds);

        state.data.site.avatarImage = siteCopy.avatarImage;
        state.cloudSiteLoaded = true;
        state.cloudProductsLoaded = publishedProductIds.length > 0;
        state.cloudProductCount = publishedProductIds.length;
        state.cloudVideoCount = publishedVideoIds.length;
        state.lastPublishStatus = {
          ok: true,
          message: t('admin.cloudPublishSuccessDetail', {
            products: publishedProductIds.length,
            videos: publishedVideoIds.length
          })
        };
        saveSiteDataToLocal();
        applyThemeAndSiteCopy();
        showToast(t('admin.cloudPublishedToast'));
      } catch (err) {
        const info = parseCloudErrorInfo(err);
        const step = info.path || currentStep;
        const code = info.code || (/(permission|insufficient)/i.test(info.message) ? 'permission-denied' : 'error');
        const email = info.email || state.firebaseUser?.email || 'signed-out';
        const isPerm = code === 'permission-denied' || /permission|insufficient/i.test(info.message);
        const message = isPerm
          ? t('admin.cloudPublishPermissionDetail', { step, code, email })
          : t('admin.cloudPublishErrorDetail', { step, detail: `${code}: ${info.message}` });
        state.lastPublishStatus = {
          ok: false,
          message
        };
        showToast(isPerm ? `${t('admin.cloudErrorToast')} [${step} · ${email}]` : `${step}: ${code} — ${info.message}`);
      } finally {
        renderAdminTab();
      }
    });

    document.getElementById('downloadJsonBtn')?.addEventListener('click', downloadGalleryJson);

    document.getElementById('importJsonInput')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          if (!parsed || !parsed.site || !Array.isArray(parsed.products)) {
            showToast(t('admin.invalidJsonToast'));
            return;
          }
          state.data = normalizeData(parsed);
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          initDraftsForCurrentTab();
          renderAdminTab();
          showToast(t('admin.importedToast'));
        } catch (_) {
          showToast(t('admin.invalidJsonToast'));
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetLocalDataBtn')?.addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_DATA_KEY);
      state.hasLocalOverride = false;
      state.data = cloneDeep(DEFAULT_DATA);
      await loadSiteData();
      applyThemeAndSiteCopy();
      initDraftsForCurrentTab();
      renderAdminTab();
      showToast(t('admin.restoredToast'));
    });
  }

  function downloadGalleryJson() {
    const jsonString = JSON.stringify(state.data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gallery-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t('admin.downloadedToast'));
  }

  function compressImageFileToDataUrl(file, maxDimension, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        compressDataUrlToTarget(String(reader.result), maxDimension, quality)
          .then(resolve)
          .catch(reject);
      };
      reader.readAsDataURL(file);
    });
  }

  function compressDataUrlToTarget(srcDataUrl, maxDimension, quality) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = srcDataUrl;
    });
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl).split(',');
    const mimeMatch = parts[0]?.match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const bstr = atob(parts[1] || '');
    const u8 = new Uint8Array(bstr.length);
    for (let i = 0; i < bstr.length; i += 1) u8[i] = bstr.charCodeAt(i);
    return new Blob([u8], { type: mime });
  }

  /**
   * Adaptively compresses a data URL so it stays comfortably under Firestore's
   * 450k-character rule cap (target <= 280,000 chars) on Spark free tier.
   */
  async function compressExistingDataUrlForFirestore(srcDataUrl, maxChars = 280000) {
    if (!srcDataUrl || srcDataUrl.length <= maxChars) return srcDataUrl;
    const steps = [
      [1200, 0.8],
      [1000, 0.72],
      [880, 0.66],
      [740, 0.6],
      [620, 0.54]
    ];
    let current = srcDataUrl;
    for (const [dim, q] of steps) {
      try {
        current = await compressDataUrlToTarget(srcDataUrl, dim, q);
        if (current.length <= maxChars) return current;
      } catch (_) {
        break;
      }
    }
    return current;
  }

  async function ensureImageCloudSafe(imageStr, folder, prefix) {
    const raw = String(imageStr || '').trim();
    if (!raw || !raw.startsWith('data:image/')) return raw;

    // Try Firebase Storage first when signed in so high-res images get clean HTTPS URLs
    if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
      try {
        const highResDataUrl = await compressDataUrlToTarget(raw, 1600, 0.86);
        const blob = dataUrlToBlob(highResDataUrl);
        const upload = await window.AtelierFirebase.uploadImageBlob(blob, folder, prefix);
        if (upload && upload.uploaded && upload.url) {
          return upload.url;
        }
      } catch (_) {}
    }

    // Spark free-tier fallback: compress cleanly under Firestore's field cap
    return compressExistingDataUrlForFirestore(raw, 280000);
  }

  async function handleAdminImageUpload(file, folder, prefix) {
    const maxDim = folder === 'site' ? 900 : 1600;
    const highResDataUrl = await compressImageFileToDataUrl(file, maxDim, 0.86);

    if (state.firebaseUser && state.isAdmin && window.AtelierFirebase) {
      try {
        const blob = dataUrlToBlob(highResDataUrl);
        const upload = await window.AtelierFirebase.uploadImageBlob(blob, folder, prefix);
        if (upload && upload.uploaded && upload.url) {
          return { url: upload.url, mode: 'storage' };
        }
      } catch (_) {}

      const firestoreSafeUrl = await compressExistingDataUrlForFirestore(highResDataUrl, 280000);
      return { url: firestoreSafeUrl, mode: 'firestore' };
    }

    const localDataUrl = await compressExistingDataUrlForFirestore(highResDataUrl, 340000);
    return { url: localDataUrl, mode: 'local' };
  }

  /* --------------------------------------------------------------------------
     14. Modals & Global Event Wiring
     -------------------------------------------------------------------------- */
  function openModal(id) {
    document.getElementById(id)?.classList.add('is-open');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.remove('is-open');
  }

  function wireGlobalEvents() {
    // Language Switcher Buttons (Hero + Footer)
    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.langSwitch));
    });

    // Mobile Menu
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNavPanel');
    menuBtn?.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Hero Featured Painting Lightbox
    document.getElementById('heroFeaturedBtn')?.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.productId || state.data.site.heroFeaturedId;
      if (id) openLightboxWindow(id);
    });

    // Gallery Filters
    document.getElementById('galleryFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.activeFilter = btn.dataset.filter;
      document.querySelectorAll('#galleryFilters [data-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });

    // Currency Toggle
    document.querySelectorAll('[data-currency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        try {
          localStorage.setItem(STORAGE_CURRENCY_KEY, state.currency);
        } catch (_) {}
        syncCurrencyButtons();
        renderGallery();
        renderCart();
        refreshOpenLightboxWindows();
      });
    });

    // Gallery Card Actions
    document.getElementById('artworkGrid')?.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('[data-quick-action]');
      if (quickBtn) {
        e.stopPropagation();
        const id = quickBtn.dataset.productId;
        if (quickBtn.dataset.quickAction === 'cart') addToCart(id);
        else prefillContactInquiry(state.data.products.find((p) => p.id === id));
        return;
      }
      const openTarget = e.target.closest('[data-open-lightbox]');
      if (openTarget) openLightboxWindow(openTarget.dataset.openLightbox);
    });

    document.getElementById('artworkGrid')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const frame = e.target.closest('.artwork-frame[data-open-lightbox]');
      if (frame && e.target === frame) {
        e.preventDefault();
        openLightboxWindow(frame.dataset.openLightbox);
      }
    });

    // Video Filters
    document.getElementById('videoFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-video-filter]');
      if (!btn) return;
      state.activeVideoFilter = btn.dataset.videoFilter;
      document.querySelectorAll('#videoFilters [data-video-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderVideos();
    });

    // Cart Drawer
    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);
    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);

    document.getElementById('cartItemsContainer')?.addEventListener('click', (e) => {
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) return updateCartQuantity(dec.dataset.cartDec, -1);
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) return updateCartQuantity(inc.dataset.cartInc, 1);
      const rem = e.target.closest('[data-cart-remove]');
      if (rem) return removeFromCart(rem.dataset.cartRemove);
    });

    // Modal Closers
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList && e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('is-open');
      }
    });

    // Account & Admin Triggers
    document.getElementById('openAdminBtn')?.addEventListener('click', () => openAdminFlow('signin'));
    document.querySelectorAll('[data-open-account]').forEach((btn) => {
      btn.addEventListener('click', () => openAdminFlow('signin'));
    });
    document.getElementById('quickExportJsonBtn')?.addEventListener('click', downloadGalleryJson);

    // 3-Tab Auth Switchers
    document.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
    });
    document.querySelectorAll('[data-auth-switch]').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authSwitch));
    });

    // Visitor Sign In (Username or Email + Password)
    document.getElementById('authSignInForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const identityEl = document.getElementById('authSignInIdentity');
      const passEl = document.getElementById('authSignInPassword');
      const submitBtn = document.getElementById('authSignInSubmitBtn');
      const fb = window.AtelierFirebase;
      if (!fb || !identityEl || !passEl) return;

      const identity = identityEl.value.trim();
      const password = passEl.value;
      setAuthMessage('', '');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const cred = await fb.signInWithUsernameOrEmail(identity, password);
        const user = cred?.user || fb.getCurrentUser();
        state.firebaseUser = user || null;
        state.isAdmin = Boolean(user && isUserAdmin(user));
        passEl.value = '';

        if (state.isAdmin) {
          try {
            sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
          } catch (_) {}
          syncAccountLabels();
          showToast(t('admin.googleSignedInToast', { email: user.email || 'Admin' }));
          openAdminDashboard();
        } else {
          state.userProfile = await fb.loadMyProfile?.(user?.uid);
          syncAccountLabels();
          const handle = getAccountHandle(user, state.userProfile);
          showToast(t('auth.signedInMemberToast', { username: handle }));
          populateMemberAccountView();
        }
      } catch (err) {
        setAuthMessage(formatAuthError(err), '');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    // Visitor Registration (Username + Password saved in Firebase)
    document.getElementById('authSignUpForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const usernameEl = document.getElementById('authSignUpUsername');
      const displayEl = document.getElementById('authSignUpDisplayName');
      const emailEl = document.getElementById('authSignUpEmail');
      const passEl = document.getElementById('authSignUpPassword');
      const confirmEl = document.getElementById('authSignUpPasswordConfirm');
      const submitBtn = document.getElementById('authSignUpSubmitBtn');
      const fb = window.AtelierFirebase;
      if (!fb || !usernameEl || !passEl || !confirmEl) return;

      setAuthMessage('', '');
      if (passEl.value !== confirmEl.value) {
        setAuthMessage(t('auth.passwordMismatch'), '');
        confirmEl.focus();
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      try {
        const result = await fb.registerWithUsername({
          username: usernameEl.value.trim(),
          displayName: displayEl?.value.trim() || '',
          contactEmail: emailEl?.value.trim() || '',
          password: passEl.value
        });
        state.firebaseUser = result.user;
        state.userProfile = result.profile;
        state.isAdmin = false;
        passEl.value = '';
        confirmEl.value = '';
        syncAccountLabels();
        showToast(t('auth.accountCreatedToast', { username: result.profile.username }));
        populateMemberAccountView();
      } catch (err) {
        setAuthMessage(formatAuthError(err), '');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    // Administrator Sign-In (mayabaraha@gmail.com)
    document.getElementById('adminEmailLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('adminEmailInput');
      const passInput = document.getElementById('adminEmailPasswordInput');
      const submitBtn = document.getElementById('adminEmailSignInBtn');
      const fb = window.AtelierFirebase;
      if (!fb || !emailInput || !passInput) return;

      setAuthMessage('', '');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const cred = await fb.signInWithEmail(emailInput.value.trim(), passInput.value);
        const user = cred?.user || fb.getCurrentUser();
        state.firebaseUser = user || null;
        state.isAdmin = Boolean(user && isUserAdmin(user));
        passInput.value = '';

        if (state.isAdmin) {
          try {
            sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
          } catch (_) {}
          syncAccountLabels();
          showToast(t('admin.googleSignedInToast', { email: user.email || 'Admin' }));
          openAdminDashboard();
        } else {
          state.userProfile = await fb.loadMyProfile?.(user?.uid);
          syncAccountLabels();
          const handle = getAccountHandle(user, state.userProfile);
          showToast(t('auth.notAdminWarning', { username: handle }));
          populateMemberAccountView();
        }
      } catch (err) {
        setAuthMessage(formatAuthError(err), '');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    // Administrator Password Reset
    document.getElementById('adminForgotPasswordBtn')?.addEventListener('click', async () => {
      const emailInput = document.getElementById('adminEmailInput');
      const email = emailInput?.value.trim() || '';
      const fb = window.AtelierFirebase;
      if (!email) {
        setAuthMessage(t('auth.resetEnterEmail'), '');
        emailInput?.focus();
        return;
      }
      if (!fb) return;
      try {
        await fb.sendAdminPasswordReset(email);
        setAuthMessage('', t('auth.resetSentToast', { email }));
      } catch (err) {
        setAuthMessage(formatAuthError(err), '');
      }
    });

    // Optional Google Sign-In for Admin
    document.getElementById('adminGoogleSignInBtn')?.addEventListener('click', async () => {
      const err = document.getElementById('adminAuthError');
      const user = await triggerGoogleAdminSignIn(err);
      if (user) {
        if (state.isAdmin) openAdminDashboard();
        else populateMemberAccountView();
      }
    });

    // Optional Offline Local Passcode Preview for Admin
    document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('adminPasswordInput');
      if (input && input.value.trim() === ADMIN_PASSCODE) {
        try {
          sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
        } catch (_) {}
        setAuthMessage('', '');
        syncAccountLabels();
        openAdminDashboard();
      } else {
        setAuthMessage(t('admin.wrongPasscode'), '');
        input?.focus();
      }
    });

    // Signed-In Member Profile Save & Sign Out
    document.getElementById('memberProfileForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const displayInput = document.getElementById('memberDisplayNameInput');
      const emailInput = document.getElementById('memberContactEmailInput');
      const fbEl = document.getElementById('memberProfileFeedback');
      const saveBtn = document.getElementById('memberSaveProfileBtn');
      const fb = window.AtelierFirebase;
      if (!fb || !state.firebaseUser) return;

      if (saveBtn) saveBtn.disabled = true;
      if (fbEl) fbEl.hidden = true;
      try {
        const updated = await fb.saveMyProfile({
          displayName: displayInput?.value.trim() || '',
          contactEmail: emailInput?.value.trim() || ''
        });
        state.userProfile = { ...(state.userProfile || {}), ...updated };
        syncAccountLabels();
        showToast(t('auth.profileSavedToast'));
        if (fbEl) {
          fbEl.hidden = false;
          fbEl.className = 'form-feedback is-success';
          fbEl.textContent = t('auth.profileSavedToast');
        }
      } catch (_) {
        if (fbEl) {
          fbEl.hidden = false;
          fbEl.className = 'form-feedback';
          fbEl.textContent = t('auth.profileSaveError');
        }
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
    });

    document.getElementById('memberSignOutBtn')?.addEventListener('click', async () => {
      try {
        await window.AtelierFirebase?.signOutAdmin();
        state.firebaseUser = null;
        state.userProfile = null;
        state.isAdmin = false;
        syncAccountLabels();
        showAuthFormsView('signin');
        showToast(t('admin.googleSignedOutToast'));
      } catch (_) {}
    });

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.dataset.adminTab;
        state.pendingDeleteId = null;
        initDraftsForCurrentTab();
        renderAdminTab();
      });
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminFlow();
        return;
      }
      if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal-overlay.is-open');
        if (openModals.length > 0) {
          openModals[openModals.length - 1].classList.remove('is-open');
          return;
        }
        if (document.getElementById('cartDrawer')?.classList.contains('is-open')) {
          closeCartDrawer();
          return;
        }
        if (state.openWindows.size > 0) {
          let topId = null;
          let maxZ = -1;
          state.openWindows.forEach((win, id) => {
            const z = Number(win.el.style.zIndex || 0);
            if (z >= maxZ) {
              maxZ = z;
              topId = id;
            }
          });
          if (topId) closeLightboxWindow(topId);
        }
      }
    });

    wireContactForm();
  }

  /* --------------------------------------------------------------------------
     15. Public API & Boot
     -------------------------------------------------------------------------- */
  window.AtelierShop = {
    handleCheckout,
    openLightboxWindow,
    downloadGalleryJson,
    setLanguage,
    translateText
  };

  async function init() {
    await loadSiteData();
    wireGlobalEvents();
    applyThemeAndSiteCopy();
    initFirebaseBridge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
