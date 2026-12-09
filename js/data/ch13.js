addChapter({
  n: 13,
  title: "MB: boğlanişlar, GUI va ORM",
  desc: "Jadvallar orasidagi boğlanişlar, taşqi kalitlar, JOIN turlari, normallaştiriş, MB ni GUI bilan boğlaş va ORM (SQLAlchemy) bilan tanişuv.",
  lessons: [
    {
      t: "Jadvallar orasidagi boğlanişlar",
      s: "Birga-bir, birga-köp, köpga-köp va FOREIGN KEY",
      b: r`
        Barça ma'lumotni bitta jadvalga yoziş takrorlanişga olib keladi: har bir baho qatorida talabaning ismi, guruhi, telefoni qayta-qayta yoziladi. Yeçim — ma'lumotlarni **bir neçta boğlangan jadvalga** ajratiş.

        | Boğlaniş | Ma'nosi | Misol |
        |---|---|---|
        | **1 : 1** | bitta yozuvga bitta yozuv | talaba ↔ talaba guvohnomasi |
        | **1 : N** | bitta yozuvga köp yozuv | guruh → talabalar |
        | **N : M** | köp yozuvga köp yozuv | talabalar ↔ fanlar (oraliq jadval orqali) |

        **Taşqi kalit** (FOREIGN KEY) — boşqa jadvalning birlamçi kalitiga havola: ~guruh_id INTEGER REFERENCES guruhlar(id)~. U mavjud bölmagan guruhga talaba qöşişga yöl qöymaydi.

        !> SQLite da taşqi kalit tekşiruvi standart holatda **öçiq**. Har bir ulanişda ~PRAGMA foreign_keys = ON~ ni yoqing.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.execute("PRAGMA foreign_keys = ON")
        conn.executescript("""
            CREATE TABLE guruhlar (
                id   INTEGER PRIMARY KEY,
                nomi TEXT UNIQUE NOT NULL
            );
            CREATE TABLE talabalar (
                id       INTEGER PRIMARY KEY,
                ism      TEXT NOT NULL,
                guruh_id INTEGER REFERENCES guruhlar(id)
            );
            INSERT INTO guruhlar (nomi) VALUES ('ISEE-21'), ('ISEE-22');
            INSERT INTO talabalar (ism, guruh_id) VALUES ('Ali', 1), ('Zebo', 2), ('Bek', 1);
        """)
        print(conn.execute("SELECT * FROM talabalar").fetchall())

        try:
            conn.execute("INSERT INTO talabalar (ism, guruh_id) VALUES ('Sardor', 99)")
        except sqlite3.IntegrityError as e:
            print("Rad etildi:", e)
      `,
      check: ["«Guruh — talabalar» boğlanişi qaysi turga kiradi?", ["1 : 1", "1 : N", "N : M", "Boğlaniş yöq"], 1, "Bitta guruhda köp talaba, har bir talaba bitta guruhda."]
    },
    {
      t: "INNER JOIN",
      s: "Ikki jadvalni birlaştirib öqiş",
      b: r`
        Ma'lumotlar bir neçta jadvalga ajratilgandan keyin ularni birga körsatiş uçun **JOIN** işlatiladi:

        ~SELECT t.ism, g.nomi FROM talabalar t JOIN guruhlar g ON t.guruh_id = g.id~

        - ~t~ va ~g~ — jadvallar uçun qisqa taxallus;
        - ~ON~ — qaysi ustunlar orqali boğlanişi;
        - ~INNER JOIN~ (yoki şunçaki ~JOIN~) — faqat **ikkala** jadvalda ham mosi bor qatorlarni qaytaradi.

        Bir sörovda bir neçta JOIN zanjir qiliş mumkin: talaba → baho → fan.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.executescript("""
            CREATE TABLE guruhlar (id INTEGER PRIMARY KEY, nomi TEXT);
            CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, guruh_id INTEGER);
            CREATE TABLE fanlar (id INTEGER PRIMARY KEY, nomi TEXT);
            CREATE TABLE baholar (talaba_id INTEGER, fan_id INTEGER, ball INTEGER);

            INSERT INTO guruhlar VALUES (1, 'ISEE-21'), (2, 'ISEE-22');
            INSERT INTO talabalar VALUES (1, 'Ali', 1), (2, 'Zebo', 2), (3, 'Bek', 1);
            INSERT INTO fanlar VALUES (1, 'Python'), (2, 'Fizika');
            INSERT INTO baholar VALUES (1, 1, 85), (1, 2, 70), (2, 1, 96), (3, 1, 62);
        """)

        print("Talaba va guruhi:")
        for r in conn.execute("""
                SELECT t.ism, g.nomi FROM talabalar t
                JOIN guruhlar g ON t.guruh_id = g.id"""):
            print(" ", r)

        print("Talaba, fan, ball (uç jadval):")
        for r in conn.execute("""
                SELECT t.ism, f.nomi, b.ball
                FROM baholar b
                JOIN talabalar t ON b.talaba_id = t.id
                JOIN fanlar f    ON b.fan_id = f.id
                ORDER BY b.ball DESC"""):
            print(f"  {r[0]:<5} {r[1]:<7} {r[2]}")
      `,
      check: ["~INNER JOIN~ qaysi qatorlarni qaytaradi?", ["Çap jadvaldagi hamma qatorlarni", "Ikkala jadvalda ham mosi bor qatorlarni", "Faqat mosi yöq qatorlarni", "Öng jadvaldagi hamma qatorlarni"], 1, "INNER JOIN — faqat moslik topilgan juftliklar."]
    },
    {
      t: "LEFT JOIN va JOIN bilan agregatlar",
      s: "Mosi yöq qatorlarni ham körsatiş",
      b: r`
        **LEFT JOIN** çap jadvalning **barça** qatorlarini qaytaradi; öng jadvalda mosi bölmasa, uning ustunlari ~NULL~ böladi. Masalan, «hali birorta baho olmagan talabalar»ni topiş uçun:

        ~... LEFT JOIN baholar b ON ... WHERE b.ball IS NULL~

        | JOIN turi | Natija |
        |---|---|
        | ~INNER JOIN~ | faqat ikkala tomonda mosi borlar |
        | ~LEFT JOIN~ | çap jadval töliq + öngdan moslari |
        | ~CROSS JOIN~ | barça mumkin bölgan juftliklar |

        JOIN ni ~GROUP BY~ bilan birlaştirib, «har bir guruhda neçta talaba», «har bir fan böyiça örtaça ball» kabi hisobotlar tuziladi. ~COALESCE(x, 0)~ — ~NULL~ ni 0 ga almaştiradi.

        > ~NULL~ ni tekşiriş uçun ~= NULL~ emas, ~IS NULL~ yoziladi.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.executescript("""
            CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT);
            CREATE TABLE baholar (talaba_id INTEGER, ball INTEGER);
            INSERT INTO talabalar VALUES (1, 'Ali'), (2, 'Zebo'), (3, 'Bek'), (4, 'Lola');
            INSERT INTO baholar VALUES (1, 85), (1, 70), (2, 96), (2, 91);
        """)

        print("INNER:", conn.execute("""
            SELECT DISTINCT t.ism FROM talabalar t
            JOIN baholar b ON b.talaba_id = t.id""").fetchall())

        print("LEFT — hamma talabalar va baholar soni:")
        for r in conn.execute("""
                SELECT t.ism, COUNT(b.ball), COALESCE(ROUND(AVG(b.ball), 1), 0)
                FROM talabalar t LEFT JOIN baholar b ON b.talaba_id = t.id
                GROUP BY t.id"""):
            print(" ", r)

        print("Baho olmaganlar:", conn.execute("""
            SELECT t.ism FROM talabalar t LEFT JOIN baholar b ON b.talaba_id = t.id
            WHERE b.ball IS NULL""").fetchall())
      `,
      check: ["Hali buyurtma bermagan mijozlarni topiş uçun qaysi JOIN kerak?", ["~INNER JOIN~", "~LEFT JOIN~ + ~IS NULL~", "~CROSS JOIN~", "JOIN siz ~SELECT~"], 1, "LEFT JOIN barça mijozlarni beradi, mosi yöqlari ~NULL~ — ularni ~IS NULL~ bilan ajratamiz."]
    },
    {
      t: "Köpga-köp va normallaştiriş",
      s: "Oraliq jadval, takrorlanişdan qutuliş",
      b: r`
        **Köpga-köp** (N:M) boğlaniş töğridan-töğri yozilmaydi — **oraliq jadval** yaratiladi. Masalan, talaba köp fanga yoziladi, fanda köp talaba öqiydi:

        ~yozilishlar(talaba_id, fan_id)~ — har bir qator bitta «talaba–fan» juftligi.

        ### Normallaştiriş
        **Normallaştiriş** — jadvallarni takrorlanişsiz va anomaliyasiz loyihalaş qoidalari:
        1. **1NF** — har bir katakda bitta qiymat (~"Python, Fizika"~ kabi röyxat emas);
        2. **2NF** — barça ustunlar butun birlamçi kalitga boğliq;
        3. **3NF** — ustunlar boşqa kalit bölmagan ustunga boğliq emas (masalan, guruh nomi talabalar jadvalida takrorlanmaydi — alohida jadvalda).

        Natijada ma'lumot bitta joyda saqlanadi: guruh nomini özgartiriş uçun faqat bitta qatorni yangilaş kifoya.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.executescript("""
            CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT);
            CREATE TABLE fanlar    (id INTEGER PRIMARY KEY, nomi TEXT);
            CREATE TABLE yozilishlar (
                talaba_id INTEGER REFERENCES talabalar(id),
                fan_id    INTEGER REFERENCES fanlar(id),
                PRIMARY KEY (talaba_id, fan_id)            -- takror yozilişga yöl yöq
            );
            INSERT INTO talabalar VALUES (1, 'Ali'), (2, 'Zebo'), (3, 'Bek');
            INSERT INTO fanlar VALUES (1, 'Python'), (2, 'Fizika'), (3, 'Ingliz tili');
            INSERT INTO yozilishlar VALUES (1,1), (1,2), (2,1), (2,3), (3,1), (3,2), (3,3);
        """)

        print("Har bir talabaning fanlari:")
        for ism, fanlar in conn.execute("""
                SELECT t.ism, GROUP_CONCAT(f.nomi, ', ')
                FROM talabalar t
                JOIN yozilishlar y ON y.talaba_id = t.id
                JOIN fanlar f ON f.id = y.fan_id
                GROUP BY t.id"""):
            print(f"  {ism}: {fanlar}")

        print("Fanlar böyiça talabalar soni:", conn.execute("""
            SELECT f.nomi, COUNT(*) FROM fanlar f JOIN yozilishlar y ON y.fan_id = f.id
            GROUP BY f.id ORDER BY 2 DESC""").fetchall())
      `,
      check: ["Köpga-köp boğlaniş qanday amalga oşiriladi?", ["Bitta ustunga röyxat yoziş orqali", "Oraliq (boğlovçi) jadval orqali", "Ikki jadvalni birlaştirib", "Bunday boğlaniş mumkin emas"], 1, "Oraliq jadval ikkala jadvalning taşqi kalitlarini saqlaydi."]
    },
    {
      t: "Ma'lumotlar bazasini GUI bilan boğlaş",
      s: "Tkinter Treeview + SQLite",
      b: r`
        Endi 9-bobdagi GUI va SQLite ni birlaştiramiz. Odatiy tuzilma (MVC ruhida):
        - **Model** — bazaga ulaniş va CRUD funksiyalari (alohida sinf);
        - **View** — forma maydonlari va jadval (~ttk.Treeview~ yoki PyQt ~QTableWidget~);
        - **Controller** — «Qöşiş», «Öçiriş» tugmalari Model ni çaqirib, keyin jadvalni yangilaydi.

        ~ttk.Treeview~ bilan jadval:
        - ~columns=(...)~ va ~heading()~ — ustunlar;
        - ~insert("", "end", values=qator)~ — qator qöşiş;
        - ~delete(*tree.get_children())~ — tozalaş;
        - ~selection()~ va ~item(id, "values")~ — tanlangan qator.
      `,
      code: r`
        import sqlite3
        import tkinter as tk
        from tkinter import ttk, messagebox

        class Baza:                                         # MODEL
            def __init__(self, fayl="kutubxona.db"):
                self.conn = sqlite3.connect(fayl)
                self.conn.execute("""CREATE TABLE IF NOT EXISTS kitoblar (
                    id INTEGER PRIMARY KEY, nomi TEXT NOT NULL, muallif TEXT, yil INTEGER)""")
            def hammasi(self):
                return self.conn.execute("SELECT * FROM kitoblar ORDER BY nomi").fetchall()
            def qosh(self, nomi, muallif, yil):
                with self.conn:
                    self.conn.execute("INSERT INTO kitoblar (nomi, muallif, yil) VALUES (?, ?, ?)",
                                      (nomi, muallif, yil))
            def ochir(self, id_):
                with self.conn:
                    self.conn.execute("DELETE FROM kitoblar WHERE id = ?", (id_,))

        baza = Baza()
        oyna = tk.Tk(); oyna.title("Kutubxona")

        forma = tk.Frame(oyna, padx=10, pady=10); forma.pack(fill="x")
        maydon = {}
        for i, nom in enumerate(["Nomi", "Muallif", "Yil"]):
            tk.Label(forma, text=nom).grid(row=0, column=2 * i)
            maydon[nom] = tk.Entry(forma, width=16); maydon[nom].grid(row=0, column=2 * i + 1, padx=4)

        jadval = ttk.Treeview(oyna, columns=("id", "nomi", "muallif", "yil"), show="headings")
        for c in ("id", "nomi", "muallif", "yil"):
            jadval.heading(c, text=c.capitalize())
        jadval.column("id", width=40)
        jadval.pack(fill="both", expand=True, padx=10)

        def yangila():                                      # VIEW ni yangilaş
            jadval.delete(*jadval.get_children())
            for q in baza.hammasi():
                jadval.insert("", "end", values=q)

        def qoshish():                                      # CONTROLLER
            if not maydon["Nomi"].get():
                return messagebox.showwarning("Diqqat", "Kitob nomini kiriting")
            baza.qosh(maydon["Nomi"].get(), maydon["Muallif"].get(), maydon["Yil"].get() or None)
            for e in maydon.values():
                e.delete(0, tk.END)
            yangila()

        def ochirish():
            for s in jadval.selection():
                baza.ochir(jadval.item(s, "values")[0])
            yangila()

        tugmalar = tk.Frame(oyna, pady=8); tugmalar.pack()
        tk.Button(tugmalar, text="Qöşiş", command=qoshish).pack(side="left", padx=5)
        tk.Button(tugmalar, text="Öçiriş", command=ochirish).pack(side="left", padx=5)
        yangila()
        oyna.mainloop()
      `,
      norun: true,
      check: ["~ttk.Treeview~ dagi barça qatorlarni tozalaş usuli?", ["~tree.clear()~", "~tree.delete(*tree.get_children())~", "~tree.remove_all()~", "~tree.items = []~"], 1, "~get_children()~ barça qator id larini beradi, ~delete~ ularni öçiradi."]
    },
    {
      t: "ORM: SQLAlchemy bilan tanişuv",
      s: "SQL örniga Python sinflari",
      b: r`
        **ORM** (Object-Relational Mapping) — jadvallarni Python **sinflariga**, qatorlarni esa **obyektlarga** moslaydi. SQL yozmasdan, OOP usulida işlaymiz:

        | SQL | ORM (SQLAlchemy) |
        |---|---|
        | ~CREATE TABLE talabalar~ | ~class Talaba(Base): ...~ |
        | ~INSERT INTO ...~ | ~session.add(Talaba(ism="Ali"))~ |
        | ~SELECT ... WHERE ball > 80~ | ~select(Talaba).where(Talaba.ball > 80)~ |
        | JOIN | ~talaba.guruh.nomi~ (relationship) |

        **Afzalliklari:** kod qisqa va öqişli; SQL injeksiyadan avtomatik himoya; bazani almaştiriş oson (SQLite → PostgreSQL). **Kamçiligi:** murakkab sörovlarda sekinroq bölişi va «sehrli» tuyulişi mumkin.

        Örnatiş: ~pip install sqlalchemy~. Django ORM ham xuddi şu ğoyaga asoslangan (7-bob).
      `,
      code: r`
        from sqlalchemy import create_engine, ForeignKey, select
        from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session

        class Base(DeclarativeBase):
            pass

        class Guruh(Base):
            __tablename__ = "guruhlar"
            id: Mapped[int] = mapped_column(primary_key=True)
            nomi: Mapped[str]
            talabalar: Mapped[list["Talaba"]] = relationship(back_populates="guruh")

        class Talaba(Base):
            __tablename__ = "talabalar"
            id: Mapped[int] = mapped_column(primary_key=True)
            ism: Mapped[str]
            ball: Mapped[int]
            guruh_id: Mapped[int] = mapped_column(ForeignKey("guruhlar.id"))
            guruh: Mapped[Guruh] = relationship(back_populates="talabalar")

        engine = create_engine("sqlite:///kiut.db", echo=False)
        Base.metadata.create_all(engine)

        with Session(engine) as s:
            g = Guruh(nomi="ISEE-21")
            s.add_all([Talaba(ism="Ali", ball=85, guruh=g), Talaba(ism="Bek", ball=71, guruh=g)])
            s.commit()

            for t in s.scalars(select(Talaba).where(Talaba.ball > 80)):
                print(t.ism, t.ball, t.guruh.nomi)      # JOIN avtomatik
      `,
      norun: true,
      check: ["ORM ning asosiy ğoyasi nima?", ["SQL ni tezlaştiriş", "Jadvallarni sinflarga, qatorlarni obyektlarga moslaş", "Bazani şifrlaş", "GUI yaratiş"], 1, "ORM — obyektlar va relyatsion jadvallar orasidagi «köprik»."]
    }
  ],
  quiz: [
    ["Taşqi kalit (FOREIGN KEY) nima?", ["Jadvalning birinçi ustuni", "Boşqa jadvalning birlamçi kalitiga havola", "Parol saqlanadigan ustun", "Indeks turi"], 1, "FOREIGN KEY jadvallarni boğlaydi."],
    ["SQLite da taşqi kalit tekşiruvini yoquvçi buyruq?", ["~ENABLE FOREIGN KEYS~", "~PRAGMA foreign_keys = ON~", "~SET fk = 1~", "Kerak emas, doim yoqiq"], 1, "Standart holatda öçiq, har bir ulanişda yoqiladi."],
    ["~LEFT JOIN~ da öng jadvalda mosi bölmagan qatorlar uçun ustunlar qiymati?", ["0", "Böş satr", "~NULL~", "Qator umuman çiqmaydi"], 2, "Mosi yöq ustunlar ~NULL~ bilan töldiriladi."],
    ["~NULL~ qiymatni töğri tekşiriş?", ["~x = NULL~", "~x == NULL~", "~x IS NULL~", "~x EQUALS NULL~"], 2, "SQL da ~NULL~ faqat ~IS NULL~ / ~IS NOT NULL~ bilan tekşiriladi."],
    ["Talabalar va fanlar (N:M) uçun neçta jadval kerak?", ["1", "2", "3 (oraliq jadval bilan)", "4"], 2, "talabalar, fanlar va yozilishlar."],
    ["1NF qoidasi nimani talab qiladi?", ["Har bir jadvalda 1 ta ustun", "Har bir katakda bitta (atomar) qiymat", "Faqat bitta jadval", "Birlamçi kalit bölmasligi"], 1, "Katakka röyxat yozilmaydi."],
    ["Bitta ~execute~ da bir neçta SQL buyruğini bajaruvçi metod?", ["~executemany()~", "~executescript()~", "~executeall()~", "~run()~"], 1, "~executescript()~ nuqta-vergul bilan ajratilgan buyruqlarni bajaradi."],
    ["~GROUP_CONCAT(nomi, ', ')~ nima qiladi?", ["Satrlarni sanaydi", "Guruhdagi qiymatlarni bitta satrga birlaştiradi", "Satrni böladi", "Ustunni öçiradi"], 1, "Masalan: \"Python, Fizika\"."],
    ["ORM ning afzalligi **emas**:", ["SQL injeksiyadan himoya", "Bazani almaştiriş osonligi", "Har doim qöl bilan yozilgan SQL dan tezroq işlaşi", "OOP uslubida kod"], 2, "ORM ba'zan qöl bilan optimallaştirilgan SQL dan sekinroq böladi."],
    ["SQLAlchemy da yangi obyektni bazaga qöşiş?", ["~session.insert(obj)~", "~session.add(obj)~ va ~commit()~", "~obj.save()~", "~Base.add(obj)~"], 1, "~add()~ dan keyin ~commit()~ özgarişni saqlaydi."]
  ]
});
