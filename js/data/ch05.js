addChapter({
  n: 5,
  title: "OOP: sinflar va obyektlar",
  desc: "Obyektga yönaltirilgan dasturlaş asoslari: sinf, obyekt, __init__, self, atributlar, inkapsulyatsiya, property, classmethod va staticmethod.",
  lessons: [
    {
      t: "OOP nima?",
      s: "Paradigmalar, sinf va obyekt, OOP ning tört tamoyili",
      b: r`
        **Dasturlaş paradigmasi** — dastur yoziş uslubi. Hozirgaça biz **protsedurali** uslubda yozdik: ma'lumotlar alohida, ular bilan işlaydigan funksiyalar alohida. Dastur kattalaşgan sari bunday kodni boşqariş qiyinlaşadi.

        **Obyektga yönaltirilgan dasturlaş** (OOP) ma'lumotlarni va ular bilan işlaydigan funksiyalarni bitta birlikka — **obyektga** birlaştiradi.

        - **Sinf** (class) — obyekt yasaş uçun çizma, şablon. Masalan, «Talaba» tuşunçasi.
        - **Obyekt** (nusxa, instance) — sinf asosida yaratilgan aniq narsa. Masalan, «Ali, 2-kurs».
        - **Atribut** — obyektning xususiyati (ism, kurs).
        - **Metod** — obyekt bajara oladigan amal (öqiş, imtihon topşiriş).

        ### OOP ning tört tamoyili
        1. **Inkapsulyatsiya** — ma'lumotni yaşiriş va faqat metodlar orqali boşqariş.
        2. **Meros** — mavjud sinf asosida yangi sinf yaratiş.
        3. **Polimorfizm** — bir xil nomli metodning turli sinflarda turliça işlaşi.
        4. **Abstraksiya** — keraksiz tafsilotlarni yaşirib, faqat muhimini körsatiş.
      `,
      code: r`
        # Protsedurali uslub: ma'lumot va funksiya alohida
        talaba = {"ism": "Ali", "ballar": [80, 90]}
        def ortaca(t):
            return sum(t["ballar"]) / len(t["ballar"])
        print(ortaca(talaba))

        # OOP uslubi: hammasi bitta sinfda
        class Talaba:
            def __init__(self, ism, ballar):
                self.ism = ism
                self.ballar = ballar

            def ortaca(self):
                return sum(self.ballar) / len(self.ballar)

        ali = Talaba("Ali", [80, 90])
        print(ali.ism, ali.ortaca())
      `,
      check: ["Sinf va obyekt orasidagi munosabatni töğri ifodalovçi javob?", ["Obyekt — sinfning çizmasi", "Sinf — şablon, obyekt — undan yaratilgan aniq nusxa", "Ular bir xil narsa", "Sinf faqat bitta obyekt yarata oladi"], 1, "Sinf — çizma, undan istalgança obyekt yaratiş mumkin."]
    },
    {
      t: "Sinf yaratiş, __init__ va self",
      s: "Konstruktor va nusxa atributlari",
      b: r`
        Sinf ~class~ kalit sözi bilan yaratiladi. Nomi **CamelCase** uslubida yoziladi: ~class BankHisobi:~.

        ~__init__~ — **konstruktor**: obyekt yaratilganda avtomatik çaqiriladigan maxsus metod. Unda obyektning boşlanğiç atributlari belgilanadi.

        **self** — metod qaysi obyekt uçun çaqirilayotganini bildiruvçi parametr. U har doim birinçi parametr bölib yoziladi, lekin çaqirişda berilmaydi — Python uni özi uzatadi: ~ali.salom()~ aslida ~Talaba.salom(ali)~ ga teng.

        Har bir obyekt **mustaqil**: bir obyektning atributini özgartiriş boşqasiga ta'sir qilmaydi.
      `,
      code: r`
        class Maşina:
            def __init__(self, marka, rang, yil):
                self.marka = marka
                self.rang = rang
                self.yil = yil
                self.yurgan_km = 0          # boşlanğiç qiymat

        m1 = Maşina("Chevrolet", "oq", 2022)
        m2 = Maşina("BYD", "qora", 2025)

        m1.yurgan_km = 15000
        print(m1.marka, m1.rang, m1.yurgan_km)
        print(m2.marka, m2.rang, m2.yurgan_km)   # m2 ga ta'sir qilmadi

        print(type(m1))
        print(isinstance(m2, Maşina))
      `,
      check: ["~__init__~ metodi qaçon çaqiriladi?", ["Dastur boşlanganda", "Obyekt yaratilganda avtomatik", "Faqat qöl bilan çaqirilganda", "Obyekt öçirilganda"], 1, "Konstruktor har bir yangi obyekt yaratilganda işlaydi."]
    },
    {
      t: "Metodlar",
      s: "Obyekt bajaradigan amallar",
      b: r`
        **Metod** — sinf içida e'lon qilingan funksiya. U ~self~ orqali obyektning atributlarini öqiy va özgartira oladi.

        Metod boşqa metodni ham ~self.metod()~ orqali çaqira oladi. Metodlar obyekt holatini özgartirişi (masalan, hisobga pul qöşiş) yoki hisoblangan natijani qaytarişi mumkin.

        !> Metod e'lonida ~self~ ni unutsangiz, çaqirganda ~TypeError: takes 0 positional arguments but 1 was given~ xatosi çiqadi.
      `,
      code: r`
        class Doira:
            PI = 3.14159

            def __init__(self, radius):
                self.radius = radius

            def yuza(self):
                return self.PI * self.radius ** 2

            def perimetr(self):
                return 2 * self.PI * self.radius

            def kattalaştir(self, k):
                self.radius *= k

            def malumot(self):
                return f"r={self.radius}: S={self.yuza():.2f}, P={self.perimetr():.2f}"

        d = Doira(3)
        print(d.malumot())
        d.kattalaştir(2)
        print(d.malumot())
      `,
      check: ["Metod içida obyektning ~ism~ atributiga qanday murojaat qilinadi?", ["~ism~", "~this.ism~", "~self.ism~", "~obj.ism~"], 2, "Pythonda obyektga ~self~ orqali murojaat qilinadi."]
    },
    {
      t: "Sinf atributi va nusxa atributi",
      s: "Umumiy va xususiy ma'lumotlar, tuzoq",
      b: r`
        - **Nusxa atributi** — ~self.x~ orqali ~__init__~ da yaratiladi, har bir obyektda **alohida**.
        - **Sinf atributi** — sinf içida, metodlardan taşqarida yoziladi, barça obyektlar uçun **umumiy**.

        Sinf atributi köpinça konstantalar yoki barça obyektlar uçun umumiy hisoblagiç sifatida işlatiladi: ~Talaba.soni~.

        !> **Tuzoq:** sinf atributi özgaruvçan (masalan, röyxat) bölsa va obyekt orqali özgartirilsa, barça obyektlarda özgarib ketadi. Har bir obyektga alohida röyxat kerak bölsa, uni ~__init__~ da yarating.
      `,
      code: r`
        class Talaba:
            universitet = "KIUT"     # sinf atributi
            soni = 0

            def __init__(self, ism):
                self.ism = ism        # nusxa atributi
                Talaba.soni += 1

        a = Talaba("Ali")
        b = Talaba("Laylo")
        print(a.universitet, b.universitet, "| jami:", Talaba.soni)

        # Tuzoq
        class Yomon:
            fanlar = []               # barça obyektlar uçun BITTA röyxat!
        x, y = Yomon(), Yomon()
        x.fanlar.append("Python")
        print("y.fanlar:", y.fanlar)

        # Töğri usul
        class Yaxşi:
            def __init__(self):
                self.fanlar = []      # har biriga alohida
        p, q = Yaxşi(), Yaxşi()
        p.fanlar.append("Python")
        print("q.fanlar:", q.fanlar)
      `,
      check: ["Barça obyektlar uçun umumiy bölgan atribut qayerda e'lon qilinadi?", ["~__init__~ içida ~self.x~ bilan", "Sinf içida, metodlardan taşqarida", "Global özgaruvçi sifatida", "Faqat ~@property~ bilan"], 1, "Sinf darajasida yozilgan atribut — sinf atributi, u umumiy."]
    },
    {
      t: "__str__ va __repr__",
      s: "Obyektni çiroyli körsatiş",
      b: r`
        Obyektni ~print()~ qilsak, standart holatda ~<__main__.Talaba object at 0x...>~ kabi tuşunarsiz yozuv çiqadi. Buni maxsus metodlar bilan özgartiramiz:

        - ~__str__~ — foydalanuvçi uçun «çiroyli» köriniş; ~print()~ va ~str()~ uni işlatadi.
        - ~__repr__~ — dasturçi uçun aniq köriniş; interaktiv rejim va röyxat içidagi obyektlar uni körsatadi. Odatda obyektni qayta yaratiş mumkin bölgan şaklda yoziladi.

        Agar faqat ~__repr__~ yozilsa, ~print()~ ham undan foydalanadi.

        Atributlar bilan dinamik işlaş uçun ~hasattr(obj, "x")~, ~getattr(obj, "x", standart)~ va ~setattr(obj, "x", qiymat)~ funksiyalari bor.
      `,
      code: r`
        class Kitob:
            def __init__(self, nomi, muallif, yil):
                self.nomi = nomi
                self.muallif = muallif
                self.yil = yil

            def __str__(self):
                return f"«{self.nomi}» — {self.muallif} ({self.yil})"

            def __repr__(self):
                return f"Kitob({self.nomi!r}, {self.muallif!r}, {self.yil})"

        k = Kitob("Ötkan kunlar", "Abdulla Qodiriy", 1926)
        print(k)                 # __str__
        print(repr(k))           # __repr__
        print([k])               # röyxat içida __repr__

        print(hasattr(k, "yil"), getattr(k, "narx", "nomalum"))
      `,
      check: ["~print(obj)~ qaysi maxsus metodni birinçi bölib işlatadi?", ["~__init__~", "~__str__~", "~__print__~", "~__show__~"], 1, "~print()~ ~__str__~ ni çaqiradi, u bölmasa ~__repr__~ ni."]
    },
    {
      t: "Inkapsulyatsiya",
      s: "Yopiq atributlar, getter va setter",
      b: r`
        **Inkapsulyatsiya** — obyektning içki ma'lumotlarini taşqi aralaşuvdan himoya qiliş. Masalan, bank hisobi balansini töğridan-töğri ~-1000~ qilib qöyiş mumkin bölmasligi kerak.

        Pythonda kiriş darajalari kelişuv asosida belgilanadi:
        | Yozuv | Ma'nosi |
        |---|---|
        | ~self.nom~ | ommaviy (public) |
        | ~self._nom~ | himoyalangan — «içki, tegmang» degan kelişuv |
        | ~self.__nom~ | yopiq (private) — nomi özgartiriladi (~_Sinf__nom~) |

        Yopiq atributni öqiş va özgartiriş uçun **getter** va **setter** metodlari yoziladi: setter qiymatni tekşirib, faqat töğri bölsa qabul qiladi.
      `,
      code: r`
        class Hisob:
            def __init__(self, egasi, balans=0):
                self.egasi = egasi
                self.__balans = balans        # yopiq atribut

            def get_balans(self):             # getter
                return self.__balans

            def set_balans(self, qiymat):     # setter
                if qiymat < 0:
                    print("Xato: balans manfiy böla olmaydi")
                    return
                self.__balans = qiymat

        h = Hisob("Aziz", 500_000)
        print(h.get_balans())
        h.set_balans(-100)
        h.set_balans(750_000)
        print(h.get_balans())

        try:
            print(h.__balans)
        except AttributeError as e:
            print("Taşqaridan kirib bölmaydi:", e)
      `,
      check: ["Pythonda yopiq (private) atribut qanday yoziladi?", ["~self.private_x~", "~self._x~", "~self.__x~", "~private self.x~"], 2, "Ikki pastki çiziq bilan boşlangan atribut yopiq hisoblanadi."]
    },
    {
      t: "@property",
      s: "Atribut kabi işlaydigan metodlar",
      b: r`
        Getter va setter metodlarini ~h.get_balans()~ deb çaqiriş noqulay. **@property** dekoratori metodni oddiy atribut kabi işlatiş imkonini beradi: ~h.balans~.

        - ~@property~ — öqiş (getter);
        - ~@nom.setter~ — yoziş (setter), tekşiruv bilan;
        - setter yozilmasa, xossa **faqat öqiladigan** böladi.

        Property **hisoblanadigan xossalar** uçun ham juda qulay: masalan, törtburçakning yuzi saqlanmaydi, har safar eni va böyidan hisoblanadi.
      `,
      code: r`
        class Harorat:
            def __init__(self, selsiy):
                self.selsiy = selsiy          # setter orqali tekşiriladi

            @property
            def selsiy(self):
                return self._selsiy

            @selsiy.setter
            def selsiy(self, qiymat):
                if qiymat < -273.15:
                    raise ValueError("Absolyut noldan past harorat yöq")
                self._selsiy = qiymat

            @property
            def farengeyt(self):              # hisoblanadigan, faqat öqiladi
                return self._selsiy * 9 / 5 + 32

        t = Harorat(25)
        print(t.selsiy, "°C =", t.farengeyt, "°F")
        t.selsiy = 100
        print(t.farengeyt)

        try:
            t.selsiy = -300
        except ValueError as e:
            print("Xato:", e)
      `,
      check: ["Setteri bölmagan ~@property~ xossasiga qiymat berilsa nima böladi?", ["Qiymat saqlanadi", "~AttributeError~ xatosi", "Qiymat e'tiborsiz qoldiriladi", "Yangi atribut yaratiladi"], 1, "Setter bölmasa xossa faqat öqiladigan, yozişga uriniş ~AttributeError~ beradi."]
    },
    {
      t: "@classmethod va @staticmethod",
      s: "Uç xil metod turi",
      b: r`
        | Metod turi | Birinçi parametr | Nimaga kiriş bor |
        |---|---|---|
        | oddiy metod | ~self~ | obyekt va sinf |
        | ~@classmethod~ | ~cls~ | faqat sinf |
        | ~@staticmethod~ | yöq | heç biri (oddiy funksiya) |

        **classmethod** köpinça **muqobil konstruktor** sifatida işlatiladi: masalan, ~Talaba.satrdan("Ali,2")~ — satrdan obyekt yasaydi.

        **staticmethod** sinf bilan mantiqan boğliq, lekin obyekt ma'lumotlariga muhtoj bölmagan yordamçi funksiya: masalan, ~Sana.kabisa_yilmi(2028)~.
      `,
      code: r`
        class Talaba:
            def __init__(self, ism, kurs):
                self.ism = ism
                self.kurs = kurs

            def __repr__(self):
                return f"Talaba({self.ism}, {self.kurs}-kurs)"

            @classmethod
            def satrdan(cls, matn):           # muqobil konstruktor
                ism, kurs = matn.split(",")
                return cls(ism.strip(), int(kurs))

            @staticmethod
            def kurs_togrimi(kurs):           # yordamçi funksiya
                return 1 <= kurs <= 4

        t = Talaba.satrdan("Şahzoda, 3")
        print(t)
        print(Talaba.kurs_togrimi(5), Talaba.kurs_togrimi(2))
      `,
      check: ["~@classmethod~ ning birinçi parametri odatda qanday nomlanadi?", ["~self~", "~cls~", "~class~", "Parametr bölmaydi"], 1, "classmethod sinfning özini ~cls~ parametri orqali oladi."]
    },
    {
      t: "Obyektlarning özaro işlaşi",
      s: "Obyektlar röyxati va bank hisobi misoli",
      b: r`
        Real dasturlarda obyektlar bir-biri bilan ma'lumot almaşadi: bir obyekt boşqa obyektning metodini çaqiradi yoki uni atribut sifatida saqlaydi.

        Quyidagi misolda ~Bank~ obyekti bir neçta ~Hisob~ obyektini röyxatda saqlaydi va ular orasida pul ötkazadi. Bu — OOP ning kuçi: har bir sinf öz vazifasiga javob beradi.

        > Sinflar orasidagi boğlanişlarni **UML sinf diagrammasi** bilan çizib oliş loyihalaşni osonlaştiradi.
      `,
      code: r`
        class Hisob:
            def __init__(self, egasi, balans=0):
                self.egasi = egasi
                self.balans = balans

            def kiritiş(self, summa):
                self.balans += summa

            def yeçiş(self, summa):
                if summa > self.balans:
                    return False
                self.balans -= summa
                return True

            def __str__(self):
                return f"{self.egasi}: {self.balans:,} söm"

        class Bank:
            def __init__(self, nomi):
                self.nomi = nomi
                self.hisoblar = []

            def oçiş(self, egasi, balans=0):
                h = Hisob(egasi, balans)
                self.hisoblar.append(h)
                return h

            def ötkaziş(self, kimdan, kimga, summa):
                if kimdan.yeçiş(summa):
                    kimga.kiritiş(summa)
                    print(f"✓ {summa:,} söm ötkazildi")
                else:
                    print("✗ Mablağ yetarli emas")

        bank = Bank("KIUT Bank")
        a = bank.oçiş("Ali", 1_000_000)
        b = bank.oçiş("Zebo", 200_000)
        bank.ötkaziş(a, b, 300_000)
        bank.ötkaziş(b, a, 900_000)
        for h in bank.hisoblar:
            print(h)
      `,
      check: ["Yuqoridagi misolda ~Bank~ va ~Hisob~ sinflari qanday boğlangan?", ["~Bank~ ~Hisob~ dan meros oladi", "~Bank~ obyekti ~Hisob~ obyektlarini röyxatda saqlaydi", "Ular boğlanmagan", "~Hisob~ ~Bank~ ning metodi"], 1, "Bank hisoblar röyxatini saqlaydi va ularning metodlarini çaqiradi."]
    }
  ],
  quiz: [
    ["Pythonda sinf qaysi kalit söz bilan yaratiladi?", ["~def~", "~class~", "~object~", "~new~"], 1, "Sinf ~class~ kalit sözi bilan e'lon qilinadi."],
    ["Metodning birinçi parametri ~self~ nimani bildiradi?", ["Sinfning özini", "Metod çaqirilayotgan obyektni", "Global özgaruvçini", "Ota sinfni"], 1, "~self~ — joriy obyekt."],
    ["Kod nima çiqaradi?\nclass A:\n    x = 5\na = A()\nb = A()\nA.x = 10\nprint(b.x)", ["5", "10", "~None~", "Xatolik"], 1, "Sinf atributi umumiy: uni özgartirsak, barça obyektlarda yangi qiymat körinadi."],
    ["Obyekt yaratiş töğri yozilgan qator?", ["~t = new Talaba(\"Ali\")~", "~t = Talaba(\"Ali\")~", "~t = Talaba.create(\"Ali\")~", "~Talaba t = \"Ali\"~"], 1, "Pythonda obyekt sinf nomini funksiya kabi çaqirib yaratiladi."],
    ["~__repr__~ va ~__str__~ dan qaysi biri ~print()~ uçun birinçi işlatiladi?", ["~__repr__~", "~__str__~", "Ikkalasi ham bir vaqtda", "Heç qaysi"], 1, "~print()~ avval ~__str__~ ni qidiradi."],
    ["~self.__balans~ atributiga sinf taşqarisidan ~obj.__balans~ bilan murojaat qilinsa?", ["Qiymat qaytadi", "~AttributeError~", "~None~", "~0~"], 1, "Ikki pastki çiziqli nom özgartiriladi (name mangling), şuning uçun topilmaydi."],
    ["~@staticmethod~ haqida qaysi fikr töğri?", ["U ~self~ ni oladi", "U ~cls~ ni oladi", "U na ~self~, na ~cls~ ni oladi", "U faqat ~__init__~ da işlatiladi"], 2, "Statik metod oddiy funksiya kabi, sinf içida joylaşgan."],
    ["Muqobil konstruktor yaratiş uçun eng mos vosita?", ["~@property~", "~@classmethod~", "~@staticmethod~", "~__str__~"], 1, "classmethod ~cls(...)~ orqali yangi obyekt qaytara oladi."],
    ["Kod nima çiqaradi?\nclass K:\n    def __init__(self):\n        self.n = 0\n    def oş(self):\n        self.n += 1\n        return self\nk = K()\nk.oş().oş().oş()\nprint(k.n)", ["0", "1", "3", "Xatolik"], 2, "Har bir ~oş()~ ~self~ ni qaytaradi, şuning uçun zanjir 3 marta işlaydi."],
    ["OOP tamoyillaridan qaysi biri «ma'lumotni yaşiriş»ni anglatadi?", ["Meros", "Polimorfizm", "Inkapsulyatsiya", "Rekursiya"], 2, "Inkapsulyatsiya — içki holatni yaşirib, metodlar orqali boşqariş."]
  ]
});
