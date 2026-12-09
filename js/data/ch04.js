addChapter({
  n: 4,
  title: "Töplamlar va luğatlar",
  desc: "set va dict: yaratiş, metodlar, töplam amallari, luğat böylab sikl, comprehension, Counter, defaultdict va kolleksiya tanlaş.",
  lessons: [
    {
      t: "Töplam yaratiş va metodlari",
      s: "set — takrorsiz elementlar töplami",
      b: r`
        **Töplam** (~set~) — **takrorlanmaydigan** elementlardan iborat, **tartibsiz** kolleksiya. Jingalak qavsda yoziladi: ~{1, 2, 3}~.

        - Takroriy qiymatlar avtomatik olib taşlanadi;
        - Indeks yöq: ~s[0]~ xato beradi;
        - Böş töplam faqat ~set()~ bilan yaratiladi — ~{}~ bu böş **luğat**.

        | Metod | Vazifasi |
        |---|---|
        | ~add(x)~ | element qöşiş |
        | ~remove(x)~ | öçiriş (yöq bölsa — ~KeyError~) |
        | ~discard(x)~ | öçiriş (yöq bölsa ham xato bermaydi) |
        | ~pop()~ | ixtiyoriy elementni olib taşlaş |
        | ~clear()~ | böşatiş |
      `,
      code: r`
        ranglar = {"qizil", "yaşil", "kök", "qizil"}
        print(ranglar, len(ranglar))     # takror olib taşlandi

        sonlar = [1, 2, 2, 3, 3, 3, 4]
        print("Takrorsiz:", set(sonlar))

        ranglar.add("sariq")
        ranglar.discard("binafşa")       # yöq, lekin xato yöq
        ranglar.remove("kök")
        print(ranglar)

        print("yaşil" in ranglar)
        print(type({}), type(set()))
      `,
      check: ["~len({1, 2, 2, 3, 3})~ nimaga teng?", ["5", "3", "2", "Xatolik"], 1, "Töplamda takrorlar bölmaydi: {1, 2, 3}."]
    },
    {
      t: "Töplamlar ustida amallar",
      s: "Birlaşma, kesişma, ayirma, frozenset, set comprehension",
      b: r`
        Töplamlar matematikadagi töplamlar kabi işlaydi:

        | Amal | Operator | Metod | Ma'nosi |
        |---|---|---|---|
        | Birlaşma | ~a \| b~ | ~a.union(b)~ | ikkalasidagi barça elementlar |
        | Kesişma | ~a & b~ | ~a.intersection(b)~ | umumiy elementlar |
        | Ayirma | ~a - b~ | ~a.difference(b)~ | ~a~ da bor, ~b~ da yöq |
        | Simmetrik ayirma | ~a ^ b~ | ~a.symmetric_difference(b)~ | faqat bittasida bor |

        ~in~ operatori töplamda **juda tez** işlaydi — elementlar soni millionta bölsa ham. Şuning uçun «bormi-yöqmi» tekşiruvlari uçun töplam eng yaxşi tanlov.

        ~frozenset~ — özgarmas töplam (luğat kaliti böla oladi). **Set comprehension:** ~{x % 3 for x in range(10)}~.
      `,
      code: r`
        python = {"Ali", "Vali", "Laylo", "Bek"}
        java = {"Laylo", "Bek", "Sardor"}

        print("Ikkalasi ham:", python & java)
        print("Hammasi:", python | java)
        print("Faqat Python:", python - java)
        print("Faqat bittasi:", python ^ java)

        print({"Ali", "Bek"} <= python)       # qism töplammi?

        qoldiqlar = {x % 3 for x in range(10)}
        print(qoldiqlar)

        muzlatilgan = frozenset([1, 2, 3])
        print(muzlatilgan)
      `,
      check: ["~{1, 2, 3} & {2, 3, 4}~ natijasi?", ["~{1, 2, 3, 4}~", "~{2, 3}~", "~{1, 4}~", "~{1}~"], 1, "~&~ — kesişma: ikkala töplamda ham bor elementlar."]
    },
    {
      t: "Luğat yaratiş va murojaat",
      s: "dict, kalit va qiymat, get()",
      b: r`
        **Luğat** (~dict~) — **kalit: qiymat** juftliklaridan iborat kolleksiya. Real luğat kabi: söz (kalit) böyiça ma'nosini (qiymat) topamiz.

        - Kalit takrorlanmaydi va **özgarmas** bölişi kerak (satr, son, kortej);
        - Qiymat istalgan turda böla oladi;
        - Python 3.7 dan boşlab qöşiliş tartibi saqlanadi.

        Qiymatga kalit orqali murojaat qilinadi: ~d["ism"]~. Agar bunday kalit bölmasa, ~KeyError~ xatosi çiqadi. Xavfsiz usul — ~d.get("kalit", standart)~: kalit yöq bölsa, xato örniga standart qiymat qaytadi.
      `,
      code: r`
        talaba = {
            "ism": "Madina",
            "yoş": 20,
            "kurs": 2,
            "fanlar": ["Python", "Fizika"],
        }
        print(talaba["ism"])
        print(talaba.get("guruh"))              # None
        print(talaba.get("guruh", "nomalum"))   # standart qiymat

        # Boşqa yaratiş usullari
        d1 = dict(şahar="Toşkent", aholi=3_000_000)
        d2 = dict([("a", 1), ("b", 2)])
        d3 = dict(zip(["x", "y"], [10, 20]))
        print(d1, d2, d3)

        print("yoş" in talaba)       # kalitlar içida qidiradi
      `,
      check: ["~d = {\"a\": 1}~. ~d.get(\"b\", 0)~ nima qaytaradi?", ["~KeyError~", "~None~", "~0~", "~1~"], 2, "Kalit yöq, şuning uçun standart qiymat 0 qaytadi."]
    },
    {
      t: "Luğatni özgartiriş va metodlari",
      s: "Qöşiş, yangilaş, öçiriş, keys, values, items",
      b: r`
        - ~d["kalit"] = qiymat~ — yangi juftlik qöşadi yoki mavjudini yangilaydi;
        - ~d.update(boşqa)~ — bir neçta juftlikni birdan qöşadi;
        - ~d.pop("kalit")~ — öçiradi va qiymatni qaytaradi;
        - ~del d["kalit"]~ — öçiradi;
        - ~d.setdefault(k, v)~ — kalit yöq bölsa qöşadi.

        ### Luğat böylab sikl
        | Usul | Nima beradi |
        |---|---|
        | ~for k in d:~ | kalitlar |
        | ~d.keys()~ | kalitlar |
        | ~d.values()~ | qiymatlar |
        | ~d.items()~ | ~(kalit, qiymat)~ juftliklari |

        Ikki luğatni birlaştiriş: ~{**a, **b}~ yoki Python 3.9+ da ~a | b~.
      `,
      code: r`
        narxlar = {"non": 4000, "sut": 12000}
        narxlar["tuxum"] = 18000          # qöşiş
        narxlar["non"] = 4500             # yangilaş
        narxlar.update({"çoy": 25000, "sut": 13000})
        öçirildi = narxlar.pop("tuxum")
        print(narxlar, "| öçirildi:", öçirildi)

        for mahsulot, narx in narxlar.items():
            print(f"{mahsulot:<6} {narx:>7,} söm")

        print(list(narxlar.keys()))
        print(sum(narxlar.values()))

        a = {"x": 1, "y": 2}
        b = {"y": 20, "z": 30}
        print(a | b)
      `,
      check: ["Luğatning ~(kalit, qiymat)~ juftliklarini qaysi metod beradi?", ["~keys()~", "~values()~", "~items()~", "~pairs()~"], 2, "~items()~ juftliklar ketma-ketligini qaytaradi."]
    },
    {
      t: "Dict comprehension, saralaş va içma-iç luğatlar",
      s: "Luğatni qisqa yasaş va murakkab tuzilmalar",
      b: r`
        **Dict comprehension:** ~{kalit: qiymat for ... in ...}~. Masalan, ~{x: x**2 for x in range(5)}~.

        Luğatni qiymat böyiça saralaş uçun ~sorted(d.items(), key=lambda p: p[1])~ işlatiladi. Natija — juftliklar röyxati; uni yana ~dict()~ ga aylantiriş mumkin.

        **Içma-iç luğat** — qiymati ham luğat bölgan luğat. Real ma'lumotlarda (JSON, API javoblari) juda köp uçraydi: ~guruh["Ali"]["ball"]~.

        > Kalit faqat **özgarmas** (hashable) obyekt böla oladi: ~int~, ~str~, ~tuple~. Röyxat kalit böla olmaydi.
      `,
      code: r`
        kvadrat = {x: x ** 2 for x in range(1, 6)}
        print(kvadrat)

        matn = "olma anor olma uzum anor olma"
        sanoq = {}
        for soz in matn.split():
            sanoq[soz] = sanoq.get(soz, 0) + 1
        print(sanoq)

        tartiblangan = dict(sorted(sanoq.items(), key=lambda p: p[1], reverse=True))
        print(tartiblangan)

        guruh = {
            "Ali": {"ball": 85, "fanlar": ["Python", "Fizika"]},
            "Zebo": {"ball": 94, "fanlar": ["Python"]},
        }
        print(guruh["Zebo"]["ball"])
        for ism, info in guruh.items():
            print(ism, "->", ", ".join(info["fanlar"]))
      `,
      check: ["~{x: x * 2 for x in range(3)}~ natijasi?", ["~{0: 0, 1: 2, 2: 4}~", "~[0, 2, 4]~", "~{0, 2, 4}~", "~{1: 2, 2: 4, 3: 6}~"], 0, "Har bir x kalit, x * 2 esa qiymat böladi."]
    },
    {
      t: "Counter, defaultdict va deque",
      s: "collections modulining foydali tuzilmalari",
      b: r`
        ~collections~ moduli tayyor, qulay kolleksiyalarni beradi:

        - **Counter** — elementlarni sanaydi. ~most_common(n)~ eng köp uçraganlarni qaytaradi.
        - **defaultdict** — yöq kalitga murojaat qilinganda avtomatik standart qiymat yaratadi: ~defaultdict(list)~, ~defaultdict(int)~.
        - **deque** — ikki tomonlama navbat: ikkala uçidan ham tez qöşiş va oliş.

        Bu tuzilmalar oddiy luğat va röyxat bilan yoziladigan kodni ança qisqartiradi.
      `,
      code: r`
        from collections import Counter, defaultdict, deque

        baholar = ["A", "B", "A", "C", "B", "A", "D"]
        c = Counter(baholar)
        print(c)
        print("Eng köp:", c.most_common(2))
        print(Counter("mississippi"))

        guruhlar = defaultdict(list)
        talabalar = [("Ali", "ISEE-21"), ("Vali", "ISEE-22"), ("Gul", "ISEE-21")]
        for ism, guruh in talabalar:
            guruhlar[guruh].append(ism)      # kalit yöq bölsa ham xato yöq
        print(dict(guruhlar))

        d = deque([2, 3])
        d.appendleft(1); d.append(4)
        print(d, d.popleft(), d.pop())
      `,
      check: ["~Counter(\"aab\")~ natijasi qanday?", ["~{\"a\": 1, \"b\": 1}~", "~Counter({\"a\": 2, \"b\": 1})~", "~[\"a\", \"a\", \"b\"]~", "~3~"], 1, "Counter har bir belgi neça marta uçraganini sanaydi."]
    },
    {
      t: "Qaysi kolleksiyani tanlaş kerak?",
      s: "Tezlik va qöllaniliş böyiça soliştiriş",
      b: r`
        | Vazifa | Eng mos tuzilma |
        |---|---|
        | Tartibli, özgaradigan ma'lumotlar | ~list~ |
        | Özgarmas yozuv (koordinata, sana) | ~tuple~ |
        | Takrorlarni olib taşlaş, tez «bormi?» | ~set~ |
        | Nom (kalit) böyiça qidiriş | ~dict~ |
        | Sanaş | ~Counter~ |
        | Ikki uçli navbat | ~deque~ |

        ### Amallar tezligi
        Röyxatda ~x in r~ har bir elementni birma-bir tekşiradi (**O(n)**). Töplam va luğatda esa xeş-jadval işlatiladi, qidiriş deyarli bir zumda (**O(1)**) böladi. Million elementli ma'lumotda bu farq juda sezilarli.
      `,
      code: r`
        import time

        n = 200_000
        royxat = list(range(n))
        toplam = set(royxat)

        t = time.perf_counter()
        for _ in range(200):
            (n - 1) in royxat
        print(f"list:  {time.perf_counter() - t:.4f} s")

        t = time.perf_counter()
        for _ in range(200):
            (n - 1) in toplam
        print(f"set:   {time.perf_counter() - t:.6f} s")

        # Talabalar jurnali — luğat va röyxat birga
        jurnal = {"Ali": [85, 90], "Zebo": [95, 88, 92]}
        jurnal.setdefault("Bek", []).append(78)
        for ism, ballar in jurnal.items():
            print(f"{ism}: örtaça {sum(ballar) / len(ballar):.1f}")
      `,
      check: ["Element «bor yoki yöq»ligini eng tez qaysi tuzilma tekşiradi?", ["~list~", "~tuple~", "~set~", "~str~"], 2, "Töplam xeş-jadvalga asoslangan, qidiriş O(1)."]
    }
  ],
  quiz: [
    ["~{1, 2, 3} | {3, 4}~ natijasi?", ["~{3}~", "~{1, 2, 3, 4}~", "~{1, 2, 4}~", "~{1, 2}~"], 1, "~|~ — birlaşma."],
    ["~{1, 2, 3} - {2}~ natijasi?", ["~{1, 3}~", "~{2}~", "~{1, 2, 3}~", "Xatolik"], 0, "Ayirma: birinçi töplamdan ikkinçisidagilar olib taşlanadi."],
    ["Böş töplam qanday yaratiladi?", ["~{}~", "~set()~", "~[]~", "~()~"], 1, "~{}~ böş luğat yaratadi."],
    ["Kod nima çiqaradi?\nd = {\"a\": 1, \"b\": 2}\nd[\"a\"] = 5\nprint(d)", ["~{\"a\": 1, \"b\": 2}~", "~{\"a\": 5, \"b\": 2}~", "~{\"a\": 1, \"b\": 2, \"a\": 5}~", "Xatolik"], 1, "Mavjud kalitga yangi qiymat berilsa, u yangilanadi."],
    ["~d = {\"x\": 1}~; ~d[\"y\"]~ nima beradi?", ["~None~", "~0~", "~KeyError~", "~\"y\"~"], 2, "Yöq kalitga ~[]~ bilan murojaat ~KeyError~ beradi."],
    ["~len({\"a\": 1, \"b\": 2, \"c\": 3})~ nimaga teng?", ["3", "6", "2", "1"], 0, "Luğat uzunligi — juftliklar soni."],
    ["Quyidagilardan qaysi biri luğat kaliti **böla olmaydi**?", ["~\"ism\"~", "~42~", "~(1, 2)~", "~[1, 2]~"], 3, "Röyxat özgaruvçan, şuning uçun kalit böla olmaydi."],
    ["~Counter([\"a\", \"b\", \"a\"]).most_common(1)~ natijasi?", ["~[(\"a\", 2)]~", "~[(\"b\", 1)]~", "~\"a\"~", "~2~"], 0, "Eng köp uçragani — \"a\", 2 marta."],
    ["~defaultdict(int)~ da yöq kalitga murojaat qilinsa nima böladi?", ["~KeyError~", "Kalit 0 qiymat bilan yaratiladi", "~None~ qaytadi", "Dastur töxtaydi"], 1, "~int()~ 0 qaytaradi — bu standart qiymat böladi."],
    ["Kod nima çiqaradi?\nd = {\"a\": 1, \"b\": 2}\nfor k in d:\n    print(k, end=\"\")", ["12", "ab", "a1b2", "('a', 1)('b', 2)"], 1, "Luğat böylab sikl kalitlarni beradi."]
  ]
});
