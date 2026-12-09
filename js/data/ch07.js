addChapter({
  n: 7,
  title: "Modullar va paketlar",
  desc: "Modul yaratiş va import, standart kutubxona (math, random, datetime, os, json), paketlar, pip va virtual muhit, Django va Pygame bilan tanişuv.",
  lessons: [
    {
      t: "Modul nima va import qiliş",
      s: "import, from ... import, as, __name__",
      b: r`
        **Modul** — Python kodi yozilgan oddiy ~.py~ fayl. Katta dasturni modullarga bölib, har birida tegişli funksiya va sinflarni saqlaymiz. Boşqa fayldagi kodni işlatiş uçun uni **import** qilamiz.

        | Yozuv | Ma'nosi |
        |---|---|
        | ~import math~ | butun modul: ~math.sqrt(16)~ |
        | ~from math import sqrt, pi~ | faqat kerakli nomlar: ~sqrt(16)~ |
        | ~import numpy as np~ | taxallus (qisqa nom) |
        | ~from math import *~ | hamma nomlar — **tavsiya etilmaydi** |

        !> ~from modul import *~ nomlarni aralaştirib yuboradi: sizning özgaruvçingiz modul içidagi nom bilan ustma-ust tuşişi mumkin.

        ### __name__ == "__main__"
        Har bir modulda ~__name__~ özgaruvçisi bor. Fayl **töğridan-töğri** işga tuşirilsa, uning qiymati ~"__main__"~, import qilinsa — modul nomi böladi. Şuning uçun sinov kodi ~if __name__ == "__main__":~ bloki içiga yoziladi.

        Modul faqat **bir marta** yuklanadi: ikkinçi ~import~ uni qayta bajarmaydi.
      `,
      code: r`
        import math
        from random import randint, choice
        import datetime as dt

        print(math.sqrt(144), math.pi)
        print(randint(1, 6), choice(["toş", "qaçi", "qoğoz"]))
        print(dt.date.today())

        print("Bu faylning nomi:", __name__)

        # Öz modulimizni yaratib, import qilamiz
        with open("hisob.py", "w", encoding="utf-8") as f:
            f.write("def kvadrat(x):\n    return x * x\n\nPI = 3.14\n")

        import hisob
        print(hisob.kvadrat(9), hisob.PI)
        print(dir(hisob)[-2:])
      `,
      check: ["Fayl töğridan-töğri işga tuşirilganda ~__name__~ qiymati qanday böladi?", ["Fayl nomi", "~\"__main__\"~", "~None~", "~\"module\"~"], 1, "Töğridan-töğri işga tuşirilgan faylda ~__name__ == \"__main__\"~."]
    },
    {
      t: "math, random va datetime",
      s: "Standart kutubxonaning eng köp işlatiladigan modullari",
      b: r`
        Python **standart kutubxonasi** — örnatiş talab qilmaydigan yuzlab tayyor modullar.

        **math** — matematik funksiyalar: ~sqrt~, ~pow~, ~floor~, ~ceil~, ~factorial~, ~gcd~, ~sin~, ~log~, konstantalar ~pi~ va ~e~.

        **random** — tasodifiy qiymatlar: ~random()~ (0–1 oraliğida), ~randint(a, b)~, ~choice(royxat)~, ~shuffle(royxat)~, ~sample(royxat, k)~. Bir xil natija uçun ~random.seed(42)~.

        **datetime** — sana va vaqt: ~date.today()~, ~datetime.now()~, ~timedelta(days=7)~ bilan sana qöşiş/ayiriş, ~strftime("%d.%m.%Y")~ bilan formatlaş.
      `,
      code: r`
        import math, random
        from datetime import date, datetime, timedelta

        print(math.floor(4.7), math.ceil(4.2), math.factorial(6), math.gcd(36, 48))
        print(round(math.log(100, 10)), round(math.sin(math.pi / 2)))

        random.seed(7)
        sonlar = list(range(1, 11))
        random.shuffle(sonlar)
        print(sonlar, random.sample(sonlar, 3))

        bugun = date.today()
        imtihon = bugun + timedelta(days=14)
        print("Bugun:", bugun.strftime("%d.%m.%Y"))
        print("Imtihon:", imtihon.strftime("%d.%m.%Y"))
        tugilgan = date(2006, 5, 17)
        print("Yaşagan kunlar:", (bugun - tugilgan).days)
      `,
      check: ["~random.randint(1, 6)~ qaysi qiymatlarni qaytara oladi?", ["0 dan 6 gaça", "1 dan 5 gaça", "1 dan 6 gaça (ikkalasi ham kiradi)", "Faqat 1 va 6"], 2, "~randint(a, b)~ — ~a~ va ~b~ ham kiradi."]
    },
    {
      t: "os, pathlib, json va boşqalar",
      s: "Fayl tizimi, JSON va statistika",
      b: r`
        - **os** va **pathlib** — fayl va papkalar bilan işlaş. ~pathlib.Path~ zamonaviy va qulay: ~Path("data") / "fayl.txt"~, ~.exists()~, ~.mkdir()~, ~.glob("*.py")~.
        - **json** — ma'lumotlarni JSON formatiga aylantiriş: ~json.dumps(obj)~ (satrga), ~json.loads(satr)~ (satrdan), ~json.dump~ / ~json.load~ (fayl bilan).
        - **statistics** — örtaça (~mean~), mediana (~median~), moda (~mode~), standart oğiş (~stdev~).
        - **time** — ~time.time()~, ~time.sleep(s)~, ~perf_counter()~ bilan vaqtni ölçaş.
      `,
      code: r`
        from pathlib import Path
        import json, statistics, os

        papka = Path("loyiha")
        papka.mkdir(exist_ok=True)
        (papka / "a.txt").write_text("salom", encoding="utf-8")
        (papka / "b.py").write_text("print(1)", encoding="utf-8")
        print([p.name for p in papka.iterdir()])
        print([p.name for p in papka.glob("*.py")])
        print("Joriy papka:", os.getcwd())

        talaba = {"ism": "Gulnoza", "ballar": [88, 92, 79], "faol": True}
        matn = json.dumps(talaba, ensure_ascii=False, indent=2)
        print(matn)
        qayta = json.loads(matn)
        print(qayta["ballar"])

        b = qayta["ballar"]
        print(statistics.mean(b), statistics.median(b), round(statistics.stdev(b), 2))
      `,
      check: ["Python luğatini JSON satrga aylantiruvçi funksiya?", ["~json.loads()~", "~json.dumps()~", "~json.parse()~", "~str()~"], 1, "dumps — «dump string»: obyekt → JSON satr."]
    },
    {
      t: "Paketlar",
      s: "__init__.py, absolyut va nisbiy import, __all__",
      b: r`
        **Paket** — modullar saqlanadigan papka. Paket içida odatda ~__init__.py~ fayli böladi: u paket import qilinganda bajariladi va paket «yuzini» belgilaydi.

        ~~~
        geometriya/
            __init__.py
            doira.py
            kvadrat.py
            olchov/
                __init__.py
                birliklar.py
        ~~~

        - **Absolyut import:** ~from geometriya.doira import yuza~ — loyiha ildizidan töliq yöl.
        - **Nisbiy import:** ~from .doira import yuza~ — faqat paket **içida**, nuqta joriy paketni bildiradi.
        - ~__all__ = ["yuza"]~ — ~from paket import *~ qaysi nomlarni berişini belgilaydi.

        Quyidagi misol paketni kod orqali yaratadi va darhol import qiladi — siz uni bevosita işga tuşirib körasiz.
      `,
      code: r`
        from pathlib import Path

        p = Path("geometriya")
        p.mkdir(exist_ok=True)
        (p / "doira.py").write_text(
            "import math\ndef yuza(r):\n    return math.pi * r * r\n", encoding="utf-8")
        (p / "kvadrat.py").write_text(
            "def yuza(a):\n    return a * a\n", encoding="utf-8")
        (p / "__init__.py").write_text(
            "from .doira import yuza as doira_yuzasi\n"
            "from .kvadrat import yuza as kvadrat_yuzasi\n"
            "__all__ = ['doira_yuzasi', 'kvadrat_yuzasi']\n"
            "print('geometriya paketi yuklandi')\n", encoding="utf-8")

        import geometriya
        from geometriya.kvadrat import yuza

        print(round(geometriya.doira_yuzasi(2), 2))
        print(geometriya.kvadrat_yuzasi(5), yuza(3))
      `,
      check: ["Nisbiy import ~from .doira import yuza~ dagi nuqta nimani bildiradi?", ["Joriy paketni", "Ildiz papkani", "Standart kutubxonani", "Xato yozuv"], 0, "Bitta nuqta — joriy paket, ikki nuqta — ota paket."]
    },
    {
      t: "pip va virtual muhit",
      s: "Taşqi kutubxonalarni örnatiş",
      b: r`
        Standart kutubxonadan taşqari, **PyPI** (pypi.org) omborida 500 mingdan ortiq kutubxona bor. Ular **pip** yordamida örnatiladi.

        | Buyruq | Vazifasi |
        |---|---|
        | ~pip install requests~ | kutubxonani örnatiş |
        | ~pip install "django>=5.0"~ | versiya bilan |
        | ~pip list~ | örnatilganlar röyxati |
        | ~pip uninstall requests~ | öçiriş |
        | ~pip freeze > requirements.txt~ | röyxatni faylga yoziş |
        | ~pip install -r requirements.txt~ | fayldagi hammasini örnatiş |

        ### Virtual muhit (venv)
        Har xil loyihalar bir kutubxonaning turli versiyalarini talab qilişi mumkin. **Virtual muhit** — har bir loyiha uçun alohida, izolyatsiyalangan Python muhiti.

        1. Yaratiş: ~python -m venv .venv~
        2. Faollaştiriş (Windows): ~.venv\Scripts\activate~, (macOS/Linux): ~source .venv/bin/activate~
        3. Kutubxonalarni örnatiş: ~pip install ...~
        4. Çiqiş: ~deactivate~

        +> ~.venv~ papkasini Git ga yuklamang — uning örniga ~requirements.txt~ ni saqlang.
      `,
      code: r`
        # Bu kod qaysi Python va qaysi kutubxonalar işlatilayotganini körsatadi
        import sys
        print("Python versiyasi:", sys.version.split()[0])
        print("Platforma:", sys.platform)

        import importlib.metadata as md
        paketlar = sorted(d.metadata["Name"] for d in md.distributions())
        print("Örnatilgan paketlar soni:", len(paketlar))
        print(paketlar[:8])
      `,
      check: ["Loyihaning barça kutubxonalarini ~requirements.txt~ dan örnatiş buyruği?", ["~pip get requirements.txt~", "~pip install -r requirements.txt~", "~python requirements.txt~", "~pip freeze~"], 1, "~-r~ — fayldagi röyxat böyiça örnatiş."]
    },
    {
      t: "Django va Pygame bilan tanişuv",
      s: "Taşqi kutubxonalar amalda",
      b: r`
        ### Django — veb-freymvork
        **Django** — Pythondagi eng maşhur veb-freymvork. U **MTV** arxitekturasiga asoslangan:
        - **Model** — ma'lumotlar tuzilmasi (baza jadvali), ORM orqali Python sinfi sifatida yoziladi;
        - **Template** — HTML şablon;
        - **View** — sörovni qayta işlab, javob qaytaradigan funksiya.

        Boşlaş: ~pip install django~ → ~django-admin startproject kiut_sayt~ → ~python manage.py runserver~.

        ### Pygame — öyinlar yaratiş
        **Pygame** 2D öyinlar uçun kutubxona. Har qanday öyinning asosi — **öyin sikli** (game loop): hodisalarni öqiş → holatni yangilaş → ekranga çiziş, va bu sekundiga 60 marta takrorlanadi.

        > Bu kutubxonalar oyna va server oçadi, şuning uçun misollarni kompyuteringizda işga tuşiring.
      `,
      code: [r`
        # Django: models.py va views.py namunasi
        from django.db import models
        from django.shortcuts import render

        class Talaba(models.Model):
            ism = models.CharField(max_length=100)
            kurs = models.IntegerField(default=1)

            def __str__(self):
                return self.ism

        def royxat(request):
            talabalar = Talaba.objects.order_by("ism")
            return render(request, "talabalar/royxat.html", {"talabalar": talabalar})
      `, r`
        # Pygame: harakatlanadigan doira
        import pygame
        pygame.init()
        ekran = pygame.display.set_mode((640, 400))
        soat = pygame.time.Clock()
        x, y = 320, 200

        işlayapti = True
        while işlayapti:                       # öyin sikli
            for hodisa in pygame.event.get():
                if hodisa.type == pygame.QUIT:
                    işlayapti = False
            tugmalar = pygame.key.get_pressed()
            x += (tugmalar[pygame.K_RIGHT] - tugmalar[pygame.K_LEFT]) * 5
            y += (tugmalar[pygame.K_DOWN] - tugmalar[pygame.K_UP]) * 5
            ekran.fill((20, 24, 40))
            pygame.draw.circle(ekran, (255, 200, 50), (x, y), 25)
            pygame.display.flip()
            soat.tick(60)
        pygame.quit()
      `],
      norun: true,
      check: ["Django ning MTV arxitekturasida «V» nimani anglatadi?", ["Variable", "View — sörovni qayta işlovçi funksiya", "Virtual muhit", "Vector"], 1, "MTV: Model, Template, View."]
    }
  ],
  quiz: [
    ["~from math import sqrt~ dan keyin ildizni qanday hisoblaymiz?", ["~math.sqrt(9)~", "~sqrt(9)~", "~math(9)~", "~import sqrt(9)~"], 1, "Nom töğridan-töğri import qilingan, modul nomisiz yoziladi."],
    ["~import numpy as np~ da ~np~ nima?", ["Yangi modul", "Taxallus (qisqa nom)", "Funksiya", "Xato yozuv"], 1, "~as~ modulga qisqa nom beradi."],
    ["Nega ~from modul import *~ tavsiya etilmaydi?", ["U sekin işlaydi", "Nomlar aralaşib, ustma-ust tuşişi mumkin", "U faqat Python 2 da işlaydi", "U modulni ikki marta yuklaydi"], 1, "Qaysi nom qayerdan kelgani noaniq bölib qoladi."],
    ["Paket papkasini belgilovçi maxsus fayl?", ["~main.py~", "~__init__.py~", "~setup.txt~", "~package.json~"], 1, "~__init__.py~ papkani Python paketiga aylantiradi."],
    ["~json.loads('{\"a\": 1}')[\"a\"]~ natijasi?", ["~\"1\"~", "~1~", "~{\"a\": 1}~", "Xatolik"], 1, "JSON satr luğatga aylanadi, ~a~ qiymati — 1."],
    ["Virtual muhit yaratiş buyruği?", ["~pip venv~", "~python -m venv .venv~", "~python install venv~", "~venv create~"], 1, "~venv~ moduli bilan: ~python -m venv nom~."],
    ["~datetime.timedelta(days=7)~ nima uçun işlatiladi?", ["Sana formatlaş uçun", "Sanaga kun qöşiş/ayiriş uçun", "Vaqt zonasini aniqlaş uçun", "Kalendar çiziş uçun"], 1, "timedelta — vaqt oraliği."],
    ["Modul ikkinçi marta import qilinsa nima böladi?", ["Qayta yuklanadi va bajariladi", "Xatolik beradi", "Qayta bajarilmaydi — keşdan olinadi", "Öçirib yuboriladi"], 2, "Python modulni bir marta yuklaydi va ~sys.modules~ da saqlaydi."],
    ["Pygame dasturining asosiy tuzilmasi nima deb ataladi?", ["Event handler", "Öyin sikli (game loop)", "Render tree", "MTV"], 1, "Hodisalarni öqiş, holatni yangilaş va çiziş takrorlanadigan sikl."],
    ["~pip freeze~ buyruği nima qiladi?", ["Pipni yangilaydi", "Örnatilgan paketlarni versiyalari bilan çiqaradi", "Paketlarni muzlatib qöyadi", "Virtual muhitni öçiradi"], 1, "Uning natijasi odatda ~requirements.txt~ ga yoziladi."]
  ]
});
