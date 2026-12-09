addChapter({
  n: 1,
  title: "Pythonga kiriş",
  desc: "Python nima, birinçi dastur, özgaruvçilar, ma'lumot turlari, operatorlar, kiritiş-çiqariş va şartli operatorlar.",
  lessons: [
    {
      t: "Python nima?",
      s: "Til tarixi, xususiyatlari va qöllaniliş sohalari",
      b: r`
        **Python** — yuqori darajali, umumiy maqsadli dasturlaş tili. Uni 1991-yilda gollandiyalik dasturçi **Guido van Rossum** yaratgan. Tilning asosiy ğoyasi — kodni öqiş oson va tuşunarli bölişi.

        Python **interpretatsiya qilinadigan** til: dastur oldindan maşina kodiga kompilyatsiya qilinmaydi, balki interpretator uni qatorma-qator öqib bajaradi. Şuning uçun xatoni tez topiş va kodni darhol sinab köriş mumkin.

        ### Pythonning asosiy xususiyatlari
        - **Sodda sintaksis** — kod ingliz tilidagi gaplarga öxşaydi, ortiqça belgilar kam.
        - **Dinamik tiplaş** — özgaruvçining turini oldindan yoziş şart emas.
        - **Boy standart kutubxona** — fayllar, sana, matematika, internet bilan işlaş uçun tayyor modullar.
        - **Kross-platforma** — bir xil kod Windows, macOS va Linuxda işlaydi.
        - **Katta hamjamiyat** — PyPI omborida 500 mingdan ortiq tayyor kutubxona bor.

        ### Python qayerda işlatiladi?
        | Soha | Maşhur kutubxonalar |
        |---|---|
        | Veb-dasturlaş | Django, Flask, FastAPI |
        | Ma'lumotlar tahlili | pandas, NumPy, Matplotlib |
        | Sun'iy intellekt | scikit-learn, PyTorch, TensorFlow |
        | Avtomatlaştiriş | os, pathlib, Selenium |
        | Öyinlar va GUI | Pygame, Tkinter, PyQt |

        Bitta vazifani turli tillarda soliştirsak, Pythonning qisqaligini körasiz: C++ da ekranga matn çiqariş uçun bir neçta qator kerak bölsa, Pythonda bitta qator yetarli.
      `,
      code: r`
        # Bu sizning birinçi Python kodingiz!
        print("Salom, dunyo!")
        print("Python — öqiş oson bölgan dasturlaş tili")
      `,
      check: ["Python qanday turdagi til hisoblanadi?", ["Faqat kompilyatsiya qilinadigan", "Interpretatsiya qilinadigan", "Faqat maşina tili", "Belgilaş tili (HTML kabi)"], 1, "Python kodi interpretator tomonidan qatorma-qator bajariladi."]
    },
    {
      t: "Birinçi dastur va izohlar",
      s: "print() funksiyasi, interaktiv va skript rejimi, izohlar",
      b: r`
        Pythonda ekranga biror narsa çiqariş uçun ~print()~ funksiyasidan foydalanamiz. Qavs içiga yozilgan qiymat ekranda paydo böladi. Matn **qöştirnoq** içida yoziladi: ~"..."~ yoki ~'...'~ — ikkalasi ham bir xil işlaydi.

        Pythonda kod ikki xil rejimda bajariladi:
        - **Interaktiv rejim** — terminalda ~python~ deb yozasiz va ~>>>~ belgisidan keyin buyruqlarni birma-bir kiritasiz. Tez sinab köriş uçun qulay.
        - **Skript rejimi** — kod ~.py~ kengaytmali faylga yoziladi va ~python main.py~ buyruği bilan töliq işga tuşiriladi.

        ### Izohlar
        **Izoh** (comment) — kompyuter bajarmaydigan, faqat odamlar uçun yozilgan tuşuntiriş. Pythonda izoh ~#~ belgisi bilan boşlanadi va qator oxirigaça davom etadi.

        > Yaxşi izoh kod **nima** qilayotganini emas, **nega** şunday qilinganini tuşuntiradi.

        Bir neçta qatorli tuşuntiriş uçun uçta qöştirnoq (~"""..."""~) işlatiladi — bu aslida satr, lekin heç qayerga berilmasa, izoh kabi qolib ketadi.
      `,
      code: r`
        # Bu bir qatorli izoh — kompyuter uni ötkazib yuboradi
        print("Birinçi qator")
        print('Ikkinçi qator')   # izohni kod oxiriga ham yoziş mumkin

        """
        Bu köp qatorli izoh.
        Odatda fayl yoki funksiya boşida yoziladi.
        """
        print("Uçinçi qator")
        print(2026)              # sonlar qöştirnoqsiz yoziladi
      `,
      check: ["Pythonda bir qatorli izoh qaysi belgi bilan boşlanadi?", ["~//~", "~#~", "~--~", "~/*~"], 1, "~#~ belgisidan keyingi hamma narsa izoh hisoblanadi."]
    },
    {
      t: "Özgaruvçilar",
      s: "Qiymat beriş, dinamik tiplaş, nomlaş qoidalari, kalit sözlar",
      b: r`
        **Özgaruvçi** — xotiradagi qiymatga berilgan nom. Uni ma'lumot saqlanadigan «yorliqli quti» deb tasavvur qiliş mumkin. Pythonda özgaruvçi ~=~ belgisi yordamida yaratiladi: çapda nom, öngda qiymat.

        Python **dinamik tiplaşgan** til: özgaruvçining turini e'lon qiliş şart emas, u berilgan qiymatga qarab avtomatik aniqlanadi. Bir özgaruvçiga avval son, keyin matn berilsa ham böladi.

        ### Nomlaş qoidalari
        - Nom harf yoki ~_~ bilan boşlanadi, raqam bilan boşlanmaydi: ~yoş2~ — töğri, ~2yoş~ — xato.
        - Faqat harflar, raqamlar va ~_~ işlatiladi, böşliq va ~-~ mumkin emas.
        - Katta-kiçik harf farqlanadi: ~ism~, ~Ism~ va ~ISM~ — uç xil özgaruvçi.
        - **Kalit sözlarni** (~if~, ~for~, ~class~, ~True~ va h.k.) nom sifatida işlatib bölmaydi.

        +> Pythonda özgaruvçilar **snake_case** uslubida nomlanadi: ~talaba_ismi~, ~umumiy_ball~. Nom ma'noli bölsin: ~x~ emas, ~narx~.

        Bir qatorda bir neçta özgaruvçiga qiymat beriş ham mumkin: ~a, b, c = 1, 2, 3~. Ikki özgaruvçi qiymatini almaştiriş esa juda oddiy: ~a, b = b, a~.
      `,
      code: r`
        ism = "Aziza"
        yoş = 19
        boy = 1.65
        print(ism, yoş, boy)

        # Dinamik tiplaş: özgaruvçi turi özgarişi mumkin
        qiymat = 10
        print(qiymat, type(qiymat))
        qiymat = "ön"
        print(qiymat, type(qiymat))

        # Bir neçta özgaruvçi va almaştiriş
        a, b = 5, 8
        a, b = b, a
        print("a =", a, "b =", b)
      `,
      check: ["Quyidagilardan qaysi biri **töğri** özgaruvçi nomi?", ["~2ism~", "~talaba-ismi~", "~talaba_ismi~", "~class~"], 2, "Nom raqam bilan boşlanmaydi, ~-~ va kalit sözlar mumkin emas. ~talaba_ismi~ — töğri."]
    },
    {
      t: "Ma'lumot turlari",
      s: "int, float, bool, str, None, type() va turlarni özgartiriş",
      b: r`
        Har bir qiymatning **turi** bor. Tur qiymat bilan qanday amallar bajariş mumkinligini belgilaydi.

        | Tur | Nomi | Misol |
        |---|---|---|
        | ~int~ | butun son | ~42~, ~-7~, ~1_000_000~ |
        | ~float~ | haqiqiy son | ~3.14~, ~-0.5~, ~2e3~ |
        | ~complex~ | kompleks son | ~2 + 3j~ |
        | ~bool~ | mantiqiy qiymat | ~True~, ~False~ |
        | ~str~ | satr (matn) | ~"Salom"~ |
        | ~NoneType~ | «heç narsa» | ~None~ |

        Qiymat turini biliş uçun ~type()~, ma'lum turga tegişliligini tekşiriş uçun ~isinstance()~ işlatiladi.

        ### Turlarni özgartiriş
        ~int()~, ~float()~, ~str()~, ~bool()~ funksiyalari qiymatni boşqa turga aylantiradi. Bu ayniqsa ~input()~ bilan işlaşda kerak, çunki u doim **satr** qaytaradi.

        !> ~0.1 + 0.2~ natijasi aniq ~0.3~ emas, ~0.30000000000000004~ böladi. Bu xato emas — haqiqiy sonlar kompyuterda ikkilik sanoq tizimida taxminan saqlanadi. Pul hisob-kitobida ~round()~ yoki ~decimal~ modulidan foydalaning.
      `,
      code: r`
        print(type(25))          # int
        print(type(25.0))        # float
        print(type("25"))        # str
        print(type(True))        # bool
        print(type(None))        # NoneType

        print(isinstance(3.5, float))

        # Turlarni özgartiriş
        print(int("17") + 3)     # satr -> son
        print(str(17) + "3")     # son -> satr
        print(int(9.99))         # kasr qismi taşlanadi
        print(bool(0), bool(5), bool(""))

        print(0.1 + 0.2)
        print(round(0.1 + 0.2, 2))
      `,
      check: ["~int(\"7\") + 3~ ifodasining natijasi nima?", ["~\"73\"~", "~10~", "~73~", "Xatolik"], 1, "~int(\"7\")~ satrni ~7~ soniga aylantiradi, ~7 + 3 = 10~."]
    },
    {
      t: "Operatorlar",
      s: "Arifmetik, taqqoslaş, mantiqiy va qiymat beriş operatorlari",
      b: r`
        **Operator** — qiymatlar ustida amal bajaruvçi belgi.

        ### Arifmetik operatorlar
        | Operator | Ma'nosi | Misol | Natija |
        |---|---|---|---|
        | ~+~ ~-~ ~*~ | qöşiş, ayiriş, köpaytiriş | ~7 * 3~ | ~21~ |
        | ~/~ | böliş (doim float) | ~7 / 2~ | ~3.5~ |
        | ~//~ | butun böliş | ~7 // 2~ | ~3~ |
        | ~%~ | qoldiq | ~7 % 2~ | ~1~ |
        | ~**~ | daraja | ~2 ** 10~ | ~1024~ |

        ### Taqqoslaş va mantiqiy operatorlar
        Taqqoslaş (~==~, ~!=~, ~<~, ~>~, ~<=~, ~>=~) natijasi doim ~True~ yoki ~False~ böladi. Mantiqiy operatorlar şartlarni birlaştiradi: ~and~ (ikkalasi ham töğri), ~or~ (kamida bittasi töğri), ~not~ (teskarisi).

        ### Qiymat beriş operatorlari
        ~x += 5~ yozuvi ~x = x + 5~ ning qisqa şakli. Xuddi şunday ~-=~, ~*=~, ~/=~, ~//=~, ~%=~ ham bor.

        ### is va in
        ~in~ element ketma-ketlikda borligini tekşiradi: ~"a" in "olma"~ → ~True~. ~is~ esa ikki özgaruvçi **aynan bitta obyektga** işora qilayotganini tekşiradi va asosan ~x is None~ şaklida işlatiladi.

        > **Ustuvorlik:** avval qavs, keyin ~**~, keyin ~* / // %~, söng ~+ -~, undan keyin taqqoslaş, eng oxirida ~not~, ~and~, ~or~.
      `,
      code: r`
        a, b = 17, 5
        print("Qöşiş:", a + b)
        print("Böliş:", a / b)
        print("Butun böliş:", a // b)
        print("Qoldiq:", a % b)
        print("Daraja:", 2 ** 8)

        yoş = 20
        print(yoş >= 18 and yoş < 30)
        print(not yoş > 18)

        ball = 70
        ball += 15
        print("Yangi ball:", ball)

        print("y" in "Python")
        print(2 + 3 * 4, (2 + 3) * 4)
      `,
      check: ["~17 % 5~ ifodasi nimaga teng?", ["~3~", "~3.4~", "~2~", "~85~"], 2, "~%~ — qoldiq operatori: 17 ni 5 ga bölganda qoldiq 2."]
    },
    {
      t: "Kiritiş va çiqariş",
      s: "input() bilan ma'lumot oliş, print() parametrlari, f-satr",
      b: r`
        ~input()~ funksiyasi foydalanuvçidan ma'lumot oladi. Qavs içiga yozilgan matn — sörov (prompt) bölib ekranga çiqadi. Muhim: ~input()~ **doim satr** qaytaradi, son kerak bölsa ~int()~ yoki ~float()~ bilan özgartiriş lozim.

        ~print()~ ning foydali parametrlari:
        - ~sep~ — qiymatlar orasidagi ajratkiç (standart: böşliq);
        - ~end~ — qator oxiridagi belgi (standart: yangi qator).

        Matn va özgaruvçilarni birlaştiriş uçun eng qulay usul — **f-satr**: satr oldiga ~f~ qöyiladi va özgaruvçilar ~{}~ içiga yoziladi.

        +> Saytdagi muharrirda ~input()~ işlatilsa, pastda **Kiritiş** maydoni paydo böladi. Har bir qiymatni alohida qatorga yozing — ular navbatma-navbat ~input()~ ga beriladi.
      `,
      code: r`
        ism = input("Ismingiz: ")
        eni = float(input("Törtburçak eni: "))
        boyi = float(input("Törtburçak böyi: "))

        yuza = eni * boyi
        perimetr = 2 * (eni + boyi)

        print(f"Salom, {ism}!")
        print(f"Yuzasi: {yuza}, perimetri: {perimetr}")
        print("2026", "12", "09", sep="-")
        print("Bir qatorda", end=" | ")
        print("davomi")
      `,
      stdin: "Sardor\n4\n6.5",
      check: ["~input()~ funksiyasi qanday turdagi qiymat qaytaradi?", ["~int~", "~float~", "~str~", "Kiritilgan qiymatga qarab turliça"], 2, "~input()~ doim ~str~ qaytaradi, şuning uçun sonlarni ~int()~ / ~float()~ bilan aylantiramiz."]
    },
    {
      t: "Şartli operatorlar",
      s: "if, elif, else, çekiniş, içma-iç şartlar va ternar operator",
      b: r`
        Dastur ba'zan vaziyatga qarab turli yöldan borişi kerak. Buning uçun **şart operatori** ~if~ işlatiladi.

        - ~if şart:~ — şart ~True~ bölsa, ostidagi blok bajariladi;
        - ~elif boşqa_şart:~ — oldingi şartlar bajarilmasa, yangi şart tekşiriladi (bir neçta bölişi mumkin);
        - ~else:~ — heç bir şart bajarilmaganda işlaydi.

        ### Çekiniş (indentation)
        Pythonda kod bloklari jingalak qavs bilan emas, **çekiniş** bilan ajratiladi. Odatda 4 ta böşliq işlatiladi. Bitta blokdagi barça qatorlar bir xil çekinişda bölişi şart.

        !> Çekiniş xato bölsa, Python ~IndentationError~ xatosini beradi. Tab va böşliqni aralaştirmang.

        ### Ternar operator
        Oddiy ~if-else~ ni bir qatorda yoziş mumkin: ~natija = "juft" if son % 2 == 0 else "toq"~.
      `,
      code: r`
        ball = 78

        if ball >= 86:
            baho = "A'lo"
        elif ball >= 71:
            baho = "Yaxşi"
        elif ball >= 56:
            baho = "Qoniqarli"
        else:
            baho = "Qoniqarsiz"
        print(f"{ball} ball -> {baho}")

        # Içma-iç şart
        yoş, guvohnoma = 20, True
        if yoş >= 18:
            if guvohnoma:
                print("Maşina haydaşi mumkin")
            else:
                print("Avval guvohnoma oliş kerak")

        # Ternar operator
        son = 7
        print("juft" if son % 2 == 0 else "toq")
      `,
      check: ["Pythonda ~if~ blokini nima belgilaydi?", ["Jingalak qavslar ~{ }~", "~begin~ / ~end~ sözlari", "Çekiniş (böşliqlar)", "Nuqtali vergul ~;~"], 2, "Pythonda blok çekiniş orqali ajratiladi."]
    },
    {
      t: "match-case va PEP 8",
      s: "Qiymatni şablonlar bilan soliştiriş va toza kod qoidalari",
      b: r`
        Python 3.10 dan boşlab ~match-case~ operatori bor. U bitta qiymatni bir neçta variant bilan soliştirişda ~if-elif~ zanjiridan ança tozaroq köriniş beradi.

        - ~case 1:~ — aniq qiymat bilan soliştiriş;
        - ~case "ha" | "yes":~ — bir neçta variantdan biri;
        - ~case _:~ — boşqa barça holatlar (xuddi ~else~ kabi).

        ### PEP 8 — Python kod yoziş uslubi
        **PEP 8** — Python hamjamiyati qabul qilgan kod yoziş qoidalari. Ularga amal qilingan kodni boşqalar oson öqiydi.
        - Çekiniş — 4 ta böşliq;
        - Operatorlar atrofida böşliq: ~x = a + b~, ~x=a+b~ emas;
        - Özgaruvçi va funksiya nomlari ~snake_case~ da, sinflar ~CamelCase~ da;
        - Qator uzunligi 79 belgidan oşmasin;
        - Ma'noli nomlar: ~n~ emas, ~talabalar_soni~.
      `,
      code: r`
        kun = 3

        match kun:
            case 1:
                print("Duşanba")
            case 2:
                print("Seşanba")
            case 3:
                print("Çorşanba")
            case 6 | 7:
                print("Dam oliş kuni")
            case _:
                print("Boşqa kun")

        buyruq = "yordam"
        match buyruq:
            case "boşla" | "start":
                print("Dastur boşlandi")
            case "yordam":
                print("Mavjud buyruqlar: boşla, yordam")
            case _:
                print("Noma'lum buyruq")
      `,
      check: ["~match~ operatorida «boşqa barça holatlar» qaysi şablon bilan yoziladi?", ["~case else:~", "~case _:~", "~default:~", "~case *:~"], 1, "~case _:~ — joker şablon, oldingi variantlar mos kelmasa işlaydi."]
    }
  ],
  quiz: [
    ["Kodning natijasini toping:\nprint(3 + 4 * 5)", ["35", "23", "60", "12"], 1, "Avval köpaytiriş: 4 * 5 = 20, söng 3 + 20 = 23."],
    ["~print(15 // 4)~ nima çiqaradi?", ["3.75", "4", "3", "15"], 2, "~//~ butun böliş: 15 ni 4 ga bölganda butun qism 3."],
    ["Quyidagilardan qaysi biri Pythonning kalit sözi?", ["~print~", "~input~", "~while~", "~len~"], 2, "~print~, ~input~, ~len~ — funksiyalar, ~while~ esa kalit söz."],
    ["~type(3.0)~ natijasi qaysi?", ["~int~", "~float~", "~str~", "~complex~"], 1, "Nuqtali son ~float~ turiga tegişli."],
    ["Kod natijasini toping:\nx = 8\ny = 6\nprint(x < y)", ["True", "False", "8", "Xatolik"], 1, "8 < 6 yolğon, natija ~False~."],
    ["~bool(\"\")~ nimaga teng?", ["~True~", "~False~", "~None~", "Xatolik"], 1, "Böş satr mantiqiy kontekstda ~False~ hisoblanadi."],
    ["Kod nima çiqaradi?\na = 5\na += 3\na *= 2\nprint(a)", ["16", "13", "11", "10"], 0, "a = 5 + 3 = 8, keyin 8 * 2 = 16."],
    ["~input()~ dan olingan ~\"12\"~ qiymatini songa aylantiriş uçun nima işlatiladi?", ["~str(\"12\")~", "~int(\"12\")~", "~num(\"12\")~", "~type(\"12\")~"], 1, "~int()~ satrni butun songa aylantiradi."],
    ["Natijani aniqlang:\nson = 9\nprint(\"juft\" if son % 2 == 0 else \"toq\")", ["juft", "toq", "True", "9"], 1, "9 % 2 = 1, şart yolğon, ~else~ qismi — \"toq\"."],
    ["~print(\"a\", \"b\", \"c\", sep=\"-\")~ nima çiqaradi?", ["a b c", "abc", "a-b-c", "a-b-c-"], 2, "~sep~ qiymatlar orasiga qöyiladi: a-b-c."]
  ]
});
