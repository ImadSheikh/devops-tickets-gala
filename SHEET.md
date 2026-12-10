<!-- Written by instructor tooling from the same source as the chat's formula sheet. -->
# דף נוסחאות: מבחן קופת הגאלה

הערכים האישיים שלכם (מזהה הקופה, ההופעה, קוד ההנחה וגודל ה־cache) בראש ההודעה הראשונה של הצ׳אט. מה שבסוגריים משולשים, כמו `<name>`, מחליפים בערך שלכם, בלי הסוגריים.

## 1. הטרמינל וה־Codespace

ה־Codespace הוא מחשב Linux בענן שנפתח בדפדפן: למעלה עורך קבצים, ולמטה טרמינל שבו מקלידים פקודות. בפרק הזה הפקודות הבסיסיות של הטרמינל, שמשמשות בכל השלבים: עצירה, הרצה חוזרת, משתני סביבה ולולאות.

| פקודה | מה היא עושה, והארגומנטים |
|---|---|
| `Ctrl+C` | עוצר את מה שרץ בטרמינל הזה |
| `↑`, ואז `Enter` | מריץ שוב את הפקודה הקודמת |
| `+` בחלונית הטרמינל | טרמינל נוסף. באחד רצה האפליקציה, בשני פקודת המדידה, ובשלישי שאר הפקודות |
| הלשונית `PORTS` | הפורטים של ה־Codespace. סמל הגלובוס בשורה של 3000 פותח את האפליקציה בדפדפן |
| `cd "$CODESPACE_VSCODE_FOLDER"` | חזרה לתיקייה הראשית של ה־repository. כל הפקודות רצות ממנה |
| `export <VAR>=<value>` | משתנה סביבה לכל הפקודות הבאות בטרמינל הזה. למשל `export GREETING=hello` |
| `<VAR>=<value> <command>` | משתנה סביבה לפקודה אחת. אפשר כמה: `A=1 B=2 node app.js` |
| `<command1>; <command2>` | השנייה אחרי הראשונה. עם `&&` במקום `;`: רק אם הראשונה הצליחה |
| `pkill -f <text>` | עוצר process שהטקסט מופיע בפקודה שלו. למשל `pkill -f http.server` |
| `time <command>` | כמה זמן הפקודה לקחה: השורה `real` |
| `for i in $(seq <n>); do <command>; sleep <s>; done` | מריץ פקודה n פעמים, עם הפסקה של s שניות בין פעם לפעם |
| `if ! <command>; then break; fi` | בתוך לולאה: עוצר את הלולאה כשהפקודה נכשלת |
| `nproc`, `free -m` | כמה ליבות, וכמה זיכרון ב־MiB (העמודה `total`), יש למכונה |

## 2. האפליקציה: `v1`, `v2`

האפליקציה של המבחן היא קופת כרטיסים קטנה ב־`Node.js`: היא מוכרת כרטיסים להופעה אחת, ורושמת כל כרטיס שנמכר במסד הנתונים שלה. בפרק הזה איך מתקינים ומריצים אותה, ההגדרות שלה במשתני סביבה, והכתובות שלה: קנייה, מצב, בריאות וכפתורי תקלה.

| פקודה | מה היא עושה, והארגומנטים |
|---|---|
| `node -v`, `nvm ls`, `nvm use <version>` | גרסת Node בטרמינל, הגרסאות המותקנות, ומעבר לגרסה אחרת בטרמינל הזה. למשל `nvm use 20` |
| `npm ci --prefix <folder>` | מתקין את החבילות של התיקייה. למשל `npm ci --prefix my-app` |
| `node <folder>/server.js` | מריץ את האפליקציה, מהתיקייה הראשית, על פורט 3000, עד Ctrl+C |
| משתני הסביבה של האפליקציה | `OFFICE_ID` המזהה שלכם. `STORE` איפה הנתונים נשמרים: `memory`, ‏`sqlite` (הקובץ `data/tickets.db`) או `postgres` (עם `DATABASE_URL`). `HOST` הכתובת שהיא מאזינה עליה. `PORT` הפורט. `CACHE=on`. `SHUTDOWN_DELAY_MS` כמה לחכות אחרי SIGTERM |
| `curl "localhost:<port>/buy?name=<buyer>"` | קונה כרטיס. בגרסה 2 גם `&kind=vip` ו־`&promo=<code>`. הדגלים של curl: `-s` בלי הודעות, `-f` נכשל כשהתשובה היא שגיאה, `-m <s>` מחכה לכל היותר s שניות |
| `curl localhost:<port>/stats` | מה האפליקציה יודעת: `sold`, ‏`version`, ‏`boot` (כמה פעמים הופעלה עם הנתונים האלה), `hosts_seen`, ‏`store`, ‏`id`, ‏`cpu_limit`, ‏`memory_limit_mib`, ‏`cache_mib`, ‏`uptime_s` (שניות מאז ההפעלה), ‏`app_mib` (הזיכרון של האפליקציה עצמה), ‏`leak_mib` (כמה זיכרון הדליפה תופסת) |
| `curl localhost:<port>/health`, `/ready` | ‏200 כל עוד ה־process עונה; ‏200 רק כשהאפליקציה פתוחה למכירה |
| `curl localhost:<port>/chaos/<button>` | כפתורי תקלה. `<button>` הוא `crash` (האפליקציה יוצאת), `freeze` (נתקעת ולא עונה) או `leak` (תופסת עוד 16 MiB של זיכרון). לכל השלושה יש גם כפתורים בדף של האפליקציה, תחת „כפתורי תקלה”: בקריסה ובהקפאה לוחצים פעמיים, ובדליפה כל לחיצה היא עוד 16 MiB. הכפתור הירוק בדף משחרר את הזיכרון שהדליפה תפסה |

## 3. ‏Docker: images

‏**image** הוא האפליקציה ארוזה יחד עם Node ועם החבילות שלה, כך שהיא רצה אותו דבר בכל מחשב. בפרק הזה מורידים images, בונים image משלכם לפי `Dockerfile`, ובודקים כמה הוא גדול.

| פקודה | מה היא עושה, והארגומנטים |
|---|---|
| `docker pull <image>:<tag>` | מוריד image. למשל `docker pull redis:7-alpine` |
| `docker build -t <name>:<tag> -f <Dockerfile> <folder>` | בונה image. `-t` השם והתג, `-f` הקובץ, `<folder>` התיקייה שנשלחת לבנייה. למשל `docker build -t web:0.1 -f Dockerfile.web site` |
| `docker image ls` | ה־images במכונה |
| `docker image inspect -f '{{.Size}}' <image>` | גודל ה־image, בבתים |

**המבנה של Dockerfile:**

```dockerfile
FROM <image>:<tag>
WORKDIR <folder in the image>
COPY <files> <folder in the image>
RUN <command at build time>
COPY . .
ENV <VAR>=<value>
CMD ["<program>", "<argument>"]
```

## 4. ‏Docker: containers

‏**container** הוא image שרץ: process עם מערכת קבצים ורשת משלו, מבודד מהמכונה. בפרק הזה מריצים containers, מסתכלים מה קורה בתוכם, ושומרים את הנתונים מחוץ להם ב־volume.

| פקודה | מה היא עושה, והארגומנטים |
|---|---|
| `docker run -d --name <name> -p <port>:<port> -e <VAR>=<value> -v <volume>:<folder> <flags> <image>` | מריץ container. `-d` ברקע. `-p` פורט במכונה:פורט ב־container. `-e` משתנה סביבה, כמה שצריך. `-v` volume בשם (`my-volume:/srv/files`) או תיקייה של המכונה (`"$PWD/files":/srv/files`). `--network host`: הרשת של המכונה |
| `docker ps`, `docker ps -a` | ה־containers שרצים; גם אלה שנעצרו |
| `docker logs <name>` | מה שה־container הדפיס |
| `docker exec <name> <command>` | פקודה בתוך container שרץ. למשל `docker exec web ls /` |
| `docker stop <name>`, `start`, `restart`, `rm -f` | עוצר (SIGTERM), מפעיל, מפעיל מחדש, מוחק |
| `docker inspect -f '<template>' <name>` | שדות של container. למשל `docker inspect -f '{{.State.Status}}' web` |
| `docker stats --no-stream` | ‏CPU וזיכרון של כל container, עכשיו |
| `docker events --since <time> --until 0s --filter container=<name> --filter event=<event> --format '{{.Action}}{{with .Actor.Attributes.exitCode}} {{.}}{{end}}'` | מה קרה ל־container מאז `<time>` (למשל `5m`). ‏`--filter event` אפשר כמה פעמים: `start`, ‏`oom`, ‏`die` (עם ה־exit code), ‏`restart` |
| `docker update <flags> <name>` | משנה מגבלות, או `--restart`, של container שרץ |
| `docker volume ls` | ה־volumes |

## 5. בדיקות, Git ו־GitHub

‏**CI** הוא בדיקות שרצות לבד ב־GitHub על כל push, ועוצרות גרסה שבורה לפני שהיא מגיעה לקונים. בפרק הזה מריצים בדיקות ב־Codespace, שולחים ל־GitHub ועוקבים אחרי ה־runs, ומנסים את ה־CI על גרסאות שבורות.

| פקודה | מה היא עושה, והארגומנטים |
|---|---|
| `node --test <files>` | מריץ בדיקות של Node |
| `sh ci.sh`, `sh ci.sh fast`, `sh ci.sh image` | ה־CI שלכם כאן: הכול, בלי ה־image, רק ה־image |
| `git add -A`, `git commit -m "<message>"`, `git push` | שולח את השינויים ל־GitHub. כל push מפעיל את ה־workflow |
| `git apply <file>`, `git apply -R <file>` | מחיל שינוי מקובץ patch, ומבטל אותו |
| `gh run list --limit 5` | ה־runs האחרונים ב־GitHub: ✓ עבר, X נכשל |
| `gh run watch`, `gh run view <id> --log-failed` | עוקב אחרי run שרץ; הלוג של מה שנכשל |
| `for p in ci/breaks/*.patch; do git apply $p; if sh ci.sh > /dev/null 2>&1; then echo "$p MISSED"; else echo "$p STOPPED"; fi; git apply -R $p; done` | מריץ את ה־`ci.sh` שלכם על כל אחת משלוש הגרסאות השבורות: `STOPPED` ה־CI עצר אותה, `MISSED` היא עברה |

**המבנה של בדיקה ב־Node:**

```js
const test = require('node:test');
const assert = require('node:assert/strict');

test('<rule>: <what it checks>', async () => {
  assert.equal(<actual>, <expected>);
  assert.deepEqual(<actual object>, <expected object>);
  assert.throws(() => <call>);
});
```

**המבנה של workflow:**

```yaml
name: <name>
on:
  push:                           # on every push
jobs:
  <job>:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@<sha>
      - uses: actions/setup-node@<sha>
        with:
          node-version: "<version>"
      - run: <command>
  <another job>:
    needs: <job>                  # starts only after <job> passed
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@<sha>
      - run: <command>
```

## 6. עזרה

לכל פקודה יש עזרה מובנית. בפרק הזה איפה מחפשים כשפקודה לא ברורה, ולמי פונים כשנתקעים.

| פקודה | מה היא עושה, והארגומנטים |
|---|---|
| `<command> --help` | העזרה של כל פקודה. למשל `docker run --help`, ‏`gh run --help` |
| `v1/README.md`, `v2/README.md`, `v2/SPEC.md` | ההגדרות והכתובות של האפליקציה, והכללים של גרסה 2 |
| הצ׳אט | נתקעתם? כתבו. השאלה מגיעה למרצה |
