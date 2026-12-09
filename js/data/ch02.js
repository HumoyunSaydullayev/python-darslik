addChapter({
  n: 2,
  title: "Sikllar, satrlar, funksiyalar",
  desc: "while va for sikllari, satrlar bilan işlaş, formatlaş, funksiyalar, argumentlar, köriniş sohasi, lambda va rekursiya.",
  lessons: [
    {
      t: "while sikli",
      s: "Şart töğri ekan, takrorlaş",
      b: r`
        **Sikl** — bir xil amalni köp marta takrorlaş usuli. ~while~ sikli şart ~True~ bölgunça öz blokini qayta-qayta bajaradi.

        Siklni yozişda uçta narsa muhim:
        1. Boşlanğiç qiymat (masalan, ~i = 1~);
        2. Şart (~while i <= 5:~);
        3. Qiymatni özgartiriş (~i += 1~) — aks holda sikl heç qaçon tugamaydi.

        !> Agar şart doim ~True~ bölib qolsa, **çeksiz sikl** hosil böladi. Saytdagi muharrir bunday kodni 12 soniyadan keyin töxtatadi.

        ~while~ ayniqsa takrorlar soni oldindan noma'lum bölganda qulay: masalan, foydalanuvçi töğri parol kiritgunça söraş.
      `,
      code: r`
        # 1 dan 5 gaça sanaş
        i = 1
        while i <= 5:
            print("Qadam", i)
            i += 1

        # Sonning raqamlari yiğindisi
        son = 2026
        yigindi = 0
        while son > 0:
            yigindi += son % 10   # oxirgi raqam
            son //= 10            # oxirgi raqamni taşlaş
        print("Raqamlar yiğindisi:", yigindi)
      `,
      check: ["Quyidagi kod nima çiqaradi?\ni = 0\nwhile i < 3:\n    i += 1\nprint(i)", ["0", "2", "3", "Çeksiz sikl"], 2, "Sikl i = 3 bölganda töxtaydi va ~print~ 3 ni çiqaradi."]
    },
    {
      t: "for sikli va range()",
      s: "Ketma-ketlik elementlari böylab yuriş",
      b: r`
        ~for~ sikli ketma-ketlikning (satr, röyxat, ~range~ va h.k.) har bir elementi böylab birma-bir yuradi. Takrorlar soni ma'lum bölganda ~for~ eng qulay tanlov.

        ~range()~ funksiyasi sonlar ketma-ketligini hosil qiladi:
        | Yozuv | Natija |
        |---|---|
        | ~range(5)~ | 0, 1, 2, 3, 4 |
        | ~range(2, 6)~ | 2, 3, 4, 5 |
        | ~range(0, 10, 3)~ | 0, 3, 6, 9 |
        | ~range(5, 0, -1)~ | 5, 4, 3, 2, 1 |

        > ~range(a, b)~ da oxirgi qiymat ~b~ **kirmaydi** — bu Pythondagi umumiy qoida.
      `,
      code: r`
        for harf in "KIUT":
            print(harf)

        for i in range(1, 6):
            print(i, "ning kvadrati:", i ** 2)

        # 1 dan 100 gaça juft sonlar yiğindisi
        jami = 0
        for son in range(2, 101, 2):
            jami += son
        print("Juft sonlar yiğindisi:", jami)
      `,
      check: ["~range(1, 10, 3)~ qaysi sonlarni beradi?", ["1, 4, 7", "1, 4, 7, 10", "1, 3, 6, 9", "3, 6, 9"], 0, "1 dan boşlab 3 qadam bilan, 10 kirmaydi: 1, 4, 7."]
    },
    {
      t: "break, continue va içma-iç sikllar",
      s: "Siklni boşqariş va siklda else",
      b: r`
        - ~break~ — siklni **darhol töxtatadi** va undan çiqadi.
        - ~continue~ — joriy qadamning qolgan qismini **ötkazib yuboradi** va keyingi qadamga ötadi.
        - ~else~ — sikl ~break~ siz, oxirigaça bajarilsa işlaydi. Bu qidiriş masalalarida juda qulay.

        **Içma-iç sikl** — sikl içidagi sikl. Taşqi siklning har bir qadamida içki sikl töliq bajariladi. Köpaytiriş jadvali — klassik misol.
      `,
      code: r`
        for i in range(1, 10):
            if i == 7:
                break          # 7 ga yetganda töxtaydi
            if i % 2 == 0:
                continue       # juft sonlarni ötkazib yuboradi
            print(i, end=" ")
        print()

        # Tub sonni tekşiriş: for ... else
        n = 29
        for d in range(2, n):
            if n % d == 0:
                print(n, "tub emas")
                break
        else:
            print(n, "— tub son")

        # Köpaytiriş jadvali (3x3)
        for a in range(1, 4):
            for b in range(1, 4):
                print(f"{a}x{b}={a*b}", end="\t")
            print()
      `,
      check: ["Siklning joriy qadamini ötkazib, keyingisiga ötadigan operator qaysi?", ["~break~", "~pass~", "~continue~", "~return~"], 2, "~continue~ qolgan kodni ötkazib, keyingi iteratsiyaga ötadi."]
    },
    {
      t: "Satrlar: indekslaş va kesiş",
      s: "Satr yaratiş, maxsus belgilar, slicing",
      b: r`
        **Satr** (~str~) — belgilar ketma-ketligi. U bittalik, ikkitalik yoki uçtalik qöştirnoqda yoziladi. Uçtalik qöştirnoq köp qatorli matn uçun işlatiladi.

        **Maxsus belgilar:** ~\n~ — yangi qator, ~\t~ — tabulyatsiya, ~\\~ — teskari çiziq, ~\"~ — qöştirnoq.

        ### Indekslaş
        Har bir belgining tartib raqami (**indeksi**) bor. Indeks **0 dan** boşlanadi. Manfiy indeks oxiridan sanaydi: ~s[-1]~ — oxirgi belgi.

        ### Kesiş (slicing)
        ~s[boş:oxir:qadam]~ satrning bir qismini qaytaradi; ~oxir~ indeksi kirmaydi. ~s[::-1]~ — satrni teskari aylantiradi.

        !> Satrlar **özgarmas** (immutable): ~s[0] = "X"~ xato beradi. Özgartiriş uçun yangi satr yasaladi.
      `,
      code: r`
        s = "Python"
        print(s[0], s[-1])      # P n
        print(s[0:3])           # Pyt
        print(s[2:])            # thon
        print(s[::-1])          # nohtyP
        print(len(s))           # 6

        # Satrni "özgartiriş" — yangisini yasaş
        s2 = "J" + s[1:]
        print(s2)

        matn = "Birinçi qator\nIkkinçi qator\tTab bilan"
        print(matn)
        print("Salom " * 3)
        print("th" in s)
      `,
      check: ["~\"Dasturlaş\"[1:4]~ nima qaytaradi?", ["~\"Das\"~", "~\"ast\"~", "~\"astu\"~", "~\"Dast\"~"], 1, "1-indeksdan (a) boşlab 4 gaça (kirmaydi): \"ast\"."]
    },
    {
      t: "Satr metodlari",
      s: "upper, find, replace, strip, split, join va boşqalar",
      b: r`
        Satrlar bilan işlaş uçun köplab tayyor **metodlar** bor. Metod nuqta orqali çaqiriladi: ~matn.upper()~. Ular asl satrni özgartirmaydi, **yangi satr** qaytaradi.

        | Metod | Vazifasi |
        |---|---|
        | ~upper()~, ~lower()~, ~title()~ | registrni özgartiriş |
        | ~find(x)~, ~count(x)~ | qidiriş, sanaş |
        | ~startswith(x)~, ~endswith(x)~ | boşi/oxirini tekşiriş |
        | ~replace(a, b)~ | almaştiriş |
        | ~strip()~ | çetdagi böşliqlarni olib taşlaş |
        | ~split(sep)~ | satrni röyxatga böliş |
        | ~sep.join(röyxat)~ | röyxatni satrga birlaştiriş |
        | ~isdigit()~, ~isalpha()~ | tarkibni tekşiriş |
      `,
      code: r`
        matn = "  Python dasturlaş tili  "
        toza = matn.strip()
        print(toza.upper())
        print(toza.title())
        print(toza.find("dastur"))       # indeks
        print(toza.count("t"))
        print(toza.replace("Python", "Kotlin"))

        sozlar = toza.split()
        print(sozlar)
        print("-".join(sozlar))

        print("2026".isdigit(), "abc".isalpha())

        # Palindromni tekşiriş
        soz = "Kiyik"
        print(soz.lower() == soz.lower()[::-1])
      `,
      check: ["~\"a,b,c\".split(\",\")~ natijasi nima?", ["~\"abc\"~", "~[\"a\", \"b\", \"c\"]~", "~(\"a\", \"b\", \"c\")~", "~[\"a,b,c\"]~"], 1, "~split~ satrni ajratkiç böyiça bölib, röyxat qaytaradi."]
    },
    {
      t: "Satrlarni formatlaş",
      s: "f-satrlar va format spetsifikatorlari",
      b: r`
        Pythonda satrni formatlaşning uç usuli bor: ~%~ operatori (eski), ~str.format()~ va **f-satrlar** (eng zamonaviy va qulay).

        f-satrda ~{}~ içiga istalgan ifoda yoziladi: ~f"{a + b}"~. Ikki nuqtadan keyin **format spetsifikatori** beriladi:

        | Yozuv | Ma'nosi | Natija |
        |---|---|---|
        | ~{x:.2f}~ | 2 xona kasr | ~3.14~ |
        | ~{x:,}~ | minglik ajratkiç | ~1,250,000~ |
        | ~{x:%}~ | foiz | ~85.000000%~ |
        | ~{s:>10}~ | öngga tekislaş | ~      matn~ |
        | ~{s:^10}~ | markazga | ~   matn   ~ |
        | ~{n:05}~ | nollar bilan töldiriş | ~00042~ |
      `,
      code: r`
        ism = "Dilnoza"
        ball = 87.456
        narx = 1250000

        print("Ism: %s, ball: %.1f" % (ism, ball))      # eski usul
        print("Ism: {}, ball: {:.1f}".format(ism, ball))
        print(f"Ism: {ism}, ball: {ball:.1f}")           # f-satr

        print(f"Narxi: {narx:,} söm")
        print(f"Uluş: {0.853:.1%}")
        print(f"|{ism:<10}|{ism:^10}|{ism:>10}|")
        print(f"ID: {42:05}")
        print(f"2 + 3 = {2 + 3}")
      `,
      check: ["~f\"{3.14159:.2f}\"~ natijasi nima?", ["~3.14159~", "~3.1~", "~3.14~", "~3.15~"], 2, "~.2f~ — ikki xona kasr bilan: 3.14."]
    },
    {
      t: "Funksiyalar: yaratiş va return",
      s: "def, parametr va argument, qiymat qaytariş",
      b: r`
        **Funksiya** — nom berilgan, qayta-qayta çaqiriladigan kod bloki. Funksiyalar takrorlanuvçi kodni kamaytiradi va dasturni mantiqiy qismlarga böladi.

        Funksiya ~def~ kalit sözi bilan yaratiladi:
        - **parametr** — funksiya e'lonidagi özgaruvçi (~def kvadrat(x):~ da ~x~);
        - **argument** — çaqirişda berilgan qiymat (~kvadrat(5)~ da ~5~);
        - ~return~ — natijani qaytaradi va funksiyani tugatadi.

        Funksiya bir neçta qiymatni kortej sifatida qaytarişi mumkin: ~return a, b~. Agar ~return~ yozilmasa, funksiya ~None~ qaytaradi.

        > Pythonda köplab **içki funksiyalar** tayyor: ~len()~, ~sum()~, ~max()~, ~min()~, ~abs()~, ~round()~, ~sorted()~.
      `,
      code: r`
        def salomlas(ism):
            print(f"Salom, {ism}!")

        def kvadrat(x):
            return x * x

        def min_max(sonlar):
            return min(sonlar), max(sonlar)

        salomlas("Jasur")
        print(kvadrat(7))

        kiçik, katta = min_max([4, 9, 1, 7])
        print("Eng kiçik:", kiçik, "Eng katta:", katta)

        natija = salomlas("Malika")
        print("return yöq bölsa:", natija)
      `,
      check: ["~return~ yozilmagan funksiya nima qaytaradi?", ["~0~", "~False~", "~None~", "Böş satr"], 2, "~return~ bölmasa, funksiya ~None~ qaytaradi."]
    },
    {
      t: "Argumentlar: standart qiymat, *args, **kwargs",
      s: "Pozitsion va kalitli argumentlar",
      b: r`
        - **Pozitsion argumentlar** tartib böyiça beriladi: ~f(1, 2)~.
        - **Kalitli argumentlar** nom bilan beriladi, tartib muhim emas: ~f(b=2, a=1)~.
        - **Standart qiymat** — argument berilmasa işlatiladigan qiymat: ~def f(a, b=10):~.
        - ~*args~ — ixtiyoriy sondagi pozitsion argumentlarni **kortej** sifatida oladi.
        - ~**kwargs~ — ixtiyoriy sondagi kalitli argumentlarni **luğat** sifatida oladi.

        Parametrlar tartibi: oddiy → standart qiymatli → ~*args~ → ~**kwargs~.

        !> Standart qiymat sifatida özgaruvçan obyekt (~[]~, ~{}~) bermang: u barça çaqirişlar uçun **bitta** bölib qoladi. Töğri usul: ~def f(x, royxat=None):~ va içida ~if royxat is None: royxat = []~.
      `,
      code: r`
        def taqdim(ism, yoş=18, şahar="Toşkent"):
            print(f"{ism}, {yoş} yoş, {şahar}")

        taqdim("Ali")
        taqdim("Vali", 21)
        taqdim(şahar="Samarqand", ism="Gulnora")

        def yigindi(*sonlar):
            print("Kelgan sonlar:", sonlar)
            return sum(sonlar)

        print(yigindi(1, 2, 3, 4))

        def profil(**malumot):
            for kalit, qiymat in malumot.items():
                print(f"{kalit}: {qiymat}")

        profil(ism="Bobur", kurs=2, guruh="ISEE-21")
      `,
      check: ["~def f(*args)~ da ~args~ qanday turdagi obyekt böladi?", ["röyxat (~list~)", "kortej (~tuple~)", "luğat (~dict~)", "töplam (~set~)"], 1, "~*args~ argumentlarni kortej sifatida yiğadi, ~**kwargs~ esa luğat sifatida."]
    },
    {
      t: "Köriniş sohasi: global va nonlocal",
      s: "LEGB qoidasi",
      b: r`
        Özgaruvçi qayerda yaratilgan bölsa, faqat öşa joyda «körinadi». Python nomni **LEGB** tartibida qidiradi:
        1. **L**ocal — funksiya içi;
        2. **E**nclosing — taşqi (örab turgan) funksiya;
        3. **G**lobal — modul darajasi;
        4. **B**uilt-in — Pythonning içki nomlari (~print~, ~len~).

        Funksiya içida global özgaruvçini **özgartiriş** uçun ~global~ kalit sözi, taşqi funksiya özgaruvçisini özgartiriş uçun ~nonlocal~ işlatiladi.

        +> ~global~ dan kam foydalaning: funksiya kerakli qiymatni parametr orqali olib, ~return~ bilan qaytargani yaxşiroq.
      `,
      code: r`
        hisob = 0          # global özgaruvçi

        def oşir():
            global hisob
            hisob += 1

        oşir(); oşir()
        print("hisob =", hisob)

        def taşqi():
            x = "taşqi"
            def içki():
                nonlocal x
                x = "özgartirildi"
            içki()
            print("x =", x)

        taşqi()

        def local_misol():
            y = 5          # faqat şu funksiya içida mavjud
            return y * 2
        print(local_misol())
      `,
      check: ["Python nomlarni qaysi tartibda qidiradi?", ["Global → Local → Built-in", "Local → Enclosing → Global → Built-in", "Built-in → Global → Local", "Enclosing → Local → Global"], 1, "LEGB: Local, Enclosing, Global, Built-in."]
    },
    {
      t: "lambda, map, filter va rekursiya",
      s: "Funksional uslub va özini çaqiradigan funksiyalar",
      b: r`
        **lambda** — bir qatorli, nomsiz funksiya: ~lambda x: x * 2~. U asosan boşqa funksiyaga argument sifatida beriladi.

        - ~map(f, ketma_ketlik)~ — har bir elementga ~f~ ni qöllaydi;
        - ~filter(f, ketma_ketlik)~ — ~f~ ~True~ qaytargan elementlarni qoldiradi;
        - ~sorted(..., key=f)~ — ~f~ natijasi böyiça saralaydi.

        Pythonda funksiya ham **obyekt**: uni özgaruvçiga beriş, boşqa funksiyaga uzatiş mumkin.

        ### Rekursiya
        **Rekursiv funksiya** — özini özi çaqiradigan funksiya. Unda albatta **asosiy holat** (töxtaş şarti) bölişi kerak, aks holda ~RecursionError~ yuz beradi.
      `,
      code: r`
        kvadrat = lambda x: x ** 2
        print(kvadrat(9))

        sonlar = [3, 8, 1, 6, 10, 5]
        print(list(map(lambda x: x * 10, sonlar)))
        print(list(filter(lambda x: x % 2 == 0, sonlar)))

        talabalar = [("Ali", 78), ("Zarina", 92), ("Bek", 85)]
        print(sorted(talabalar, key=lambda t: t[1], reverse=True))

        def faktorial(n):
            if n <= 1:            # asosiy holat
                return 1
            return n * faktorial(n - 1)

        def fib(n):
            return n if n < 2 else fib(n - 1) + fib(n - 2)

        print("5! =", faktorial(5))
        print([fib(i) for i in range(10)])
      `,
      check: ["~list(map(lambda x: x + 1, [1, 2, 3]))~ natijasi?", ["~[1, 2, 3]~", "~[2, 3, 4]~", "~[2, 4, 6]~", "~6~"], 1, "Har bir elementga 1 qöşiladi."]
    }
  ],
  quiz: [
    ["Kod nima çiqaradi?\nfor i in range(3):\n    print(i, end=\"\")", ["123", "012", "0 1 2", "0123"], 1, "~range(3)~ — 0, 1, 2; ~end=\"\"~ ularni ajratmasdan çiqaradi."],
    ["~\"Python\"[-2]~ nima qaytaradi?", ["~\"n\"~", "~\"o\"~", "~\"h\"~", "Xatolik"], 1, "-1 oxirgi (n), -2 undan oldingi (o)."],
    ["~len(\"Salom dunyo\")~ nimaga teng?", ["10", "11", "12", "2"], 1, "Böşliq ham belgi: 5 + 1 + 5 = 11."],
    ["Kod natijasini toping:\nn = 0\nfor i in range(1, 5):\n    if i == 3:\n        break\n    n += i\nprint(n)", ["3", "6", "10", "1"], 0, "i = 1 va 2 qöşiladi (n = 3), i = 3 da sikl töxtaydi."],
    ["~\"-\".join([\"a\", \"b\", \"c\"])~ natijasi?", ["~\"abc\"~", "~\"a-b-c\"~", "~\"-a-b-c\"~", "~[\"a-b-c\"]~"], 1, "~join~ elementlar orasiga ajratkiçni qöyadi."],
    ["Funksiya nima qaytaradi?\ndef f(a, b=2):\n    return a * b\nprint(f(5))", ["5", "7", "10", "Xatolik"], 2, "~b~ standart qiymati 2: 5 * 2 = 10."],
    ["~\"Salom\".replace(\"a\", \"o\")~ natijasi?", ["~\"Solom\"~", "~\"Salom\"~", "~\"Sooom\"~", "~\"Slom\"~"], 0, "Barça ~a~ harflari ~o~ ga almaşadi: Solom."],
    ["~f\"{7/2:.1f}\"~ qanday satr hosil qiladi?", ["~\"3\"~", "~\"3.5\"~", "~\"3.50\"~", "~\"4\"~"], 1, "7 / 2 = 3.5, bitta xona kasr bilan \"3.5\"."],
    ["Satr haqidagi qaysi fikr töğri?", ["Satr elementini ~s[0] = \"A\"~ bilan özgartiriş mumkin", "Satrlar özgarmas — özgartiriş uçun yangi satr yasaladi", "Satr indeksi 1 dan boşlanadi", "Satrlarni ~*~ bilan köpaytirib bölmaydi"], 1, "Satrlar immutable — ularni joyida özgartirib bölmaydi."],
    ["Rekursiv funksiyada nima albatta bölişi kerak?", ["~global~ özgaruvçi", "Asosiy holat (töxtaş şarti)", "~while~ sikli", "~lambda~ ifodasi"], 1, "Asosiy holat bölmasa, funksiya özini çeksiz çaqiradi va ~RecursionError~ böladi."]
  ]
});
