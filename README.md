# Site-ul Baby Math
Site static, română (`docs/`) și engleză (`docs/en/`). Se găzduiește direct din folderul `docs`, de exemplu cu GitHub Pages.

- **Formular de contact:** `FORM_KEY` din `docs/site.js`, cheia de la web3forms.com. Adresa de email nu se scrie nicăieri în site.
- **Link Google Play:** `STORE_URL` din `docs/site.js`. După ce pui linkul, toate butoanele „În curând” devin „Descarcă”.
- **Texte:** în `build.py`, scrise `t('română', 'English')`. După o schimbare rulează `python3 build.py`.
- **Imagini:** capturi din aplicație, cu un bebeluș inventat.
- Cheia de semnare a aplicației nu are ce căuta aici.
- **Versiunea de test:** `VERSION`, `SIZE` și `SHA` din `build.py`. APK-ul stă în `apk`, în afara site-ului, și se descarcă direct din GitHub; la o versiune nouă, șterge-l pe cel vechi.
