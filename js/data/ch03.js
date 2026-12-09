addChapter({
  n: 3,
  title: "Röyxatlar va kortejlar",
  desc: "Kolleksiya turlari, röyxat metodlari, saralaş, list comprehension, matritsa, nusxa oliş, stek va navbat, kortejlar.",
  lessons: [
    {
      t: "Kolleksiyalar va röyxat yaratiş",
      s: "list, indekslaş, kesiş, özgaruvçanlik",
      b: r`
        **Kolleksiya** — bir neçta qiymatni bitta özgaruvçida saqlaydigan tuzilma. Pythonda törtta asosiy kolleksiya bor:

        | Tur | Yozuvi | Tartibli | Özgaruvçan | Takror |
        |---|---|---|---|---|
        | ~list~ — röyxat | ~[1, 2, 3]~ | ha | ha | mumkin |
        | ~tuple~ — kortej | ~(1, 2, 3)~ | ha | yöq | mumkin |
        | ~set~ — töplam | ~{1, 2, 3}~ | yöq | ha | yöq |
        | ~dict~ — luğat | ~{"a": 1}~ | ha | ha | kalit — yöq |

        **Röyxat** kvadrat qavsda yoziladi va turli turdagi qiymatlarni saqlay oladi. Indekslaş va kesiş xuddi satrlardagidek işlaydi: ~r[0]~, ~r[-1]~, ~r[1:3]~.

        Satrdan farqli, röyxat **özgaruvçan** (mutable): elementni joyida almaştiriş mumkin — ~r[0] = 99~.
      `,
      code: r`
        mevalar = ["olma", "anor", "uzum", "behi"]
        aralaş = [1, "ikki", 3.0, True, None]
        boş = []

        print(mevalar[0], mevalar[-1])
        print(mevalar[1:3])
        print(len(mevalar), len(boş))

        mevalar[1] = "nok"          # elementni almaştiriş
        print(mevalar)

        print(list("KIUT"))          # satrdan röyxat
        print(list(range(1, 6)))     # range dan röyxat
      `,
      check: ["Qaysi kolleksiya **özgarmas** (immutable)?", ["~list~", "~tuple~", "~set~", "~dict~"], 1, "Kortej yaratilgandan keyin özgartirib bölmaydi."]
    },
    {
      t: "Element qöşiş va öçiriş",
      s: "append, extend, insert, remove, pop, del",
      b: r`
        | Metod | Vazifasi |
        |---|---|
        | ~append(x)~ | oxiriga bitta element qöşadi |
        | ~extend(royxat)~ | oxiriga boşqa röyxat elementlarini qöşadi |
        | ~insert(i, x)~ | ~i~ indeksga element qöyadi |
        | ~remove(x)~ | ~x~ qiymatli **birinçi** elementni öçiradi |
        | ~pop(i)~ | ~i~ indeksdagi elementni olib taşlaydi va qaytaradi (standart: oxirgisi) |
        | ~del r[i]~ | indeks yoki kesim böyiça öçiradi |
        | ~clear()~ | röyxatni böşatadi |

        !> ~append([4, 5])~ röyxat oxiriga **bitta** element — içma-iç röyxat qöşadi. Elementlarni alohida qöşiş uçun ~extend([4, 5])~ işlating.

        ~remove()~ röyxatda yöq qiymatni öçirmoqçi bölsa, ~ValueError~ beradi. Avval ~if x in r:~ bilan tekşiring.
      `,
      code: r`
        r = [10, 20, 30]
        r.append(40)
        print("append:", r)

        r.extend([50, 60])
        print("extend:", r)

        r.insert(0, 5)
        print("insert:", r)

        r.remove(30)
        print("remove:", r)

        oxirgi = r.pop()
        print("pop:", oxirgi, r)

        del r[0]
        print("del:", r)

        a = [1, 2]; a.append([3, 4]); print(a)
        b = [1, 2]; b.extend([3, 4]); print(b)
      `,
      check: ["~r = [1, 2]~, ~r.append([3])~ dan keyin ~len(r)~ neçaga teng?", ["2", "3", "4", "1"], 1, "~append~ butun röyxatni bitta element sifatida qöşadi: ~[1, 2, [3]]~."]
    },
    {
      t: "Qidiriş, sanaş va saralaş",
      s: "in, index, count, sort, sorted, reverse",
      b: r`
        - ~x in r~ — element borligini tekşiradi;
        - ~r.index(x)~ — birinçi uçragan indeksini qaytaradi;
        - ~r.count(x)~ — neça marta uçrayotganini sanaydi;
        - ~sum(r)~, ~min(r)~, ~max(r)~, ~len(r)~ — sonli röyxatlar uçun foydali funksiyalar.

        ### sort() va sorted() farqi
        ~r.sort()~ röyxatni **joyida** saralaydi va ~None~ qaytaradi. ~sorted(r)~ esa asl röyxatni özgartirmay, **yangi** saralangan röyxat qaytaradi. Ikkalasi ham ~reverse=True~ (kamayiş tartibi) va ~key=~ (saralaş mezoni) parametrlarini qabul qiladi.

        ~r.reverse()~ yoki ~r[::-1]~ tartibni teskari aylantiradi.
      `,
      code: r`
        ballar = [78, 92, 65, 88, 92, 71]

        print(92 in ballar, ballar.index(92), ballar.count(92))
        print("Örtaça:", sum(ballar) / len(ballar))

        yangi = sorted(ballar)
        print("sorted:", yangi, "| asl:", ballar)

        ballar.sort(reverse=True)
        print("sort(reverse=True):", ballar)

        ismlar = ["Zuhra", "ali", "Bekzod", "dilnoza"]
        print(sorted(ismlar))                    # katta harflar oldin
        print(sorted(ismlar, key=str.lower))     # harf registrisiz
        print(sorted(ismlar, key=len))           # uzunlik böyiça
      `,
      check: ["~r.sort()~ nima qaytaradi?", ["Saralangan yangi röyxat", "~None~", "~True~", "Röyxat uzunligi"], 1, "~sort()~ joyida saralaydi va ~None~ qaytaradi; yangi röyxat kerak bölsa ~sorted()~."]
    },
    {
      t: "Röyxat böylab sikl, enumerate va zip",
      s: "Elementlar bilan birga indeks va parallel yuriş",
      b: r`
        ~for~ sikli röyxat elementlari böylab yuradi. Indeks ham kerak bölsa ~enumerate()~ işlatiladi — u ~(indeks, element)~ juftligini beradi.

        ~zip()~ bir neçta röyxatni **parallel** yuradi: har qadamda har biridan bittadan element oladi. Röyxatlar uzunligi har xil bölsa, eng qisqasi tugaganda töxtaydi.

        !> Sikl içida röyxatdan element öçirmang — elementlar suriladi va ba'zilari ötkazib yuboriladi. Buning örniga yangi röyxat yasang (keyingi darsdagi comprehension bilan).
      `,
      code: r`
        fanlar = ["Python", "Matematika", "Fizika"]
        for i, fan in enumerate(fanlar, start=1):
            print(f"{i}. {fan}")

        ismlar = ["Anvar", "Laylo", "Temur"]
        ballar = [85, 93, 77]
        for ism, ball in zip(ismlar, ballar):
            print(f"{ism:<6} -> {ball}")

        # Har bir elementni özgartiriş: indeks orqali
        narxlar = [1000, 2500, 4000]
        for i in range(len(narxlar)):
            narxlar[i] = narxlar[i] * 2
        print(narxlar)
      `,
      check: ["~list(enumerate([\"a\", \"b\"]))~ natijasi?", ["~[\"a\", \"b\"]~", "~[(0, \"a\"), (1, \"b\")]~", "~[(1, \"a\"), (2, \"b\")]~", "~{0: \"a\", 1: \"b\"}~"], 1, "~enumerate~ standart holatda indeksni 0 dan boşlaydi."]
    },
    {
      t: "List comprehension",
      s: "Röyxatni bir qatorda yasaş",
      b: r`
        **List comprehension** — sikl yordamida yangi röyxat yasaşning qisqa şakli:

        ~[ifoda for element in ketma_ketlik if şart]~

        Masalan, ~[x * x for x in range(5)]~ — ~[0, 1, 4, 9, 16]~. ~if~ qismi ixtiyoriy va elementlarni filtrlaydi.

        Bu oddiy siklga teng:
        - böş röyxat yaratiladi;
        - har bir element uçun şart tekşiriladi;
        - ifoda natijasi ~append~ qilinadi.

        +> Comprehension qisqa va tez, lekin juda murakkab bölib ketsa, oddiy ~for~ sikli öqişga osonroq.
      `,
      code: r`
        kvadratlar = [x ** 2 for x in range(1, 8)]
        print(kvadratlar)

        juftlar = [x for x in range(20) if x % 2 == 0]
        print(juftlar)

        sozlar = ["python", "java", "go", "kotlin"]
        print([s.upper() for s in sozlar if len(s) > 2])

        # if-else ifoda qismida
        print(["juft" if x % 2 == 0 else "toq" for x in range(5)])

        # Xuddi şu narsa oddiy sikl bilan:
        natija = []
        for x in range(1, 8):
            natija.append(x ** 2)
        print(natija == kvadratlar)
      `,
      check: ["~[x for x in range(6) if x % 3 == 0]~ natijasi?", ["~[0, 3]~", "~[3, 6]~", "~[0, 3, 6]~", "~[1, 2, 4, 5]~"], 0, "0 dan 5 gaça 3 ga qoldiqsiz bölinadiganlari: 0 va 3."]
    },
    {
      t: "Matritsa, havola va nusxa",
      s: "Içma-iç röyxatlar, yuzaki va çuqur nusxa",
      b: r`
        **Içma-iç röyxat** — elementlari ham röyxat bölgan röyxat. U jadval yoki **matritsa** sifatida işlatiladi: ~m[qator][ustun]~.

        ### Havola va nusxa
        ~b = a~ yozuvi röyxatdan nusxa olmaydi — ikkala nom **bitta** röyxatga işora qiladi. ~b~ özgarsa, ~a~ ham özgaradi.

        Nusxa oliş usullari:
        - **yuzaki nusxa:** ~a.copy()~, ~a[:]~, ~list(a)~ — taşqi röyxat yangi, lekin içidagi röyxatlar umumiy;
        - **çuqur nusxa:** ~copy.deepcopy(a)~ — barça darajalar töliq nusxalanadi.
      `,
      code: r`
        m = [[1, 2, 3],
             [4, 5, 6],
             [7, 8, 9]]
        print("Markaz:", m[1][1])
        for qator in m:
            print(*qator)
        print("Transponirlangan:", [[m[j][i] for j in range(3)] for i in range(3)])

        a = [1, 2, 3]
        b = a                 # havola, nusxa emas!
        b.append(4)
        print("a =", a)

        c = a.copy()          # nusxa
        c.append(5)
        print("a =", a, "c =", c)

        import copy
        x = [[1, 2], [3, 4]]
        yuzaki = x.copy()
        cuqur = copy.deepcopy(x)
        x[0][0] = 99
        print("yuzaki:", yuzaki, "çuqur:", cuqur)
      `,
      check: ["Kod nima çiqaradi?\na = [1, 2]\nb = a\nb.append(3)\nprint(a)", ["~[1, 2]~", "~[1, 2, 3]~", "~[3]~", "Xatolik"], 1, "~b = a~ havola: ikkalasi bitta röyxat, şuning uçun ~a~ ham özgaradi."]
    },
    {
      t: "Stek va navbat",
      s: "Röyxatni LIFO va FIFO tuzilma sifatida işlatiş",
      b: r`
        **Stek** (stack) — «oxirgi kirgan birinçi çiqadi» (**LIFO**) tamoyili. Likopçalar taxlami kabi: oxirgi qöyilgani birinçi olinadi. Pythonda röyxatning ~append()~ va ~pop()~ metodlari bilan oson yasaladi.

        **Navbat** (queue) — «birinçi kirgan birinçi çiqadi» (**FIFO**). Kassadagi navbat kabi. Röyxatda ~pop(0)~ sekin işlaydi (barça elementlar suriladi), şuning uçun navbat uçun ~collections.deque~ işlatiladi.

        | Amal | Stek | Navbat (deque) |
        |---|---|---|
        | Qöşiş | ~append(x)~ | ~append(x)~ |
        | Oliş | ~pop()~ | ~popleft()~ |
      `,
      code: r`
        # Stek: brauzerdagi "orqaga" tugmasi
        tarix = []
        for sahifa in ["boş", "kurslar", "python", "test"]:
            tarix.append(sahifa)
        print("Hozir:", tarix[-1])
        print("Orqaga:", tarix.pop(), "->", tarix[-1])

        # Navbat: deque bilan
        from collections import deque
        navbat = deque(["Ali", "Vali", "Gani"])
        navbat.append("Sobir")
        print("Xizmat körsatildi:", navbat.popleft())
        print("Navbatda:", list(navbat))
      `,
      check: ["Stek qaysi tamoyil asosida işlaydi?", ["FIFO — birinçi kirgan birinçi çiqadi", "LIFO — oxirgi kirgan birinçi çiqadi", "Tasodifiy tartib", "Saralangan tartib"], 1, "Stekda oxirgi qöşilgan element birinçi olinadi."]
    },
    {
      t: "Kortejlar",
      s: "tuple, oçib oliş, namedtuple",
      b: r`
        **Kortej** (~tuple~) — özgarmas, tartiblangan kolleksiya. Odatda oddiy qavsda yoziladi: ~(1, 2, 3)~. Bitta elementli kortejda vergul şart: ~(5,)~ — aks holda bu oddiy son.

        Kortej qaçon kerak?
        - özgarmasligi kerak bölgan ma'lumotlar uçun (koordinata, sana, RGB rang);
        - funksiyadan bir neçta qiymat qaytariş uçun;
        - luğat kaliti sifatida (röyxat kalit böla olmaydi).

        **Oçib oliş** (unpacking): ~x, y = (3, 4)~. Yulduzça bilan qolganini yiğiş mumkin: ~birinci, *qolgan = (1, 2, 3, 4)~.

        ~collections.namedtuple~ — elementlariga nom bilan murojaat qilinadigan kortej: ~nuqta.x~.
      `,
      code: r`
        nuqta = (3, 7)
        rang = (255, 128, 0)
        bitta = (5,)
        print(type(bitta), len(rang))

        x, y = nuqta
        print("x =", x, "y =", y)

        birinci, *qolgan = (10, 20, 30, 40)
        print(birinci, qolgan)

        def statistika(sonlar):
            return min(sonlar), max(sonlar), sum(sonlar) / len(sonlar)
        kiçik, katta, ortaça = statistika([4, 8, 15, 16, 23])
        print(kiçik, katta, ortaça)

        from collections import namedtuple
        Talaba = namedtuple("Talaba", ["ism", "kurs", "ball"])
        t = Talaba("Nodira", 2, 91)
        print(t.ism, t.ball, t)

        talabalar = [("Ali", 85), ("Sevara", 97), ("Jamol", 74)]
        print(sorted(talabalar, key=lambda p: p[1], reverse=True))
      `,
      check: ["Bitta elementli kortej qanday yoziladi?", ["~(5)~", "~(5,)~", "~[5]~", "~tuple 5~"], 1, "~(5)~ — bu şunçaki son, kortej uçun vergul kerak: ~(5,)~."]
    }
  ],
  quiz: [
    ["~r = [3, 1, 2]~; ~r.sort()~; ~print(r)~ nima çiqaradi?", ["~[3, 1, 2]~", "~[1, 2, 3]~", "~None~", "~[3, 2, 1]~"], 1, "~sort()~ röyxatni joyida ösiş tartibida saralaydi."],
    ["~print(sorted([3, 1, 2], reverse=True))~ natijasi?", ["~[1, 2, 3]~", "~[3, 2, 1]~", "~[2, 1, 3]~", "~None~"], 1, "~reverse=True~ — kamayiş tartibi."],
    ["Kod nima çiqaradi?\nr = [1, 2, 3, 4, 5]\nprint(r[1:4])", ["~[1, 2, 3]~", "~[2, 3, 4]~", "~[2, 3, 4, 5]~", "~[1, 2, 3, 4]~"], 1, "1-indeksdan 4 gaça (kirmaydi): 2, 3, 4."],
    ["~[1, 2] + [3]~ ifodasining natijasi?", ["~[1, 2, 3]~", "~[4, 2]~", "~[[1, 2], 3]~", "Xatolik"], 0, "~+~ röyxatlarni birlaştiradi."],
    ["~r.pop()~ nima qiladi?", ["Birinçi elementni öçiradi", "Oxirgi elementni olib taşlaydi va qaytaradi", "Röyxatni böşatadi", "Elementni qöşadi"], 1, "Argumentsiz ~pop()~ oxirgi elementni qaytaradi va öçiradi."],
    ["~len([[1, 2], [3, 4, 5]])~ nimaga teng?", ["2", "5", "3", "4"], 0, "Taşqi röyxatda ikkita element bor (ikkita içki röyxat)."],
    ["Kod nima çiqaradi?\nt = (1, 2, 3)\nt[0] = 10", ["~(10, 2, 3)~", "~TypeError~ xatosi", "~(1, 2, 3)~", "~[10, 2, 3]~"], 1, "Kortej özgarmas — elementini almaştirib bölmaydi."],
    ["~[x * 2 for x in [1, 2, 3]]~ natijasi?", ["~[1, 2, 3, 1, 2, 3]~", "~[2, 4, 6]~", "~[1, 4, 9]~", "~12~"], 1, "Har bir element 2 ga köpaytiriladi."],
    ["Navbat (FIFO) uçun qaysi tuzilma eng mos?", ["~list~ va ~pop(0)~", "~collections.deque~", "~tuple~", "~str~"], 1, "~deque.popleft()~ boşidan tez oladi, ~list.pop(0)~ esa sekin."],
    ["~a, *b = [1, 2, 3, 4]~ dan keyin ~b~ nimaga teng?", ["~4~", "~[2, 3, 4]~", "~(2, 3, 4)~", "~[1, 2, 3]~"], 1, "Yulduzçali özgaruvçi qolgan elementlarni röyxat qilib yiğadi."]
  ]
});
