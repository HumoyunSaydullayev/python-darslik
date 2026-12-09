addChapter({
  n: 15,
  title: "Dasturni testlaş",
  desc: "Nega test kerak, unittest moduli, assert metodlari, setUp va tearDown, istisnolarni testlaş, pytest, doctest, mock va TDD yondaşuvi.",
  lessons: [
    {
      t: "Nega testlaş kerak?",
      s: "Test turlari va avtomatik testlar",
      b: r`
        Kodni qöl bilan tekşiriş — har safar dasturni işga tuşirib, qiymatlar kiritib köriş — sekin va işonçsiz. **Avtomatik test** — kodni tekşiradigan boşqa kod. U bir soniyada yuzlab holatlarni tekşiradi va har bir özgarişdan keyin qayta işga tuşiriladi.

        | Test turi | Nimani tekşiradi |
        |---|---|
        | **Unit (birlik) test** | alohida funksiya yoki sinf |
        | **Integratsion test** | bir neçta qismning birga işlaşi (masalan, kod + baza) |
        | **Tizim (E2E) test** | butun dastur foydalanuvçi nuqtai nazaridan |

        Testlarning foydasi:
        - xatolar erta, arzon bosqiçda topiladi;
        - kodni özgartirganda (refaktoring) eski imkoniyatlar buzilmaganiga işonç;
        - testlar — kod qanday işlatilişining jonli hujjati.

        Eng oddiy test — ~assert~ bilan yozilgan funksiya.
      `,
      code: r`
        def kvadrat_tenglama(a, b, c):
            d = b * b - 4 * a * c
            if d < 0:
                return ()
            x1 = (-b + d ** 0.5) / (2 * a)
            x2 = (-b - d ** 0.5) / (2 * a)
            return tuple(sorted({x1, x2}))

        def test_kvadrat_tenglama():
            assert kvadrat_tenglama(1, -3, 2) == (1.0, 2.0)     # ikki ildiz
            assert kvadrat_tenglama(1, 2, 1) == (-1.0,)         # bitta ildiz
            assert kvadrat_tenglama(1, 0, 1) == ()              # ildiz yöq
            print("Barça testlar ötdi ✓")

        test_kvadrat_tenglama()
      `,
      check: ["Alohida funksiya yoki sinfni tekşiruvçi test turi?", ["Tizim testi", "Unit (birlik) test", "Integratsion test", "Yuklama testi"], 1, "Unit test eng kiçik qismni alohida tekşiradi."]
    },
    {
      t: "unittest asoslari",
      s: "TestCase, test_ metodlari va işga tuşiriş",
      b: r`
        **unittest** — Python bilan birga keladigan test freymvorki.

        1. ~unittest.TestCase~ dan meros olgan sinf yaratiladi;
        2. har bir test — nomi ~test_~ bilan boşlanadigan metod;
        3. tekşiruv ~self.assertEqual()~ kabi metodlar bilan qilinadi;
        4. ~unittest.main()~ barça testlarni topib işga tuşiradi.

        Natijada har bir test uçun belgi çiqadi: ~.~ — ötdi, ~F~ — muvaffaqiyatsiz (failure), ~E~ — kutilmagan xato (error).

        Odatda testlar alohida faylda yoziladi: ~kalkulyator.py~ uçun ~test_kalkulyator.py~ va terminalda ~python -m unittest~ bilan işga tuşiriladi.

        > Brauzerda işlaşi uçun ~unittest.main(argv=[""], exit=False)~ yozamiz — kompyuterda şunçaki ~unittest.main()~ yetarli.
      `,
      code: r`
        import unittest

        def chegirma_narx(narx, foiz):
            if not 0 <= foiz <= 100:
                raise ValueError("Foiz 0..100 oraliğida bölişi kerak")
            return round(narx * (100 - foiz) / 100, 2)

        class ChegirmaTest(unittest.TestCase):
            def test_oddiy(self):
                self.assertEqual(chegirma_narx(100_000, 20), 80_000)

            def test_nol_foiz(self):
                self.assertEqual(chegirma_narx(5000, 0), 5000)

            def test_toliq(self):
                self.assertEqual(chegirma_narx(5000, 100), 0)

            def test_xato_foiz(self):
                with self.assertRaises(ValueError):
                    chegirma_narx(5000, 150)

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["unittest test metodining nomi qanday boşlanişi kerak?", ["~check_~", "~test_~", "~unit_~", "Ixtiyoriy nom"], 1, "unittest faqat ~test_~ bilan boşlangan metodlarni test deb taniydi."]
    },
    {
      t: "assert metodlari",
      s: "assertEqual, assertTrue, assertIn, assertAlmostEqual ...",
      b: r`
        | Metod | Tekşiradi |
        |---|---|
        | ~assertEqual(a, b)~ | ~a == b~ |
        | ~assertNotEqual(a, b)~ | ~a != b~ |
        | ~assertTrue(x)~ / ~assertFalse(x)~ | ~bool(x)~ ~True~ / ~False~ |
        | ~assertIs(a, b)~ | ~a is b~ |
        | ~assertIsNone(x)~ | ~x is None~ |
        | ~assertIn(a, b)~ | ~a in b~ |
        | ~assertIsInstance(a, T)~ | ~isinstance(a, T)~ |
        | ~assertAlmostEqual(a, b)~ | haqiqiy sonlar taxminan teng |
        | ~assertRaises(Xato)~ | xato çiqarilişi |

        !> Haqiqiy sonlarni ~assertEqual~ bilan soliştirmang: ~0.1 + 0.2 == 0.3~ — ~False~! Buning uçun ~assertAlmostEqual~ işlating.

        Muvaffaqiyatsiz testda unittest **nima kutilgani va nima olinganini** körsatadi — quyidagi misolda ataylab bitta xato test bor.
      `,
      code: r`
        import unittest

        def toq_sonlar(n):
            return [x for x in range(n) if x % 2 == 1]

        class MetodlarTest(unittest.TestCase):
            def test_royxat(self):
                natija = toq_sonlar(10)
                self.assertIsInstance(natija, list)
                self.assertIn(7, natija)
                self.assertNotIn(4, natija)
                self.assertEqual(len(natija), 5)

            def test_haqiqiy_son(self):
                self.assertAlmostEqual(0.1 + 0.2, 0.3)

            def test_ataylab_xato(self):
                self.assertEqual(toq_sonlar(5), [1, 3, 5])     # 5 kirmaydi!

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["~0.1 + 0.2~ ni ~0.3~ bilan soliştiriş uçun töğri metod?", ["~assertEqual~", "~assertAlmostEqual~", "~assertIs~", "~assertTrue(0.1 + 0.2 == 0.3)~"], 1, "Haqiqiy sonlarda yaxlitlaş xatosi bor, şuning uçun taxminiy tenglik tekşiriladi."]
    },
    {
      t: "setUp, tearDown va sinflarni testlaş",
      s: "Har bir test uçun toza muhit",
      b: r`
        Köp testlar bir xil boşlanğiç holatni talab qiladi (masalan, yangi bank hisobi yoki böş baza). Uni har bir testda qayta yozmaslik uçun:

        - ~setUp()~ — **har bir** test oldidan çaqiriladi;
        - ~tearDown()~ — **har bir** test oxirida çaqiriladi (fayl öçiriş, ulanişni yopiş);
        - ~setUpClass()~ / ~tearDownClass()~ — butun sinf uçun bir marta (~@classmethod~).

        Har bir test **mustaqil** bölişi kerak: bir testning natijasi boşqasiga ta'sir qilmasligi va testlar istalgan tartibda işlay olişi lozim. ~setUp~ aynan şuni ta'minlaydi.
      `,
      code: r`
        import unittest, sqlite3

        class Hisob:
            def __init__(self, balans=0):
                self.balans = balans
            def kirit(self, s):
                if s <= 0:
                    raise ValueError("musbat summa kerak")
                self.balans += s
            def yech(self, s):
                if s > self.balans:
                    raise ValueError("mablağ yetarli emas")
                self.balans -= s

        class HisobTest(unittest.TestCase):
            def setUp(self):
                self.h = Hisob(1000)              # har bir test uçun YANGI hisob

            def test_kirit(self):
                self.h.kirit(500)
                self.assertEqual(self.h.balans, 1500)

            def test_yech(self):
                self.h.yech(300)
                self.assertEqual(self.h.balans, 700)   # 1000 dan boşlanadi

            def test_kop_yech(self):
                with self.assertRaises(ValueError):
                    self.h.yech(5000)

        class BazaTest(unittest.TestCase):
            def setUp(self):
                self.conn = sqlite3.connect(":memory:")
                self.conn.execute("CREATE TABLE t (x INTEGER)")
            def tearDown(self):
                self.conn.close()
            def test_insert(self):
                self.conn.execute("INSERT INTO t VALUES (42)")
                self.assertEqual(self.conn.execute("SELECT x FROM t").fetchone(), (42,))

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["~setUp()~ metodi qaçon çaqiriladi?", ["Butun test fayli oldidan bir marta", "Har bir test metodi oldidan", "Faqat birinçi test oldidan", "Testlar tugagandan keyin"], 1, "Har bir test toza holatdan boşlanişi uçun ~setUp~ har safar işlaydi."]
    },
    {
      t: "pytest va doctest",
      s: "Qisqa testlar va hujjatdagi misollar",
      b: r`
        ### pytest
        **pytest** — eng maşhur taşqi test freymvorki (~pip install pytest~). Afzalliklari:
        - sinf şart emas, oddiy funksiyalar: ~def test_qosh(): assert qosh(2, 3) == 5~;
        - oddiy ~assert~ — xato bölsa, pytest ikki tomonni batafsil körsatadi;
        - **fixture** lar — ~setUp~ ning qulayroq muqobili;
        - ~@pytest.mark.parametrize~ — bitta testni köp qiymatlar bilan;
        - terminalda: ~pytest~ (barça ~test_*.py~ fayllarni özi topadi).

        ### doctest
        **doctest** — funksiya hujjatidagi (docstring) interaktiv misollarni test sifatida tekşiradi. Hujjat va test bir joyda — misollar heç qaçon eskirmaydi.
      `,
      code: [r`
        # test_matematika.py  ->  terminalda: pytest -v
        import pytest
        from matematika import faktorial

        def test_faktorial_oddiy():
            assert faktorial(5) == 120

        @pytest.mark.parametrize("n, kutilgan", [(0, 1), (1, 1), (3, 6), (6, 720)])
        def test_faktorial_kop(n, kutilgan):
            assert faktorial(n) == kutilgan

        def test_manfiy():
            with pytest.raises(ValueError):
                faktorial(-1)

        @pytest.fixture
        def bosh_royxat():
            return []

        def test_fixture(bosh_royxat):
            bosh_royxat.append(1)
            assert bosh_royxat == [1]
      `],
      norun: true,
      after: r`
        pytest ni kompyuteringizda sinab köring. doctest esa brauzerda ham işlaydi — uni keyingi darsda bevosita işga tuşiramiz.
      `,
      check: ["pytest da bitta testni bir neçta qiymatlar töplami bilan işlatiş usuli?", ["~@pytest.repeat~", "~@pytest.mark.parametrize~", "~@pytest.fixture~", "~for~ sikli majburiy"], 1, "~parametrize~ har bir qiymat töplami uçun alohida test yaratadi."]
    },
    {
      t: "doctest amalda",
      s: "Docstring içidagi misollarni tekşiriş",
      b: r`
        doctest qoidalari:
        - docstring içida ~>>>~ bilan boşlanadigan qator — bajariladigan kod;
        - keyingi qator(lar) — kutilgan natija (aynan şu şaklda çiqişi kerak);
        - ~doctest.testmod()~ moduldagi barça docstringlarni tekşiradi.

        Natija mos kelmasa, doctest «Expected» (kutilgan) va «Got» (olingan) qiymatlarni körsatadi.
      `,
      code: r`
        def faktorial(n):
            """n! ni hisoblaydi.

            >>> faktorial(5)
            120
            >>> faktorial(0)
            1
            >>> [faktorial(i) for i in range(5)]
            [1, 1, 2, 6, 24]
            >>> faktorial(-1)
            Traceback (most recent call last):
                ...
            ValueError: n manfiy böla olmaydi
            """
            if n < 0:
                raise ValueError("n manfiy böla olmaydi")
            natija = 1
            for i in range(2, n + 1):
                natija *= i
            return natija

        import doctest
        print(doctest.testmod(verbose=False))
      `,
      check: ["doctest misollari qayerga yoziladi?", ["Alohida ~.txt~ faylga (faqat)", "Funksiya docstringi içiga, ~>>>~ bilan", "Izohlarga ~#~ bilan", "~print()~ içiga"], 1, "doctest docstringdagi ~>>>~ qatorlarini bajarib, natijani soliştiradi."]
    },
    {
      t: "Mock: taşqi boğliqliklarni almaştiriş",
      s: "unittest.mock, patch",
      b: r`
        Ba'zi funksiyalar taşqi narsalarga boğliq: internet API, joriy vaqt, tasodifiy son, fayl tizimi. Ularni testda haqiqiy holda işlatiş sekin va natija har safar har xil.

        **Mock** — haqiqiy obyekt örniga qöyiladigan «soxta» obyekt. U kerakli qiymatni qaytaradi va qanday çaqirilganini eslab qoladi.

        - ~Mock()~ / ~MagicMock()~ — soxta obyekt; ~return_value~ — qaytaradigan qiymati;
        - ~patch("modul.nom")~ — test davomida nomni vaqtinça mock bilan almaştiradi;
        - ~mock.assert_called_once_with(...)~ — çaqiriş argumentlarini tekşiriş.
      `,
      code: r`
        import unittest, random
        from unittest.mock import patch, Mock

        def zar_otish():
            return random.randint(1, 6)

        def oyin_natijasi():
            z = zar_otish()
            return "Yutdingiz!" if z == 6 else f"Yana urining ({z})"

        def ob_havo_xabari(api):
            t = api.harorat("Toşkent")
            return "Issiq" if t > 30 else "Salqin"

        class MockTest(unittest.TestCase):
            @patch("random.randint", return_value=6)
            def test_yutish(self, soxta_randint):
                self.assertEqual(oyin_natijasi(), "Yutdingiz!")
                soxta_randint.assert_called_once_with(1, 6)

            @patch("random.randint", return_value=2)
            def test_yutqazish(self, _):
                self.assertIn("2", oyin_natijasi())

            def test_api(self):
                api = Mock()
                api.harorat.return_value = 38          # internetsiz "API"
                self.assertEqual(ob_havo_xabari(api), "Issiq")
                api.harorat.assert_called_once_with("Toşkent")

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["Testda internet API örniga soxta obyekt qöyişning asosiy sababi?", ["Kod çiroyli köriniş uçun", "Test tez, internetsiz va har doim bir xil natija bilan işlaşi uçun", "API ni buziş uçun", "Mock majburiy talab"], 1, "Mock testni taşqi omillardan mustaqil qiladi."]
    },
    {
      t: "TDD — testga asoslangan işlab çiqiş",
      s: "Qizil → Yaşil → Refaktoring",
      b: r`
        **TDD** (Test-Driven Development) — avval **test**, keyin **kod** yoziladigan yondaşuv. Sikl uç bosqiçdan iborat:

        1. **Qizil** — hali yöq imkoniyat uçun test yoziladi. U muvaffaqiyatsiz böladi;
        2. **Yaşil** — testdan ötadigan **eng oddiy** kod yoziladi;
        3. **Refaktoring** — kod tozalanadi va yaxşilanadi, testlar yaşil bölib qolaveradi.

        TDD ning foydasi:
        - kod boşidan test qilinadigan qilib loyihalanadi;
        - nima qiliş kerakligi aniq — test talabni ifodalaydi;
        - testlar töplami ösib boradi va keyingi özgarişlarni himoya qiladi.

        **Test qamrovi** (coverage) — kodning neçta foizi testlar bilan tekşirilganini körsatadi: ~pip install coverage~ → ~coverage run -m pytest~ → ~coverage report~.

        Quyida TDD bilan yozilgan parol tekşiruvçi — testlar talablarni bildiradi, funksiya esa ularni bajaradi.
      `,
      code: r`
        import unittest

        # 2-3 bosqiç: testlardan ötadigan va tozalangan kod
        def parol_kuchli(p):
            return (len(p) >= 8
                    and any(c.isdigit() for c in p)
                    and any(c.isupper() for c in p)
                    and any(not c.isalnum() for c in p))

        # 1-bosqiç: avval talablar testlar körinişida yozilgan
        class ParolTest(unittest.TestCase):
            def test_qisqa(self):
                self.assertFalse(parol_kuchli("Ab1!"))
            def test_raqamsiz(self):
                self.assertFalse(parol_kuchli("Abcdefg!"))
            def test_katta_harfsiz(self):
                self.assertFalse(parol_kuchli("abcdef1!"))
            def test_belgisiz(self):
                self.assertFalse(parol_kuchli("Abcdefg1"))
            def test_kuchli(self):
                self.assertTrue(parol_kuchli("Kiut2026!"))

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["TDD siklining töğri tartibi?", ["Kod → Test → Hujjat", "Qizil (test) → Yaşil (kod) → Refaktoring", "Refaktoring → Test → Kod", "Yaşil → Qizil → Kod"], 1, "Avval muvaffaqiyatsiz test, keyin uni ötkazuvçi kod, keyin tozalaş."]
    }
  ],
  quiz: [
    ["unittest da test sinfi qaysi sinfdan meros oladi?", ["~unittest.Test~", "~unittest.TestCase~", "~unittest.Case~", "~object~"], 1, "~unittest.TestCase~."],
    ["Test natijasida ~F~ harfi nimani bildiradi?", ["Test ötdi", "Tekşiruv muvaffaqiyatsiz (failure)", "Kutilmagan xato (error)", "Test ötkazib yuborildi"], 1, "F — failure, E — error, . — ötdi."],
    ["Funksiya xato çiqarişini tekşiruvçi usul?", ["~assertError~", "~with self.assertRaises(Xato):~", "~assertFalse~", "~try/except~ majburiy"], 1, "~assertRaises~ kontekst menejeri sifatida işlatiladi."],
    ["~tearDown()~ qaçon işlaydi?", ["Har bir testdan oldin", "Har bir testdan keyin", "Faqat xato bölganda", "Heç qaçon"], 1, "Resurslarni tozalaş uçun har bir test oxirida."],
    ["pytest da test qanday yoziladi?", ["Faqat sinf içida", "Oddiy ~test_~ funksiya va ~assert~ bilan", "~@test~ dekoratori bilan", "XML faylda"], 1, "pytest oddiy funksiyalar va ~assert~ bilan işlaydi."],
    ["doctest nimani tekşiradi?", ["Kod uslubini (PEP 8)", "Docstringdagi ~>>>~ misollarini", "Fayl hajmini", "Import qilinganlarni"], 1, "Docstring misollari bajarilib, natija soliştiriladi."],
    ["~@patch(\"random.randint\", return_value=3)~ nima qiladi?", ["~randint~ ni öçiradi", "Test davomida ~randint~ har doim 3 qaytaradi", "3 ta tasodifiy son yaratadi", "Testni 3 marta işlatadi"], 1, "patch funksiyani vaqtinça mock bilan almaştiradi."],
    ["TDD da birinçi qadam nima?", ["Kod yoziş", "Muvaffaqiyatsiz böladigan test yoziş", "Refaktoring", "Hujjat yoziş"], 1, "Qizil bosqiç — avval test."],
    ["Testlar mustaqil bölişi kerak degani nima?", ["Ular alohida kompyuterda işlaydi", "Bir test natijasi boşqasiga ta'sir qilmaydi va tartib muhim emas", "Har bir test alohida faylda", "Testlar kodsiz yoziladi"], 1, "Har bir test toza holatdan boşlanadi."],
    ["Kodning qança qismi testlar bilan tekşirilganini körsatadigan ölçov?", ["Test tezligi", "Test qamrovi (coverage)", "Murakkablik", "Kod uzunligi"], 1, "~coverage~ vositasi bu foizni hisoblaydi."]
  ]
});
