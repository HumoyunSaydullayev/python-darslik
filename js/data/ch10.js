addChapter({
  n: 10,
  title: "GUI: PyQt6",
  desc: "PyQt6 bilan professional interfeyslar: QApplication, vidjetlar, layoutlar, signal va slotlar, QSS uslublar, Qt Designer va jadvallar.",
  lessons: [
    {
      t: "PyQt6 ga kiriş",
      s: "Örnatiş, QApplication va birinçi oyna",
      b: r`
        **PyQt6** — C++ da yozilgan kuçli **Qt** freymvorkining Python versiyasi. Tkinterga nisbatan zamonaviy köriniş, boy vidjetlar töplami va professional vositalar (Qt Designer) beradi. Telegram Desktop, VirtualBox kabi dasturlar Qt asosida yaratilgan.

        Örnatiş: ~pip install PyQt6~.

        Har bir PyQt dasturi:
        1. ~QApplication~ obyektini yaratadi (dasturda faqat bitta);
        2. oyna (~QWidget~ yoki ~QMainWindow~) yaratib, ~show()~ qiladi;
        3. ~app.exec()~ bilan hodisalar siklini işga tuşiradi.

        | | Tkinter | PyQt6 |
        |---|---|---|
        | Örnatiş | Python bilan birga | ~pip install PyQt6~ |
        | Köriniş | oddiy | zamonaviy, uslublanadigan |
        | Vidjetlar | asosiy | juda köp (jadval, daraxt, grafik) |
        | Vizual muharrir | yöq | Qt Designer |
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import QApplication, QWidget, QLabel

        app = QApplication(sys.argv)

        oyna = QWidget()
        oyna.setWindowTitle("Birinçi PyQt oynam")
        oyna.resize(420, 220)

        yozuv = QLabel("Salom, PyQt6!", oyna)
        yozuv.move(140, 90)

        oyna.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["PyQt dasturida hodisalar siklini işga tuşiruvçi qator?", ["~oyna.mainloop()~", "~app.exec()~", "~app.run()~", "~oyna.start()~"], 1, "~QApplication.exec()~ hodisalar siklini boşlaydi."]
    },
    {
      t: "Asosiy vidjetlar",
      s: "QLabel, QPushButton, QLineEdit, QTextEdit, QCheckBox, QComboBox, QSpinBox",
      b: r`
        | Vidjet | Vazifasi | Asosiy metodlar |
        |---|---|---|
        | ~QLabel~ | matn/rasm | ~setText()~, ~text()~ |
        | ~QPushButton~ | tugma | ~clicked~ signali |
        | ~QLineEdit~ | bir qatorli maydon | ~text()~, ~setPlaceholderText()~ |
        | ~QTextEdit~ | köp qatorli matn | ~toPlainText()~ |
        | ~QCheckBox~ | katakça | ~isChecked()~ |
        | ~QComboBox~ | oçiladigan röyxat | ~addItems()~, ~currentText()~ |
        | ~QSpinBox~ | son tanlaş | ~value()~, ~setRange()~ |
        | ~QMessageBox~ | xabar oynasi | ~information()~, ~question()~ |

        Odatda oyna ~QWidget~ yoki ~QMainWindow~ dan **meros olgan sinf** sifatida yoziladi — bu OOP bilimlarimizni amalda qöllaş.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QLabel, QLineEdit,
                                     QPushButton, QComboBox, QSpinBox, QVBoxLayout, QMessageBox)

        class Anketa(QWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Talaba anketasi")
                self.ism = QLineEdit(placeholderText="Ism familiya")
                self.fan = QComboBox()
                self.fan.addItems(["Python", "Ma'lumotlar bazasi", "Veb dasturlaş"])
                self.kurs = QSpinBox()
                self.kurs.setRange(1, 4)
                tugma = QPushButton("Yuboriş")
                tugma.clicked.connect(self.yubor)

                l = QVBoxLayout(self)
                for w in [QLabel("Ism:"), self.ism, QLabel("Fan:"), self.fan,
                          QLabel("Kurs:"), self.kurs, tugma]:
                    l.addWidget(w)

            def yubor(self):
                QMessageBox.information(self, "Qabul qilindi",
                    f"{self.ism.text()}, {self.kurs.value()}-kurs, {self.fan.currentText()}")

        app = QApplication(sys.argv)
        w = Anketa(); w.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["~QLineEdit~ dagi matnni oliş metodi?", ["~get()~", "~text()~", "~value()~", "~toPlainText()~"], 1, "~QLineEdit.text()~; köp qatorli ~QTextEdit~ uçun esa ~toPlainText()~."]
    },
    {
      t: "Layoutlar",
      s: "QVBoxLayout, QHBoxLayout, QGridLayout, QFormLayout",
      b: r`
        Vidjetlarni ~move(x, y)~ bilan qöl bilan joylaştiriş noqulay: oyna kattalaşganda tartib buziladi. **Layout** (joylaşuv) vidjetlarni avtomatik tartiblaydi va oyna öçamiga moslaştiradi.

        | Layout | Tartib |
        |---|---|
        | ~QVBoxLayout~ | vertikal (ustma-ust) |
        | ~QHBoxLayout~ | gorizontal (yonma-yon) |
        | ~QGridLayout~ | jadval: ~addWidget(w, qator, ustun)~ |
        | ~QFormLayout~ | «yozuv: maydon» juftliklari — formalar uçun |

        Layoutlarni bir-birining içiga joylaş mumkin: ~asosiy.addLayout(tugmalar_qatori)~. ~addStretch()~ böş joyni egallab, vidjetlarni çetga suradi.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QLineEdit, QPushButton,
                                     QFormLayout, QHBoxLayout, QVBoxLayout)

        app = QApplication(sys.argv)
        oyna = QWidget()
        oyna.setWindowTitle("Kiriş")

        forma = QFormLayout()
        forma.addRow("Login:", QLineEdit())
        parol = QLineEdit()
        parol.setEchoMode(QLineEdit.EchoMode.Password)
        forma.addRow("Parol:", parol)

        tugmalar = QHBoxLayout()
        tugmalar.addStretch()                  # tugmalarni öngga suradi
        tugmalar.addWidget(QPushButton("Bekor qiliş"))
        tugmalar.addWidget(QPushButton("Kiriş"))

        asosiy = QVBoxLayout(oyna)
        asosiy.addLayout(forma)
        asosiy.addLayout(tugmalar)

        oyna.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["«Yozuv: maydon» juftliklaridan iborat forma uçun eng qulay layout?", ["~QHBoxLayout~", "~QGridLayout~", "~QFormLayout~", "~QStackedLayout~"], 2, "~QFormLayout.addRow(\"Yozuv:\", maydon)~."]
    },
    {
      t: "Signal va slotlar",
      s: "Qt da hodisalarni boşqariş",
      b: r`
        Qt da hodisalar **signal va slot** mexanizmi orqali boşqariladi:
        - **signal** — vidjetda biror narsa yuz berganini bildiradi: ~clicked~, ~textChanged~, ~valueChanged~, ~currentIndexChanged~;
        - **slot** — signalga javoban çaqiriladigan funksiya yoki metod.

        Ular ~signal.connect(slot)~ bilan boğlanadi. Bitta signalni bir neçta slotga, bir neçta signalni bitta slotga ulaş mumkin.

        Signal ma'lumot ham uzatadi: ~textChanged~ yangi matnni, ~valueChanged~ yangi sonni slotga argument qilib beradi.

        Öz signalingizni ham yarata olasiz: ~pyqtSignal~ yordamida.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import QApplication, QWidget, QSlider, QLabel, QLineEdit, QVBoxLayout
        from PyQt6.QtCore import Qt

        class Demo(QWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Signal va slotlar")
                self.slayder = QSlider(Qt.Orientation.Horizontal)
                self.slayder.setRange(0, 100)
                self.qiymat = QLabel("0")
                self.maydon = QLineEdit(placeholderText="Biror narsa yozing...")
                self.teskari = QLabel("")

                self.slayder.valueChanged.connect(self.qiymat_ozgardi)
                self.maydon.textChanged.connect(lambda t: self.teskari.setText(t[::-1]))

                l = QVBoxLayout(self)
                for w in [self.slayder, self.qiymat, self.maydon, self.teskari]:
                    l.addWidget(w)

            def qiymat_ozgardi(self, v):          # slot: yangi qiymatni oladi
                self.qiymat.setText(f"{v}%")

        app = QApplication(sys.argv)
        d = Demo(); d.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["Tugma bosilganda ~self.saqla~ metodini çaqiriş uçun töğri yozuv?", ["~btn.clicked(self.saqla)~", "~btn.clicked.connect(self.saqla)~", "~btn.connect(\"clicked\", self.saqla())~", "~btn.onClick = self.saqla~"], 1, "Signal ~connect()~ orqali slotga ulanadi; metod qavssiz uzatiladi."]
    },
    {
      t: "QMainWindow va QSS uslublar",
      s: "Menyu, asboblar paneli, holat satri va CSS-ga öxşaş uslublaş",
      b: r`
        **QMainWindow** — tayyor tuzilmaga ega asosiy oyna: menyu satri (~menuBar()~), asboblar paneli (~addToolBar()~), markaziy vidjet (~setCentralWidget()~) va holat satri (~statusBar()~).

        Menyu bandlari va asboblar paneli tugmalari **QAction** obyektlari orqali yaratiladi — bitta action bir vaqtda menyuda ham, panelda ham bölişi mumkin. ~setShortcut("Ctrl+S")~ bilan klaviatura yorliği beriladi.

        ### QSS — Qt Style Sheets
        Vidjetlar köriniş **CSS ga öxşaş** sintaksis bilan özgartiriladi: ~setStyleSheet("QPushButton { background: #2d5ea8; color: white; }")~. Holatlar ham bor: ~:hover~, ~:pressed~, ~:disabled~.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import QApplication, QMainWindow, QTextEdit, QFileDialog
        from PyQt6.QtGui import QAction

        class Muharrir(QMainWindow):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Mini muharrir")
                self.resize(640, 420)
                self.matn = QTextEdit()
                self.setCentralWidget(self.matn)

                saqla = QAction("Saqlaş", self)
                saqla.setShortcut("Ctrl+S")
                saqla.triggered.connect(self.saqla)

                fayl = self.menuBar().addMenu("Fayl")
                fayl.addAction(saqla)
                self.addToolBar("Asosiy").addAction(saqla)
                self.matn.textChanged.connect(
                    lambda: self.statusBar().showMessage(f"{len(self.matn.toPlainText())} belgi"))

            def saqla(self):
                yol, _ = QFileDialog.getSaveFileName(self, "Saqlaş", "", "Matn (*.txt)")
                if yol:
                    with open(yol, "w", encoding="utf-8") as f:
                        f.write(self.matn.toPlainText())
                    self.statusBar().showMessage("Saqlandi: " + yol, 3000)

        app = QApplication(sys.argv)
        app.setStyleSheet("""
            QMainWindow { background: #f6f3ec; }
            QTextEdit { font: 14px 'Consolas'; border: 1px solid #ccc; border-radius: 6px; }
            QToolBar QToolButton:hover { background: #ffc933; }
        """)
        m = Muharrir(); m.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["PyQt vidjetlarini uslublaş uçun qaysi usul işlatiladi?", ["~setColor()~", "~setStyleSheet()~ (QSS)", "~configure(bg=...)~", "~setTheme()~"], 1, "QSS — CSS ga öxşaş uslub jadvallari, ~setStyleSheet()~ bilan beriladi."]
    },
    {
      t: "Qt Designer va QTableWidget",
      s: "Vizual loyihalaş va jadval bilan işlaş",
      b: r`
        **Qt Designer** — interfeysni siçqonça bilan çizib loyihalaş vositasi (~pip install pyqt6-tools~ yoki Qt Creator bilan keladi). Natija ~.ui~ (XML) fayl bölib saqlanadi.

        ~.ui~ faylni işlatişning ikki usuli:
        1. **Dinamik yuklaş:** ~uic.loadUi("oyna.ui", self)~ — dastur işlayotganda;
        2. **Python kodiga aylantiriş:** ~pyuic6 oyna.ui -o oyna_ui.py~.

        **QTableWidget** — qator va ustunlardan iborat jadval:
        - ~setRowCount()~, ~setColumnCount()~, ~setHorizontalHeaderLabels()~;
        - katakni töldiriş: ~setItem(qator, ustun, QTableWidgetItem("matn"))~;
        - tanlangan qator: ~currentRow()~.

        Keyingi boblarda bu jadvalni SQLite bazasi bilan boğlaymiz.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QTableWidget, QTableWidgetItem,
                                     QPushButton, QVBoxLayout, QHeaderView)

        talabalar = [("Ali Valiyev", "ISEE-21", 85),
                     ("Zebo Karimova", "ISEE-22", 94),
                     ("Bek Toirov", "ISEE-21", 71)]

        class Jadval(QWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Talabalar")
                self.resize(520, 300)
                self.t = QTableWidget(len(talabalar), 3)
                self.t.setHorizontalHeaderLabels(["Ism", "Guruh", "Ball"])
                self.t.horizontalHeader().setSectionResizeMode(QHeaderView.ResizeMode.Stretch)
                for i, qator in enumerate(talabalar):
                    for j, qiymat in enumerate(qator):
                        self.t.setItem(i, j, QTableWidgetItem(str(qiymat)))

                btn = QPushButton("Tanlanganni körsat")
                btn.clicked.connect(lambda: print(talabalar[self.t.currentRow()]))
                l = QVBoxLayout(self)
                l.addWidget(self.t); l.addWidget(btn)

        # Qt Designer da çizilgan oynani yuklaş:
        # from PyQt6 import uic
        # uic.loadUi("asosiy.ui", self)

        app = QApplication(sys.argv)
        j = Jadval(); j.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["Qt Designer yaratgan ~.ui~ faylni dastur işlayotganda yuklaydigan funksiya?", ["~QFile.open()~", "~uic.loadUi()~", "~QDesigner.load()~", "~import oyna.ui~"], 1, "~PyQt6.uic.loadUi(\"fayl.ui\", self)~."]
    }
  ],
  quiz: [
    ["PyQt dasturida ~QApplication~ obyekti neçta bölişi kerak?", ["Har bir oyna uçun bitta", "Faqat bitta", "Kamida ikkita", "Umuman kerak emas"], 1, "Butun dastur uçun bitta ~QApplication~."],
    ["Tugma vidjeti PyQt da qanday ataladi?", ["~QButton~", "~QPushButton~", "~QClick~", "~Button~"], 1, "~QPushButton~."],
    ["Vidjetlarni vertikal joylaştiruvçi layout?", ["~QHBoxLayout~", "~QVBoxLayout~", "~QGridLayout~", "~QFormLayout~"], 1, "V — vertical."],
    ["~QLineEdit~ matni özgarganda çiqadigan signal?", ["~clicked~", "~textChanged~", "~valueChanged~", "~changed~"], 1, "~textChanged~ yangi matnni slotga uzatadi."],
    ["Signal va slot qaysi metod bilan boğlanadi?", ["~bind()~", "~connect()~", "~link()~", "~attach()~"], 1, "~signal.connect(slot)~."],
    ["~QMainWindow~ ning markaziy vidjetini belgilovçi metod?", ["~setMainWidget()~", "~setCentralWidget()~", "~addWidget()~", "~setCenter()~"], 1, "~setCentralWidget()~."],
    ["Parol maydonida belgilarni yaşiriş uçun nima qilinadi?", ["~setHidden(True)~", "~setEchoMode(QLineEdit.EchoMode.Password)~", "~setPassword()~", "~setVisible(False)~"], 1, "EchoMode Password belgilarni nuqtalarga almaştiradi."],
    ["QSS da tugma ustiga siçqonça kelgandagi uslub qanday yoziladi?", ["~QPushButton.hover~", "~QPushButton:hover~", "~QPushButton[hover]~", "~hover(QPushButton)~"], 1, "CSS dagi kabi, psevdo-holat ikki nuqta bilan."],
    ["~QTableWidget~ katagiga qiymat qöyiş usuli?", ["~t.set(i, j, \"x\")~", "~t.setItem(i, j, QTableWidgetItem(\"x\"))~", "~t[i][j] = \"x\"~", "~t.insert(i, j, \"x\")~"], 1, "Katakka ~QTableWidgetItem~ obyekti qöyiladi."],
    ["~pyuic6 oyna.ui -o oyna_ui.py~ buyruği nima qiladi?", ["Dasturni işga tuşiradi", "~.ui~ faylni Python kodiga aylantiradi", "PyQt6 ni örnatadi", "Faylni öçiradi"], 1, "pyuic6 — UI kompilyatori."]
  ]
});
