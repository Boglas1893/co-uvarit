# Co uvařit
1. Základ v čistém JavaScriptu, 10 receptů pro dvě porce, výpočet chybějících surovin. Kontrola přes npm test. Spuštění přes npm start na http://127.0.0.1:4786/co-uvarit/.
2. Další krok – funkce a vzhled, pak doplnit 60 receptů, offline a nasazení. Uživatel schválil veřejné GitHub Pages na Boglas1893/co-uvarit.
Kontrola kroku 1 – 3 ze 3 testů prošly.
Krok 2 – funkce a vzhled hotové. 6/6 testů, kontrola ve vestavěném prohlížeči na počítači i při šířce 390 px, tmavý režim a detail receptu. Náhled funguje přes node server.js 4789. Další krok – 50 receptů.
Krok 3 – šest testů prošlo. 60 receptů, 56 do 40 minut, 21 s náhražkami, 31 veganských při použití veganských výrobků. Další krok – offline a ikony.
Krok 4 – 8/8 testů. Ověřeno ve vestavěném prohlížeči po vypnutí serveru, funguje načtení 60 receptů a paměť výběru. Ověřen nákup 270 g těstovin pro 3 porce. Při změnách souborů zvyš verzi cache v sw.js. Zbývá GitHub Pages a kontrola webu.

## Krok 5 – hotovo
- Web https://boglas1893.github.io/co-uvarit/ je veřejný, GitHub Pages běží z kořene větve main.
- Zdrojové soubory https://github.com/Boglas1893/co-uvarit
- Ověřeno 13/13 veřejných souborů proti místní verzi, npm test 8/8. Veřejný web ve vestavěném prohlížeči zobrazil 60 receptů a zprávu „Připraveno offline“. Vyzkoušena kombinace tří filtrů.
- Instalaci na fyzickém iPhonu a Androidu ani zvuk časovače na pozadí jsem neověřil. Po přidání na plochu otevři aplikaci poprvé online a vyčkej na „Připraveno offline“.
- Další úpravy – zachovat pořadí existujících receptů kvůli oblíbeným, nové přidávat na konec. Před nasazením změnit verzi v sw.js, spustit npm test a po schválení zveřejnění odeslat přes git push.

## Časovač a instalace – verze 2
- Odpočet podle času dokončení, možnost znovu povolit zvuk po načtení, signál po třech tónech, žádost o rozsvícenou obrazovku a zobrazení stavu mimo recept. Po zamčení web může usnout. Pro zvonění je potřeba spustit systémové Hodiny. Na iPhonu lze předat počet minut vlastní zkratce Co uvařit minutka.
- Přidán mobil.png s QR kódem pro veřejnou adresu a návod k instalaci. U existující instalace zavři všechna okna aplikace po načtení aktualizace a otevři ji znovu.
- 11/11 testů. Ve vestavěném prohlížeči byl ověřen konec minutového odpočtu i po zavření detailu receptu. Skutečné zvonění na telefonech, spuštění zkratky a instalace na fyzických zařízeních nejsou ověřené.
Oprava aktualizací – cache v3 načítá soubory pod verzovanou adresou a obchází starou HTTP paměť. Test na obnovu offline dat prošel spolu s ostatními (11/11).
Krok 6 – 75 receptů, z toho 26 s náhražkami, 32 s omáčkou, 10 náročných. Filtr na omáčky a obtížnost. Všech 11 testů prošlo. Další krok – předání časů do Hodin a Android APK.
Krok 7 – odkazy na časy v receptech, Zkratky pro iPhone, offline verze pro Android se SET_TIMER. 14 testů prošlo, Android je zatím prověřen staticky. Další krok – ověřit sestavení přes GitHub Actions, podpis a stažení APK. Soukromá složka .signing se nesmí publikovat. Při další aktualizaci APK zvýšit android:versionCode.

## Krok 8 – vydáno
- GitHub Actions https://github.com/Boglas1893/co-uvarit/actions/runs/51327923817 dokončil kompilaci, kontrolu podpisu a vydání. Stažené APK odpovídá souboru s kontrolním součtem a obsahuje data, moduly, manifest i classes.dex.
- Android https://github.com/Boglas1893/co-uvarit/releases/latest/download/Co-uvarit.apk (Android 8+ s aktuálním WebView). Samostatné úložiště, bez přenosu dat z webu. Pro nové vydání zvýšit versionCode v android/AndroidManifest.xml. Pouhé změny na webu stávající APK neaktualizují.
- Web https://boglas1893.github.io/co-uvarit/ ověřen po opětovném načtení, všech 15 veřejných souborů odpovídá. Zkontrolovány filtry Omáčky a Náročné dohromady (10 výsledků), spuštění 35 minut z postupu svíčkové a ukončení časovače.
- Na iPhonu se jednou vytváří zkratka Co uvařit minutka. Skutečné předání časů do Hodin, zvonění při zamčení a instalace na telefonech zůstávají neověřené.
Krok 9 – připraven zdroj iOS zkratky v ios/Minutka.plist. Jedna akce, převod vstupu na počet minut. XML a 15 testů prošlo. Soubor plist je pouze zdroj, import do iPhonu vyžaduje podpis. Android APK vrací stav 200.

Krok 10 – stránka mobil.html#pripravit pomůže majiteli vytvořit zkratku na iPhonu a vygenerovat odkaz pro rodinu. Na přání uživatele se ke zpracování zkratky nepoužívá externí podpisová služba. Web nepřenáší vložený odkaz na vlastní server. Bez potvrzené zkratky na iPhonu běží minutka v aplikaci. Android APK zůstává stejné.
Ověřeno 17/17 testů, mobilní náhled, lokální test se zkušebním ID a zobrazení odkazu pro příjemce. Skutečný iCloud odkaz vytvoří majitel v iPhonu, import a zvonění na telefonu nebyly ověřeny.
Krok 11 – samostatné místní QR kódy pro iPhone (mobil.html#iphone bez osobní zkratky) a Android (nejnovější APK). Zkontrolovány matice uložených PNG a náhledy, všech 17 testů prošlo. Bez nového zveřejnění.

Krok 12 – 30 nových večeří v dinners.js, celkem 105 jídel. Nový výběr Večeře kombinuje suroviny a ostatní filtry, bez výběru řadí podle času. Z novinek je 24 do 30 minut, 13 veganských a 10 s náhražkami. Původní čísla receptů zůstala zachována. Další recepty přidávat na konec, neměnit pořadí ani délku původní sady v recipes.js kvůli oblíbeným.
Kontrola 20/20 testů, ruční vizuální kontrola náhledu v Edge při šířce 375 px. Vestavěný prohlížeč nebyl dostupný. Změny pro offline v6, Android 1.1 (2). Schváleno vydání webu i APK včetně dříve připravených QR kódů.
Krok 13 – nasazeno z 3a4255f. Obě úlohy GitHub Actions uspěly, vydání android-2. Ověřena shoda 18 veřejných souborů webu v6 a dat ve staženém APK včetně kontrolního součtu. Instalace na skutečných telefonech neověřena. Odkazy a QR kódy beze změny.
