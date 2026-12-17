# Event Scheduler

React-Frontend für die Events-API aus dem Kurs: Events ansehen, registrieren, einloggen und eigene Events anlegen.

- **Stack:** React 19 · Vite · Tailwind CSS v4 + DaisyUI · React Router
- **Team:** [@lenog33](https://github.com/lenog33) (Person A) · [@codeledi](https://github.com/codeledi) (Person B)
- **Board:** [GitHub Project „Event Scheduler“](https://github.com/users/lenog33/projects/1)

---

## Setup

### 1. Ordner nebeneinander

Die API gehört **nicht** in dieses Repo. Beide Ordner liegen nebeneinander:

```
Gruppenprojekt EventScheduler/
  events-api/         ← API vom Kurs (nur lokal)
  events-scheduler/   ← dieses Repo
```

### 2. Events-API starten (Port 3001)

```bash
cd events-api
npm install
# nur bei npm 12+ (Install-Skripte sind dort standardmäßig gesperrt):
npm install-scripts approve sqlite3 bcrypt
npm install-scripts deny @scarf/scarf
npm rebuild

npm run seed     # Datenbank mit Beispieldaten füllen
npm start        # API auf http://localhost:3001 (Doku: /api-docs)
```

Alle Seed-User haben das Passwort `12345678`.

### 3. Frontend starten

```bash
cd events-scheduler
npm install
cp .env.example .env   # einmalig; .env wird nicht committet
npm run dev            # http://localhost:5173
```

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run lint` | Code prüfen (oxlint) |
| `npm run build` | Produktions-Build nach `dist/` |
| `npm run preview` | Build lokal ansehen |

---

## Konventionen

### Issues und Board

- Jede Aufgabe ist ein Issue. Wer anfängt, schiebt die Karte auf **In Progress**, nach dem PR auf **In Review**.

### Branches

- Nie direkt auf `main` arbeiten (ist geschützt).
- Name: `feature/<issue-nr>-kurzname`, z.B. `feature/12-signup-page`.
- Vor dem Start `main` aktualisieren:
  ```bash
  git switch main
  git pull
  git switch -c feature/12-signup-page
  ```
- Baut ein Issue auf einem noch offenen PR auf, darf der neue Branch von dessen Branch abzweigen („gestapelt“). Dann den unteren PR zuerst mergen.

### Commits

- Kleine Commits mit verständlicher Nachricht auf Deutsch, z.B. `SignUp-Formular mit Validierung`.
- Nur die Dateien hinzufügen, die zum Issue gehören (`git add <datei>`). `.env` niemals committen.

### Pull Requests

- Ein PR pro Issue, möglichst klein (Richtwert: unter 300 Zeilen).
- Die Vorlage ausfüllen (Was? Wie getestet? Screenshot) und `Closes #<nr>` angeben – dann schließt GitHub das Issue beim Merge.
- Reviewer ist immer die andere Person. `main` braucht **1 Approval**.
- Review heißt: Code lesen, lokal ausprobieren, Fragen als Kommentar stellen. Approve erst, wenn du den Code erklären könntest.
- Gemergt wird mit **„Create a merge commit“** (kein Squash). So bleiben gestapelte Branches ohne Konflikte mergebar.
- Der Branch wird nach dem Merge automatisch gelöscht.

### Nach jedem Merge

```bash
git switch main
git pull
npm install       # falls sich package.json geändert hat
git fetch --prune # gelöschte Remote-Branches vergessen
```
