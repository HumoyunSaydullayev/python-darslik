addChapter({
  n: 9,
  title: "GUI: Tkinter",
  desc: "Grafik interfeys asoslari: oyna, vidjetlar, joylaştiriş (pack, grid, place), hodisalar, özgaruvçilar, xabar oynalari va kalkulyator loyihasi.",
  lessons: [
    {
      t: "GUI va birinçi oyna",
      s: "Tk(), mainloop() va hodisalarga asoslangan dasturlaş",
      b: r`
        **GUI** (Graphical User Interface) — tugmalar, matn maydonlari va menyular orqali boşqariladigan dastur. Hozirgaça biz faqat konsol dasturlarini yozdik.

        **Tkinter** — Python bilan birga keladigan standart GUI kutubxona. Örnatiş şart emas: ~import tkinter as tk~.

        Har bir Tkinter dasturi uç qismdan iborat:
        1. **Asosiy oyna** yaratiş: ~oyna = tk.Tk()~;
        2. **Vidjetlar** (tugma, yozuv, maydon) qöşiş va joylaştiriş;
        3. **Hodisalar sikli**: ~oyna.mainloop()~ — dastur foydalanuvçi harakatini kutib turadi.

        Bu **hodisalarga asoslangan dasturlaş** (event-driven): kod yuqoridan pastga bir marta bajarilib tugamaydi, balki foydalanuvçi tugmani bosganda tegişli funksiya çaqiriladi.

        > GUI kodi brauzerda işlamaydi — bu bobdagi misollarni nusxalab, kompyuteringizda (IDLE, VS Code yoki PyCharm) işga tuşiring.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Birinçi oynam")
        oyna.geometry("400x250")          # eni x böyi
        oyna.resizable(False, False)       # öçamini özgartirib bölmaydi
        oyna.configure(bg="#f6f3ec")

        yozuv = tk.Label(oyna, text="Salom, Tkinter!", font=("Arial", 20), bg="#f6f3ec")
        yozuv.pack(pady=40)

        oyna.mainloop()                    # hodisalar sikli
      `,
      norun: true,
      check: ["Tkinter oynasini oçiq uşlab, hodisalarni kutib turuvçi metod?", ["~oyna.run()~", "~oyna.mainloop()~", "~oyna.show()~", "~oyna.start()~"], 1, "~mainloop()~ — oyna yopilgunça işlaydigan hodisalar sikli."]
    },
    {
      t: "Asosiy vidjetlar",
      s: "Label, Button, Entry, Text, Checkbutton, Radiobutton, Listbox",
      b: r`
        **Vidjet** — oynadagi har bir element. Har bir vidjet birinçi argument sifatida **ota elementni** (oyna yoki ramka) oladi.

        | Vidjet | Vazifasi |
        |---|---|
        | ~Label~ | matn yoki rasm körsatiş |
        | ~Button~ | bosiladigan tugma (~command=~ funksiya) |
        | ~Entry~ | bir qatorli matn maydoni |
        | ~Text~ | köp qatorli matn maydoni |
        | ~Checkbutton~ | belgilaş katakçasi (ha/yöq) |
        | ~Radiobutton~ | bir neçta variantdan bittasini tanlaş |
        | ~Listbox~ | elementlar röyxati |
        | ~Frame~ | boşqa vidjetlarni guruhlaş uçun ramka |

        ~Entry~ dan matn oliş — ~entry.get()~, tozalaş — ~entry.delete(0, tk.END)~. Vidjet xossasini keyin özgartiriş: ~yozuv.config(text="yangi")~.

        !> ~command=salom~ deb yozing, ~command=salom()~ emas! Qavs bilan yozsangiz, funksiya tugma bosilganda emas, dastur boşlanişida bir marta çaqiriladi.
      `,
      code: r`
        import tkinter as tk

        def salomlash():
            ism = maydon.get().strip()
            natija.config(text=f"Salom, {ism}!" if ism else "Ismingizni kiriting")

        oyna = tk.Tk()
        oyna.title("Salomlaşuv")
        oyna.geometry("320x200")

        tk.Label(oyna, text="Ismingiz:").pack(pady=(15, 0))
        maydon = tk.Entry(oyna, width=25, font=("Arial", 12))
        maydon.pack(pady=5)

        tk.Button(oyna, text="Salomlaş", command=salomlash,
                  bg="#2d5ea8", fg="white", padx=12).pack(pady=5)

        natija = tk.Label(oyna, text="", font=("Arial", 14, "bold"))
        natija.pack(pady=10)

        oyna.mainloop()
      `,
      norun: true,
      check: ["Tugma bosilganda ~f~ funksiyasi çaqirilişi uçun töğri yozuv?", ["~Button(text=\"OK\", command=f())~", "~Button(text=\"OK\", command=f)~", "~Button(text=\"OK\", click=f)~", "~Button(text=\"OK\", onclick=\"f\")~"], 1, "Funksiyaning özi (qavssiz) uzatiladi — Tkinter uni keyin çaqiradi."]
    },
    {
      t: "Joylaştiriş: pack, grid, place",
      s: "Vidjetlarni oynada tartiblaş",
      b: r`
        Vidjet yaratilgandan keyin uni oynaga **joylaştiriş** kerak, aks holda u körinmaydi. Tkinterda uç xil joylaştiriş boşqaruvçisi bor:

        | Usul | Qanday işlaydi | Qaçon qulay |
        |---|---|---|
        | ~pack()~ | vidjetlarni ketma-ket taxlaydi (~side="left"~, ~fill~, ~expand~) | oddiy, vertikal/gorizontal tartib |
        | ~grid()~ | jadval: ~row~ va ~column~ böyiça | formalar, kalkulyator |
        | ~place()~ | aniq koordinata: ~x~, ~y~ | maxsus holatlar |

        !> Bitta ota element (oyna yoki ramka) içida ~pack~ va ~grid~ ni aralaştirmang — dastur qotib qoladi. Har xil usul kerak bölsa, alohida ~Frame~ lardan foydalaning.

        ~padx~, ~pady~ — taşqi boşliq; ~sticky="we"~ (grid) — vidjetni katak bölab çözadi.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Röyxatdan ötiş")

        forma = tk.Frame(oyna, padx=20, pady=20)
        forma.pack()

        maydonlar = ["Ism", "Familiya", "Guruh", "Telefon"]
        kirishlar = {}
        for i, nom in enumerate(maydonlar):
            tk.Label(forma, text=nom + ":").grid(row=i, column=0, sticky="e", pady=4)
            e = tk.Entry(forma, width=28)
            e.grid(row=i, column=1, pady=4, padx=(8, 0))
            kirishlar[nom] = e

        def saqla():
            print({k: v.get() for k, v in kirishlar.items()})

        tk.Button(forma, text="Saqlaş", command=saqla).grid(
            row=len(maydonlar), column=0, columnspan=2, sticky="we", pady=(12, 0))

        oyna.mainloop()
      `,
      norun: true,
      check: ["Jadval (qator va ustun) böyiça joylaştiruvçi usul?", ["~pack()~", "~grid()~", "~place()~", "~table()~"], 1, "~grid(row=..., column=...)~ — jadval şaklida joylaştiriş."]
    },
    {
      t: "Hodisalar va Tkinter özgaruvçilari",
      s: "bind(), StringVar, IntVar, BooleanVar",
      b: r`
        ~command=~ faqat tugma bosilişini uşlaydi. Boşqa hodisalar uçun ~bind()~ işlatiladi:

        | Hodisa | Qaçon |
        |---|---|
        | ~"<Button-1>"~ | siçqonçaning çap tugmasi bosilganda |
        | ~"<Return>"~ | Enter bosilganda |
        | ~"<KeyRelease>"~ | istalgan tugma qöyib yuborilganda |
        | ~"<Motion>"~ | siçqonça harakatlanganda |

        Hodisa funksiyasi ~event~ argumentini oladi: ~event.x~, ~event.y~, ~event.keysym~.

        ### Tkinter özgaruvçilari
        ~StringVar~, ~IntVar~, ~DoubleVar~, ~BooleanVar~ — vidjet bilan **avtomatik boğlanadigan** özgaruvçilar. ~var.set(...)~ qilinsa, vidjet darhol yangilanadi; ~var.get()~ joriy qiymatni beradi. ~Checkbutton~ va ~Radiobutton~ ular bilan işlaydi.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Hodisalar")
        oyna.geometry("360x260")

        matn = tk.StringVar()
        uzunlik = tk.StringVar(value="0 ta belgi")
        qoida = tk.BooleanVar(value=False)

        e = tk.Entry(oyna, textvariable=matn, width=30)
        e.pack(pady=10)
        tk.Label(oyna, textvariable=uzunlik).pack()

        def yozilganda(event):
            uzunlik.set(f"{len(matn.get())} ta belgi")
        e.bind("<KeyRelease>", yozilganda)
        e.bind("<Return>", lambda event: print("Enter:", matn.get()))

        tk.Checkbutton(oyna, text="Qoidalarga roziman", variable=qoida).pack(pady=8)

        daraja = tk.StringVar(value="boşlanğiç")
        for d in ["boşlanğiç", "örta", "yuqori"]:
            tk.Radiobutton(oyna, text=d, value=d, variable=daraja).pack(anchor="w", padx=120)

        tk.Button(oyna, text="Tekşir",
                  command=lambda: print(qoida.get(), daraja.get())).pack(pady=8)
        oyna.mainloop()
      `,
      norun: true,
      check: ["Enter tugmasi bosilişini uşlaş uçun qaysi hodisa nomi işlatiladi?", ["~\"<Enter>\"~", "~\"<Return>\"~", "~\"<Key-Enter>\"~", "~\"<Submit>\"~"], 1, "Tkinterda Enter tugmasi ~<Return>~ deb ataladi (~<Enter>~ — siçqonça vidjet ustiga kelişi)."]
    },
    {
      t: "messagebox, menyu va ttk",
      s: "Xabar oynalari, menyu satri va zamonaviy vidjetlar",
      b: r`
        **messagebox** — tayyor dialog oynalari:
        - ~showinfo~, ~showwarning~, ~showerror~ — xabar körsatiş;
        - ~askyesno~, ~askokcancel~ — savol berib, ~True/False~ qaytariş.

        **filedialog** — fayl tanlaş oynasi: ~askopenfilename()~, ~asksaveasfilename()~.

        **Menu** — oyna yuqorisidagi menyu satri: ~add_cascade~ bilan bölimlar, ~add_command~ bilan bandlar qöşiladi.

        **ttk** (themed Tkinter) — operatsion tizim uslubidagi zamonaviyroq vidjetlar: ~ttk.Button~, ~ttk.Combobox~ (oçiladigan röyxat), ~ttk.Progressbar~, ~ttk.Treeview~ (jadval).
      `,
      code: r`
        import tkinter as tk
        from tkinter import ttk, messagebox, filedialog

        oyna = tk.Tk()
        oyna.title("Menyu va dialoglar")
        oyna.geometry("420x240")

        def ochish():
            yol = filedialog.askopenfilename(filetypes=[("Matn", "*.txt")])
            if yol:
                messagebox.showinfo("Tanlandi", yol)

        def chiqish():
            if messagebox.askyesno("Çiqiş", "Haqiqatan ham çiqmoqçimisiz?"):
                oyna.destroy()

        menyu = tk.Menu(oyna)
        fayl = tk.Menu(menyu, tearoff=0)
        fayl.add_command(label="Oçiş...", command=ochish)
        fayl.add_separator()
        fayl.add_command(label="Çiqiş", command=chiqish)
        menyu.add_cascade(label="Fayl", menu=fayl)
        oyna.config(menu=menyu)

        ttk.Label(oyna, text="Fanni tanlang:").pack(pady=(25, 5))
        fan = ttk.Combobox(oyna, values=["Python", "Matematika", "Fizika"], state="readonly")
        fan.current(0)
        fan.pack()
        ttk.Button(oyna, text="Tasdiqlaş",
                   command=lambda: messagebox.showinfo("Fan", fan.get())).pack(pady=15)
        oyna.mainloop()
      `,
      norun: true,
      check: ["Foydalanuvçiga «Ha / Yöq» savolini beruvçi funksiya?", ["~messagebox.showinfo~", "~messagebox.askyesno~", "~messagebox.showerror~", "~filedialog.askyes~"], 1, "~askyesno~ ~True~ yoki ~False~ qaytaradi."]
    },
    {
      t: "Loyiha: kalkulyator",
      s: "Barça bilimlarni birlaştiramiz",
      b: r`
        Endi ~grid~, tugmalar, ~StringVar~ va hodisalarni birlaştirib, töliq işlaydigan kalkulyator yasaymiz.

        Asosiy ğoyalar:
        - tugmalar sikl içida yaratiladi — kod qisqa bölib qoladi;
        - ~lambda b=belgi: bosildi(b)~ — sikl özgaruvçisini tugmaga «muzlatib» uzatiş usuli;
        - natija ~eval()~ bilan hisoblanadi va ~try/except~ bilan xatolar uşlanadi.

        !> ~eval()~ ni foydalanuvçi kiritgan ixtiyoriy matnga işlatiş xavfli. Bu yerda faqat tugmalar orqali kiritiladigan raqam va amallarga ruxsat beramiz.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Kalkulyator")
        oyna.resizable(False, False)

        ifoda = tk.StringVar()
        tk.Entry(oyna, textvariable=ifoda, font=("Arial", 22), justify="right",
                 bd=8, relief="flat", width=14).grid(row=0, column=0, columnspan=4, pady=6)

        def bosildi(belgi):
            if belgi == "C":
                ifoda.set("")
            elif belgi == "=":
                try:
                    ifoda.set(str(eval(ifoda.get())))
                except (SyntaxError, ZeroDivisionError):
                    ifoda.set("Xato")
            else:
                ifoda.set(ifoda.get() + belgi)

        tugmalar = ["7", "8", "9", "/",
                    "4", "5", "6", "*",
                    "1", "2", "3", "-",
                    "C", "0", "=", "+"]
        for i, b in enumerate(tugmalar):
            rang = "#ffc933" if b == "=" else ("#e9e4d8" if b in "/*-+C" else "white")
            tk.Button(oyna, text=b, width=5, height=2, font=("Arial", 16), bg=rang,
                      command=lambda b=b: bosildi(b)).grid(row=1 + i // 4, column=i % 4, padx=2, pady=2)

        oyna.bind("<Return>", lambda e: bosildi("="))
        oyna.mainloop()
      `,
      norun: true,
      check: ["Nega siklda ~command=lambda b=b: bosildi(b)~ deb yoziladi?", ["Tezroq işlaşi uçun", "Har bir tugma öz belgisini «eslab qolişi» uçun", "lambda boşqa holatda işlamaydi", "Xotirani tejaş uçun"], 1, "~b=b~ joriy qiymatni standart argumentga saqlaydi; aks holda barça tugmalar oxirgi belgini oladi."]
    }
  ],
  quiz: [
    ["Tkinter asosiy oynasi qanday yaratiladi?", ["~tk.Window()~", "~tk.Tk()~", "~tk.Main()~", "~tk.Frame()~"], 1, "~Tk()~ — dasturning asosiy oynasi."],
    ["Bir qatorli matn kiritiş maydoni qaysi vidjet?", ["~Label~", "~Text~", "~Entry~", "~Listbox~"], 2, "~Entry~ — bir qatorli, ~Text~ — köp qatorli."],
    ["~Entry~ dagi matnni oliş metodi?", ["~e.text~", "~e.get()~", "~e.value()~", "~e.read()~"], 1, "~get()~ maydondagi joriy matnni qaytaradi."],
    ["Bitta ramka içida ~pack()~ va ~grid()~ ni birga işlatsa nima böladi?", ["Hammasi yaxşi işlaydi", "Dastur qotib qoliş xavfi bor", "~grid~ avtomatik ~pack~ ga aylanadi", "Sintaksis xatosi"], 1, "Ikki boşqaruvçi bir-biri bilan «kelişa olmay» qotib qoladi."],
    ["Label matnini dastur davomida özgartiriş usuli?", ["~label.text = \"x\"~", "~label.config(text=\"x\")~", "~label.set(\"x\")~", "~label.update(\"x\")~"], 1, "~config()~ (yoki ~configure()~) vidjet xossalarini özgartiradi."],
    ["Vidjet bilan avtomatik boğlanadigan matn özgaruvçisi?", ["~str~", "~tk.StringVar~", "~tk.TextVar~", "~tk.Label~"], 1, "~StringVar~ özgarsa, unga boğlangan vidjet ham yangilanadi."],
    ["~widget.bind(\"<Button-1>\", f)~ qaçon ~f~ ni çaqiradi?", ["Klaviaturada 1 bosilganda", "Siçqonçaning çap tugmasi bosilganda", "Birinçi tugma yaratilganda", "Oyna yopilganda"], 1, "~Button-1~ — siçqonçaning çap tugmasi."],
    ["Oçiladigan röyxat (dropdown) uçun qaysi ttk vidjeti?", ["~ttk.Listbox~", "~ttk.Combobox~", "~ttk.Menu~", "~ttk.Entry~"], 1, "~Combobox~ — oçiladigan tanlov röyxati."],
    ["Oynani dasturdan yopiş metodi?", ["~oyna.close()~", "~oyna.destroy()~", "~oyna.exit()~", "~oyna.quit_window()~"], 1, "~destroy()~ oynani va uning vidjetlarini yöq qiladi."],
    ["Tkinter dasturlari qaysi yondaşuvga asoslangan?", ["Protsedurali, yuqoridan pastga", "Hodisalarga asoslangan (event-driven)", "Parallel hisoblaş", "Funksional"], 1, "Dastur foydalanuvçi hodisalarini kutadi va ularga javob beradi."]
  ]
});
