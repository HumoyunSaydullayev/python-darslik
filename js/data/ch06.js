addChapter({
  n: 6,
  title: "OOP: meros va polimorfizm",
  desc: "Meros, super(), metodni qayta yoziş, köplik meros va MRO, mixin, polimorfizm, abstrakt sinflar, maxsus metodlar, kompozitsiya va dataclass.",
  lessons: [
    {
      t: "Meros asoslari",
      s: "Takrorlanuvçi koddan qutuliş",
      b: r`
        Tasavvur qiling: ~Talaba~ va ~Öqituvçi~ sinflarida ~ism~, ~yoş~ atributlari va ~taniştir()~ metodi bir xil. Bir xil kodni ikki marta yoziş — xato manbai.

        **Meros** (inheritance) — yangi sinf mavjud sinfning barça atribut va metodlarini «meros» qilib olişi. Mavjud sinf **ota sinf** (base, parent), yangisi **voris sinf** (child, subclass) deyiladi.

        Sintaksis: ~class Voris(Ota):~. Voris sinf ota sinfning hamma narsasini oladi va unga öz atribut-metodlarini qöşadi.

        ~isinstance(obj, Ota)~ voris obyekti uçun ham ~True~ qaytaradi, ~issubclass(Voris, Ota)~ esa sinflar orasidagi munosabatni tekşiradi.
      `,
      code: r`
        class Odam:
            def __init__(self, ism, yoş):
                self.ism = ism
                self.yoş = yoş

            def taniştir(self):
                return f"Men {self.ism}, {self.yoş} yoşdaman"

        class Talaba(Odam):          # Odam dan meros
            pass

        class Öqituvçi(Odam):
            def dars_ber(self, fan):
                return f"{self.ism} {fan} fanidan dars bermoqda"

        t = Talaba("Ali", 19)
        o = Öqituvçi("Karimov", 45)
        print(t.taniştir())
        print(o.taniştir())
        print(o.dars_ber("Python"))
        print(isinstance(t, Odam), issubclass(Öqituvçi, Odam))
      `,
      check: ["~class B(A):~ yozuvi nimani bildiradi?", ["A sinfi B dan meros oladi", "B sinfi A dan meros oladi", "A va B bir xil sinf", "B — A ning obyekti"], 1, "Qavs içidagi sinf — ota sinf, B esa voris."]
    },
    {
      t: "super() va metodni qayta yoziş",
      s: "Ota sinfga murojaat va overriding",
      b: r`
        Voris sinf ota sinf metodini **qayta yozişi** (override) mumkin — bir xil nomli metod e'lon qilinsa, voris versiyasi işlaydi.

        ~super()~ — ota sinfga murojaat. U eng köp ~__init__~ da işlatiladi: ota sinf atributlarini yaratib, keyin voris özining yangi atributlarini qöşadi.

        !> Voris sinf ~__init__~ yozib, ~super().__init__(...)~ ni çaqirmasa, ota sinf atributlari yaratilmaydi va keyin ~AttributeError~ çiqadi.

        Qayta yozilgan metod içida ham ~super().metod()~ bilan ota versiyasini çaqirib, natijani **kengaytiriş** mumkin.
      `,
      code: r`
        class Odam:
            def __init__(self, ism):
                self.ism = ism

            def taniştir(self):
                return f"Men {self.ism}"

        class Talaba(Odam):
            def __init__(self, ism, kurs):
                super().__init__(ism)        # ota konstruktori
                self.kurs = kurs              # yangi atribut

            def taniştir(self):              # qayta yozildi va kengaytirildi
                asos = super().taniştir()
                return f"{asos}, {self.kurs}-kurs talabasiman"

        t = Talaba("Madina", 2)
        print(t.taniştir())
        print(t.ism, t.kurs)
      `,
      check: ["Voris sinfning ~__init__~ içida ota konstruktorini çaqiriş usuli?", ["~parent.__init__()~", "~super().__init__(...)~", "~self.__init__()~", "~base()~"], 1, "~super()~ ota sinfga murojaat qiladi."]
    },
    {
      t: "Köp bosqiçli va köplik meros, MRO",
      s: "Meros zanjiri va bir neçta ota sinf",
      b: r`
        - **Köp bosqiçli meros:** ~A → B → C~ — C sinfi B dan, B esa A dan meros oladi. C ikkalasining imkoniyatlariga ega.
        - **Köplik meros:** ~class C(A, B):~ — bir sinf bir vaqtda bir neçta ota sinfdan meros oladi.

        Pythonda barça sinflar oxir-oqibat **object** sinfidan meros oladi — ~__str__~, ~__init__~ kabi standart metodlar şundan keladi.

        ### MRO — metodlarni qidiriş tartibi
        Köplik merosda bir xil nomli metod bir neçta ota sinfda bölsa, Python **MRO** (Method Resolution Order) böyiça qidiradi: avval sinfning özi, keyin ota sinflar çapdan öngga. Tartibni ~Sinf.__mro__~ yoki ~Sinf.mro()~ körsatadi.
      `,
      code: r`
        class Jonzot:
            def nafas(self):
                return "nafas oladi"

        class Hayvon(Jonzot):
            def harakat(self):
                return "yuradi"

        class It(Hayvon):              # köp bosqiçli: Jonzot -> Hayvon -> It
            def ovoz(self):
                return "Vov!"

        it = It()
        print(it.nafas(), "|", it.harakat(), "|", it.ovoz())

        class Uçuvçi:
            def harakat(self):
                return "uçadi"

        class Suzuvçi:
            def harakat(self):
                return "suzadi"

        class Ördak(Uçuvçi, Suzuvçi):   # köplik meros
            pass

        print(Ördak().harakat())           # MRO: birinçi Uçuvçi
        print([k.__name__ for k in Ördak.__mro__])
      `,
      check: ["~class C(A, B)~ da A va B ning ikkalasida ~f()~ bor. ~C().f()~ qaysi birini çaqiradi?", ["B ning ~f()~", "A ning ~f()~", "Xatolik beradi", "Ikkalasini ham"], 1, "MRO böyiça çapdagi ota sinf (A) birinçi tekşiriladi."]
    },
    {
      t: "Mixin sinflar",
      s: "Kiçik, qayta işlatiladigan imkoniyatlar",
      b: r`
        **Mixin** — mustaqil işlatilmaydigan, boşqa sinflarga bitta aniq imkoniyat qöşiş uçun yozilgan kiçik sinf. Masalan, ~JsonMixin~ istalgan sinfga «JSON ga aylantiriş» metodini qöşadi.

        Mixinlar köplik meros orqali qöşiladi va odatda asosiy ota sinfdan **oldin** yoziladi: ~class Talaba(JsonMixin, LogMixin, Odam):~.

        +> Mixin nomi odatda ~...Mixin~ bilan tugaydi va unda ~__init__~ bölmaydi — u faqat metodlar beradi.
      `,
      code: r`
        import json

        class JsonMixin:
            def to_json(self):
                return json.dumps(self.__dict__, ensure_ascii=False)

        class TaqqoslaşMixin:
            def tengmi(self, boşqa):
                return self.__dict__ == boşqa.__dict__

        class Mahsulot(JsonMixin, TaqqoslaşMixin):
            def __init__(self, nomi, narx):
                self.nomi = nomi
                self.narx = narx

        a = Mahsulot("Daftar", 8000)
        b = Mahsulot("Daftar", 8000)
        print(a.to_json())
        print(a.tengmi(b))
      `,
      check: ["Mixin sinfning asosiy vazifasi nima?", ["Obyektlarni öçiriş", "Boşqa sinflarga bitta aniq imkoniyat qöşiş", "Dasturni tezlaştiriş", "Ota sinf örnini egallaş"], 1, "Mixin — qayta işlatiladigan kiçik imkoniyatlar töplami."]
    },
    {
      t: "Polimorfizm va duck typing",
      s: "Bir xil interfeys — turliça xatti-harakat",
      b: r`
        **Polimorfizm** («köp şakllilik») — turli sinflardagi bir xil nomli metodlar öz sinfiga mos ravişda işlaşi. Bu bizga turli obyektlarni bir xil usulda boşqariş imkonini beradi.

        Pythonda polimorfizm hamma joyda: ~len()~ satr, röyxat va luğat uçun işlaydi; ~+~ sonlarni qöşadi, satrlarni esa birlaştiradi.

        ### Duck typing
        «Agar u ördakdek yursa va ördakdek ğaqillasa — demak, u ördak». Python obyektning **turini emas**, kerakli **metodi borligini** tekşiradi. Funksiya ~.ovoz()~ metodi bor istalgan obyekt bilan işlay oladi — umumiy ota sinf şart emas.
      `,
      code: r`
        class It:
            def ovoz(self): return "Vov-vov"

        class Muşuk:
            def ovoz(self): return "Miyov"

        class Robot:                       # hayvon emas, lekin ovoz() bor
            def ovoz(self): return "Bip-bip"

        def gapir(obyekt):                 # duck typing
            print(type(obyekt).__name__, "->", obyekt.ovoz())

        for x in [It(), Muşuk(), Robot()]:
            gapir(x)

        # Pythondagi içki polimorfizm
        print(len("salom"), len([1, 2, 3]), len({"a": 1}))
        print(2 + 3, "2" + "3", [2] + [3])
      `,
      check: ["«Duck typing» ning ma'nosi qaysi?", ["Obyekt turi qat'iy tekşiriladi", "Obyektda kerakli metod bölsa, turi muhim emas", "Faqat ördak sinflari uçun", "Meros majburiy"], 1, "Python obyekt nima qila olişiga qaraydi, kimligiga emas."]
    },
    {
      t: "Abstrakt sinflar",
      s: "abc moduli va @abstractmethod",
      b: r`
        **Abstrakt sinf** — obyekti yaratilmaydigan, faqat boşqa sinflar uçun **majburiy qoida** belgilaydigan sinf. Masalan, ~Shakl~ ning yuzini hisoblab bölmaydi, lekin har bir aniq şakl (~Doira~, ~Kvadrat~) ~yuza()~ metodiga ega bölişi şart.

        Pythonda ~abc~ moduli işlatiladi:
        - sinf ~ABC~ dan meros oladi;
        - majburiy metodlar ~@abstractmethod~ bilan belgilanadi.

        Qoidalar:
        - abstrakt sinfdan obyekt yaratib bölmaydi (~TypeError~);
        - voris sinf **barça** abstrakt metodlarni yozmagunça, undan ham obyekt yaratilmaydi.
      `,
      code: r`
        from abc import ABC, abstractmethod
        import math

        class Shakl(ABC):
            @abstractmethod
            def yuza(self):
                pass

            def tavsif(self):                 # oddiy metod ham bölişi mumkin
                return f"{type(self).__name__}: yuzasi {self.yuza():.2f}"

        class Doira(Shakl):
            def __init__(self, r): self.r = r
            def yuza(self): return math.pi * self.r ** 2

        class Törtburçak(Shakl):
            def __init__(self, a, b): self.a, self.b = a, b
            def yuza(self): return self.a * self.b

        for s in [Doira(2), Törtburçak(3, 4)]:
            print(s.tavsif())

        try:
            Shakl()
        except TypeError as e:
            print("Xato:", e)
      `,
      check: ["Abstrakt sinfdan obyekt yaratilsa nima böladi?", ["Obyekt yaratiladi", "~TypeError~", "~None~ qaytadi", "Ogohlantiriş çiqadi, lekin işlaydi"], 1, "Abstrakt metodlari bor sinfdan obyekt yaratib bölmaydi."]
    },
    {
      t: "Maxsus metodlar",
      s: "Operatorlarni qayta yuklaş (__add__, __eq__, __len__ ...)",
      b: r`
        **Maxsus metodlar** (dunder — ikki pastki çiziqli) sinflarga Pythonning içki imkoniyatlarini beradi: operatorlar, taqqoslaş, ~len()~, indekslaş va h.k.

        | Metod | Qaçon işlaydi |
        |---|---|
        | ~__add__~, ~__sub__~, ~__mul__~ | ~a + b~, ~a - b~, ~a * b~ |
        | ~__eq__~, ~__lt__~, ~__le__~ | ~a == b~, ~a < b~, ~a <= b~ |
        | ~__len__~ | ~len(a)~ |
        | ~__getitem__~ | ~a[i]~ |
        | ~__contains__~ | ~x in a~ |
        | ~__iter__~ | ~for x in a~ |

        ~__lt__~ yozilgan sinf obyektlarini ~sorted()~ bilan saralaş mumkin böladi.
      `,
      code: r`
        class Vektor:
            def __init__(self, x, y):
                self.x, self.y = x, y
            def __add__(self, b):
                return Vektor(self.x + b.x, self.y + b.y)
            def __mul__(self, k):
                return Vektor(self.x * k, self.y * k)
            def __eq__(self, b):
                return (self.x, self.y) == (b.x, b.y)
            def __repr__(self):
                return f"Vektor({self.x}, {self.y})"

        a, b = Vektor(1, 2), Vektor(3, 4)
        print(a + b, a * 3, a == Vektor(1, 2))

        class Guruh:
            def __init__(self, nomi, talabalar):
                self.nomi = nomi
                self.talabalar = talabalar
            def __len__(self): return len(self.talabalar)
            def __getitem__(self, i): return self.talabalar[i]
            def __contains__(self, ism): return ism in self.talabalar

        g = Guruh("ISEE-21", ["Ali", "Zebo", "Bek"])
        print(len(g), g[0], "Zebo" in g)
        for t in g:
            print("-", t)
      `,
      check: ["~a + b~ ifodasi işlaşi uçun sinfda qaysi metod bölişi kerak?", ["~__plus__~", "~__add__~", "~__sum__~", "~add()~"], 1, "~+~ operatori ~__add__~ metodini çaqiradi."]
    },
    {
      t: "Kompozitsiya va @dataclass",
      s: "«bor» munosabati va qisqa sinflar",
      b: r`
        Meros **«…dir»** munosabatini bildiradi: «Talaba — odam*dir*». **Kompozitsiya** esa **«…ga ega»** munosabati: «Maşina dvigatel*ga ega*». Kompozitsiyada bir obyekt boşqa obyektni atribut sifatida saqlaydi.

        +> Umumiy qoida: «kompozitsiyani merosdan afzal köring». Meros qattiq boğlaydi, kompozitsiya esa qismlarni oson almaştiriş imkonini beradi.

        ### @dataclass
        Ma'lumot saqlaydigan sinflar uçun ~dataclasses~ moduli ~__init__~, ~__repr__~ va ~__eq__~ ni **avtomatik** yaratadi. ~@dataclass(order=True)~ saralaşni, ~frozen=True~ esa özgarmaslikni qöşadi.
      `,
      code: r`
        from dataclasses import dataclass, field

        class Dvigatel:
            def __init__(self, quvvat):
                self.quvvat = quvvat
            def işga_tuşir(self):
                return f"{self.quvvat} ot kuçli dvigatel işladi"

        class Maşina:                          # kompozitsiya: dvigatelga EGA
            def __init__(self, marka, quvvat):
                self.marka = marka
                self.dvigatel = Dvigatel(quvvat)
            def yur(self):
                return f"{self.marka}: {self.dvigatel.işga_tuşir()}"

        print(Maşina("Malibu", 250).yur())

        @dataclass(order=True)
        class Xodim:
            maoş: int
            ism: str
            lavozim: str = "muhandis"
            konikmalar: list = field(default_factory=list)

        x1 = Xodim(9_000_000, "Ali")
        x2 = Xodim(12_000_000, "Laylo", "boşliq")
        print(x1)
        print(x1 == Xodim(9_000_000, "Ali"))
        print([x.ism for x in sorted([x2, x1])])
      `,
      check: ["«Kompyuter protsessorga ega» munosabati uçun qaysi usul mos?", ["Meros", "Kompozitsiya", "Polimorfizm", "Abstrakt sinf"], 1, "«…ga ega» — kompozitsiya: kompyuter protsessor obyektini atribut sifatida saqlaydi."]
    }
  ],
  quiz: [
    ["Pythonda barça sinflar oxir-oqibat qaysi sinfdan meros oladi?", ["~type~", "~object~", "~base~", "~class~"], 1, "Har bir sinfning eng yuqori ota sinfi — ~object~."],
    ["Kod nima çiqaradi?\nclass A:\n    def f(self): return \"A\"\nclass B(A):\n    def f(self): return \"B\"\nprint(B().f())", ["A", "B", "AB", "Xatolik"], 1, "B sinfi ~f~ ni qayta yozgan, şuning uçun \"B\"."],
    ["Kod nima çiqaradi?\nclass A:\n    def f(self): return \"A\"\nclass B(A):\n    def f(self): return super().f() + \"B\"\nprint(B().f())", ["A", "B", "AB", "BA"], 2, "~super().f()~ \"A\" ni qaytaradi va unga \"B\" qöşiladi."],
    ["MRO nimani belgilaydi?", ["Obyektlar yaratiliş tartibini", "Metodlarni qidiriş tartibini", "Xotirani tozalaşni", "Modullarni yuklaşni"], 1, "Method Resolution Order — metodlarni qaysi sinflarda qanday tartibda qidiriş."],
    ["Abstrakt metodni belgilaş uçun qaysi dekorator işlatiladi?", ["~@abstract~", "~@abstractmethod~", "~@virtual~", "~@interface~"], 1, "~abc~ modulidagi ~@abstractmethod~."],
    ["~len(obj)~ işlaşi uçun sinfda qaysi metod kerak?", ["~__size__~", "~__len__~", "~__count__~", "~length()~"], 1, "~len()~ ~__len__~ ni çaqiradi."],
    ["~a < b~ taqqoslaşi qaysi metodni çaqiradi?", ["~__lt__~", "~__less__~", "~__cmp__~", "~__gt__~"], 0, "lt — less than (kiçik)."],
    ["~@dataclass~ avtomatik yaratmaydigan metod qaysi?", ["~__init__~", "~__repr__~", "~__eq__~", "~yuza()~ kabi öz metodlaringiz"], 3, "dataclass standart maxsus metodlarni yaratadi, lekin sizning mantiqiy metodlaringizni emas."],
    ["Polimorfizmga eng yaxşi misol?", ["Bitta sinfdan bitta obyekt yaratiş", "Turli sinflardagi ~ovoz()~ metodining turliça işlaşi", "Özgaruvçini global qiliş", "Röyxatni saralaş"], 1, "Bir xil nomli metod har sinfda öziça işlaydi."],
    ["«Talaba — odamdir» munosabati qaysi usul bilan ifodalanadi?", ["Kompozitsiya", "Meros", "Mixin", "Dekorator"], 1, "«…dir» munosabati — meros."]
  ]
});
