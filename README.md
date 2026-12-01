# simondvoracek.com — nový web

Statický web (Eleventy) s administrací (Sveltia CMS). Žádný Wix, žádné měsíční poplatky.

- **Web:** homepage s fotkami přes celou obrazovku, kategorie Narrative / Documentary / Commercials, stránka projektu, About. Angličtina na `/`, čeština na `/cs/`.
- **Administrace:** `/admin` — formuláře pro projekty, About a kontakty. Po uložení se web sám přegeneruje (zhruba za 1–3 minuty).
- **Fotky:** každý projekt má vlastní složku `src/projects/<nazev-projektu>/` s fotkami a souborem `index.md` (údaje o projektu).

## Jak to funguje

```
GitHub (úložiště kódu a obsahu)  →  Netlify (postaví a hostuje web)  →  test.simondvoracek.com
        ↑
   /admin (Sveltia CMS) zapisuje změny do GitHubu
```

## Zprovoznění (jednou)

1. **GitHub:** založ si účet na github.com a vytvoř prázdný repozitář `simondvoracek-web` (Private).
   Kód do něj nahraju já (nebo nahraj obsah této složky přes „uploading an existing file“).
2. **Netlify:** založ účet na netlify.com přihlášením přes GitHub → *Add new site → Import an existing project → GitHub* → vyber `simondvoracek-web`. Nastavení buildu se načte samo ze souboru `netlify.toml`.
   - V *Site configuration → Environment variables* přidej `NOINDEX = 1`, dokud je web testovací (Google ho nebude indexovat). Při spuštění naostro proměnnou smaž.
   - V *Site configuration → Site details → Change site name* nastav např. `simondvoracek` → web poběží na `https://simondvoracek.netlify.app`.
3. **Přihlášení do administrace:**
   - Na GitHubu: *Settings → Developer settings → OAuth Apps → New OAuth App*
     - Homepage URL: `https://simondvoracek.netlify.app`
     - Authorization callback URL: `https://api.netlify.com/auth/done`
   - Client ID a Client Secret vlož v Netlify do *Site configuration → Access & security → OAuth → Install provider → GitHub*.
   - V souboru `src/admin/config.yml` je nastaveno `repo: imonnomi/simondvoracek-web`.
   - Pak na `https://simondvoracek.netlify.app/admin` klikni na *Sign in with GitHub*.
   - Záložní možnost: *Sign in with Token* s osobním tokenem z GitHubu (Fine-grained token s právem „Contents: Read and write“ jen k tomuto repozitáři).
4. **Testovací subdoména `test.simondvoracek.com` (volitelné):**
   - V Netlify: *Domain management → Add a domain → `test.simondvoracek.com`*.
   - U správce DNS domény (tam, kde je doména zaregistrovaná — pokud ji spravuje Wix, je to ve Wixu v *Domains → DNS records*) přidej záznam:
     `CNAME   test   simondvoracek.netlify.app`
   - Netlify do pár hodin samo vystaví HTTPS certifikát. Současný web na `www.simondvoracek.com` zůstane beze změny.
5. **Spuštění naostro (až bude vše hotové):** v Netlify přidej doménu `simondvoracek.com` a `www.simondvoracek.com`, u DNS je přesměruj podle návodu Netlify, smaž `NOINDEX` a přesměruj i `simondvoracek.cz`. Pak můžeš zrušit Wix.

## Běžná práce v administraci

- **Nový projekt:** Projekty → *New Projekt*. Vyplň název, rok, kategorii, kredity, nahraj stills (první = hlavní obraz) a ulož.
- **Na homepage:** u projektu zaškrtni „Ukázat na homepage“. Jiný obraz pro homepage můžeš vybrat zvlášť.
- **Trailer nebo stills nahoře:** pole „Co je nahoře na stránce projektu“.
- **Vavříny:** seznam festivalů a cen; na náhledu se ukazují první dva.
- **Skrýt projekt:** zaškrtni „Koncept (nezveřejňovat)“.
- **Kontakty, CV, portrét, bio:** Stránky a nastavení.

Doporučené fotky: JPG, delší strana 2400–3000 px, v původním poměru stran. Web si z nich sám udělá menší verze (WebP) pro mobil a tablet.

## Lokální spuštění (pro vývojáře)

```
npm install
npm start        # http://localhost:8080
npm run build    # výstup do _site/
```

## K ověření

- Reconstruction: jméno producentky (Dagmar Sedláčková?) — na starém webu je v něm překlep.
- The Sound Is Innocent: rok a režie.
- Koncepty (draft: true) — projekty ze starého webu bez údajů: Moje malá Viky, Pod Sněžkou, Děcko, Holidays with Beetle, Yung Michal, Everything's Gonna Be Fine, Menandros & Thais, Forested Future, PSH, Simon Schama, The Investigator, Off Sides, Two Roads.
- Všechny fotky v projektech jsou zatím zástupné (šedé).
