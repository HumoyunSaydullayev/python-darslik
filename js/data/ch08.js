addChapter({
  n: 8,
  title: "Fayllar bilan işlaş",
  desc: "open() rejimlari, with operatori, faylga yoziş va öqiş, kodlaş, fayl xatoliklari, CSV, JSON, binar fayllar, pickle, pathlib va shutil.",
  lessons: [
    {
      t: "Fayl yöllari, open() va with",
      s: "Fayl bilan işlaş bosqiçlari",
      b: r`
        Özgaruvçilar dastur tugaşi bilan yöqoladi. Ma'lumotni saqlab qoliş uçun uni **faylga** yozamiz.

        Fayl bilan işlaş uç bosqiçdan iborat: **oçiş → öqiş/yoziş → yopiş**.

        | Rejim | Ma'nosi |
        |---|---|
        | ~"r"~ | öqiş (standart). Fayl bölmasa — xato |
        | ~"w"~ | yoziş. Fayl bölmasa yaratiladi, bölsa **tozalanadi** |
        | ~"a"~ | oxiriga qöşib yoziş |
        | ~"x"~ | faqat yangi fayl yaratiş, bor bölsa — xato |
        | ~"b"~ | binar rejim (~"rb"~, ~"wb"~) |
        | ~"+"~ | ham öqiş, ham yoziş (~"r+"~) |

        ### with operatori
        ~with open(...) as f:~ blokidan çiqqanda fayl **avtomatik yopiladi** — hatto xatolik yuz bersa ham. Faylni har doim ~with~ bilan oçing.

        **Yöllar:** nisbiy (~"data/ballar.txt"~ — joriy papkaga nisbatan) va absolyut (~"C:/Users/Ali/ballar.txt"~). Windows yölida teskari çiziq örniga ~/~ yoki ~r"C:\papka"~ yozing.
      `,
      code: r`
        # Fayl yaratib yozamiz
        with open("salom.txt", "w", encoding="utf-8") as f:
            f.write("Salom, fayllar dunyosi!\n")
            f.write("Ikkinçi qator\n")

        # Endi öqiymiz
        with open("salom.txt", "r", encoding="utf-8") as f:
            print(f.read())

        print("Fayl yopildimi?", f.closed)
      `,
      check: ["~\"w\"~ rejimida mavjud fayl oçilsa nima böladi?", ["Xato beradi", "Oxiriga qöşib yozadi", "Fayl tozalanib, boşidan yoziladi", "Faqat öqiş mumkin böladi"], 2, "~\"w\"~ mavjud faylni böşatadi. Qöşib yoziş uçun ~\"a\"~ kerak."]
    },
    {
      t: "Faylga yoziş va kodlaş",
      s: "write, writelines, print(file=), \"a\" va \"x\" rejimlari",
      b: r`
        - ~f.write(satr)~ — satrni yozadi (yangi qatorni ~\n~ bilan özingiz qöşasiz);
        - ~f.writelines(royxat)~ — satrlar röyxatini ketma-ket yozadi;
        - ~print(..., file=f)~ — ~print~ ni faylga yönaltiradi, ~\n~ özi qöşiladi.

        ### Kodlaş (encoding)
        Matn faylga baytlar sifatida yoziladi. Özbekça harflar (ö, ğ, ş, ç) töğri saqlanişi uçun **har doim** ~encoding="utf-8"~ körsating. Aks holda Windowsda boşqa kodlaş tanlanib, harflar buzilişi (~UnicodeDecodeError~ yoki «krakozyabra») mumkin.
      `,
      code: r`
        talabalar = ["Ali 85", "Zebo 92", "Bek 78"]

        with open("ballar.txt", "w", encoding="utf-8") as f:
            for t in talabalar:
                f.write(t + "\n")

        with open("ballar.txt", "a", encoding="utf-8") as f:     # qöşib yoziş
            f.writelines(["Gulçehra 95\n", "Şohruh 81\n"])
            print("Jami: 5 ta talaba", file=f)

        with open("ballar.txt", encoding="utf-8") as f:
            print(f.read())

        try:
            with open("ballar.txt", "x") as f:    # fayl bor -> xato
                pass
        except FileExistsError:
            print("'x' rejimi: fayl allaqaçon mavjud, ustiga yozilmadi")
      `,
      check: ["Özbekça harflar buzilmasligi uçun ~open()~ ga qaysi parametr beriladi?", ["~mode=\"utf\"~", "~encoding=\"utf-8\"~", "~charset=\"uz\"~", "~lang=\"uz\"~"], 1, "~encoding=\"utf-8\"~ barça Unicode belgilarni töğri saqlaydi."]
    },
    {
      t: "Fayldan öqiş",
      s: "read, readline, readlines, qatorma-qator öqiş, seek va tell",
      b: r`
        | Usul | Natija |
        |---|---|
        | ~f.read()~ | butun fayl — bitta satr |
        | ~f.read(n)~ | ~n~ ta belgi |
        | ~f.readline()~ | keyingi bitta qator |
        | ~f.readlines()~ | barça qatorlar röyxati |
        | ~for qator in f:~ | qatorma-qator (katta fayllar uçun eng yaxşi) |

        Fayl içida **kursor** bor: har bir öqiş uni oldinga suradi. ~f.tell()~ — kursor joyi, ~f.seek(0)~ — kursorni boşiga qaytaradi.

        +> Gigabaytli fayllarni ~read()~ bilan öqimang — butun fayl xotiraga yuklanadi. ~for qator in f~ bir vaqtda faqat bitta qatorni xotirada saqlaydi.
      `,
      code: r`
        with open("baho.txt", "w", encoding="utf-8") as f:
            f.write("Ali 85\nZebo 92\nBek 78\nLola 64\n")

        with open("baho.txt", encoding="utf-8") as f:
            print(repr(f.readline()))
            print("Kursor:", f.tell())
            f.seek(0)
            print(f.readlines())

        # Qatorma-qator öqib tahlil qiliş
        jami, soni, eng = 0, 0, ("", -1)
        with open("baho.txt", encoding="utf-8") as f:
            for qator in f:
                ism, ball = qator.split()
                ball = int(ball)
                jami += ball; soni += 1
                if ball > eng[1]:
                    eng = (ism, ball)
        print(f"Örtaça: {jami / soni:.1f}, eng yuqori: {eng[0]} ({eng[1]})")
      `,
      check: ["Kursorni fayl boşiga qaytaruvçi metod?", ["~f.start()~", "~f.seek(0)~", "~f.reset()~", "~f.tell(0)~"], 1, "~seek(0)~ kursorni 0-pozitsiyaga qöyadi."]
    },
    {
      t: "Fayl xatoliklari",
      s: "FileNotFoundError, PermissionError va ularni uşlaş",
      b: r`
        Fayllar bilan işlaşda xatolar tez-tez uçraydi:

        | Istisno | Sababi |
        |---|---|
        | ~FileNotFoundError~ | fayl topilmadi |
        | ~FileExistsError~ | ~"x"~ rejimida fayl allaqaçon bor |
        | ~PermissionError~ | ruxsat yöq yoki fayl boşqa dasturda oçiq |
        | ~IsADirectoryError~ | fayl örniga papka berilgan |
        | ~UnicodeDecodeError~ | kodlaş notöğri |

        Ularni ~try / except~ bilan uşlab, foydalanuvçiga tuşunarli xabar beriş kerak. Barçasi ~OSError~ dan meros oladi.
      `,
      code: r`
        def faylni_oqi(nomi):
            try:
                with open(nomi, encoding="utf-8") as f:
                    return f.read()
            except FileNotFoundError:
                print(f"'{nomi}' topilmadi — yangi fayl yaratilmoqda")
                with open(nomi, "w", encoding="utf-8") as f:
                    f.write("boşlanğiç ma'lumot")
                return ""
            except PermissionError:
                print("Faylni öqişga ruxsat yöq")
            except OSError as e:
                print("Boşqa fayl xatosi:", e)

        print(repr(faylni_oqi("sozlamalar.txt")))
        print(repr(faylni_oqi("sozlamalar.txt")))
      `,
      check: ["Mavjud bölmagan faylni ~\"r\"~ rejimida oçiş qaysi xatoni beradi?", ["~ValueError~", "~FileNotFoundError~", "~KeyError~", "~EOFError~"], 1, "Fayl topilmasa ~FileNotFoundError~ yuz beradi."]
    },
    {
      t: "CSV va JSON fayllar",
      s: "csv moduli, DictReader/DictWriter, json.dump/load",
      b: r`
        **CSV** (Comma-Separated Values) — jadval ma'lumotlari uçun oddiy matn format: har bir qator — yozuv, ustunlar vergul bilan ajratilgan. Excel uni oça oladi.

        ~csv~ moduli:
        - ~csv.writer(f)~ va ~writerow(royxat)~ — yoziş;
        - ~csv.reader(f)~ — har bir qatorni röyxat sifatida öqiş;
        - ~csv.DictReader~ / ~csv.DictWriter~ — ustun nomlari bilan luğat sifatida işlaş.

        !> CSV yozganda ~open(..., newline="")~ körsating, aks holda Windowsda qatorlar orasida böş qatorlar paydo böladi. Excel uçun ~encoding="utf-8-sig"~ qulay.

        **JSON** — murakkab, içma-iç tuzilmalar uçun: ~json.dump(obj, f)~ va ~json.load(f)~.
      `,
      code: r`
        import csv, json

        talabalar = [
            {"ism": "Ali", "guruh": "ISEE-21", "ball": 85},
            {"ism": "Zebo", "guruh": "ISEE-22", "ball": 92},
            {"ism": "Bek", "guruh": "ISEE-21", "ball": 71},
        ]

        with open("talabalar.csv", "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=["ism", "guruh", "ball"])
            w.writeheader()
            w.writerows(talabalar)

        print(open("talabalar.csv", encoding="utf-8").read())

        with open("talabalar.csv", newline="", encoding="utf-8") as f:
            for qator in csv.DictReader(f):
                print(qator["ism"], "->", int(qator["ball"]) + 5)

        with open("data.json", "w", encoding="utf-8") as f:
            json.dump({"guruh": "ISEE-21", "talabalar": talabalar}, f, ensure_ascii=False, indent=2)
        with open("data.json", encoding="utf-8") as f:
            data = json.load(f)
        print(data["talabalar"][1]["ism"])
      `,
      check: ["CSV faylni ustun nomlari bilan luğat sifatida öqiydigan sinf?", ["~csv.reader~", "~csv.DictReader~", "~csv.JsonReader~", "~csv.load~"], 1, "DictReader har bir qatorni ~{ustun: qiymat}~ luğatiga aylantiradi."]
    },
    {
      t: "Binar fayllar, pickle, pathlib va shutil",
      s: "Baytlar, obyektlarni saqlaş, fayllarni boşqariş",
      b: r`
        **Binar fayllar** (rasm, audio, PDF) baytlar sifatida ~"rb"~ / ~"wb"~ rejimida öqiladi. Katta faylni bölaklab (~f.read(4096)~) nusxalaş xotirani tejaydi.

        **pickle** — Python obyektlarini (röyxat, luğat, sinf obyekti) faylga **binar** holda saqlaydi va qayta tiklaydi: ~pickle.dump(obj, f)~, ~pickle.load(f)~.

        !> Işonçsiz manbadan olingan pickle faylni heç qaçon öqimang — u xavfli kod bajarişi mumkin. Ma'lumot almaşiş uçun JSON xavfsizroq.

        **pathlib** va **shutil** — fayl tizimi bilan işlaş: nusxalaş (~shutil.copy~), köçiriş (~shutil.move~), papkani öçiriş (~shutil.rmtree~), fayllarni qidiriş (~Path.glob~).
      `,
      code: r`
        import pickle, shutil
        from pathlib import Path

        # Binar fayl: baytlarni yoziş va öqiş
        Path("rasm.bin").write_bytes(bytes(range(10)))
        print(Path("rasm.bin").read_bytes())

        # pickle bilan obyektni saqlaş
        holat = {"daraja": 3, "ballar": [10, 25, 40], "nom": "Ali"}
        with open("oyin.pkl", "wb") as f:
            pickle.dump(holat, f)
        with open("oyin.pkl", "rb") as f:
            print("Tiklandi:", pickle.load(f))

        # pathlib + shutil: hisobotlar papkasini tayyorlaş
        papka = Path("hisobotlar")
        papka.mkdir(exist_ok=True)
        for oy in ["yanvar", "fevral", "mart"]:
            (papka / f"{oy}.txt").write_text(f"{oy} hisoboti", encoding="utf-8")
        shutil.copy(papka / "mart.txt", papka / "mart_nusxa.txt")
        for p in sorted(papka.glob("*.txt")):
            print(f"{p.name:<16} {p.stat().st_size} bayt")
        shutil.rmtree(papka)
        print("Papka öçirildi:", not papka.exists())
      `,
      check: ["Python obyektini binar faylga saqlaş uçun qaysi modul?", ["~csv~", "~pickle~", "~math~", "~os~"], 1, "pickle obyektni baytlarga aylantirib saqlaydi."]
    }
  ],
  quiz: [
    ["Faylga **qöşib** yoziş rejimi qaysi?", ["~\"w\"~", "~\"r\"~", "~\"a\"~", "~\"x\"~"], 2, "~\"a\"~ — append, oxiriga qöşiş."],
    ["~with~ operatorining asosiy afzalligi nima?", ["Faylni tezroq öqiydi", "Faylni avtomatik yopadi", "Faylni şifrlaydi", "Faylni nusxalaydi"], 1, "Blokdan çiqqanda fayl, xatolik bölsa ham, yopiladi."],
    ["~f.readlines()~ nima qaytaradi?", ["Bitta satr", "Qatorlar röyxati", "Birinçi qator", "Qatorlar soni"], 1, "Har bir qator röyxatning alohida elementi böladi."],
    ["Kod nima çiqaradi?\nwith open(\"t.txt\", \"w\") as f:\n    f.write(\"ab\")\nwith open(\"t.txt\", \"w\") as f:\n    f.write(\"cd\")\nprint(open(\"t.txt\").read())", ["abcd", "cd", "ab", "Xatolik"], 1, "Ikkinçi ~\"w\"~ faylni tozalab, \"cd\" ni yozadi."],
    ["~\"x\"~ rejimida fayl allaqaçon bölsa qaysi xato çiqadi?", ["~FileNotFoundError~", "~FileExistsError~", "~PermissionError~", "~ValueError~"], 1, "~\"x\"~ faqat yangi fayl yaratadi."],
    ["CSV faylga yozganda böş qatorlar paydo bölmasligi uçun nima qilinadi?", ["~newline=\"\"~ beriladi", "~mode=\"csv\"~ beriladi", "~strip()~ çaqiriladi", "Heç narsa"], 0, "csv moduli qator oxirini özi boşqaradi, şuning uçun ~newline=\"\"~."],
    ["Katta faylni xotirani tejab öqişning eng yaxşi usuli?", ["~f.read()~", "~for qator in f:~", "~f.readlines()~", "~list(f)~"], 1, "Iteratsiya bir vaqtda faqat bitta qatorni yuklaydi."],
    ["~json.dump(obj, f)~ va ~json.dumps(obj)~ farqi?", ["Farqi yöq", "~dump~ faylga yozadi, ~dumps~ satr qaytaradi", "~dumps~ faylga yozadi", "~dump~ faqat röyxat uçun"], 1, "\"s\" — string: ~dumps~ satr qaytaradi."],
    ["Fayl kursori joyini qaysi metod körsatadi?", ["~f.seek()~", "~f.tell()~", "~f.pos()~", "~f.where()~"], 1, "~tell()~ joriy pozitsiyani qaytaradi."],
    ["Papkani içidagi barça fayllar bilan öçiruvçi funksiya?", ["~os.remove~", "~Path.unlink~", "~shutil.rmtree~", "~os.rmdir~"], 2, "~shutil.rmtree~ papkani töliq öçiradi; ~os.rmdir~ faqat böş papkani."]
  ]
});
