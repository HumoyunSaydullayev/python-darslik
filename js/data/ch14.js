addChapter({
  n: 14,
  title: "Xatolar va istisnolar",
  desc: "Xato turlari, traceback öqiş, try/except/else/finally, raise, öz istisnolarimiz, EAFP va LBYL, assert, logging va pdb bilan xatolarni tuzatiş.",
  lessons: [
    {
      t: "Xato turlari va traceback",
      s: "Sintaktik, işlaş vaqtidagi va mantiqiy xatolar",
      b: r`
        Dasturdagi xatolar uç turga bölinadi:

        | Tur | Qaçon aniqlanadi | Misol |
        |---|---|---|
        | **Sintaktik** (~SyntaxError~) | dastur işga tuşmasdan oldin | qavs yopilmagan, ~:~ unutilgan |
        | **Işlaş vaqtidagi** (istisno) | dastur işlayotganda | nolga böliş, fayl topilmadi |
        | **Mantiqiy** | heç qaçon avtomatik emas | örtaça örniga yiğindi hisoblangan |

        ### Traceback öqiş
        Istisno uşlanmasa, Python **traceback** çiqaradi. Uni **pastdan yuqoriga** öqing:
        - oxirgi qator — xato turi va xabari (eng muhim qism);
        - uning tepasida — xato yuz bergan fayl, **qator raqami** va kod;
        - yuqoriroqda — funksiyalar çaqiriş zanjiri.

        Quyidagi kodni işga tuşirib, tracebackni öqib köring, keyin xatoni tuzating.
      `,
      code: r`
        def ortaça(sonlar):
            return sum(sonlar) / len(sonlar)

        def hisobot(guruh):
            print("Guruh:", guruh["nomi"])
            print("Örtaça:", ortaça(guruh["ballar"]))

        hisobot({"nomi": "ISEE-21", "ballar": [80, 90]})
        hisobot({"nomi": "ISEE-22", "ballar": []})       # bu yerda xato!
      `,
      check: ["Tracebackning qaysi qismi xato turini körsatadi?", ["Birinçi qator", "Oxirgi qator", "Örtadagi qator", "Traceback xato turini körsatmaydi"], 1, "Oxirgi qatorda, masalan, ~ZeroDivisionError: division by zero~."]
    },
    {
      t: "Keng tarqalgan istisnolar",
      s: "ValueError, TypeError, KeyError, IndexError va boşqalar",
      b: r`
        | Istisno | Sababi | Misol |
        |---|---|---|
        | ~ZeroDivisionError~ | nolga böliş | ~5 / 0~ |
        | ~ValueError~ | tur töğri, qiymat notöğri | ~int("abc")~ |
        | ~TypeError~ | mos kelmaydigan tur | ~"5" + 3~ |
        | ~NameError~ | e'lon qilinmagan nom | ~print(x)~ |
        | ~IndexError~ | indeks çegaradan taşqari | ~[1, 2][5]~ |
        | ~KeyError~ | luğatda kalit yöq | ~{}["a"]~ |
        | ~AttributeError~ | obyektda bunday atribut yöq | ~"abc".push()~ |
        | ~FileNotFoundError~ | fayl topilmadi | ~open("yoq.txt")~ |
        | ~ImportError~ | modul topilmadi | ~import yoq~ |

        Barça istisnolar ~BaseException~ → ~Exception~ ierarxiyasiga kiradi. Masalan, ~ZeroDivisionError~ ~ArithmeticError~ dan, u esa ~Exception~ dan meros oladi.
      `,
      code: r`
        sinovlar = [
            lambda: 5 / 0,
            lambda: int("abc"),
            lambda: "5" + 3,
            lambda: [1, 2][5],
            lambda: {"a": 1}["b"],
            lambda: "abc".push(),
            lambda: noma_lum_ozgaruvchi,
        ]
        for f in sinovlar:
            try:
                f()
            except Exception as e:
                print(f"{type(e).__name__:<18} {e}")

        print(ZeroDivisionError.__mro__)
      `,
      check: ["~int(\"12a\")~ qaysi istisnoni beradi?", ["~TypeError~", "~ValueError~", "~SyntaxError~", "~NameError~"], 1, "Argument turi (satr) töğri, lekin qiymatni songa aylantirib bölmaydi."]
    },
    {
      t: "try, except, else, finally",
      s: "Istisnolarni uşlaş",
      b: r`
        ~~~
        try:
            # xato berişi mumkin bölgan kod
        except TurXato as e:
            # şu tur xato yuz berganda
        else:
            # xato BÖLMAGANDA
        finally:
            # HAR DOIM (xato bölsa ham, bölmasa ham)
        ~~~

        - Bir neçta ~except~ bloki bölişi mumkin — mos birinçisi işlaydi;
        - bir blokda bir neçta tur: ~except (ValueError, TypeError):~;
        - ~as e~ — istisno obyektini oliş (xabarni körsatiş uçun);
        - ~finally~ — resurslarni böşatiş uçun (faylni yopiş, ulanişni uziş).

        !> Böş ~except:~ yoki ~except Exception: pass~ yozmang — u barça xatolarni, hatto dasturdagi haqiqiy kamçiliklarni ham «yutib yuboradi». Faqat kutilgan, aniq xatolarni uşlang.
      `,
      code: r`
        def bol(a, b):
            try:
                natija = int(a) / int(b)
            except ZeroDivisionError:
                print(f"  {a}/{b}: nolga bölib bölmaydi")
            except ValueError as e:
                print(f"  {a}/{b}: son emas — {e}")
            else:
                print(f"  {a}/{b} = {natija}")
                return natija
            finally:
                print("  (tekşiruv tugadi)")

        bol("10", "4")
        bol("10", "0")
        bol("10", "ikki")
      `,
      check: ["~else~ bloki qaçon bajariladi?", ["Har doim", "Xato yuz berganda", "~try~ blokida xato bölmaganda", "~finally~ dan keyin"], 2, "~else~ faqat istisno yuz bermaganda işlaydi."]
    },
    {
      t: "Foydalanuvçi kiritişini tekşiriş",
      s: "while True + try — mustahkam kiritiş",
      b: r`
        Foydalanuvçi har doim notöğri ma'lumot kiritişi mumkin. ~while True~ va ~try~ ni birlaştirib, töğri qiymat kiritilgunça qayta söraydigan funksiya yasaymiz.

        Bu yondaşuv ikki bosqiçli tekşiruv beradi:
        1. **tur** tekşiruvi — ~int()~ ~ValueError~ bersa, qayta söraş;
        2. **qiymat** tekşiruvi — son kerakli oraliqda bölmasa, qayta söraş.

        Pastdagi kiriş maydoniga har qatorga bitta qiymat yozilgan — avval xato qiymatlar, keyin töğrisi. Özingiz özgartirib köring!
      `,
      code: r`
        def son_sora(xabar, kiçik, katta):
            while True:
                matn = input(xabar)
                try:
                    son = int(matn)
                except ValueError:
                    print(f"  '{matn}' — son emas, qayta kiriting")
                    continue
                if not kiçik <= son <= katta:
                    print(f"  {son} — {kiçik}..{katta} oraliğida bölişi kerak")
                    continue
                return son

        yoş = son_sora("Yoşingiz: ", 16, 100)
        kurs = son_sora("Kursingiz: ", 1, 4)
        print(f"Qabul qilindi: {yoş} yoş, {kurs}-kurs")
      `,
      stdin: "ön sakkiz\n12\n19\n7\n2",
      check: ["Kodda ~continue~ nima uçun işlatilgan?", ["Dasturni töxtatiş uçun", "Siklning keyingi aylanişiga ötib, qayta söraş uçun", "Xatoni uşlaş uçun", "Funksiyadan çiqiş uçun"], 1, "~continue~ qolgan kodni ötkazib, sikl boşiga qaytadi."]
    },
    {
      t: "raise va öz istisnolarimiz",
      s: "Xatoni ataylab çiqariş va custom exception",
      b: r`
        ~raise~ — istisnoni **ataylab** çiqariş. Funksiya notöğri ma'lumot olganda, uni jimgina qabul qilmasdan, xato bilan bildiriş kerak:

        ~raise ValueError("Ball 0 dan 100 gaça bölişi kerak")~

        - ~except~ içida yolğiz ~raise~ — uşlangan istisnoni qayta yuqoriga uzatadi;
        - ~raise YangiXato(...) from e~ — asl sababni saqlab, boşqa istisnoga aylantiradi.

        ### Öz istisnolarimiz
        ~Exception~ dan meros olib, dastur sohasiga mos istisno sinflari yaratiş mumkin. Bu xatolarni aniqroq ajratiş imkonini beradi: ~except MablagYetarliEmas:~.
      `,
      code: r`
        class BankXatosi(Exception):
            """Bank amallaridagi barça xatolar uçun asosiy sinf"""

        class MablagYetarliEmas(BankXatosi):
            def __init__(self, balans, summa):
                self.balans, self.summa = balans, summa
                super().__init__(f"Balans {balans:,} söm, lekin {summa:,} söm söraldi")

        class Hisob:
            def __init__(self, balans):
                self.balans = balans
            def yech(self, summa):
                if summa <= 0:
                    raise ValueError("Summa musbat bölişi kerak")
                if summa > self.balans:
                    raise MablagYetarliEmas(self.balans, summa)
                self.balans -= summa

        h = Hisob(100_000)
        for s in [30_000, -5, 500_000]:
            try:
                h.yech(s)
                print("✓", s, "yeçildi, qoldiq:", h.balans)
            except MablagYetarliEmas as e:
                print("✗", e, "| yetişmaydi:", e.summa - e.balans)
            except ValueError as e:
                print("✗", e)
      `,
      check: ["Öz istisno sinfimiz qaysi sinfdan meros olişi kerak?", ["~object~", "~Exception~", "~Error~", "~BaseError~"], 1, "Foydalanuvçi istisnolari odatda ~Exception~ dan meros oladi."]
    },
    {
      t: "EAFP va LBYL, assert",
      s: "Ikki xil yondaşuv va içki tekşiruvlar",
      b: r`
        Xatoga qarşi ikki xil uslub bor:

        | Uslub | Ma'nosi | Kod |
        |---|---|---|
        | **LBYL** — «sakraşdan oldin qara» | avval tekşir, keyin bajar | ~if k in d: x = d[k]~ |
        | **EAFP** — «ruxsat söragandan, keçirim söraş oson» | bajar, xato bölsa uşla | ~try: x = d[k] except KeyError: ...~ |

        Pythonda **EAFP** uslubi keng tarqalgan: kod qisqaroq va «tekşirdim — lekin oraliqda özgarib qoldi» kabi muammolar yöq.

        ### assert
        ~assert şart, "xabar"~ — şart ~False~ bölsa ~AssertionError~ çiqaradi. U **dasturçi uçun** içki tekşiruv: «bu yerda heç qaçon böş röyxat bölmasligi kerak».

        !> Foydalanuvçi ma'lumotini ~assert~ bilan tekşirmang — Python ~-O~ rejimida işga tuşirilsa, barça ~assert~ lar öçirib yuboriladi. Buning uçun ~if~ + ~raise~ işlating.
      `,
      code: r`
        narxlar = {"non": 4000, "sut": 12000}

        # LBYL
        mahsulot = "çoy"
        if mahsulot in narxlar:
            print(narxlar[mahsulot])
        else:
            print("LBYL:", mahsulot, "topilmadi")

        # EAFP
        try:
            print(narxlar[mahsulot])
        except KeyError:
            print("EAFP:", mahsulot, "topilmadi")

        def chegirma(narx, foiz):
            assert 0 <= foiz <= 100, f"foiz notöğri: {foiz}"
            return narx * (100 - foiz) / 100

        print(chegirma(50000, 20))
        try:
            chegirma(50000, 150)
        except AssertionError as e:
            print("AssertionError:", e)
      `,
      check: ["Pythonda keng tarqalgan «avval bajar, xato bölsa uşla» uslubi?", ["LBYL", "EAFP", "DRY", "KISS"], 1, "EAFP — Easier to Ask Forgiveness than Permission."]
    },
    {
      t: "logging va traceback moduli",
      s: "print örniga jurnal yuritiş",
      b: r`
        Xatolarni ~print()~ bilan çiqariş kiçik dasturlar uçun yetarli. Real dasturlarda **logging** moduli işlatiladi:
        - xabarlarning **darajasi** bor: ~DEBUG~ < ~INFO~ < ~WARNING~ < ~ERROR~ < ~CRITICAL~;
        - qaysi darajadan boşlab körsatişni sozlaş mumkin (~level=~);
        - vaqt, modul nomi qöşiladi, faylga yoziladi;
        - ~logging.exception()~ — xabar bilan birga töliq tracebackni yozadi.

        **traceback** moduli — istisno ma'lumotini satr sifatida oliş: ~traceback.format_exc()~.
      `,
      code: r`
        import logging, traceback

        logging.basicConfig(
            level=logging.DEBUG,
            format="%(asctime)s | %(levelname)-8s | %(message)s",
            datefmt="%H:%M:%S",
            force=True,
        )
        log = logging.getLogger("kiut")

        log.debug("Dastur boşlandi")
        log.info("Foydalanuvçi tizimga kirdi: ali")
        log.warning("Disk joyi kam qoldi: 8%")

        def yukla(fayl):
            try:
                return open(fayl).read()
            except FileNotFoundError:
                log.exception("Faylni yuklab bölmadi: %s", fayl)
                return None

        yukla("hisobot_2026.csv")

        try:
            1 / 0
        except ZeroDivisionError:
            print("--- traceback satr sifatida ---")
            print(traceback.format_exc().strip().splitlines()[-1])
      `,
      check: ["logging darajalarini kiçikdan kattaga töğri tartib?", ["INFO, DEBUG, ERROR, WARNING", "DEBUG, INFO, WARNING, ERROR, CRITICAL", "ERROR, WARNING, INFO, DEBUG", "CRITICAL, DEBUG, INFO"], 1, "DEBUG eng past, CRITICAL eng yuqori daraja."]
    },
    {
      t: "Debugging: pdb va IDE",
      s: "Xatolarni bosqiçma-bosqiç topiş",
      b: r`
        **Debugging** — xatoning sababini topiş va tuzatiş jarayoni. Samarali tartib:
        1. **Xatoni takrorlang** — qaysi ma'lumotda yuz berişini aniqlang;
        2. **Tracebackni öqing** — qator raqami va xato turi;
        3. **Farazni tekşiring** — özgaruvçilar qiymatini köriş;
        4. **Tuzating va qayta sinang** — keyin test yozing (15-bob).

        ### pdb — Python debuggeri
        Kodga ~breakpoint()~ yozilsa, dastur şu joyda töxtaydi va interaktiv debugger oçiladi:

        | Buyruq | Vazifasi |
        |---|---|
        | ~n~ (next) | keyingi qator |
        | ~s~ (step) | funksiya içiga kiriş |
        | ~c~ (continue) | keyingi breakpointgaça davom |
        | ~p x~ | özgaruvçi qiymatini körsatiş |
        | ~l~ (list) | atrofdagi kod |
        | ~q~ (quit) | çiqiş |

        **VS Code / PyCharm** da xuddi şu işni siçqonça bilan qilasiz: qator raqami yonini bosib **breakpoint** qöyasiz va F5 (Debug) bilan işga tuşirasiz.

        > Brauzerdagi muharrirda interaktiv debugger yöq — bu misolni kompyuteringizda işga tuşiring.
      `,
      code: r`
        def eng_kop_harf(matn):
            sanoq = {}
            for h in matn.lower():
                if h.isalpha():
                    sanoq[h] = sanoq.get(h, 0) + 1
            breakpoint()            # dastur şu yerda töxtaydi -> (Pdb) p sanoq
            return max(sanoq, key=sanoq.get)

        print(eng_kop_harf("Assalomu alaykum"))
        # (Pdb) p sanoq       -> luğatni körsatadi
        # (Pdb) n             -> keyingi qator
        # (Pdb) c             -> davom ettiriş
      `,
      norun: true,
      check: ["Kodda dasturni töxtatib, debuggerni oçuvçi funksiya?", ["~debug()~", "~breakpoint()~", "~stop()~", "~pause()~"], 1, "~breakpoint()~ (Python 3.7+) pdb ni işga tuşiradi."]
    }
  ],
  quiz: [
    ["~print(\"salom\"~ (qavs yopilmagan) qaysi xato?", ["~NameError~", "~SyntaxError~", "~TypeError~", "~ValueError~"], 1, "Sintaksis buzilgan — dastur umuman işga tuşmaydi."],
    ["~[1, 2, 3][3]~ qaysi istisno?", ["~KeyError~", "~IndexError~", "~ValueError~", "~TypeError~"], 1, "Indekslar 0..2, 3-indeks yöq."],
    ["~\"5\" + 5~ qaysi istisno?", ["~ValueError~", "~TypeError~", "~SyntaxError~", "~ArithmeticError~"], 1, "Satr va sonni qöşib bölmaydi — turlar mos emas."],
    ["~finally~ bloki qaçon işlaydi?", ["Faqat xato bölganda", "Faqat xato bölmaganda", "Har doim", "Heç qaçon"], 2, "~finally~ har qanday holatda bajariladi."],
    ["Kod nima çiqaradi?\ntry:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print(\"A\", end=\"\")\nelse:\n    print(\"B\", end=\"\")\nfinally:\n    print(\"C\", end=\"\")", ["AB", "AC", "BC", "ABC"], 1, "Xato bor: except (A) va finally (C) işlaydi, else işlamaydi."],
    ["Istisnoni ataylab çiqariş kalit sözi?", ["~throw~", "~raise~", "~except~", "~error~"], 1, "Pythonda ~raise~."],
    ["Nega böş ~except:~ yomon amaliyot?", ["U sekin işlaydi", "U barça xatolarni, hatto kutilmagan xatolarni ham yaşiradi", "U sintaksis xatosi", "U faqat Python 2 da işlaydi"], 1, "Haqiqiy xatolar sezilmay qoladi."],
    ["~python -O dastur.py~ bilan işga tuşirilganda nima öçadi?", ["~print~ lar", "~assert~ lar", "~try~ bloklari", "~logging~"], 1, "Optimallaştiriş rejimida ~assert~ lar bajarilmaydi."],
    ["logging da standart holatda (sozlanmagan) qaysi darajadan boşlab xabarlar körinadi?", ["DEBUG", "INFO", "WARNING", "ERROR"], 2, "Standart daraja — WARNING."],
    ["pdb da özgaruvçi qiymatini körsatuvçi buyruq?", ["~show x~", "~p x~", "~print_var x~", "~v x~"], 1, "~p~ — print."]
  ]
});
