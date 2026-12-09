addChapter({
  n: 11,
  title: "Köp oynali dasturlar",
  desc: "Bir neçta oyna bilan işlaş: Toplevel va QDialog, modal oynalar, oynalar orasida ma'lumot uzatiş, QStackedWidget, QTabWidget va MVC arxitekturasi.",
  lessons: [
    {
      t: "Nega köp oyna kerak?",
      s: "Asosiy oyna, dialoglar va sahifalar",
      b: r`
        Real dasturlar kamdan-kam bitta oynadan iborat böladi. Masalan, kutubxona tizimida: **kiriş oynasi** → **asosiy oyna** → «Kitob qöşiş» **dialogi** → «Sozlamalar» oynasi.

        Köp oynali interfeysning uç asosiy usuli:

        | Usul | Tavsif | Misol |
        |---|---|---|
        | **Alohida oynalar** | har biri mustaqil oyna | sozlamalar, yordam |
        | **Dialog (modal)** | asosiy oyna bloklanadi, javob kutiladi | «Saqlaşni xohlaysizmi?» |
        | **Sahifalar / tablar** | bitta oyna içida almaşadigan sahifalar | örnatiş ustasi, brauzer tablari |

        **Modal** oyna oçiq turganda foydalanuvçi asosiy oyna bilan işlay olmaydi. **Modal bölmagan** (modeless) oyna esa asosiy oyna bilan parallel işlaydi (masalan, «Qidiriş» oynasi).

        > Bu bobdagi misollar ham GUI — ularni kompyuteringizda işga tuşiring.
      `,
      code: r`
        # Köp oynali dastur tuzilmasi (sxema)
        #
        #   KirishOynasi  --(login töğri)-->  AsosiyOyna
        #                                      |-- KitobQoshishDialogi (modal)
        #                                      |-- SozlamalarOynasi   (modeless)
        #                                      '-- HisobotSahifasi    (tab)
        #
        # Har bir oyna — alohida sinf, alohida faylda:
        #   kirish.py, asosiy.py, dialoglar.py, sozlamalar.py, main.py
      `,
      norun: true,
      check: ["Modal oynaning asosiy xususiyati nima?", ["U har doim katta böladi", "U oçiq turganda asosiy oyna bilan işlab bölmaydi", "U avtomatik yopiladi", "Uni faqat bir marta oçiş mumkin"], 1, "Modal dialog javob berilmagunça asosiy oynani bloklaydi."]
    },
    {
      t: "Tkinter: Toplevel oynalar",
      s: "Ikkinçi oyna, grab_set va ma'lumot qaytariş",
      b: r`
        Tkinterda qöşimça oyna ~tk.Toplevel(oyna)~ bilan yaratiladi. **Ikkinçi ~tk.Tk()~ yaratmang** — dasturda faqat bitta ~Tk~ bölişi kerak.

        Toplevelni **modal** qiliş:
        - ~dialog.transient(oyna)~ — asosiy oyna ustida turadi;
        - ~dialog.grab_set()~ — barça hodisalarni özida uşlaydi;
        - ~oyna.wait_window(dialog)~ — dialog yopilgunça kutadi.

        Dialogdan natija qaytariş uçun köpinça dialog **sinf** sifatida yoziladi va natija atributda saqlanadi (~self.natija~).
      `,
      code: r`
        import tkinter as tk

        class IsmDialogi(tk.Toplevel):
            def __init__(self, ota):
                super().__init__(ota)
                self.title("Yangi talaba")
                self.natija = None
                tk.Label(self, text="Ism:").pack(padx=20, pady=(15, 0))
                self.e = tk.Entry(self, width=25)
                self.e.pack(padx=20, pady=5)
                self.e.focus()
                tk.Button(self, text="OK", command=self.ok).pack(pady=10)
                self.transient(ota)        # ota oyna ustida
                self.grab_set()            # modal

            def ok(self):
                self.natija = self.e.get()
                self.destroy()

        oyna = tk.Tk()
        oyna.title("Asosiy oyna")
        royxat = tk.Listbox(oyna, width=30)
        royxat.pack(padx=15, pady=10)

        def qoshish():
            d = IsmDialogi(oyna)
            oyna.wait_window(d)            # dialog yopilgunça kutiş
            if d.natija:
                royxat.insert(tk.END, d.natija)

        tk.Button(oyna, text="Talaba qöşiş...", command=qoshish).pack(pady=(0, 15))
        oyna.mainloop()
      `,
      norun: true,
      check: ["Tkinterda qöşimça (ikkinçi) oyna qanday yaratiladi?", ["Yana bir ~tk.Tk()~", "~tk.Toplevel(oyna)~", "~tk.Window()~", "~oyna.new()~"], 1, "Dasturda bitta ~Tk~, qolgan oynalar ~Toplevel~ böladi."]
    },
    {
      t: "PyQt: QDialog va oynalar orasida ma'lumot",
      s: "exec(), accept/reject va signallar orqali uzatiş",
      b: r`
        PyQt da dialog oynalar ~QDialog~ dan meros oladi.
        - ~dialog.exec()~ — **modal** oçadi va natija qaytaradi (~Accepted~ yoki ~Rejected~);
        - ~dialog.show()~ — modal bölmagan holda oçadi;
        - dialog içida ~self.accept()~ (OK) yoki ~self.reject()~ (Bekor) çaqiriladi.

        ~QDialogButtonBox~ — standart OK/Cancel tugmalari töplami.

        ### Ma'lumot uzatiş usullari
        1. **Konstruktor orqali:** ~TahrirDialogi(self, talaba)~ — dialogga boşlanğiç ma'lumot beriş;
        2. **Metod orqali:** dialog yopilgandan keyin ~dialog.malumot()~ ni çaqiriş;
        3. **Signal orqali:** dialog ~pyqtSignal~ çiqaradi, asosiy oyna uni tinglaydi — modal bölmagan oynalar uçun eng yaxşi usul.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QMainWindow, QDialog, QLineEdit, QSpinBox,
                                     QFormLayout, QDialogButtonBox, QListWidget, QPushButton,
                                     QVBoxLayout, QWidget)

        class TalabaDialogi(QDialog):
            def __init__(self, ota=None, ism="", ball=0):
                super().__init__(ota)
                self.setWindowTitle("Talaba ma'lumotlari")
                self.ism = QLineEdit(ism)
                self.ball = QSpinBox(); self.ball.setRange(0, 100); self.ball.setValue(ball)
                tugmalar = QDialogButtonBox(QDialogButtonBox.StandardButton.Ok |
                                            QDialogButtonBox.StandardButton.Cancel)
                tugmalar.accepted.connect(self.accept)
                tugmalar.rejected.connect(self.reject)
                f = QFormLayout(self)
                f.addRow("Ism:", self.ism); f.addRow("Ball:", self.ball); f.addRow(tugmalar)

            def malumot(self):
                return self.ism.text(), self.ball.value()

        class Asosiy(QMainWindow):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Guruh jurnali")
                self.royxat = QListWidget()
                btn = QPushButton("Qöşiş...")
                btn.clicked.connect(self.qosh)
                w = QWidget(); l = QVBoxLayout(w)
                l.addWidget(self.royxat); l.addWidget(btn)
                self.setCentralWidget(w)

            def qosh(self):
                d = TalabaDialogi(self)
                if d.exec() == QDialog.DialogCode.Accepted:     # modal
                    ism, ball = d.malumot()
                    self.royxat.addItem(f"{ism} — {ball}")

        app = QApplication(sys.argv)
        a = Asosiy(); a.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["~QDialog~ ni **modal** holda oçuvçi metod?", ["~show()~", "~exec()~", "~open_modal()~", "~raise_()~"], 1, "~exec()~ dialog yopilgunça kutadi va natija qaytaradi."]
    },
    {
      t: "QStackedWidget va QTabWidget",
      s: "Bitta oyna içida bir neçta sahifa",
      b: r`
        Ba'zan yangi oyna oçiş örniga, bitta oyna içida **sahifalarni almaştiriş** qulayroq.

        **QStackedWidget** — sahifalar ustma-ust taxlangan, bir vaqtda faqat bittasi körinadi. ~setCurrentIndex(i)~ bilan almaştiriladi. Kiriş → asosiy sahifa ötişi, örnatiş ustasi (wizard) uçun mos.

        **QTabWidget** — yuqorida tablar, har bir tab — alohida sahifa. ~addTab(vidjet, "Nomi")~. Sozlamalar oynasi, köp bölimli formalar uçun mos.

        **QSplitter** — ikki panelni orasidagi çiziqni surib, öçamini özgartiriş imkonini beradi.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QStackedWidget, QTabWidget, QLabel,
                                     QLineEdit, QPushButton, QVBoxLayout)

        class Ilova(QStackedWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Kiriş va asosiy sahifa")
                self.resize(420, 260)

                # 0-sahifa: kiriş
                kirish = QWidget(); k = QVBoxLayout(kirish)
                self.login = QLineEdit(placeholderText="Login")
                btn = QPushButton("Kiriş")
                btn.clicked.connect(self.kir)
                k.addWidget(QLabel("Tizimga kiring")); k.addWidget(self.login); k.addWidget(btn)

                # 1-sahifa: tablar
                tablar = QTabWidget()
                tablar.addTab(QLabel("Bugungi darslar röyxati"), "Boş sahifa")
                tablar.addTab(QLabel("Baholar jadvali"), "Baholar")
                tablar.addTab(QLabel("Profil sozlamalari"), "Sozlamalar")

                self.addWidget(kirish)      # indeks 0
                self.addWidget(tablar)      # indeks 1

            def kir(self):
                if self.login.text():
                    self.setWindowTitle("Xuş kelibsiz, " + self.login.text())
                    self.setCurrentIndex(1)

        app = QApplication(sys.argv)
        i = Ilova(); i.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["Bir vaqtda faqat bitta sahifa körinadigan, ustma-ust taxlangan konteyner?", ["~QTabWidget~", "~QStackedWidget~", "~QSplitter~", "~QGroupBox~"], 1, "~QStackedWidget~ sahifalarni ~setCurrentIndex()~ bilan almaştiradi."]
    },
    {
      t: "MVC arxitekturasi",
      s: "Ma'lumot, köriniş va boşqaruvni ajratiş",
      b: r`
        Dastur kattalaşgan sari GUI kodi, ma'lumotlar bilan işlaş va biznes mantiq aralaşib ketadi. **MVC** (Model–View–Controller) bularni ajratadi:

        | Qism | Vazifasi | Misol |
        |---|---|---|
        | **Model** | ma'lumotlar va ular ustidagi amallar | ~TalabaModel~: qöşiş, öçiriş, saqlaş |
        | **View** | foydalanuvçiga körsatiş (GUI) | oyna, jadval, tugmalar |
        | **Controller** | View dagi hodisani Model ga yetkazadi | «Qöşiş» bosildi → ~model.qosh()~ |

        Afzalliklari:
        - Model ni GUI siz test qiliş mumkin (15-bob);
        - Tkinter örniga PyQt ga ötganda faqat View özgaradi;
        - jamoada har kim öz qismida işlaydi.

        Quyidagi Model qismi GUI ga boğliq emas, şuning uçun uni **brauzerda işga tuşira olasiz**.
      `,
      code: r`
        # MODEL — GUI dan mustaqil
        class TalabaModel:
            def __init__(self):
                self._talabalar = []
                self._kuzatuvchilar = []        # model özgarsa xabar olinadiganlar

            def kuzat(self, funksiya):
                self._kuzatuvchilar.append(funksiya)

            def _xabar_ber(self):
                for f in self._kuzatuvchilar:
                    f(self._talabalar)

            def qosh(self, ism, ball):
                if not ism or not 0 <= ball <= 100:
                    raise ValueError("Ism böş yoki ball notöğri")
                self._talabalar.append({"ism": ism, "ball": ball})
                self._xabar_ber()

            def ortaça(self):
                if not self._talabalar:
                    return 0
                return sum(t["ball"] for t in self._talabalar) / len(self._talabalar)

        # VIEW örniga hozirça oddiy konsol "köriniş"
        def konsol_view(talabalar):
            print("Jadval yangilandi:", [t["ism"] for t in talabalar])

        # CONTROLLER
        model = TalabaModel()
        model.kuzat(konsol_view)
        for ism, ball in [("Ali", 85), ("Zebo", 94), ("Bek", 71)]:
            model.qosh(ism, ball)
        print("Örtaça:", round(model.ortaça(), 1))
        try:
            model.qosh("", 50)
        except ValueError as e:
            print("Controller xatoni uşladi:", e)
      `,
      check: ["MVC da ma'lumotlarni saqlaş va ular ustidagi amallar qaysi qismga tegişli?", ["View", "Controller", "Model", "Router"], 2, "Model — ma'lumotlar va biznes mantiq."]
    }
  ],
  quiz: [
    ["Modal bölmagan (modeless) oyna qanday işlaydi?", ["Asosiy oynani bloklaydi", "Asosiy oyna bilan parallel işlaş mumkin", "Faqat bir soniya körinadi", "Uni yopib bölmaydi"], 1, "Modeless oyna asosiy oynani bloklamaydi."],
    ["Tkinterda Toplevel oynani modal qiluvçi metod?", ["~modal()~", "~grab_set()~", "~lock()~", "~focus()~"], 1, "~grab_set()~ barça hodisalarni şu oynaga yönaltiradi."],
    ["Nega Tkinter dasturida ikkita ~tk.Tk()~ yaratmaslik kerak?", ["Bu ruxsat etilmagan sintaksis", "Ikki alohida Tcl interpretator yaratilib, özgaruvçilar va rasmlar notöğri işlaydi", "Ikkinçisi körinmaydi", "Dastur sekinlaşadi xolos"], 1, "Bitta ~Tk~ + kerakli miqdorda ~Toplevel~ — töğri yondaşuv."],
    ["~QDialog~ içida «OK» bosilganda qaysi metod çaqiriladi?", ["~self.close()~", "~self.accept()~", "~self.ok()~", "~self.done()~"], 1, "~accept()~ dialogni ~Accepted~ natija bilan yopadi."],
    ["~d.exec() == QDialog.DialogCode.Accepted~ tekşiruvi nimani bildiradi?", ["Dialog oçildimi", "Foydalanuvçi OK ni bosdimi", "Dialogda xato bormi", "Dialog modal emasmi"], 1, "~exec()~ foydalanuvçi tanlovini qaytaradi."],
    ["Tablar bilan sahifalarni almaştiruvçi vidjet?", ["~QStackedWidget~", "~QTabWidget~", "~QListWidget~", "~QFrame~"], 1, "~QTabWidget.addTab(sahifa, \"Nom\")~."],
    ["Modal bölmagan oynadan asosiy oynaga ma'lumot uzatişning eng mos usuli?", ["Global özgaruvçi", "Öz signali (~pyqtSignal~)", "Faylga yozib öqiş", "~print()~"], 1, "Signal–slot oynalarni bir-biriga qattiq boğlamasdan ma'lumot uzatadi."],
    ["MVC da «View» ning vazifasi?", ["Ma'lumotlarni saqlaş", "Ma'lumotlarni foydalanuvçiga körsatiş", "Bazaga ulaniş", "Testlaş"], 1, "View — interfeys qismi."],
    ["MVC ning asosiy afzalligi?", ["Kod qisqaradi", "Qismlar ajratiladi: test qiliş va özgartiriş osonlaşadi", "Dastur tezroq işlaydi", "GUI kerak bölmaydi"], 1, "Mas'uliyatlar ajratilgani uçun har bir qismni alohida özgartiriş va test qiliş mumkin."],
    ["Tkinterda dialog yopilgunça kodni töxtatib turuvçi metod?", ["~oyna.wait_window(d)~", "~d.exec()~", "~time.sleep()~", "~d.join()~"], 0, "~wait_window~ oyna yöq qilingunça kutadi."]
  ]
});
