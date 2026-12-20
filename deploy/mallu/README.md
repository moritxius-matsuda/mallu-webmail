# mallu Webmail

Fork von [Bulwark Webmail](https://github.com/bulwarkmail/webmail) im Design von [mal.lu](https://mal.lu). Lizenz wie das Original: AGPL-3.0. Der vollständige Quellcode dieses Forks liegt öffentlich in diesem Repository.

Das Webmail läuft als **Bulwark Lite direkt in Stalwart**, unter `https://mail.mal.lu/webmail/`. Stalwart liefert es auf beiden Mailservern aus, es braucht keinen eigenen Server und keinen eigenen Port.

## Was der Fork ändert

| Datei | Änderung |
| --- | --- |
| `lib/theme-mallu.ts` | Theme „mallu“ (Marke 2027): Moos, Funke, Kalk, Graphit wie die Website, eckige Formen, Linienwerk hinter der Anmeldung, Skin von „Flat fields“ übernommen |
| `lib/builtin-themes.ts` | Theme „mallu“ registriert |
| `lib/admin/types.ts` | „mallu“ ist Standard-Theme |
| `app/(main)/layout.tsx` | Schriften Instrument Sans, Bricolage Grotesque, JetBrains Mono |
| `public/branding/mallu-*.svg` | Logos, Zeichen und App-Icon aus `public/logo/` der Website (nicht von Hand ändern) |
| `deploy/mallu/make-icons.mjs` | erzeugt die PNG-Icons (`public/icon-*.png`, `apple-touch-icon.png`): Zeichen in Funke auf Moos |
| `scripts/lite/lib.mjs` | `LITE_EXTRA_CONFIG`: weitere Schlüssel für `config.json` aus einer Datei |
| `deploy/mallu/lite-config.json` | Branding für Lite: Logos, Links, „Kundenpanel“ als Kontoverwaltung |
| `deploy/mallu/build-lite.sh` | baut das Paket für Stalwart |
| `lib/__tests__/…` | Tests an das achte Theme und die neuen Schriften angepasst |

Alles andere ist unverändert. So bleiben Updates einfach (siehe unten).

## So kommt das Webmail auf die Mailserver

mallu Mail baut das Webmail selbst, in seiner GitHub Action (`.github/workflows/image.yml` in
[mallu-mail](https://github.com/moritxius-matsuda/mallu-mail)): Die Stufe `webmail` im `Dockerfile` holt dieses
Repository auf genau einem Commit (`ARG WEBMAIL_COMMIT`), baut Bulwark Lite für das Ziel „stalwart“ mit dem
Branding aus `deploy/mallu/lite-config.json` und legt es ins Image. git prüft beim Holen die Prüfsummen aller
Objekte, ein Release mit Zip und SHA-256 ist nicht mehr nötig.

Neue Version ausrollen:

1. Änderungen hier auf `main` pushen.
2. In mallu-mail im `Dockerfile` `WEBMAIL_COMMIT` auf den vollen Commit-Hash setzen und auf `main` pushen.
   Die Action testet, baut das Image mit dem Webmail und schiebt es nach ghcr.io; die Mailserver holen es mit
   `mallu-update`, einer nach dem anderen.

Zum Ausprobieren baut `bash deploy/mallu/build-lite.sh` dasselbe Paket lokal
(`dist-mallu/mallu-webmail-stalwart.zip`, mit `.sha256`).

**Hinweis zu Releases:** Bulwarks eigene Workflows laufen bei jedem Release und laden unveränderte
Bulwark-Pakete hoch, darunter `bulwark-lite-stalwart.zip`. Diese Dateien nie verwenden. Ältere Releases
(`mallu-1.21.0-1` bis `-5`) stammen aus der Zeit, als das Paket noch als Release verteilt wurde.

## Den Fork aktuell halten

```bash
git remote add upstream https://github.com/bulwarkmail/webmail.git   # einmalig
git fetch upstream
git merge upstream/main          # Konflikte sind fast nur in den Dateien der Tabelle oben möglich
npx vitest run lib/__tests__/theme-contrast.test.ts lib/__tests__/builtin-themes.test.ts lib/__tests__/layout-
git push
```

## Bekannte Grenzen von Lite

- Kein Bulwark-Admin-Dashboard, keine Plugins, keine Web-Push-Benachrichtigungen, keine Office-Bearbeitung.
- Passwort ändern und Zwei-Faktor-Anmeldung im Webmail gehen auf Stalwart 1.0 nur mit einem eigenen OAuth-Client in Stalwart. Bis dahin führt „Kundenpanel“ in den Einstellungen zur Postfachverwaltung auf mal.lu.
- Die Dateien der Application bekommen von Stalwart keine Content-Security-Policy.
