addChapter({
  n: 12,
  title: "Ma'lumotlar bazasi: SQLite",
  desc: "Relyatsion bazalar, SQL asoslari va sqlite3 moduli: jadval yaratiş, CRUD amallari, parametrli sörovlar, filtrlaş, saralaş va agregat funksiyalar.",
  lessons: [
    {
      t: "Ma'lumotlar bazasi va SQL",
      s: "Relyatsion model, jadval, kalitlar",
      b: r`
        Fayllar oddiy ma'lumot uçun yetarli, lekin minglab yozuvlarni tez qidiriş, bir vaqtda köp foydalanuvçi bilan işlaş va ma'lumotlar yaxlitligini saqlaş uçun **ma'lumotlar bazasi** (MB) kerak.

        **Relyatsion MB** ma'lumotlarni **jadvallarda** saqlaydi:
        - **qator** (yozuv) — bitta obyekt, masalan bitta talaba;
        - **ustun** (maydon) — xususiyat: ism, guruh, ball;
        - **birlamçi kalit** (PRIMARY KEY) — har bir qatorni yagona aniqlovçi ustun (~id~);
        - **taşqi kalit** (FOREIGN KEY) — boşqa jadvalga havola (13-bob).

        **SQL** (Structured Query Language) — MB bilan muloqot tili. Asosiy buyruqlar **CRUD** deb ataladi:

        | Amal | SQL |
        |---|---|
        | **C**reate — yaratiş | ~INSERT~ |
        | **R**ead — öqiş | ~SELECT~ |
        | **U**pdate — yangilaş | ~UPDATE~ |
        | **D**elete — öçiriş | ~DELETE~ |

        **SQLite** — server talab qilmaydigan, bitta faylda saqlanadigan yengil MB. Python bilan birga ~sqlite3~ moduli sifatida keladi. Brauzerdagi misollarimiz töliq işlaydi!
      `,
      code: r`
        import sqlite3

        print("SQLite versiyasi:", sqlite3.sqlite_version)

        conn = sqlite3.connect(":memory:")     # xotirada vaqtinçalik baza
        cur = conn.cursor()
        cur.execute("SELECT 2 + 3, upper('kiut'), date('now')")
        print(cur.fetchone())
        conn.close()
      `,
      check: ["CRUD dagi «R» ga mos SQL buyruği?", ["~READ~", "~SELECT~", "~RETURN~", "~GET~"], 1, "Ma'lumotni öqiş ~SELECT~ bilan bajariladi."]
    },
    {
      t: "Ulaniş va jadval yaratiş",
      s: "connect, cursor, CREATE TABLE, ma'lumot turlari",
      b: r`
        Bazada işlaş bosqiçlari:
        1. ~conn = sqlite3.connect("kiut.db")~ — baza fayliga ulaniş (fayl bölmasa yaratiladi);
        2. ~cur = conn.cursor()~ — sörovlarni bajaruvçi kursor;
        3. ~cur.execute("SQL...")~ — sörov bajariş;
        4. ~conn.commit()~ — özgarişlarni saqlaş;
        5. ~conn.close()~ — ulanişni yopiş.

        ### SQLite ma'lumot turlari
        | Tur | Ma'nosi |
        |---|---|
        | ~INTEGER~ | butun son |
        | ~REAL~ | haqiqiy son |
        | ~TEXT~ | matn |
        | ~BLOB~ | binar ma'lumot |
        | ~NULL~ | qiymat yöq |

        Çeklovlar: ~PRIMARY KEY AUTOINCREMENT~, ~NOT NULL~, ~UNIQUE~, ~DEFAULT~, ~CHECK(ball BETWEEN 0 AND 100)~.

        ~CREATE TABLE IF NOT EXISTS~ — jadval allaqaçon bölsa, xato bermaydi.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()

        cur.execute("""
            CREATE TABLE IF NOT EXISTS talabalar (
                id      INTEGER PRIMARY KEY AUTOINCREMENT,
                ism     TEXT NOT NULL,
                guruh   TEXT NOT NULL,
                ball    INTEGER CHECK(ball BETWEEN 0 AND 100),
                email   TEXT UNIQUE
            )
        """)
        conn.commit()

        # Jadval tuzilmasini köriş
        for ustun in cur.execute("PRAGMA table_info(talabalar)"):
            print(ustun[1], ustun[2], "NOT NULL" if ustun[3] else "")

        print(cur.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())
        conn.close()
      `,
      check: ["Özgarişlarni bazaga doimiy saqlaydigan metod?", ["~conn.save()~", "~conn.commit()~", "~cur.execute(\"SAVE\")~", "~conn.close()~"], 1, "~commit()~ tranzaksiyani tasdiqlaydi."]
    },
    {
      t: "INSERT va parametrli sörovlar",
      s: "Ma'lumot qöşiş va SQL injeksiyadan himoya",
      b: r`
        Ma'lumot ~INSERT INTO jadval (ustunlar) VALUES (...)~ bilan qöşiladi.

        Qiymatlarni sörovga **heç qaçon f-string yoki ~+~ bilan qöşmang!** Buning örniga **parametrli sörov** işlating: qiymat örniga ~?~ yoziladi, qiymatlar esa alohida kortej sifatida uzatiladi:

        ~cur.execute("INSERT INTO t (ism) VALUES (?)", (ism,))~

        !> **SQL injeksiya:** foydalanuvçi ism örniga ~'; DROP TABLE talabalar; --~ kabi matn kiritsa va u sörovga töğridan-töğri qöşilsa, baza buzib taşlanişi mumkin. Parametrli sörov bunga mutlaqo yöl qöymaydi.

        - ~executemany()~ — bir sörovni köp qiymatlar bilan bajaradi;
        - ~cur.lastrowid~ — oxirgi qöşilgan qatorning ~id~ si;
        - nomlangan parametrlar: ~:ism~ va luğat.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()
        cur.execute("CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, guruh TEXT, ball INTEGER)")

        cur.execute("INSERT INTO talabalar (ism, guruh, ball) VALUES (?, ?, ?)",
                    ("Ali Valiyev", "ISEE-21", 85))
        print("Yangi id:", cur.lastrowid)

        royxat = [("Zebo Karimova", "ISEE-22", 94),
                  ("Bek Toirov", "ISEE-21", 71),
                  ("Lola Rahimova", "ISEE-22", 88),
                  ("Jasur Qodirov", "ISEE-21", 59)]
        cur.executemany("INSERT INTO talabalar (ism, guruh, ball) VALUES (?, ?, ?)", royxat)

        cur.execute("INSERT INTO talabalar (ism, guruh, ball) VALUES (:ism, :g, :b)",
                    {"ism": "Malika Usmonova", "g": "ISEE-22", "b": 97})
        conn.commit()

        # Xavfli matn ham oddiy ism sifatida saqlanadi — injeksiya işlamaydi
        cur.execute("INSERT INTO talabalar (ism) VALUES (?)", ("'); DROP TABLE talabalar; --",))
        print("Jami qatorlar:", cur.execute("SELECT COUNT(*) FROM talabalar").fetchone()[0])
        conn.close()
      `,
      check: ["Foydalanuvçi kiritgan qiymatni SQL sörovga xavfsiz qöşiş usuli?", ["~f\"... VALUES ('{ism}')\"~", "~\"... VALUES ('\" + ism + \"')\"~", "~execute(\"... VALUES (?)\", (ism,))~", "~ism.replace(\"'\", \"\")~ qilib qöşiş"], 2, "Parametrli sörov (~?~) SQL injeksiyadan himoya qiladi."]
    },
    {
      t: "SELECT: öqiş, filtrlaş, saralaş",
      s: "WHERE, LIKE, ORDER BY, LIMIT, fetch metodlari",
      b: r`
        ~SELECT ustunlar FROM jadval WHERE şart ORDER BY ustun LIMIT n~

        | Qism | Vazifasi | Misol |
        |---|---|---|
        | ~WHERE~ | filtr | ~ball >= 80 AND guruh = 'ISEE-21'~ |
        | ~LIKE~ | matn naqşi (~%~ — istalgan belgilar) | ~ism LIKE 'A%'~ |
        | ~IN~, ~BETWEEN~ | röyxat / oraliq | ~ball BETWEEN 60 AND 80~ |
        | ~ORDER BY~ | saralaş (~ASC~ / ~DESC~) | ~ORDER BY ball DESC~ |
        | ~LIMIT~ | natijalar soni | ~LIMIT 3~ |

        Natijalarni oliş:
        - ~fetchone()~ — bitta qator (kortej) yoki ~None~;
        - ~fetchall()~ — barça qatorlar röyxati;
        - ~fetchmany(n)~ — ~n~ ta qator;
        - kursorning özi böylab ~for~ sikli.

        ~conn.row_factory = sqlite3.Row~ qilinsa, qatorlarga ustun nomi bilan murojaat qiliş mumkin: ~qator["ism"]~.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, guruh TEXT, ball INTEGER)")
        cur.executemany("INSERT INTO talabalar (ism, guruh, ball) VALUES (?, ?, ?)", [
            ("Ali", "ISEE-21", 85), ("Zebo", "ISEE-22", 94), ("Bek", "ISEE-21", 71),
            ("Aziza", "ISEE-22", 88), ("Jasur", "ISEE-21", 59), ("Anvar", "ISEE-22", 77)])

        print("— 80 dan yuqori, kamayiş tartibida:")
        for q in cur.execute("SELECT ism, ball FROM talabalar WHERE ball > 80 ORDER BY ball DESC"):
            print(f"  {q['ism']:<6} {q['ball']}")

        print("— 'A' bilan boşlanadiganlar:",
              [q["ism"] for q in cur.execute("SELECT ism FROM talabalar WHERE ism LIKE 'A%'")])

        guruh = "ISEE-21"
        eng = cur.execute("SELECT ism, ball FROM talabalar WHERE guruh = ? ORDER BY ball DESC LIMIT 1",
                          (guruh,)).fetchone()
        print(f"— {guruh} birinçisi: {eng['ism']} ({eng['ball']})")

        print("— Top 3:", [tuple(q) for q in cur.execute(
            "SELECT ism, ball FROM talabalar ORDER BY ball DESC LIMIT 3")])
      `,
      check: ["~ism LIKE 'S%'~ şarti qaysi ismlarni topadi?", ["Faqat «S» ismini", "«S» bilan tugaydigan ismlarni", "«S» bilan boşlanadigan ismlarni", "«S» harfi yöq ismlarni"], 2, "~%~ — istalgan belgilar ketma-ketligi; ~'S%'~ — S bilan boşlanadi."]
    },
    {
      t: "UPDATE va DELETE",
      s: "Yangilaş, öçiriş va rowcount",
      b: r`
        - ~UPDATE jadval SET ustun = qiymat WHERE şart~ — yangilaş;
        - ~DELETE FROM jadval WHERE şart~ — öçiriş.

        !> **WHERE ni unutmang!** ~UPDATE talabalar SET ball = 0~ yoki ~DELETE FROM talabalar~ şartsiz yozilsa, **barça qatorlar** özgaradi yoki öçib ketadi.

        ~cur.rowcount~ — oxirgi sörov neçta qatorga ta'sir qilganini körsatadi. Bu orqali, masalan, «bunday id li talaba topilmadi» xabarini beriş mumkin.

        +> Muhim öçirişlarni bajarişdan oldin xuddi şu ~WHERE~ bilan ~SELECT~ qilib, qaysi qatorlar ta'sirlanişini tekşirib oling.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()
        cur.execute("CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, ball INTEGER)")
        cur.executemany("INSERT INTO talabalar (ism, ball) VALUES (?, ?)",
                        [("Ali", 85), ("Zebo", 94), ("Bek", 55), ("Jasur", 48)])

        def korsat(sarlavha):
            print(sarlavha, cur.execute("SELECT id, ism, ball FROM talabalar").fetchall())

        korsat("Boşida:  ")

        cur.execute("UPDATE talabalar SET ball = ball + 5 WHERE ball < 60")
        print("Bonus olganlar soni:", cur.rowcount)
        korsat("Bonusdan keyin:")

        cur.execute("DELETE FROM talabalar WHERE ball < 55")
        print("Öçirildi:", cur.rowcount)

        cur.execute("UPDATE talabalar SET ism = ? WHERE id = ?", ("Ali Valiyev", 1))
        cur.execute("DELETE FROM talabalar WHERE id = ?", (99,))
        if cur.rowcount == 0:
            print("id=99 li talaba topilmadi")
        conn.commit()
        korsat("Oxirida: ")
      `,
      check: ["~DELETE FROM talabalar~ (WHERE siz) nima qiladi?", ["Heç narsa", "Birinçi qatorni öçiradi", "Barça qatorlarni öçiradi", "Jadvalni xato bilan töxtatadi"], 2, "Şartsiz DELETE jadvaldagi barça qatorlarni öçiradi."]
    },
    {
      t: "Agregat funksiyalar va GROUP BY",
      s: "COUNT, SUM, AVG, MIN, MAX, HAVING",
      b: r`
        **Agregat funksiyalar** köp qatordan bitta natija hisoblaydi:

        | Funksiya | Natija |
        |---|---|
        | ~COUNT(*)~ | qatorlar soni |
        | ~SUM(ustun)~ | yiğindi |
        | ~AVG(ustun)~ | örtaça |
        | ~MIN~ / ~MAX~ | eng kiçik / eng katta |

        **GROUP BY** qatorlarni guruhlarga ajratib, agregatni har bir guruh uçun alohida hisoblaydi: «har bir guruhning örtaça bali».

        **HAVING** — guruhlangan natijalarni filtrlaydi. Farqi: ~WHERE~ guruhlaşdan **oldin** qatorlarni, ~HAVING~ guruhlaşdan **keyin** guruhlarni filtrlaydi.

        ~AS~ — ustunga taxallus beriş: ~AVG(ball) AS ortaça~.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()
        cur.execute("CREATE TABLE baholar (talaba TEXT, guruh TEXT, fan TEXT, ball INTEGER)")
        cur.executemany("INSERT INTO baholar VALUES (?, ?, ?, ?)", [
            ("Ali", "ISEE-21", "Python", 85), ("Ali", "ISEE-21", "Fizika", 70),
            ("Bek", "ISEE-21", "Python", 62), ("Bek", "ISEE-21", "Fizika", 58),
            ("Zebo", "ISEE-22", "Python", 96), ("Zebo", "ISEE-22", "Fizika", 91),
            ("Lola", "ISEE-22", "Python", 79), ("Lola", "ISEE-22", "Fizika", 84)])

        print(cur.execute("SELECT COUNT(*), AVG(ball), MIN(ball), MAX(ball) FROM baholar").fetchone())

        print("\nGuruhlar böyiça:")
        for g, n, avg in cur.execute("""
                SELECT guruh, COUNT(DISTINCT talaba), ROUND(AVG(ball), 1) AS ortaça
                FROM baholar GROUP BY guruh ORDER BY ortaça DESC"""):
            print(f"  {g}: {n} talaba, örtaça {avg}")

        print("\nÖrtaçasi 75 dan yuqori talabalar:")
        for t, avg in cur.execute("""
                SELECT talaba, AVG(ball) FROM baholar
                GROUP BY talaba HAVING AVG(ball) > 75"""):
            print(f"  {t}: {avg}")
      `,
      check: ["Guruhlaşdan **keyin** guruhlarni filtrlovçi kalit söz?", ["~WHERE~", "~HAVING~", "~FILTER~", "~ORDER BY~"], 1, "~WHERE~ — qatorlarni, ~HAVING~ — guruhlarni filtrlaydi."]
    },
    {
      t: "Xavfsiz işlaş va loyiha",
      s: "with, tranzaksiya, xatolar va kontaktlar kitobi",
      b: r`
        ~with sqlite3.connect(...) as conn:~ bloki **tranzaksiyani** boşqaradi: blok xatosiz tugasa ~commit~, xato bölsa ~rollback~ (barça özgarişlar bekor qilinadi) avtomatik bajariladi.

        !> ~with~ bloki ulanişni **yopmaydi** — faqat tranzaksiyani boşqaradi. Ulanişni ~conn.close()~ bilan yoki ~contextlib.closing()~ orqali yoping.

        Tez-tez uçraydigan xatolar:
        - ~sqlite3.IntegrityError~ — ~UNIQUE~, ~NOT NULL~ yoki ~CHECK~ çeklovi buzildi;
        - ~sqlite3.OperationalError~ — SQL sintaksis xatosi yoki jadval topilmadi.

        Quyida barçasini birlaştirgan kiçik **kontaktlar kitobi** — funksiyalarga ajratilgan CRUD.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.execute("""CREATE TABLE kontaktlar (
            id INTEGER PRIMARY KEY, ism TEXT NOT NULL, telefon TEXT UNIQUE NOT NULL)""")

        def qosh(ism, tel):
            try:
                with conn:                                   # commit / rollback
                    conn.execute("INSERT INTO kontaktlar (ism, telefon) VALUES (?, ?)", (ism, tel))
                print("✓ Qöşildi:", ism)
            except sqlite3.IntegrityError as e:
                print("✗ Qöşilmadi:", ism, "—", e)

        def qidir(soz):
            return conn.execute("SELECT ism, telefon FROM kontaktlar WHERE ism LIKE ?",
                                (f"%{soz}%",)).fetchall()

        def ochir(tel):
            with conn:
                n = conn.execute("DELETE FROM kontaktlar WHERE telefon = ?", (tel,)).rowcount
            print("Öçirildi" if n else "Topilmadi", tel)

        qosh("Ali Valiyev", "+998901112233")
        qosh("Aziza Karimova", "+998935554433")
        qosh("Ali Boşqa", "+998901112233")                  # telefon takror -> xato
        qosh(None, "+998971234567")                          # NOT NULL -> xato

        print("Qidiriş 'ali':", qidir("ali"))
        ochir("+998935554433")
        print("Hammasi:", conn.execute("SELECT * FROM kontaktlar").fetchall())
        conn.close()
      `,
      check: ["~UNIQUE~ çeklovi buzilganda qaysi xato çiqadi?", ["~sqlite3.OperationalError~", "~sqlite3.IntegrityError~", "~ValueError~", "~KeyError~"], 1, "Ma'lumotlar yaxlitligi çeklovlari buzilsa ~IntegrityError~."]
    }
  ],
  quiz: [
    ["SQLite ning asosiy xususiyati?", ["Alohida server kerak", "Butun baza bitta faylda, server kerak emas", "Faqat Linuxda işlaydi", "Faqat bulutda işlaydi"], 1, "SQLite — serversiz, faylga asoslangan MB."],
    ["Har bir qatorni yagona aniqlovçi ustun nima deyiladi?", ["Taşqi kalit", "Birlamçi kalit (PRIMARY KEY)", "Indeks", "Ustun nomi"], 1, "PRIMARY KEY — takrorlanmaydigan identifikator."],
    ["~cur.fetchone()~ natija topilmasa nima qaytaradi?", ["Böş röyxat", "~None~", "~0~", "Xatolik"], 1, "Qator bölmasa ~None~."],
    ["Natijalarni kamayiş tartibida saralaş?", ["~ORDER BY ball~", "~ORDER BY ball DESC~", "~SORT ball DOWN~", "~GROUP BY ball~"], 1, "~DESC~ — descending (kamayiş)."],
    ["~SELECT COUNT(*) FROM t~ nima qaytaradi?", ["Ustunlar soni", "Qatorlar soni", "Jadvallar soni", "Birinçi qator"], 1, "~COUNT(*)~ — qatorlar soni."],
    ["Parametrli sörovning asosiy foydasi?", ["Sörov qisqaradi", "SQL injeksiyadan himoya qiladi", "Bazani tezlaştiradi", "Jadvalni avtomatik yaratadi"], 1, "Qiymatlar SQL kodi sifatida talqin qilinmaydi."],
    ["Bir sörovni köp qiymatlar töplami bilan bajaradigan metod?", ["~execute()~", "~executemany()~", "~executeall()~", "~runmany()~"], 1, "~executemany(sql, royxat)~."],
    ["Kod nima çiqaradi?\ncur.execute(\"UPDATE t SET x = 1 WHERE id > 100\")\nprint(cur.rowcount)\n# jadvalda faqat 5 ta qator bor, id 1..5", ["5", "0", "1", "~None~"], 1, "Şartga mos qator yöq, şuning uçun 0 ta qator yangilandi."],
    ["~GROUP BY guruh~ nima qiladi?", ["Guruh ustunini öçiradi", "Bir xil guruhli qatorlarni birlaştirib, agregatni har biri uçun hisoblaydi", "Guruh böyiça saralaydi xolos", "Yangi jadval yaratadi"], 1, "GROUP BY agregat funksiyalar bilan işlatiladi."],
    ["~with conn:~ bloki içida xato yuz bersa nima böladi?", ["Özgarişlar saqlanadi", "Özgarişlar bekor qilinadi (rollback)", "Baza öçiriladi", "Ulaniş qayta oçiladi"], 1, "Tranzaksiya rollback qilinadi."]
  ]
});
