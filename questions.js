const questions = [
  {
    question: "Qaysi to`plam A={0,1,2,3,4,5} B={3,4,5,6,7} uchun universal hisoblanadi?",
    options: ["{0,1,2,3,4,5,6,7}", "{Ø}", "{0,1,2,…,6}", "{0,1,2,3}"],
    answer: 0,
  },
  {
    question: "Qaysi to`plam X={1,2,3,4,5,6,7} to`plamining to`plam ostisi hisoblanadi?",
    options: ["{1,2,3}", "{6,8,9,10}", "{0,1,2,3}", "{5,6,7,8}"],
    answer: 0,
  },
  {
    question: "Agar A=(-2;3) va B=[-4;1] bo’lsa A∩B ni toping.",
    options: ["(-2;1]", "[-4;3)", "( -2;1 )", "[-4;3]"],
    answer: 0,
  },
  {
    question: "(A∩B) U (A∆B) nimaga teng?",
    options: ["AUB", "A∩B", "A\\B", "A∆B"],
    answer: 0,
  },
  {
    question: "Agar A∩B= Ø bo`lsa (AUB)\\B nimaga teng?",
    options: ["A", "B\\A", "A\\B", "B"],
    answer: 0,
  },
  {
    question: "Agar A={1;5;6;8;10}, B={-5;3;4;5;8;9;10} bo`lsa A∩B nimaga teng?",
    options: ["{5,8,10}", "{1;-5;5;8}", "{5;6;10;9}", "{3;4;9}"],
    answer: 0,
  },
  {
    question: "Z\\N ayirmasi nimaga teng?",
    options: ["{0;-1;-2;…}", "{-1;-2;…}", "(-∞;0)", "To`g`ri javob yo`q"],
    answer: 0,
  },
  {
    question: "Qaysi to`plamning o`zida qolgan barcha to`plamlar mujassam?",
    options: ["С", "Q", "R", "N"],
    answer: 2,
  },
  {
    question: "Qaysi to`plam qolgan barcha to`plamlarning to`plam ostisi hisoblanadi?",
    options: ["N", "Z", "Q", "R"],
    answer: 0,
  },
  {
    question: "Amallarning qaysi biri to`plam ustidagi amal hisoblanmaydi?",
    options: ["kon`yunksiya", "Kesishma", "Birlashma", "Simmetrik ayirma"],
    answer: 0,
  },
  {
    question: "O`zida mujassam bo`lgan qaysi elementlar ikki to`plamning simmetrik ayirmasi deyiladi?",
    options: ["A\\B ayirmasi yoki B\\A ayirmasi", "B to`plam lekin A to`plamning elementlariga ega emas", "Bir vaqtda A to`plam va B to`plam", "A to`plam lekin B to`plamning elementlariga ega emas"],
    answer: 0,
  },
  {
    question: "O`zida mujassam bo`lgan qaysi elementlar to`plami B\\A to`plamining ikki ayirmasi deyiladi?",
    options: ["B to`plam lekin A to`plamning elementlariga ega emas", "A to`plam lekin B to`plamning elementlariga ega emas", "A to`plam yoki B to`plam", "Bir vaqtda A to`plam va B to`plam"],
    answer: 0,
  },
  {
    question: "O`zida mujassam bo`lgan qaysi elementlar to`plami A\\B to`plaminig ikki ayirmasi deyiladi?",
    options: ["A to`plam lekin B to`plamning elementlariga ega emas", "B to`plam lekin A to`plamning elementlariga ega emas", "A to`plam yoki B to`plam", "Birvaqtda A to`plam va B to`plam"],
    answer: 0,
  },
  {
    question: "O`zida mujassam bo`lgan qaysi elementlar to`plami ikki to`plamning kesishmasi deyiladi?",
    options: ["Bir vaqtda A to`plam va B to`plam", "B to`plam lekin A to`plamning elementlariga ega emas", "A to`plam yoki B to`plam", "A to`plam lekin B to`plamning elementlariga ega emas"],
    answer: 0,
  },
  {
    question: "O`zida mujassam bo`lgan qaysi elementlar to`plami ikki to`plamning birlashmasi deyiladi?",
    options: ["A to`plam yoki B to`plam", "B to`plam lekin A to`plamning elementlariga ega emas", "A to`plam lekin B to`plamning elementlariga ega emas", "Birvaqtda A to`plam va B to`plam"],
    answer: 0,
  },
  {
    question: "Qachon A to`plamdan B to`plamgacha bo`lgan to`ldirish amali mumkin bo`ladi?",
    options: ["A∩B= Ø", "B\\A= Ø", "A⊂B", "A\\B=Ø"],
    answer: 3,
  },
  {
    question: "Klassifikatsiya to`plami bu…",
    options: ["To`plamlarni sinflarga bo`lish", "To`plamlarni sinflarga birlashtirish", "To`plam ostini belgilash", "Universal to`plamni topish"],
    answer: 0,
  },
  {
    question: "Ikki to`plam berildi. A=(4;5], B=[2;3). A\\B ni toping.",
    options: ["(4;5]", "(4;5)", "[2;3)", "(2;4)"],
    answer: 0,
  },
  {
    question: "Ikki to`plam berildi A=[-2;-1], B=(0;2). A∩B ni toping.",
    options: ["Ø", "(0;2)", "(0;1]", "[-2;-1]"],
    answer: 0,
  },
  {
    question: "To’plamlarning dekart ko’paytmasi deb nimaga aytiladi?",
    options: ["Birinchi elementi A to`plamdan, ikkinchi elementi B to`plamdan olingan (a,b) ko’rinishidagi barcha tartiblangan juftliklar to`plamga", "Berilgan to`plamlar umumiy elementga ega bo`lsa", "Ikki to`plam elementlari orasidagi bir manoli moslik bor bo`lsa", "Berilgan to`plamlarning hech bo’lmaganda bittasiga tegishli bo’lgan elementlaridan tuzilgan to`plam"],
    answer: 0,
  },
  {
    question: "To`plamlarni sinflarga ajralishiga nechta shart bajarilishi kerak?",
    options: ["2", "3", "4", "5"],
    answer: 1,
  },
  {
    question: "Ах(ВС)=?",
    options: ["Ах(ВС)=(AхВ )(АхС ).", "Ах(В∩С)=(AхВ )∩(АхС ).", "Ах(В∩С)=(AхВ )x(АхС ).", "Ах(В С)=(AхВ )∩(АхС )."],
    answer: 1,
  },
  {
    question: "Ах(В∩С)=?",
    options: ["Ах(В∩С)=(AхВ )∩(АхС ).", "Ах(ВС)=(AхВ )(АхС ).", "Ах(В∩С)=(AхВ )*(АхС ).", "Ах(ВС)=(AхВ )∩(АхС )."],
    answer: 0,
  },
  {
    question: "{1, 3, 5} to’plamining barcha qism to’plamini ko’rsating.",
    options: ["{}, {3}, {5}, {1}, {3,5}, {3,1}, {5,1}, {3,5,1}", "{3}, {5}, {1}, {3,5,1}", "{3}, {5}, {1}, {3,5}, {3,1}, {5,1}, {3,5,1}", "{3,5,1}"],
    answer: 0,
  },
  {
    question: "Teng to’plamlarni ko’rsating.",
    options: ["va", "va", "va", "va"],
    answer: 0,
  },
  {
    question: "To`plamlar qachon teng bo`ladi?",
    options: ["A to`plami B ning qism to`plami va B to`plami A ning qism to`plami bo`lsa", "A va B to`plamlari cheksiz bo`lsa", "A va B to`plamlari cheksiz bo`lsa", "A to`plami B to`plamining qism to`plami bo`lsa"],
    answer: 0,
  },
  {
    question: "Qism to`plam deb nimaga aytiladi?",
    options: ["Agar A to`plamning barcha elementlari B to`plamga tegishli bo`lsa", "Agar A to`plamning ayirim elementlari B to`plamda elementi bo`lsa", "A va B to`plamlari teng bo`lsa", "A va B to`plamlarining umumiy elementlari bor bo`lsa"],
    answer: 0,
  },
  {
    question: "A={1,2,3,4,5,6} to`plamlarining qism to`plamini toping.",
    options: ["B={1,3,5}", "B={5,6,7}", "B={0,1,2}", "B={2,4,6,8}"],
    answer: 0,
  },
  {
    question: "Cheksiz to`plamlar qanday usulda beriladi?",
    options: ["Xarakteristik xossalarini ko’rsatish orqali", "Elementlarini sanab ko’rsatish yo’li bilan", "Eyler-Venn diagrammalari bilan", "xohlagan xossalarini ko’rsatish orqali"],
    answer: 0,
  },
  {
    question: "Bo’sh to`plam deb qanday to`plamga aytamiz?",
    options: ["Hech bir elementga ega bo’lmagan to`plam", "Natural sonlar to`plami", "Chekli to`plam", "Cheksiz to`plam"],
    answer: 0,
  },
  {
    question: "Chekli to`plamlarning dekart ko’paytmasi elementlarining sonini topishga imkoniyat beradigan qoida ...",
    options: ["ko’paytma qoidasi deb ataladi.", "qo’shish qoidasi deb ataladi", "taqqoslash qoidasi deb ataladi.", "bo’lish qoidasi deb ataladi."],
    answer: 0,
  },
  {
    question: "To`plamlar qanday harflar bilan belgilanadi?",
    options: ["Lotin alifbosining bosh harflari bilan", "Arab alifbosining bosh harflari bilan", "Grek alifbosining bosh harflari bilan", "Lotin alifbosining kichik harflari bilan"],
    answer: 0,
  },
  {
    question: "To`plam elementlari qanday harflar bilan belgilanadi?",
    options: ["Lotin alifbosining kichik harflari bilan", "Arab alifbosining kichik harflari bilan", "Grek alifbosining kichik harflari bilan", "Lotin alifbosining bosh harflari bilan"],
    answer: 0,
  },
  {
    question: "Quyidan chegaralangan to`plamni aniqlang?",
    options: ["N", "Z", "Q", "R"],
    answer: 0,
  },
  {
    question: ", to`plamlari qanday munosabatda?",
    options: ["Teng to’plamlar", "Qism to’plamlar", "Qarama-qarshi to’plamlar", "Bo’sh to’plamlar"],
    answer: 0,
  },
  {
    question: "Butun sonlar to`plamini aniqlang",
    options: ["{…, -2, -1, 0, 1, 2,…}", "{1,2,3,…}", "{p/n; p-butun son, n-natural son}", "R"],
    answer: 0,
  },
  {
    question: "To`plamlar berilish usullari nechta?",
    options: ["2", "3", "4", "5"],
    answer: 0,
  },
  {
    question: "N - natural sonlar to’plami, Z - butun sonlar to’plami, Q - ratsional sonlar to’plami, R - haqiqiy sonlar to’plami bo’lsa, shulardan qaysi biri universal to’plam vazifasini o’taydi?",
    options: ["R", "Z", "Q", "N"],
    answer: 0,
  },
  {
    question: "P = {16 ning natural bo’luvchilari } va Q = { 24 ning natural bo’luvchilari} bo’lsa, P∩Q ni toping.",
    options: ["{ 1,2,4,8}", "{ 2,3,6 }", "{ 3,4,6}", "{ 3,8,16}"],
    answer: 0,
  },
  {
    question: "24 ning karralilari to’g’ri yozilgan javobni ko’rsating.",
    options: ["{24,48,72,96,… }", "{2,4,8,12 }", "{ 1,2 4,6,8}", "{1,2,4,6,8,12}"],
    answer: 0,
  },
  {
    question: "Quyidagilardan qaysi biri mulohaza bo’ladi?",
    options: ["Men bugun 5 baho oldim.", "Qor yog’dimi?", "Ertaga soat nechada kelasan?", "Sening bo’ying necha santimetr?"],
    answer: 0,
  },
  {
    question: "Ishchining oyligi 20%, keyin 30% oshirildi. Oylik 2 yil davomida necha foizga ortgan?",
    options: ["50", "10", "56", "60"],
    answer: 2,
  },
  {
    question: "144 sonining natural bo’luvchilari sonini toping.",
    options: ["15", "18", "8", "24"],
    answer: 0,
  },
  {
    question: "U={ 1,2,3,4,5,6,7} va A={2,4,5,6} bo’lsa, A to’plamning to’ldiruvchisini toping.",
    options: ["{1, 3, 7}", "(1, 7)", "{7, 3}", "{7, 3, 5}"],
    answer: 0,
  },
  {
    question: "Agar A={2,3,7, 8, 13} va B={2,3, 4, 5, 8, 18} bo’lsa, AUB =?",
    options: ["{2, 3, 4, 5, 7, 8, 13, 18}", "{2, 5, 8, 13}", "{2, 3, 5, 7, 8, 18,}", "{2, 3, 8}"],
    answer: 0,
  },
  {
    question: "1 dan 60 gacha bo’lgan sonlar orasda 2 ham, 7 ga ham bo’linmaydiganlari nechta?",
    options: ["26", "30", "29", "24"],
    answer: 0,
  },
  {
    question: "Masalani yeching: 8000000 so’m yiliga 6% stavkasida 2 yilga olingan bo’lsa, foiz to’lovini toping.",
    options: ["960000", "9600", "960", "96"],
    answer: 0,
  },
  {
    question: "30 ta turistdan 20 tasi ingliz tilini bilishadi, 15 tasi fransuz tilini bilishadi. Shu turistlarning nechtasi ikkala tilni ham bilishadi?",
    options: ["5", "10", "15", "20"],
    answer: 0,
  },
  {
    question: "Teng yonli uchburchakning burchaklari 3:4:3 nisbatda bo’lsa, uning uchining bissektrisasi va yon tomoni orasidagi buchakni toping.",
    options: ["36", "54", "48", "72"],
    answer: 0,
  },
  {
    question: "Aylanish jismlari to’g’ri ko’rsatilgan javobni ko’rsating.",
    options: ["shar, silindr, konus", "konus, silindr, kub", "silindr, piramida, shar", "Shar, kub, piramida"],
    answer: 0,
  },
  {
    question: "A={a,b,c} to’plam nechta qism to’plamga ega?",
    options: ["8", "3", "6", "4"],
    answer: 0,
  },
  {
    question: "Ayrim mulohazalarda o’zgaruvchilar qatnashib, shu o’zgaruvchilar orniga aniq qiymatlarni qo’ysak, mulohaza hosil bo’ladi. Bunday mulohaza ……deyiladi.",
    options: ["Predikat", "implikatsiya", "Sofizm", "Kvantor"],
    answer: 0,
  },
  {
    question: "P={32 ning natural bo’luvchilari } va Q={48 ning natural bo’luvchilari} bo’lsa, P va Q ni kesishmasini toping",
    options: ["{ 1,2,4,8,16}", "{ 2,3,6 }", "{ 3,4,6}", "{ 3,8,16}"],
    answer: 0,
  },
  {
    question: "48 ning karralilari to’g’ri yozilgan javobni ko’rsating",
    options: ["{ 48, 96, 144, 192,… }", "{2, 4, 8, 12 }", "{1, 2, 4, 6, 8}", "{1, 2, 4, 6, 8, 12}"],
    answer: 0,
  },
  {
    question: "Quyidagilardan qaysi biri mulohaza bo’ladi?",
    options: ["Bugun havo issiq bo’ldi.", "Qor yog’dimi?", "Ertaga soat nechada kelasan?", "Sening yoshing nechada?"],
    answer: 0,
  },
  {
    question: "Ishchining oyligi 15% keyin 30% oshirildi. Oylik 2 yil davomida necha foizga ortgan?",
    options: ["49,5%", "49,1 %", "35 %", "60,2%"],
    answer: 0,
  },
  {
    question: "192 sonining natural bo’luvchilari sonini toping.",
    options: ["14", "18", "28", "24"],
    answer: 0,
  },
  {
    question: "U={ 1,2 ,3,4,5,6,7,9,23} va A={3,4,5,6,7} bo’lsa, A ning U gacha to’ldiruvchisini toping.",
    options: ["{1, 2, 9, 23}", "{1, 3, 23}", "(1, 9, 23)", "{ 1, 3, 7}"],
    answer: 0,
  },
  {
    question: "Agar A={2,3,7,8,13,15} va B={2,3, 4,5, 8, 13,23,25} bo’lsa, Aning Bgacha to’ldiruvchisini toping.",
    options: ["{2, 3, 8, 13}", "{2, 3, 5, 8, 13}", "{2, 3, 7, 8}", "{2, 3, 7, 8}"],
    answer: 0,
  },
  {
    question: "1 dan 80 gacha bo’lgan sonlar orasda 2ga ham, 7 ga ham bo’linmaydigan sonlar nechta?",
    options: ["24", "34", "46", "32"],
    answer: 1,
  },
  {
    question: "Masalani yeching 6000000 so’m yiliga 8% stavkasida 2 yilga olingan bo’lsa, foiz to’lovini toping.",
    options: ["960000", "9600", "960", "96"],
    answer: 0,
  },
  {
    question: "45 ta turistdan 25 tasi ingliz tilini biladi, 28 tasi fransuz tilini bilishadi. Bu turistlar boshqa tilni bilishmasa, shu turistlarning nechtasi ikkala tilni ham bilishadi?",
    options: ["8", "60", "15", "53"],
    answer: 0,
  },
  {
    question: "Ko’pyoqlar to’g’ri ko’rsatilgan javobni ko’rsating.",
    options: ["Piramida, kub, prizma, parallelepiped", "shar, kub, piramida", "Konus, silindr, kub", "Silindr, piramida, shar"],
    answer: 0,
  },
  {
    question: "Ayrim mulohazalarda o’zgaruvchilar qatnashib, shu o’zgaruvchilar o’rniga aniq qiymatlarni qo’ysak, mulohaza hosil bo’ladi. Bunday mulohaza ……deyiladi.",
    options: ["Predikat", "Implikatsiya", "Sofizm", "Kvantor"],
    answer: 0,
  },
  {
    question: "Detal 1:5 masshtabdagi chizmada 2,1 sm uzunlikka ega. Shu detal 1:3,5 masshtabdagi chizmada qancha (sm) uzunlikka ega bo‘ladi?",
    options: ["3", "2", "3\\5", "3,1"],
    answer: 0,
  },
  {
    question: "Natural sonlar uchun quyida keltirilgan mulohazalardan qaysi biri noto‘g‘ri?",
    options: ["3 ga bo‘lingan son 6 ga ham bo‘linadi.", "Agar ikki qo‘shiluvchidan biri 11 ga bo‘linib, ikkinchisi 11 ga bo‘linmasa, ularning yig‘indisi 11 ga bo‘linmaydi.", "Berilgan sonlar bo‘linadigan sonlarning eng kattasi ularning eng katta umumiy bo‘luvchisi bo‘ladi.", "Bir vaqtda 3 va 5 ga bo‘linadigan son 15 ga bo‘linadi."],
    answer: 0,
  },
  {
    question: "Agar kamayuvchini 30 ta va ayriluvchini 12 ta kamaytirilsa, ayirma qanday o‘zgaradi?",
    options: ["18 ta kamayadi", "24 ta ortadi", "12 ta ortadi", "12 ta kamayadi"],
    answer: 0,
  },
  {
    question: "Agar 0 < k < m < n bo‘lsa, | n − m |−| n + k |−| m − k | ni soddalashtiring.",
    options: ["− 2m", "2k− 2n", "− 2n", "2m− 2k"],
    answer: 0,
  },
  {
    question: "Soddalashtiring: a(b+c-bc)-b(c+a-ac)-c(b-a).",
    options: ["2ac-2bc", "2abc", "2ac", "2bc"],
    answer: 0,
  },
  {
    question: "Berildi ikki to`plam A=[-2;-1], B(0;2). A∩B ni toping.",
    options: ["Ø", "(0;2)", "(0;1]", "[-2;-1]"],
    answer: 0,
  },
  {
    question: "Berildi ikki to`plam A=(4;5], B[2;3). A\\B ni toping.",
    options: ["(4;5]", "(4;5)", "[2;3)", "(2;4)"],
    answer: 0,
  },
  {
    question: "Berildi ikki to`plam A=[-2; 3,5] B(-2,5; 0). AUB ni toping.",
    options: ["(-2,5; 3,5]", "[-3;5; 0)", "(-3; 0)", "[-3;5; -2;5]"],
    answer: 0,
  },
  {
    question: "Soddalashtiring: a(b+c-bc)-b(c+a-ac)-c(b-a)",
    options: ["2ac-2bc", "2abc", "2ac", "2bc"],
    answer: 0,
  },
  {
    question: "Moslikning grafi deb nimaga aytiladi?",
    options: ["Nuqtalardan iborat chizma", "Strelkadan iborat chizma", "Uchlari va strelkalari bilan belgilangan berilgan moslikni tasvirlovchi nuqtalardan iborat chizma", "Moslikning grafigi"],
    answer: 2,
  },
  {
    question: "Agar A={2;5;7;9}, B={2;4;7} bo`lsa quyidagilarning qaysi to`g`ri?",
    options: ["To`g`ri javob yo`q", "A\\B={1;2;3}", "A\\B={5}", "A\\B={9}"],
    answer: 0,
  },
  {
    question: "Agar A – barcha juft sonlar to`plami A ={a/a=2n, n ϵ N}, B – barcha toq sonlar to`plami B={b/b=2n-1, n ϵ N} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["AUB=N", "AUB=Q", "AUB=R", "AUB=Z"],
    answer: 0,
  },
  {
    question: "Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["To`g`ri javob yo`q", "A\\B={1;2;3}", "A\\B={5}", "A\\B={9}"],
    answer: 0,
  },
  {
    question: "Agar A ={1;2}, B={1;2;3} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B= Ø", "A\\B={1;2;3}", "A\\B{1;2;4}", "A\\B={1;3}"],
    answer: 0,
  },
  {
    question: "Agar A ={1;2;5}, B={3;4} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B={1;2;5}", "A\\B= {3;4}", "A\\B={1;5}", "A\\B={1;2}"],
    answer: 0,
  },
  {
    question: "Agar A ={1;2;3,} B={3;4;5;6} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B={1;2}", "A\\B={1;2;3}", "A\\B={3;4}", "A\\B={2}"],
    answer: 0,
  },
  {
    question: "Agar A ={1;2;3;4}, B={1;2} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B={3;4}", "A\\B={1;2}", "A\\B={3}", "A\\B={2}"],
    answer: 0,
  },
  {
    question: "Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B={5;9}", "A\\B= {Ø}", "A\\B= {5}", "A\\B= {2}"],
    answer: 0,
  },
  {
    question: "Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["AUB={2;4;5;7;9}", "AUB={2;5;7;9}", "AUB={5;9}", "AUB={2;7;4}"],
    answer: 0,
  },
  {
    question: "Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A∩B={2;7}", "A∩B={5;9}", "A∩B={2;7;4}", "A∩B={2;4;5;7;9}"],
    answer: 0,
  },
  {
    question: "Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B ={5;9}", "AUB={2;5;7;9}", "AUB={2;3;4;5;7;9}", "AUB={2;7;4}"],
    answer: 0,
  },
  {
    question: "Agar A ={1,2,3,5}, B={1,5} bo`lsa to’g`ri tenglikni aniqlang.",
    options: ["A\\B={2,3}", "A\\B={1,5}", "A\\B={1.2}", "A\\B={3,5}"],
    answer: 0,
  },
  {
    question: "Agar A⊂B va B⊂A bo`lsa to’g`ri munosabatni aniqlang.",
    options: ["A=B", "A≠B", "A>B", "A<B"],
    answer: 0,
  },
  {
    question: "Predikat deb nimaga aytiladi?",
    options: ["O`zgaruvchi qatnashgan va o`zgaruvchi o`rniga qiymatlar qo`yilgandagina rost yoki yolg`on mulohazaga aylanadigan darak gap", "O`zgaruvch qatnashgan va o`zgaruvchi o`rniga qiymat qo`yib bo`lmaydigan rost yoki yolg`on mulohazaga aytiladigan darak gap", "Ikkita sodda mulohazalardan tuzilgan muloza", "Rost bo`lganda yolg`on yolg`on bo`lganda rost bo`luvchi mulohaza"],
    answer: 0,
  },
  {
    question: "Mulohaza deb nimaga aytiladi?",
    options: ["Rost yoki yolg`onligi bir qiymatli aniqlanadigan darak gap", "Rost yoki yolg`onligi bir qiymatli aniqlanadigan so`roq gap", "Rost yoki yolg`onligi bir qiymatli aniqlanadigan xis xayajon gap", "Rost yoki yolg`onligini aniqlash mumkin bo`lmagan darak gap"],
    answer: 0,
  },
  {
    question: "Mulohazalar inkori bu",
    options: ["Rost bo`lganda yolg`on, yolg`on bo`lganda rost bo`luvchi mulohaza", "Ikkita sodda A, B mulohazalardan tuzilgan (A va B) mulohaza", "Ikkita sodda A, B mulohazalardan tuzilgan (A yoki B) mulohaza", "Sodda A va B mulohazalardan tuzilgan (agar A bo`lsa B bo`ladi ) ko`rinishidagi mulohaza"],
    answer: 0,
  },
  {
    question: "Mulohazalar konyunksiyasi bu-",
    options: ["Ikkita sodda A va B mulohazalardan tuzilgan (A va B) mulohaza", "Sodda A va B mulohazalardan tuzilgan (agar A bo`lsa B bo`ladi ) ko`rinishidagi mulohaza", "Ikkita sodda A va B mulohazalardan tuzilgan (A yoki B) mulohaza", "Rost bo`lganda yolg`on, yolg`on bo`lganda rost bo`luvchi mulohaza"],
    answer: 0,
  },
  {
    question: "Ikkita sodda A, B mulohazalardan tuzilgan “A yoki B” mulohaza qaysi?",
    options: ["Dizyunksiya", "Implekatsiya", "Konyunksiya", "Predikat"],
    answer: 0,
  },
  {
    question: "Sodda A va B mulohazalardan tuzilgan (agar A bo`lsa B bo`ladi ) ko`rinishidagi mulohaza qaysi",
    options: ["Implekatsiya", "Dizyunksiya", "Predikat", "Konyunksiya"],
    answer: 0,
  },
  {
    question: "Mototsiklchi va velosipedchi bir tomonga qarab harakat qilishmoqda. Velosipedchining tezligi 12 km/soat, mototsiklchiniki 30 km/soat va ular orasidagi masofa 72 km bo‘lsa, necha soatdan keyin mototsiklchi velosipedchini quvib yetadi?",
    options: ["4", "3", "3,5", "2,5"],
    answer: 0,
  },
  {
    question: "Bir ishchi buyurtmani 6 soatda, boshqasi esa 10 soatda bajaradi (tugatadi). Ular birgalikda 3 soat ishlaganlaridan keyin ishning qancha qismi bajarilmay qolgan bo‘ladi?",
    options: ["1/5", "1/3", "2/5", "1/4"],
    answer: 0,
  },
  {
    question: "9; 10; 15 va 27 sonlaridan nechta o‘zaro tub sonlar jufti hosil qilish mumkin?",
    options: ["2", "4", "3", "6"],
    answer: 3,
  },
  {
    question: "842 sonining o‘ng tomoniga qanday raqam yozilsa, hosil bo‘lgan son 36 ga qoldiqsiz bo‘linadi?",
    options: ["4", "2", "6", "8"],
    answer: 0,
  },
  {
    question: "1 soat 160 minut 5 sekund necha sekunddan iborat?",
    options: ["13205", "12205", "14 205", "106005"],
    answer: 0,
  },
  {
    question: "245, 350, 475, 525 va 625 sonlar berilgan. Shu sonlardan 15 ga qoldiqsiz bo‘linadiganlarining yig‘indisini toping.",
    options: ["525", "875", "1000", "870"],
    answer: 0,
  },
  {
    question: "90 va 300 sonlarining eng kichik umumiy karralisini toping.",
    options: ["900", "10", "18", "80"],
    answer: 0,
  },
  {
    question: "(3p – 3) ∈ N son 1; 2; 3; 6; 9; 18 va 21 ga qoldiqsiz bo‘linadi. p ning eng kichik natural qiymatini toping.",
    options: ["43", "41", "42", "7"],
    answer: 0,
  },
  {
    question: "36455472363 ni 2, 4, 5, 9, 10 va 25 ga bo‘lganda hosil bo‘lgan qoldiqlar yig‘indisini toping.",
    options: ["26", "16", "15", "14"],
    answer: 0,
  },
  {
    question: "Agar kamayuvchi 36 ta va ayriluvchi 24 ta kamaytirilsa, ayirma qanday o`zgaradi?",
    options: ["12 ta kamayadi", "12 ta ortadi", "6 ta ortadi", "o`zgarmaydi."],
    answer: 0,
  },
  {
    question: "Otasi 40, o`g`li 16 yoshda. Necha yildan keyin otasi o`g`lidan 2 marta katta bo`ladi?",
    options: ["8", "7", "5", "6"],
    answer: 0,
  },
  {
    question: "Hisoblang: 1 – 2 + 3 – 4 + 5 – 6 + … + 99 – 100",
    options: ["– 50", "50", "5050", "– 5050"],
    answer: 0,
  },
  {
    question: "Ombordagi ozuqa 4 ta qo`yga 12 kunga yetadi. Shu ozuqa 3 ta qo`yga necha kunga yetadi?",
    options: ["16 kunga", "9 kunga", "10 kunga", "18 kunga"],
    answer: 0,
  },
  {
    question: "Quyidagi sonlar ichidan eng kichigini ko`rsating: -7; -8,5; -0,008; 0.",
    options: ["8,5", "0", "7", "– 0,008"],
    answer: 0,
  },
  {
    question: "7,5 va 7.5 sonlari orasidagi butun sonlar ko`paytmasini toping ?",
    options: ["0", "786,5", "567,5", "678,5"],
    answer: 0,
  },
  {
    question: "Soat 4:30 da soat va minut millari orasidagi burchak necha gradusni tashkil qiladi?",
    options: ["60", "30", "45", "150"],
    answer: 0,
  },
  {
    question: "Bir qarzdor avval qarzining 1/3 qismini, keyinroq qolgan qismining 1/2 qismini to`ladi. Qarzdor yana 300 so’m to’lab qarzidan to’lab qutildi. Uning qarzi necha so’m bo’lgan?",
    options: ["900", "1000", "800", "1200"],
    answer: 0,
  },
  {
    question: "4-7+8-11+12-15+…+96-99 yig’indini hisoblang.",
    options: ["72", "80", "75", "6"],
    answer: 0,
  },
  {
    question: "Ikki sex 690 ta kir yuvish mashinasi ishlab chiqarishi kerak. Birinchi sex ishlab chiqargan mahsulotning 1/4 qismi, ikkinchi sex ishlab chiqargan mahsulotning 50% iga teng. Birinchi sex qancha mahsulot ishlab chiqargan?",
    options: ["460", "180", "240", "540"],
    answer: 0,
  },
  {
    question: "x ning y ga nisbati 9:7 kabi, y ning z ga nisbati 14:15 kabi. z ning necha foizini x tashkil etadi?",
    options: ["140", "120", "60", "180"],
    answer: 0,
  },
  {
    question: "To ‘rtta sonning yig‘indisi 161 ga teng. Ulardan dastlabki uchtasi 4, 5 va 8 sonlariga to‘g‘ri proporsional ikkinchi va to‘rtinchi sonlar esa 6 va 5 sonlariga teskari proporsional. Uchinchi sonni toping.",
    options: ["56", "64", "72", "48"],
    answer: 0,
  },
  {
    question: "Sinfdagi qizlar sonining o‘g‘il bolalar soniga nisbati 5/7 bo‘lsa, sinfdagi jami o‘quvchilar soni quyidagilarning qaysi biriga teng bo‘lishi mumkin?",
    options: ["36", "34", "32", "30"],
    answer: 0,
  },
  {
    question: "Agar x < z < y bo‘lsa, | x − y |−| z − y |−| z − x | ni soddalashtiring.",
    options: ["0", "2y− 2x", "2z− 2y", "2y −2z"],
    answer: 0,
  },
  {
    question: "12 va 312 sonlarning umumiy bo‘luvchilari nechta?",
    options: ["6", "4", "3", "2"],
    answer: 0,
  },
  {
    question: "18 va 8 sonlari eng kichik umumiy karralisining natural bo‘luvchilari nechta?",
    options: ["8", "7", "12", "9"],
    answer: 2,
  },
  {
    question: "25 − (2c − 1)2 ni ko‘paytuvchilarga ajrating.",
    options: ["(4 + 2c)(6 − 2c)", "(4 − 2c)(6 − 2c)", "(4 − 2c)(6 + 2c)", "(2c − 4)(2c − 6)"],
    answer: 0,
  },
  {
    question: "16 − (2c − 1)2 ni ko‘paytuvchilarga ajrating.",
    options: ["(3 + 2c)(5 − 2c)", "(4 − 2c)(6 − 2c)", "(4 − 2c)(6 + 2c)", "(2c − 4)(2c − 6)"],
    answer: 0,
  },
  {
    question: "Agar a − b = 1 va (a2 – b2 )(a − b) = 9 bo‘lsa, a2 + b2 ning qiymatini toping.",
    options: ["41", "39", "21", "20"],
    answer: 0,
  },
  {
    question: "2x + 4y = 5 funksiyaning graﬁgi koordinata tekisligining qaysi choragida yotadi?",
    options: ["IV; I; II", "IV", "I; II", "IV; II"],
    answer: 0,
  },
  {
    question: "Bir xil elementlardan tashkil topgan to‘plamlar nima deyiladi?",
    options: ["Teng to‘plamlar", "Juft to`plam", "Murakkab to`plam", "Chekli to`plam"],
    answer: 0,
  },
  {
    question: "Kombinatorika masalalarida nima o`rganiladi?",
    options: ["Barcha javoblar to`g`ri", "O`rin almashtirish", "Guruhlash", "O`rinlashtirish"],
    answer: 0,
  },
  {
    question: "To`plamlarning berilish usullari nechta?",
    options: ["2", "3", "4", "5"],
    answer: 1,
  },
  {
    question: "To`plamlar elementlar soniga ko`ra necha xil bo`ladi?",
    options: ["2", "3", "4", "5"],
    answer: 0,
  },
  {
    question: "Barcha natural sonlar to‘plamiga teng quvvatli to‘plamlar nima deyiladi?",
    options: ["sanoqli to‘plam", "teng to‘plamlar", "juft to`plam", "murakkab to`plam"],
    answer: 0,
  },
  {
    question: "Hamma tomonlari teng bo’lgan pallellogram…",
    options: ["Romb deyiladi", "To’rtburchak deyiladi", "Trapetsiya deyiladi", "Uchburchak deyiladi"],
    answer: 0,
  },
  {
    question: "Nomanfiy butun sonlar to’plamini necha xil usulda qurish mumkin.",
    options: ["3", "2", "1", "4"],
    answer: 0,
  },
  {
    question: "1 tonna necha kilogramm?",
    options: ["1000kg", "100kg", "10kg", "10000kg"],
    answer: 0,
  },
  {
    question: "Qaysi yig‘indi 9 ga bo‘linadi?",
    options: ["3303+9180", "19009+11178", "19058+ 9092", "111009 + 909"],
    answer: 0,
  },
  {
    question: "12 ga qanday sonlar bo‘linadi?",
    options: ["Bir vaqtda 3 ga va 4 ga bo‘linadigan sonlar", "4 ga bo‘linadigan sonlar", "Oxiri nol bilan tugagan sonlar.", "3 ga bo‘linadigan sonlar"],
    answer: 0,
  },
  {
    question: "20 sonini bo‘luvchilari nechta?",
    options: ["6", "3", "4", "2"],
    answer: 0,
  },
  {
    question: "9 va 27 sonlarini umumiy bo‘luvchilarini toping.",
    options: ["1,3,9", "1,9", "1,3", "1,3,27"],
    answer: 0,
  },
  {
    question: "A(3) nuqtadan 7 birlik uzoqlikdagi nuqtalar…",
    options: ["A(10), A(-4)", "A(11), A(5)", "A(-10), A(-5)", "A(12), A(6)"],
    answer: 0,
  },
  {
    question: "45 sonini bo‘luvchilari nechta?",
    options: ["6", "3", "4", "2"],
    answer: 0,
  },
  {
    question: "Pozitsion bo‘lmagan sanoq sistemasini aniqlang.",
    options: ["Rim sanoq sistemasi", "Beshlik sanoq sistemasi", "To’rtlik sanoq sistemasi", "Oltmishlik sanoq sistemasi"],
    answer: 0,
  },
  {
    question: "Qaysi ko‘paytma 9 ga bo‘linadi?",
    options: ["111009 909", "6119 314", "3121 901", "4220 815"],
    answer: 0,
  },
  {
    question: "18 soniga qanday sonlar bo‘linadi?",
    options: ["Bir vaqtda 2 va 9 ga bo‘linadigan sonlar", "3 ga bo‘linadigan sonlar", "9 ga bo‘linadigan sonlar", "2 ga bo‘linadigan sonlar"],
    answer: 0,
  },
  {
    question: "8 va 24 sonlarining umumiy bo‘luvchilarini yozing.",
    options: ["1,2,4,8;", "3,4,6;", "1,2,6 ;", "1,2,3 ;"],
    answer: 0,
  },
  {
    question: "40 talabadan 35 tasi matematika imtihonini, 37 tasi rus tili imtihonini topshira oldi. 2-talaba ikkala fandan «2» oldi. Nechta qarzdor talaba bor?",
    options: ["6", "5", "7", "4"],
    answer: 0,
  },
  {
    question: "Algoritm tushunchasini matematika faniga kirib kelishi qaysi alloma nomi bilan bog’liq?",
    options: ["Al-Xorazmiy", "Beruniy", "At-Termiziy", "Mirzo Ulug’bek"],
    answer: 0,
  },
  {
    question: "Al-Xorazmiy nechanchi asrda Ma’mun al-Rashid saroyida xizmat qiladi?",
    options: ["IX asr boshida", "VIII asr boshida", "IX asr oxirida", "VIII asr oxirida"],
    answer: 0,
  },
  {
    question: "Al-Xorazmiy Ma’mun al-Rashid buyrug’iga ko’ra qaysi millatning matematikasi bilan tanishadi?",
    options: ["Hind", "Rus", "Ingliz", "Nemis"],
    answer: 0,
  },
  {
    question: "Al-Xorazmiyning “Al kitob al-muxtasar ibn hisob al-jabr va al-muqobala” asari necha bo’limdan iborat?",
    options: ["3", "6", "4", "5"],
    answer: 0,
  },
  {
    question: "Al-Xorazmiyning “Al kitob al-muxtasar ibn hisob al-jabr va al-muqobala” asarining nechanchi bo’limi geometriyaga bag’ishlangan?",
    options: ["2", "3", "4", "5"],
    answer: 0,
  },
  {
    question: "Al-Xorazmiyning o’z asarlarida 3 xil miqdorlar bilan amal bajaradi, ya’ni bular qaysilar?",
    options: ["Ildiz, kvadrat, oddiy son", "Ildiz, kvadrat, murakkab son", "Kasr, kub, oddiy son", "Modul, kvadrat, juft son"],
    answer: 0,
  },
  {
    question: "N natural sonlar to’plamiga nol va manfiy sonlar qo’shilgan kengaytmasi qanday sonlar to’plamini hosil qiladi?",
    options: ["Butun son", "Sanoq son", "Natural son", "Ratsional son"],
    answer: 0,
  },
  {
    question: "Biror fan sohasini va uning biror qismini tashkil etuvchi asosiy g’oyalar.…deyiladi.",
    options: ["Nazariya", "Isbot", "Ta`rif", "Teorema"],
    answer: 0,
  },
  {
    question: "Sonlarni o`qish va arifmetik amallarni bajarish uchun qulay ko`rinishda yozish usuli … deyiladi.",
    options: ["Algebraik sistema", "Sanoq sistemalar", "Geometrik sistema", "Matematik sistema"],
    answer: 0,
  },
  {
    question: "Raqamlar, ularning munosabatlari va xossalarini o`rganuvchi matematika bo’limi.",
    options: ["Arifmetika", "Geometriya", "Streonometriya", "Trigonometriya"],
    answer: 0,
  },
  {
    question: "Ayirish amali natijasi yoki ikki son orasidagi farq … deyiladi.",
    options: ["Ayirma", "Yig`indi", "Ko`paytma", "Bo`linma"],
    answer: 0,
  },
  {
    question: "Berilgan to`plamga tegishli bo`lmagan elementlar oilasi… deyiladi.",
    options: ["To’ldiruvchi to’plam", "Bo`sh to`plam", "Qism to`plam", "Chekli to`plam"],
    answer: 0,
  },
  {
    question: "Ko’rgazmali ko’rsatish uchun qism to’plamlari orasidagi munosabatlarni geometrik chizmalar orqali aks ettirish… deyiladi.",
    options: ["Eyler doiralari", "Dekart doiralari", "Dirixli prinsipi", "Aksiomatik qurish"],
    answer: 0,
  },
  {
    question: "Boshqa sondan ayrilinuvchi son.…deyiladi.",
    options: ["Ayriluvchi", "Ayiruvchi", "Ayirma", "Qism to`plam"],
    answer: 0,
  },
  {
    question: "Obyekt va ularning munosabatlarini rasmiy ravishda aniqlovchi matematik struktura.…deyiladi.",
    options: ["Munosabat", "Induksiya", "Tanlash", "Teorema"],
    answer: 0,
  },
  {
    question: "Ma’lum tartibda satr, katak va ustunlarga, grafalarga joylashtirib berilgan ma’lumotlar…deyiladi.",
    options: ["Jadval", "Katak", "Ro’yhat", "Satr"],
    answer: 0,
  },
  {
    question: "Bo’lish amalining natijasi.…deyiladi.",
    options: ["Bo’linma", "Bo’luvchi", "Bo’linuvchi", "Ko’paytma"],
    answer: 0,
  },
  {
    question: "Barcha to’plamlar uchun umumiy mazmunga ega bo’lgan miqdor (to’plam elementlarining soni)… deyiladi.",
    options: ["Quvvat", "Element", "Jadval", "Munosabat"],
    answer: 0,
  },
  {
    question: "Ko’paytirishga teskari bo’lgan arifmetik amal… deyiladi.",
    options: ["Bo’lish", "Ko’paytirish", "Ayirish", "Qo’shish"],
    answer: 0,
  },
  {
    question: "Bo’lish amalining birinchi komponenti … deyiladi.",
    options: ["Bo’linuvchi", "Bo’linma", "Bo’luvchi", "Natija"],
    answer: 0,
  },
  {
    question: "Bo’lish amalining ikkinchi komponenti … deyiladi.",
    options: ["Bo’luvchi", "Bo’linuvchi", "Bo’linma", "Natija"],
    answer: 0,
  },
  {
    question: "Bo’luv amalida ortib qolgan son … deyiladi.",
    options: ["Qoldiq", "Bo’luvchi", "Bo’linuvchi", "Bo’linma"],
    answer: 0,
  },
  {
    question: "Qoldiqli bo’lish natijasi … deyiladi.",
    options: ["To’liqsiz bo’linma", "Qo’shish", "To’liq bo’linma", "Bo’linma"],
    answer: 0,
  },
  {
    question: "Bir sonni ikkinchi songa ko’paytirilganda hosil bo’ladigan arifmetik amal … deyiladi.",
    options: ["Ko’paytirish", "Qo’shish", "Ayirish", "Bo’linma"],
    answer: 0,
  },
  {
    question: "Qaysi belgini fanga chex olimi Ya. Vidman 1489 yilda fanga kiritgan?",
    options: ["Qo’shish", "Ayirish", "Ko’paytirish", "Bo’lish"],
    answer: 0,
  },
  {
    question: "…olib tashlash ma’nosida ishlatiladigan matematik belgi. Fanga nemis matematigi Iogann Vidman tomonidan 1489-yilda kiritilgan.",
    options: ["Ayirish", "Ko’paytirish", "Bo’lish", "Qo’shish"],
    answer: 0,
  },
  {
    question: "Teng natural qismga ajratish mumkin bo`lgan natural son. Nima deb ataladi?",
    options: ["Juft son", "Toq son", "Tub son", "Murakkab son"],
    answer: 0,
  },
  {
    question: "Qayerda sonlarni yozishning o’nli sistemasi va nol tushunchasi yaratildi?",
    options: ["Qadimgi Hindiston", "Xorazm", "Yunoniston", "Gretsiya"],
    answer: 0,
  },
  {
    question: "«Natural son» atamasini birinchi bo’lib kim qo’lladi.",
    options: ["Boetsiy", "Al-xorazmiy", "Eyler", "Drixli"],
    answer: 0,
  },
  {
    question: "Agar A va B to’plamlar orasida o’zaro bir qiymatli moslik o’rnatish mumkin bo’lsa, bu to’plamlar … deyiladi.",
    options: ["Teng quvvatli", "Ekvivalent", "Bo’sh to’plam", "Chekli to’plam"],
    answer: 0,
  },
  {
    question: "… deb, bo‘sh bo’lmagan chekli teng quvvatli to’plamlar sinfining umumiy xossasiga aytiladi.",
    options: ["Natural son", "Tub son", "Nomanfiy son", "Butun son"],
    answer: 0,
  },
  {
    question: "17827516 quyidagi sonlardan qaysi biriga qoldiqsiz bo’linadi",
    options: ["4", "9", "3", "5"],
    answer: 0,
  },
  {
    question: "Dastlabki 100 ta natural sonlarni yozganda, 7 raqami necha marta takrorlanadi?",
    options: ["20", "10", "19", "18"],
    answer: 0,
  },
  {
    question: "Biror topshiriqni usta 20 kunda, shogird 30 kunda bajaradi. Ular birgalikda ishlasa, bu topshiriqni necha kunda bajarishadi?",
    options: ["12", "10", "14", "15"],
    answer: 0,
  },
  {
    question: "16 xonali 5555..5555 sonini 9 ga bo’lganda necha qoldiq qoladi?",
    options: ["8", "3", "5", "4"],
    answer: 0,
  },
  {
    question: "Har biri 8 kishidan iborat 5ta terimchilar guruhi 3 gektar maydondagi hosilni 2 soatda tersa, har biri 15 kishidan iborat 4 ta guruh 27 gektar maydondagi hosilni necha soatda teradi?",
    options: ["12", "13", "15", "18"],
    answer: 0,
  },
  {
    question: "Ikkita kombayn bilan daladagi hosilni 12 kunda yig’ib olish mumkin. Agar hosilni bitta kombaynda yig’ib olinsa, u holda birinchi kombayn ikkinchisiga qaraganda 10 kun ortiq ishlagan bo’lar edi. Bu hosilni birinchi kombayn necha kundan yig’ib oladi?",
    options: ["30", "20", "40", "35"],
    answer: 0,
  },
  {
    question: "12 ga karrali 3 xonali sonlar nechta?",
    options: ["75", "83", "67", "74"],
    answer: 0,
  },
  {
    question: "Teng yonli uchburchakning asosi 18 ga, yuzi 108 ga teng. Shu uchburchakning yon tomonini toping.",
    options: ["15", "16", "12,5", "21"],
    answer: 0,
  },
  {
    question: "Otamning yoshi 31 da bo’lganda men 8 yashar edim. Xozir esa otam mendan 2 baravar katta. Men necha yoshdaman?",
    options: ["23", "18", "29", "13"],
    answer: 0,
  },
  {
    question: "1 dan 71 gacha bo’lgan toq sonlar yig’indisi qanday raqam bilan tugaydi?",
    options: ["6", "0", "5", "4"],
    answer: 0,
  },
  {
    question: "Ikki sonning yig’indisi 11,5 ga teng. Ulardan biri ikkinchisidan 4 marta katta bo’lsa, shu sonlarning kattasini toping.",
    options: ["9,2", "8,4", "10,2", "9,6"],
    answer: 0,
  },
  {
    question: "5,2 bilan 10,4 orasida nechta butun son bor?",
    options: ["16", "10", "15", "12"],
    answer: 0,
  },
  {
    question: "Men bir son o’yladim. Uni ikkilantirdim va 16 ni qo’shib 40 hosil qildim. Men o’ylagan sonni toping.",
    options: ["12", "14", "15", "18"],
    answer: 0,
  },
  {
    question: "Uyning tomida bir necha kabutar qo’nib turibdi. Tomga yana 12 ta kabutar qo’nib, 15 tasi uchib ketgandan keyin tomda 20 ta kabutar qoldi. Dastlab tomda nechta kabutar bo’lgan?",
    options: ["23", "28", "18", "20"],
    answer: 0,
  },
  {
    question: "Hisoblang:",
    options: ["65", "40", "60", "75"],
    answer: 0,
  },
  {
    question: "Uzunligi 80 ga teng bo`lgan kesmani 3:13 nisbatda bo’ling?",
    options: ["15; 65", "16; 64", "18; 52", "20; 60"],
    answer: 0,
  },
  {
    question: "Avtomashina shoxko’chada 150 km va toshko’chada 50 km yurdi, bunda uning toshko’chadagi tezligi shoxko’chadagi tezligidan 20 km/soat ga kichik bo’ldi. Agar shoxko’chadagi va toshko’chadagi harakatlanish vaqtlari ayni bir xil bo’lsa, avtomashina shoxko’chada qanday tezlik bilan harakatlangan?",
    options: ["30 km/soat", "25 km/soat", "45 km/soat", "32 km/soat"],
    answer: 0,
  },
  {
    question: "Uzunligi 90 ga teng bo`lgan kesmani 5:13 nisbatda bo’ling?",
    options: ["25; 65", "16; 64", "18; 52", "20; 60"],
    answer: 0,
  },
  {
    question: "Gap bo‘laklari ega+to‘ldiruvchi+ hol+ kesim tartibida joylashgan gapni aniqlang.",
    options: ["Yormat Yo‘lchi bilan yonma-yon ketayotgan edi.", "Po‘latjon bugun hammadan oldin uyg‘ondi.", "Olma ko‘chatlarini yaxshi parvarish qildik.", "O‘quvchilar dam olishga dala shiyponiga kelishdi"],
    answer: 0,
  },
  {
    question: "Javoblarning qaysi birida vazifadosh zidlov bog‘lovchisi gaplarni emas, gap bo‘laklarini bog‘lashga xizmat qilgan?",
    options: ["Mol-u davlatingiz bilan emas, balki ilm-u hunaringiz bilan faxrlaning.", "Ona ba’zan farzandi boshida parvona bo‘lardi, ba’zan beshikka bosh qo‘yganicha uxlab qolardi", "Hammasini tinglardim, ammo o‘xshashini topmasdim aslo.", "Aql va farosat quyoshga o‘xshaydi, beparvolik tufayli tushish mumkin bo‘lgan dog‘larga o‘rin qoldirmaydi."],
    answer: 0,
  },
  {
    question: "Qaysi kelishik qo‘shimchasi shaxs, narsa va o‘rin-joy otlariga qo‘shilganda ular gapda to‘ldiruvchi vazifasida keladi? 1. tushum 2. jo‘nalish 3. o‘rin-payt 4. chiqish",
    options: ["1", "1,2,4", "1,3,4", "1,2,3,4"],
    answer: 0,
  },
  {
    question: "Javoblarning qaysi birida vazifadosh bog‘lovchi zidlik munosabatidagi egalarni bog‘lagan?",
    options: ["Yorning o‘zi emas, balki guli keldi.", "Jo‘shadi buloqning kumush yoshlari, ham mungli, ham shirin jildirashlari.", "U turmushdan, o‘tgan umridan rozi, lekin ana shu roziligini tushuntirib berolmas edi.", "Kozimbek bilan Manzuraxon perronda kezishar edi."],
    answer: 0,
  },
  {
    question: "Qayg‘u bilan shodlik yonma-yon bo‘lishini unutmang. Ostiga chizilgan so‘z yordamchi so‘z turkumining qaysi turiga mansub?",
    options: ["vazifadosh bog‘lovchi", "sof bog‘lovchi", "vazifadosh ko‘makchi", "sof ko‘makchi"],
    answer: 0,
  },
  {
    question: "ega+hol+kesim qolipidagi gapni belgilang.",
    options: ["Haqiqiy do‘stlarning sadoqati boshga ish tushganda bilinadi.", "Ko‘p o‘tinni ozgina o‘t kuydiradi.", "So‘zni dilingda pishitguncha, tilga olm", "Inson go‘zalligi bilan emas, balki mehnati bilan kamol topadi."],
    answer: 0,
  },
  {
    question: "Qaysi gapda nutq taqozosi bilan faqat to‘ldiruvchi qatnashmagan to‘liqsiz gap berilgan?",
    options: ["Kimga bo‘ysunish kerakligini aytishmadimi? – Aytishdi.", "Sen avval shartimga roziligingni ayt! – Roziman", "Sizning bunday yo‘qolganingizni Mahmud akangiz ham bilmasmidilar? – Hech kim bilmagan.", "Qaytganlaringdan keyin sheriklaringni ko‘rdilaringmi? – Ko‘rdik"],
    answer: 0,
  },
  {
    question: "Qaysi gapda bir necha kesimlik ma’nolarini ifodalovchi bitta kesimlik shakliga ega bo‘lgan kesim berilgan?",
    options: ["Sen bilan qanchalik baxtiyor ekanligimni so‘z bilan ta’riflashga ojizman.", "Bugun mendek bir g‘arib dilni, qishloqdagi oddiy bir oila farzandini butun dunyoga tanitding.", "Saxovatsiz boy yog‘insiz bulutga, ilmiga amal qilmagan olim ustiga kitob ortilgan eshakka o‘xshaydi", "“Lolazor” romanini o‘qib chiqdim"],
    answer: 0,
  },
  {
    question: "Javoblarning qaysi birida dona son aniqlovchi vazifasida kelgan?",
    options: ["Bitta qovun kamida o‘n so‘m turadi.", "Poyezddan tushgan 3-4 yo‘lovchi tarqalib, bekatda Yigitalining yolg‘iz o‘zi qoldi.", "Hamma yerim o‘ttiz yetti gektar.", "Bulbulning maqomlari, kuylari to‘qqiz yuz to‘qson to‘qqiz emish."],
    answer: 0,
  },
  {
    question: "Osmon hadsiz, ufqlar, qirlar, jimirlaydi zarrin yog‘dud Osmon kabi tiniq tuyg‘ular mavj uradi bu yosh ko‘nglimd Gapda inversiya hodisasi qaysi bo‘laklarda yuz bergan?",
    options: ["faqat to‘ldiruvchi", "aniqlovchi, to‘ldiruvchi, hol", "to‘ldiruvchi, kesim", "hol, aniqlovchi, ega"],
    answer: 0,
  },
  {
    question: "Qaysi gapda nutq taqozosi bilan payt holi va to‘ldiruvchi qatnashmagan to‘liqsiz gap berilgan?",
    options: ["Qaytganlaringdan keyin sheriklaringni ko‘rdilaringmi? – Ko‘rdik", "Sizning bunday yo‘qolganingizni Mahmud akangiz ham bilmasmidilar? – Hech kim bilmagan.", "Sen avval shartimga roziligingni ayt! – Roziman", "Kimga bo‘ysunish kerakligini aytishmadimi? – Aytishdi."],
    answer: 0,
  },
  {
    question: "Qaysi javobda kesimlik ma’nolari nol shakl orqali ifodalangan ot kesim berilgan?",
    options: ["Mirzacho‘lda ham cho‘lni bo‘stonga aylantirayotgan odamlar juda ko‘p.", "Toshkentga tushib, bir mashinada o‘tin-ko‘mir olib chiq.", "Bog‘imizning gavjum bo‘lishi bejiz emas edi.", "Uyimizdan yaxshilar qadami sira uzilmas edi."],
    answer: 0,
  },
  {
    question: "Javoblarning qaysi birida yasama so‘zlar hol va kesim vazifasida kelgan?",
    options: ["Birgalashib ovqatlansang– lazzatlanasan? Birgalashib ishlasang – xursand bo‘lasan.", "Aqlli xalqqa intilsa, nodon o‘z qarindosh-urug‘lariga intiladi.", "Yashash uchun foydali mehnat qilish kerakligini anglab yetish insoniylikning birinchi shartidir.", "Baxt kulgi bor uyga kiradi"],
    answer: 0,
  },
  {
    question: "Qaysi qatordagi turg‘un birikmalar so‘z birikmasi bo‘la oladi?",
    options: ["boshiga yetmoq, yaxshi ko‘rmoq, bo‘yniga ilmoq", "ketiga tushmoq, oq ko‘ngil, po‘stagini qoqmoq", "qo‘li ochiq, bo‘yniga qo‘ymoq, dili xira", "ko‘nglidan o‘tkazmoq, barmog‘ini tishlamoq, ichi qora"],
    answer: 0,
  },
  {
    question: "Ravish holi kesimga qaysi yo‘l bilan birikadi?",
    options: ["boshqaruv, bitishuv", "moslashuv, bitishuv", "boshqaruv, moslashuv", "moslashuv, boshqaruv, bitishuv"],
    answer: 0,
  },
  {
    question: "Qaysi javobdagi birlik qo‘shma so‘z hisoblanmaydi?",
    options: ["kasbini sharafladi", "isyon ko‘tardi", "javob qaytardi", "mazax qildi"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda hokim so‘zi sifat bilan ifodalangan so‘z birikmalari berilgan? 1) sevimli qo‘shiq 2) hayoti achinarli 3) otdan baland 4) ukamdek ishchan 5) gul chiroyli 6) gulning chiroyi.",
    options: ["3,4", "2, 3, 4, 5", "2, 3, 4", "2, 3, 4, 5, 6"],
    answer: 0,
  },
  {
    question: "Qaysi gap tarkibida ot + sifat tarzidagi boshqaruvli birikma mavjud?",
    options: ["Mehmon otangdan ulug‘.", "Inson tarixni yaratuvchi eng oliy xilqatdir.", "Alifdek tik qomati asir qildi.", "Berilgan barcha gaplarda."],
    answer: 0,
  },
  {
    question: "1) dardli nigoh 2) dardli xo‘rsinish 3) kumush kabi tola 4) kumush kabi tovlanmoq 5) chiroyli kiyim 6) chiroyli kiyingan. Berilgan birikmalarning qaysilari holli birikma sanaladi?",
    options: ["2, 4, 6", "2, 3, 4, 6", "faqat 3 va 4", "3, 4, 6"],
    answer: 0,
  },
  {
    question: "1. gul tergani kelganmiz 2. o‘qish uchun kelganmiz 3. dam olishga kelganmiz 4. ataylab kelganmiz. Berilgan sintaktik birliklarning qaysi birida tobe so‘z maqsad ma'nosini ifodalaydi?",
    options: ["barchasida maqsad ma'nosi ifodalangan.", "1, 3, 4", "2, 3", "1, 4"],
    answer: 0,
  },
  {
    question: "So‘z birikmasida hokim bo‘lak belgi bildiruvchi so‘zlar bilan ifodalanib, qiyoslashga asos vazifasini bajarsa, qiyoslanuvchi so‘z qaysi kelishik shakli orqali bog‘lanadi?",
    options: ["chiqish kelishigi", "qaratqich kelishigi", "qaratqich, tushum, jo‘nalish, chiqish, o‘rin-payt kelishigi", "tushum va jo‘nalish kelishigi"],
    answer: 0,
  },
  {
    question: "Sintaksisda teng aloqa atamasi qanday izohlanadi?",
    options: ["gapda bir xil so‘roqqa javob bo‘lib, bir xil sintaktik vazifani bajarib, teng bog‘lovchi yoki sanash ohangi bilan bog‘langan so‘zlar o‘rtasidagi sintaktik munosabat", "so‘z birikmasida sintaktik jihatdan boshqa so‘zga tobe bo‘lmagan munosabat", "faqat qo‘shma gaplarning teng huquqli qismlari orasidagi sintaktik munosabat", "teng huquqli gap bo‘laklari, qo‘shma gapning qismlari orasidagi sintaktik munosabat"],
    answer: 0,
  },
  {
    question: "Biri ikkinchisiga tobe bo‘lgan bo‘laklar o‘zaro grammatik shakllar yordamisiz bog‘lansa, qanday aloqa sanaladi?",
    options: ["bitishuvli aloqa", "teng aloqa", "boshqaruvli aloqa", "moslashuvli aloqa"],
    answer: 0,
  },
  {
    question: "Har qanday til o‘zining so‘zlari, iboralari va qo‘shimchalaridagi imkoniyatlarini qaysi bo‘limda to‘liq namoyon qiladi?",
    options: ["sintaksisda", "morfologiyada", "leksikologiyada", "leksikologiyada, morfologiyada, sintaksisda"],
    answer: 0,
  },
  {
    question: "Quyidagi birliklardan qaysilari ham erkin, ham turg‘un birikma (ibor sanaladi?",
    options: ["boshiga yetmoq, yaxshi ko‘rmoq, qulog‘iga quymoq, o‘z yog‘iga qovurilmoq", "boshini ko‘tarmoq, ko‘ngliga keltirmoq, qo‘l ko‘tarmoq, to‘nini teskari kiymoq", "ko‘zini yog‘ bosgan, ko‘nglidan o‘tkazmoq, qo‘lini siltamoq, tosh otmoq", "bo‘yniga qo‘ymoq, kapalagi uchmoq, jonidan o‘tmoq, ko‘zini tikmoq"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda berilgan so‘z birikmalarini gapga aylantirish mumkin?",
    options: ["qattiq sovuq, shirin qovun, chiroyli gul", "berilgan topshiriq, o‘qishli asar, g‘azal yodlamoq", "qiziqarli mashg‘ulot, oydin kecha, maqola o‘qimoq", "samarali ishlamoq, ko‘chat o‘tqazish, barqaror tinchlik"],
    answer: 0,
  },
  {
    question: "Gap bo‘laklari haqida berilgan qaysi fikr noto‘g‘ri?",
    options: ["Istak gaplar kesimi shart maylida bo‘lsa nomustaqil kesimdir.", "To‘ldiruvchilar boshqa gap bo‘laklari kabi birikmali holda ham qo‘llanadi.", "Bog‘lamasiz va bog‘lamali ot-kesimlar mustaqil kesimdir.", "Aniqlovchi ega, ot-kesim, to‘ldiruvchi va holga bog‘lanadi."],
    answer: 0,
  },
  {
    question: "«Unsiya»da, Navoiy xonasida, uning har vaqtdagi yaqinlaridan tashqari, ash'orlar, olimlar bor edi. Bu gapda ajratilgan bo‘lakning qaysi turi mavjud?",
    options: ["ajratilgan hol", "ajratilgan izohlovchi", "ajratilgan aniqlovchi", "ajratilgan to‘ldiruvchi"],
    answer: 0,
  },
  {
    question: "Hokim so‘z sifat bilan ifodalangan so‘z birikmalari qatorini toping.",
    options: ["hammadan katta, hayot uchun zarur, yurishga qulay", "tosh yo‘l,bepoyon paxtazor,juda yaxshi", "tiniq suv, qorday oq, ipakday mayin", "G‘ofurning xursandligi, o‘zbekcha nutq, do‘st ishonchi"],
    answer: 0,
  },
  {
    question: "Hokim so‘z olmosh bilan ifodalangan so‘z birikmalari qatorini toping.",
    options: ["gullarning barchasi, qizlarning har biri, bolalarning o‘zi", "bu hayot, qanday go‘zal, mening o‘zim", "har bir vazifa, o‘z uying, kimning kitobi", "hammadan go‘zal, g‘oyat qiziqarli, o‘z ukang"],
    answer: 0,
  },
  {
    question: "Qaysi gapda so‘zlarning teng bog‘lanishi mavjud?",
    options: ["Vatan mung‘aygan tandirli, pastakkina tomli kulbangdan boshlanadi.", "Ularga choyni achchiq-achchiq damlanglar.", "Birga-birga o‘ynab o‘sgan mehribonlarga salom!", "Kecha kechqurun Salim biznikiga keldi."],
    answer: 0,
  },
  {
    question: "Qaysi birikmalarda tobe so‘z sifat bilan ifodalangan?",
    options: ["qiziqarli suhbat, beqiyos o‘lka, katta qishloq", "do‘stona munosabat, g‘oyat qiziqarli, o‘zbekcha nutq", "hovlining o‘rtasi, qushning qanoti, do‘stimning maktubi", "ishonchli so‘z, oq kabutar, qizargan olma"],
    answer: 0,
  },
  {
    question: "Qismlaridan biri yasama so‘z ifodalangan so‘z birikmalari qatorini toping.",
    options: ["G‘ofurning xursandligi, o‘zbekcha nutq, do‘st ishonchi", "tosh yo‘l, bepoyon paxtazor, juda yaxshi", "hammadan katta, hayot uchun zarur, yurishga qulay", "tiniq suv, qorday oq, ipakday mayin"],
    answer: 0,
  },
  {
    question: "ot+olmosh tipidagi so‘z birikmalari qatorini toping.",
    options: ["gullarning barchasi, qizlarning har biri, bolalarning o‘zi", "bu hayot, qanday go‘zal, mening o‘zim", "har bir vazifa, o‘z uying, kimning kitobi", "hammadan go‘zal, g‘oyat qiziqarli, o‘z ukang"],
    answer: 0,
  },
  {
    question: "Qaysi gapda boshqaruv va bitishuv aloqasi mavjud?",
    options: ["Biz rostgo‘ylik va halollikni hamisha ulug‘laymiz.", "O‘zingni er bilsang, o‘zgani sher bil.", "Umidsizlik uyin buzsang, umidingga yetarsan.", "Yillar mana shu xilda osoyishta o‘tar edi."],
    answer: 0,
  },
  {
    question: "Qaysi gapda ravishlarning takror qo‘llanishi bitishuvli so‘z birkmasini hosil qilgan?",
    options: ["Birga-birga o‘ynab o‘sgan mehribonlarga salom!", "Ularga choyni achchiq-achchiq damlanglar.", "Vatan mung‘aygan tandirli, pastakkina tomli kulbangdan boshlanadi.", "Kecha kechqurun Salim biznikiga keldi."],
    answer: 0,
  },
  {
    question: "Qaysi qatordagi turg‘un birikmalar boshqaruvli so‘z birikmasi bo‘la oladi?",
    options: ["boshiga yetmoq, bo‘yniga ilmoq", "oq ko‘ngil, po‘stagini qoqmoq", "qo‘li ochiq, dili xira", "ko‘nglidan o‘tkazmoq, barmog‘ini tishlamoq"],
    answer: 0,
  },
  {
    question: "Biri ikkinchisiga tobe bo‘lgan bo‘laklar o‘zaro grammatik shakllar yordamida bog‘lansa, qanday aloqa sanaladi?",
    options: ["moslashuvli, boshqaruvli aloqa", "bitishuvli aloqa", "boshqaruvli aloqa", "moslashuvli aloqa"],
    answer: 0,
  },
  {
    question: "Qaysi bog‘lovchilar bilan bog‘langan qo‘shma gap qismlarida ifodalangan voqea-hodisalarning faqat bittasi yuzaga chiqishi ta'kidlanishi mumkin?",
    options: ["ayiruv bog‘lovchilari yordamida bog‘langan qo‘shma gaplarda", "zidlov bog‘lovchilari yordamida bog‘langan qo‘shma gaplarda", "bo‘lsa, esa so‘zlari yordamida bog‘langan qo‘shma gaplarda", "ergashtiruvchi bog‘lovchilar yordamida bog‘langan qo‘shma gaplarda"],
    answer: 0,
  },
  {
    question: "Bog‘lovchi vositalardan qaysi biri qo‘shma gap qismlarini bog‘lash bilan birga, ular orasida qiyoslash munosabati mavjudligini ifodalaydi?",
    options: ["bo‘lsa, esa so‘zlari", "nisbiy so‘zlar", "biriktiruvchi bog‘lovchilar", "ayiruv bog‘lovchilar"],
    answer: 0,
  },
  {
    question: "Qismlari bog‘lovchi vazifasidagi bo‘lsa so‘zi yordamida bog‘langan qo‘shma gapni aniqlang.",
    options: ["Aql eskirmas kiyim, bilim bo‘lsa tuganmas buloqdir.", "Ilm bir daraxt bo‘lsa, odob uning mevasidir.", "Kitob bir bog‘ bo‘lsa, yozuvlar uning gullaridir.", "barcha javoblar to‘g‘ri"],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gap berilgan qatorni toping.",
    options: ["Yaxshilik qilmoqlik ulug‘ fazilatdir, uning qadriga yetmaslik esa illatdir.", "Shamol qay tarafga essa, maysa ham o‘sha tomonga egiladi.", "Daryo shovillab oqar, uning muzdek shamoli menga zavq bag‘ishlardi.", "Kim birovlarga yaxshilik qilsa, uning obro‘yi baland bo‘ladi."],
    answer: 1,
  },
  {
    question: "Ayiruv bog‘lovchilari yordamida bog‘langan qo‘shma gap berilgan qatorni toping. 1.Ba'zan qurbaqalarning qurillashi quloqqa chalinib, kishiga rohat beradi. 2.Kurashda goh unisi, goh bunisi yutadi. 3.Dasturxon ustida dam o‘zbek kuylari, dam hind qo‘shiqlari ijro qilinardi. 4.Mahsulot aynigan yoki agrotexnika qoidalari buzilgan.",
    options: ["faqat 4", "3va4", "1 va 3", "1,2,3,4"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda bog‘langan qo‘shma gap berilgan?",
    options: ["Dono aybni o‘zidan axtaradi, ahmoq bo‘lsa do‘stini ayblaydi.", "G‘ayratlining yuragi qaynar, G‘ayratsizning yuragi o‘ynar.", "So‘zning yumshog‘i g‘azabni so‘ndiradi, So‘zning qattig‘i odamni o‘ldiradi.", "Berilgan barcha gaplar bog‘lovchisiz qo‘shma gap hisoblanadi."],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gap berilgan qatorni toping.",
    options: ["Aql - eskirmas kiyim, bilim bo‘lsa tuganmas buloqdir.", "Manzuraning yuziga dam issiq, dam oqshom shabadasi uriladi.", "Dugonalar ish bilan band bo‘lishdi, suhbat negadir qovushmadi.", "Vali yana ertasiga saharlab uyg‘onganda, G‘ulomjon hujrasida yo‘q edi."],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gapning payt, sabab-natija munosabati ifodalangan qismlarini qaysi bog‘lovchilar bog‘lab keladi?",
    options: ["biriktiruv bog‘lovchisi", "zidlov bog‘lovchisi", "ayiruv bog‘lovchisi", "inkor bog‘lovchisi"],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gap qismlari zidlov bog‘lovchisi yordamida bog‘lansa, ular orasida qanday belgi ishlatiladi?",
    options: ["vergul", "hech qanday belgi ishlatilmaydi", "ikki nuqta", "tire"],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gapni toping.",
    options: ["Yo yеrning kuchi yo‘q, yo yorug‘i yaxshi emas.", "Mashrab shuni yaxshi biladiki o‘rtog‘i uni aldamaydi.", "Kim ichkilikdan madad istasa, o‘sha go‘r atrofida bo‘ladi.", "Bu uyda na Ashirdan, na Soatdan - hеch kimdan darak yo‘q"],
    answer: 0,
  },
  {
    question: "Qaysi qatordagi gapda boshqa gap bo‘laklariga nisbatan ma’nosi bo‘ttirilgan, alohida ta’kidlangan va gapdagi eng ahamiyatli, yangi axborot tashuvchi qismga aylangan bo‘lak berilgan?",
    options: ["Bu o‘zbek yigiti- tanti, mehribon.", "Rangi o‘chgan, Umri kechgan kuz guli, Bir yo‘li pasroq egil", "O‘qish bilmasang, uqib ol, qizim, Qulog‘inga taqib ol, qizim", "Darhaqiqat , tepa ustidan darhol qaralsa, hali ham odamzod qo‘li bilan qurilgan kanalning izlari ko‘rinadi"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda qo‘shma gapning ikkinchi qismida keladigan sof teng bog‘lovchilar qo‘llangan?",
    options: ["ammo, lekin, biroq", "balki, negaki, chunki", "ammo, lekin, biroq, balki", "ammo, lekin, biroq, va, hamda"],
    answer: 0,
  },
  {
    question: "Qaysi javobda qo‘shma gapning ikkinchi qismida qo‘llanuvchi bog‘lovchilar berilgan?",
    options: ["chunki, negaki, balki, ammo, lekin, biroq, ya’ni", "toki, shuning, bilan, hamda, basharti", "chunki, negaki, goh…goh, balki, mabodo", "ammo, lekin, agar, chunki, negaki"],
    answer: 0,
  },
  {
    question: "Qo‘shma qismlarini bog‘lashda ishtirok etmaydigan yuklamalarni toping.",
    options: ["ham", "–u(yu)", "–da", "–ki"],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gaplarni bog‘lashda quyidagi vositalardan qaysi biri ishtirok etmaydi?",
    options: ["ko‘makchili qurilma", "teng bog‘lovchi", "bo‘lsa, esa", "–u(yu), -da yuklamalari"],
    answer: 0,
  },
  {
    question: "Ergashgan qo‘shma gaplarni bog‘lashda quyidagi yuklamalardan qaysi biri ishtirok etadi?",
    options: ["–ki", "–u(yu)", "–da", "hammasi"],
    answer: 0,
  },
  {
    question: "Badanning quvvati – ovqat, aqlnig kaliti – hikmat. Ushbu gapda qaysi vosita qo‘shma gap qismlarini bog‘lagan?",
    options: ["ohang", "teng bog‘lovchi", "bog‘lovchi vazifasidagi vosita", "ergashtiruvchi bog‘lovchi"],
    answer: 0,
  },
  {
    question: "Sabab-natija munosabatiga ega bo‘lgan bog‘langan qo‘shma gapni toping?",
    options: ["U har uch qadamida bir to‘xtab, nafasini rostlay-rostlay tepaga zo‘rg‘a yetdi, qopni ag‘dardi-yu, muvozanatni saqlay olmay o‘tirib oldi.", "Gulchehra piq etib kuldi-da, egilib tugunni oldi.", "Inobat qizishib ketib pisandaga o‘tganini endi payqadi va uyalib yerga qaradi.", "Mashhur qora qashqa ayg‘irning chilvirini xirmondagi bolalarga tutqazdi-da, dabdurusdan chollar bilan gaplashib turgan Komilaga yuzlandi."],
    answer: 0,
  },
  {
    question: "Payt munosabatiga ega bo‘lgan qo‘shma gapni toping.",
    options: ["To‘satdan eshik sharaqlab ochildi va ostonada Ertoyev paydo bo‘ldi.", "Anor so‘zlar va Zaynab qalbi tol baargiday dir-dir qaltirar.", "Ro‘paradagi g‘orning bag‘ridan qora tutun ko‘tarildi va u yerdan yo‘tal tovushi eshitildi.", "hammasida payt munosabat."],
    answer: 0,
  },
  {
    question: "Zidlov bog‘lovchisi qo‘shma gaplarni bog‘lamagan qatorni toping.",
    options: ["Xonaga semiz, ammo chaqqongina oshpaz ayol kirib keldi.", "Dilimizda orzu balandroq edi, lekin ko‘klam biroz noqulay keldi.", "Gul to‘g‘risida yozganini ko‘rganim yo‘q, lekin paxta haqida ko‘p yozadi.", "Yo‘lning ikki chetidagi g‘alla tovlanardi, ammo ular o‘tgan yillardagi kabi baland emas edi."],
    answer: 0,
  },
  {
    question: "Galma-gal ro‘y berayotgan qo‘shma voqea-hodisalarni bildirgn qo‘shma gapni toping.",
    options: ["Dam jahlim chiqadi, dam kulgim qistaydi", "Yo siz keling, yo men boray.", "Mashinaning nuqsoni bo‘lsa, tuzatiladi yo yana yaxshirog‘i yasaladi.", "Ba’zan hech narsani eshitgim kelmay qoladi, qizim."],
    answer: 0,
  },
  {
    question: "Qaysi vositalar qo‘shma gap qismlarini bog‘lash bilan birga ular o‘rtasida qiyoslash va zidlash munosabatini yuzaga chiqaradi?",
    options: ["bo‘lsa, esa so‘zlari", "biriktiruv bog‘lovchisi", "zidlov bog‘lovchisi", "ayiruv bog‘lovchilari"],
    answer: 0,
  },
  {
    question: "Qaysi gapda qiyoslash ma’nosi ifodalangan?",
    options: ["Aql ko‘pga ko‘pga yetkazadi, hunar bo‘lsa insonni ko‘kka ko‘taradi.", "Jahl – dushman, aql esa do‘stdir.", "Yaxshilik qilmoqlik ulug‘ fazilatdir, buning qadriga yetmaslik esa illatdir.", "Dono aybni o‘zidan axtaradi, ahmoq bo‘lsa do‘stini ayblaydi."],
    answer: 0,
  },
  {
    question: "Qaysi gapda zidlash ma’nosi mavjud?",
    options: ["Rostgo‘ylik odamni kamolotga yetkazadi, yolg‘onchilik esa uni halokatga olib boradi.", "Tovus o‘zining chiroyli patlarini ehtiyot qiladi, vijdonli odam esa o‘zining sharaf-u shonini asraydi.", "Oy tunda kerak, aql esa kunda kerak.", "Aql – eskirmas kiyim, bilim esa tuganmas buloqdir."],
    answer: 0,
  },
  {
    question: "Qo‘shma gap berilgan qatorni aniqlang.",
    options: ["Bahrom kanizaga ko‘z tashlaydi, ammo uning hayratlanmasligi Bahromni qattiq darg‘azab etadi.", "Bir kuni sarkarda ovdan qaytayotib, Bahromni o‘z oromgohiga taklif qiladi.", "Haqiqatan, bu kelajakda dadil intilayotgan qalbning o‘z hayotidan mamnunligi, xolos.", "Har bir inson fikr yuritish imkoniyatiga ega."],
    answer: 0,
  },
  {
    question: "Shu payt boshimiz ustida chaqmoq yarq etdi va momaqaldiroq gumburladi. Ushbu qo‘shma gap qismlari qanday munosabatni ifodalaydi?",
    options: ["sabab-natija munosabatini", "payt munosabatini", "zidlik munosabatini", "birinchi gap mazmunini ikkinchi gap orqali izohlamoqda"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda bog‘langan qo‘shma gap berilgan?",
    options: ["Dono aybni o‘zidan axtaradi, ahmoq bo‘lsa do‘stini ayblaydi.", "G‘ayratlining yuragi qaynar, g‘ayratsizning yuragi qaynar", "So‘zning yumshog‘i g‘azabni so‘ndiradi, So‘zning qattig‘i odamni o‘ldiradi.", "Berilgan barcha gaplar bog‘lovchisiz qo‘shma sanaladi."],
    answer: 0,
  },
  {
    question: "Qismlari o‘rtasida qiyoslash va zidlash munosabati bo‘lgan qo‘shma gap qaysi javobda keltirilgan?",
    options: ["To‘g‘ri so‘z tosh yoradi, egri so‘z bosh yoradi.", "Agar qiz bo‘lsang, otingni KImsanoy qo‘yaman, agar o‘g‘il bolsang, Kimsanboy qo‘yaman.", "Aql ko‘pga yetkazadi, hunar bo‘lsa insonni ko‘okka ko‘taradi.", "Oy tunda kerak, aql esa kunda kerak."],
    answer: 0,
  },
  {
    question: "Teng bog‘lovchi qaysi gapda qo‘shma gaplarni bog‘lamagan?",
    options: ["Sobir nafaqat o‘qishda, balki sportda ham eng faol o‘quvchi.", "U rostini gapirib bergani uchun onasi urishmadi, balki yolg‘on gapirish odobli bolaning ishi emasligini aytdi.", "Oy goh eshik tirqishidan mo‘ralar, goh bulutlar orasida g‘oyib bo‘lardi.", "U chiroqni o‘chirib sandal chetiga yotdi-yu, ko‘nglidagi g‘ulg‘ula kuchayib ketaverdi."],
    answer: 0,
  },
  {
    question: "Bog‘langan qo‘shma gaplarning qaysi birida ikkala kesim ham yasama?",
    options: ["Bulbul gulzorn izlaydi, bo‘yog‘li esa doim xarobani ko‘zlaydi.", "Sabrning boshi achchiq, oxiri esa shirindir.", "Yomon ot o‘z egasini ghohga qulatadi, yaxshi ot esa o‘z sohibini halokatdan qutqaradi.", "Ahmoqning yuragi og‘zida, aqllining tili esa yuragida bo‘ladi."],
    answer: 0,
  },
  {
    question: "Sabab-natija munosabatli gap qaysi qatorda berilgan?",
    options: ["To‘satdan eshik sharaqlab ochildi va ostonada Ertoyev paydo bo‘ldi.", "Kechqurun otam keldi va unga butun voqeani aytib berdim.", "Mashina to‘xtadi-da, undan bir kishi tushdi.", "Ro‘paradagi g‘orning bag‘ridan qora tutun ko‘tarildi va u yerdan yo‘tal tovushi eshitildi."],
    answer: 0,
  },
  {
    question: "Qaysi bog‘ovchilar bilan bog‘langan qo‘shma gaplar ketma-ket yuz bergan voqeani bildiradi?",
    options: ["ayiruv", "biriktiruv", "zidlov", "inkor"],
    answer: 0,
  },
  {
    question: "Inkor bog‘lovchisi qaysi javobda sodda kesimli gaplarni bog‘lagan?",
    options: ["Na bironta odamning sharpasi ko‘rindi, na shitirlagan tovush eshitildi.", "Sel na odamni ayadi, na dov-daraxtni tinch qo‘ydi.", "Bu burgut ham ko‘r, ham qari. Na ucha oladi, na ko‘ra oladi.", "Na unga, Begimqulga kulib boqadi, na o‘zi o‘ynab-kuladi."],
    answer: 0,
  },
  {
    question: "Kim odamlarga yaxshilik qilsa, yaxshi inson deyishadi. Ushbu gap?",
    options: ["to‘ldiruvchi ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap", "hol ergash gapli qo‘shma gap", "kesim ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Barcha maqtanchoqlarning birdan-bir qismati shuki, ular ertami, kechmi pand yeyishadi. Ushbu gapda ergash gap bosh gap tarkibidagi olmosh bilan ifodalangan qaysi gap bo‘lagini izohlab kelgan?",
    options: ["kesimni", "egani", "to‘ldiruvchini", "aniqlovchini"],
    answer: 0,
  },
  {
    question: "Nisbiy so‘z yordamida birikkan to‘ldiruvchi ergash gapli qo‘shma gap berilgan qatorni aniqlang.",
    options: ["Kim odamlarga yaxshilik qilsa, yaxshi inson deyishadi.", "Shuni bilingki, hech bir yangilik bexosiyat bo‘lmaydi.", "Unga kim yaxshi gapirsa, o‘sha yaxshi odam bo‘lib ko‘rinardi.", "Kimning ko‘ngli tog‘ bo‘lsa, uning yo‘li ham to‘g‘ri bo‘ladi."],
    answer: 0,
  },
  {
    question: "Ergashgan qo‘shma gaplarning qaysi turida shart mayli qo‘shimchasi gaplarni bog‘lovchi vosita sifatida ishtirok etishi mumkin? 1) kesim ergash gapli qo‘shma gap; 2) ega ergash gapli qo‘shma gap; 3) to‘ldiruvchi ergash gapli qo‘shma gap; 4) aniqovchi ergash gapli qo‘shma gap; 5) hol ergash gapli qo‘shma gap",
    options: ["1, 2, 3, 4, 5", "2, 3, 4, 5", "3, 4, 5", "1,3,4,5"],
    answer: 0,
  },
  {
    question: "Ergashgan qo‘shma gaplarning qaysi turida ergash gapning kesimi shart mayli shaklidagi fe'llar bilan ifodalanadi ?",
    options: ["nisbiy so‘zli ergashgan qo‘shma gaplarda", "ko‘makchili qurilmalar yordamida ergashgan qo‘shma gaplarda", "deb so‘zi yordamida ergashgan qo‘shma gaplarda", "ko‘rsatish olmoshili ergashgan qo‘shma gaplarda"],
    answer: 0,
  },
  {
    question: "Qaysi bog‘lovchilar ergash gap boshida keladi?",
    options: ["shart bog‘lovchilari", "ko‘makchili qurilmalar", "ki yuklamasideb so‘zi", "maqsad bog‘lovchisi"],
    answer: 0,
  },
  {
    question: "Qaysi ergashtiruvchi bog‘lovchilar yordamida bog‘langan ergashgan qo‘shma gaplarda ergash gaplar bosh gapdan oldin keladi?",
    options: ["basharti, mabodo", "chunki, negaki", "toki", "go‘yoki, xuddi"],
    answer: 0,
  },
  {
    question: "Qaysi ergashtiruvchi bog‘lovchilar yordamida bog‘langan ergashgan qo‘shma gaplarda ergash gaplar bosh gapdan so‘ng keladi? 1)sabab ergashtiruvchi bog‘lovchilari bilan bog‘langanda; 2)maqsad ergashtiruvchi bog‘lovchilari bilan bog‘langanda; 3)shart ergashtiruvchi bog‘lovchilari bilan bog‘langanda; 4)qiyoslash-chog‘ishtiruv ergashtiruvchi bog‘lovchilari bilan bog‘langanda.",
    options: ["1, 2, 4", "1, 2, 3, 4", "2, 3", "3, 4"],
    answer: 0,
  },
  {
    question: "Qaysi ergashtiruvchi bog‘lovchilar yordamida bog‘langan ergashgan qo‘shma gaplarda ergash gaplar bosh gapdan so‘ng keladi?",
    options: ["toki", "agarda", "basharti", "mabodo"],
    answer: 0,
  },
  {
    question: "1.Aql qancha oz bo‘lsa, shuhratparastlik shuncha kuchayadi. 2. Kimda aql oz bo‘lsa, unda shuhratparastlik shuncha kuchayadi. Berilgan ergashgan qo‘shma gaplar qaysi turga mansub?",
    options: ["1 - miqdor-daraja, 2 -to‘ldiruvchi ergash gapli qo‘shma gaplar", "1, 2 - miqdor-daraja ergash gapli qo‘shma gaplar", "1 - miqdor-daraja, 2 -aniqlovchi ergash gapli qo‘shma gap", "1 - miqdor-daraja, 2 - miqdor-daraja ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Vijdonni asrangiz har nedan ortiq, Bobolardan qolgan noyob bu tortiq, Toki avlodlarga yetolsin omon. (A.Oripov) Ushbu ergash gapning qanday ma'no ifodalayotganini aniqlang.",
    options: ["maqsad ma'nosi", "sabab ma'nosi", "shart ma'nosi", "qiyoslash-chog‘ishtiruv ma'nosi"],
    answer: 0,
  },
  {
    question: "Hosilimiz mo‘l bo‘lsa, uyimiz donga to‘lsa, turmish bo‘lar farovon. Berilgan gapdagi birinchi va ikkinchi gaplar qanday gaplar hisoblanadi?",
    options: ["hol ergash gap", "aniqlovchi ergash gap", "to‘ldiruvchi ergash gap", "bosh gap"],
    answer: 0,
  },
  {
    question: "Qaysi vosita yordamida bosh gapga bog‘langan ergash gapning kesimi III shaxs buyruq mayli shaklidagi fe'llar bilan ifodalanadi?",
    options: ["deb so‘zi yordamida ergashgan qo‘shma gaplarda", "ko‘makchili qurilmalar yordamida ergashgan qo‘shma gaplarda", "nisbiy so‘zli ergashgan qo‘shma gaplarda", "shart mayli vositasida ergashgan qo‘shma gaplarda"],
    answer: 0,
  },
  {
    question: "Bilingki, jim turib salomat bo‘lish gapirib malomatga qolishdan afzal. Ushbu gapning turini aniqlang.",
    options: ["to‘ldiruvchi ergash gapli qo‘shma gap", "kirish so‘zli sodda gap", "ega ergash gapli qo‘shma gap", "kesim ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Ergash gapli qo‘shma gaplarning qaysi turida ergash gap bosh gapdan oldin yoki keyin kelishi mumkin? 1) kesim ergash gap; 2) ega ergash gap;3) to‘ldiruvchi ergash gap; 4) aniqlovchi ergash gap",
    options: ["1, 2, 3, 4", "2, 3, 4", "3, 4", "1, 2"],
    answer: 0,
  },
  {
    question: "Dutor chalib o‘tirsam, tori uzilib ketdi. Ushbu qo‘shma gapning turini aniqlang.",
    options: ["hol ergash gapli qo‘shma gap", "kesim ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap", "aniqlovchi ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Dutor chalib o‘tirsam, tori uzilib ketdi. Ushbu gap hol ergash gapning qaysi turiga mansub?",
    options: ["payt ergash gap", "o‘rin ergash gap", "sabab ergash gap", "maqsad ergash gap"],
    answer: 0,
  },
  {
    question: "Ergash gapning qaysi turi bosh gapga ko‘makchili qurilmalar vositasida bog‘lanadi?",
    options: ["sabab ergash gap", "to‘ldiruvchi ergash gap", "maqsad ergash gap", "miqdor-daraja ergash gap"],
    answer: 0,
  },
  {
    question: "Ergash gapni bosh gapga bog‘lash uchun xizmat qiladigan quyidagi vositalarning qaysilari bosh gap boshida keladi?",
    options: ["shuning uchun, shu bois", "chunki, negaki", "go‘yo, bamisoli", "ki, toki"],
    answer: 0,
  },
  {
    question: "Quyidagi vositalarning qaysi biri bilan bog‘langanda qo‘shma gap «ergash gap bosh gap» shaklida bo‘ladi? 1) chunki; 2) shuning uchun; 3) negaki; 4) deb; 5) mabodo; 6) –ki",
    options: ["2, 4, 5", "1, 2, 3", "4, 5, 6", "4, 6"],
    answer: 0,
  },
  {
    question: "Quyidagi vositalarning qaysi biri bilan bog‘langanda qo‘shma gap «bosh gap + ergash gap» shaklida bo‘ladi? 1) maqsad bog‘lovchilari; 2) sabab bog‘lovchilari; 3) ko‘makchili qurilmalar; 4) deb yordamchi so‘zi; 5) nisbiy so‘zlar; 6) -ki yuklamasi",
    options: ["1, 2, 6", "3, 4, 5", "faqat 6", "1,2,3,4"],
    answer: 0,
  },
  {
    question: "Ergashtiruvchi bog‘lovchili ergashgan qo‘shma gap qaysi qatorda berilmagan?",
    options: ["Siz Hindistonda neniki ko‘rgan bo‘lsangiz, shularning hammasini jam etib bir kitob yozmoq darkor.", "Vijdonni asrangiz har nedan ortiq, Bobolardan qolgan noyob bu tortiq Toki avlodlarga yetolsin omon.", "Misralarda so‘zlar gavhar kabi yonadi, go‘yo yangi ranglar, yangi jilvalar bilan porlaydi.", "Mabodo boshingga qilich kelsa ham, to‘g‘ri gapir."],
    answer: 0,
  },
  {
    question: "Ko‘makchili qurilmalar yordamida ergashgan qo‘shma gap qaysi javobda berilgan?",
    options: ["Ilmsiz inson - mevasiz daraxt, shuning uchun har vaqt ilm olish ilinjida bo‘l.", "Shu mo‘jaz uyimda yonsin deb chiroq, Ne aziz zotlarga yondashdim gohi.", "Odobli odam tabibga o‘xshaydi, chunki u bilan suhbatlashish ko‘ngildagi g‘amni quvadi.", "Ishonchim komilki, qasd qilganlar, albatta past bo‘ladi."],
    answer: 0,
  },
  {
    question: "Qaysi vositalar bilan bog‘langanda ergash gap bosh gapda ifodalangan mazmunning maqsadi yoki sababini bildiradi?",
    options: ["shuning uchun, shu sababli ko‘makchili qurilmalar yordamida", "chunki, negaki sabab bog‘lovchilari yordamida", "deb bog‘lovchi vazifasidagi so‘z yordamida", "toki maqsad bog‘lovchisi yordamida"],
    answer: 0,
  },
  {
    question: "Qaysi vosita bilan bog‘langanda ergash gap bosh gap tarkibidagi ko‘rsatish olmoshi ma'nosini izohlab keladi?",
    options: ["ki yuklamasi yordamida", "sa shart mayli qo‘shimchasi yordamida", "deb bog‘lovchi vazifasidagi so‘z yordamida", "shu bois ko‘makchili qurilma yordamida"],
    answer: 0,
  },
  {
    question: "Nisbiy so‘zli ergashgan qo‘shma gap qaysi qatorda berilgan?",
    options: ["Kimning ko‘ngli ochiq bo‘lsa, uning el o‘rtasidagi martabasi ulug‘ bo‘ladi.", "Shunday odamlar borki, ular bilan gaplashib bahra olasan.", "Shuni angladimki, inson qobiliyati cheksiz ekan.", "Berilgan gaplarning barchasi nisbiy so‘zli ergashgan qo‘shma gap sanaladi."],
    answer: 0,
  },
  {
    question: "Qaysi javobda ergashgan qo‘shma gaplarning sodda gap bilan ma'nodoshligi to‘g‘ri berilgan?",
    options: ["Shuni sezdimki, oila a'zolari bir-biri bilan juda ittifoq ekan. - Oila a'zolarining bir-biri bilan juda ittifoq ekanligini sezdim.", "Shuni bilingki, kengga keng dunyo, torga tor dunyo. - Dunyo kengga keng, torga tordir.", "Shunga xursandmizki, bolalar o‘z yo‘lini topib ketishdi. - Bolalarning o‘z yo‘lini topib ketishgani yaxshi bo‘ldi.", "Barcha gaplarda ergashgan qo‘shma gaplarning sodda gap bilan ma'nodoshligi to‘g‘ri berilgan."],
    answer: 0,
  },
  {
    question: "Masalaning mohiyati shu ekanki, bosh vrach qabulxonasiga kichkina telefonogramma tushibdi. Berilgan qo‘shma gapning turini aniqlang.",
    options: ["kesim ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap", "hol ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Buning natijasi shu bo‘ldiki, To‘laganning qanshariga musht tushdi. Ushbu gap ergash gapli qo‘shma gapning qaysi turiga mansub?",
    options: ["kesim ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap", "natija (hol) ergash gapli qo‘shma gap", "aniqlovchi ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Kim birovga yaxshilik qilsa, . . .Ushbu ergash gapga bosh gapni qo‘shish orqali ergash gapli qo‘shma gapning qaysi turini hosil qilish mumkin? 1) ega ergash gapli qo‘shma gap; 2) aniqlovchi ergash gapli qo‘shma gap; 3) to‘ldiruvchi ergash gapli qo‘shma gap",
    options: ["1, 2, 3", "faqat 1", "1, 2", "2, 3"],
    answer: 0,
  },
  {
    question: "Nisbiy so‘zlar yordamida bog‘langan hol ergash gapli qo‘shma gap berilgan javobni toping.",
    options: ["Soy qanchalik tez oqsa, u shunchalik sayoz bo‘ladi.", "Har kim o‘z og‘zining qorovuli bo‘lsa, uning nafasi hech qachon bo‘g‘ilmaydi.", "Odamlar ishdan qolmasin deb, marosimni soat 5 ga tayin qilganmiz.", "berilgan gaplarning barchasi"],
    answer: 0,
  },
  {
    question: "Nima ro‘zg‘orga kerak bo‘lsa, dadam o‘shani bozordan keltiraverar edi. Ushbu gapda ergash gap bosh gap tarkibidagi qaysi bo‘lakning ma’nosini izohlagan?",
    options: ["to‘ldiruvchi", "ega", "hol", "aniqlovchi"],
    answer: 0,
  },
  {
    question: "Qaysi javobda faqat hol ergash gapli qo‘shma gaplar berilgan?",
    options: ["Boshingga tashvish tushmasa, qaytib kelmasding. Oyna opa xatni oxirigacha o‘qiy olmadi, chunki hovlining eshigini kimdir taqillata boshladi.", "Yodingizda saqlangki, birovga yolg‘on gapirish eng katta gunohdir. Kechqurun osh suzsak, bir nasiba kam.", "Hali Onaxonning bilmaganlari shu qadar ko‘p ediki, so‘rab oxiriga yetolmasday ko‘rindi. Anvarga shunisi qiziq tuyuldiki, bu yerda hamma daraxtlar bir chiziq ustida saf turganday ko‘rinardi.", "Qayerda ahillik bo‘lsa, o‘sha yerda qut-baraka bo‘ladi. Qalbingiz nimani buyursa, siz menga shuni buyuring."],
    answer: 0,
  },
  {
    question: "Bu suvni ichgandan so‘ng kim yolg‘on gapirsa, qulog‘i o‘sib ketarmish.Ushbu qo‘shma gap turi qaysi qatorda to‘g‘ri izohlangan?",
    options: ["aniqlovchi ergash gapli qo‘shma gap", "payt ergash gapli qo‘shma gap", "hol ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Ega ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1.Kim ko‘p o‘qisa, dunyoqarashi keng bo‘ladi. 2. Kim alam chekmaydi umrida bir bor, U meni anglamas, anglamas aslo.3.Kimki bo‘lsa dilozor, undan el-u yurt bezor. 4. Kimki qasd etsa anga, kiysin pushaymondin kafan.",
    options: ["2,4", "faqat 2", "1, 2, 4", "1, 2, 3, 4"],
    answer: 0,
  },
  {
    question: "O‘rin ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1. Katta arava qaysi yo‘ldan yursa, kichik arava ham xuddi shu yo‘ldan yuradi. 2. Qayerda ish to‘g‘ri yo‘lga qo‘yilgan bo‘lsa, o‘sha yerda rivojlanish bo‘ladi. 3. Qayerda ahillik bo‘lsa, o‘sha yerda qut-baraka bo‘ladi. 4. Ahillik bor yerda temir suvga cho‘kmaydi.",
    options: ["2, 3", "2, 3, 4", "1, 2, 3", "1,2,3,4"],
    answer: 0,
  },
  {
    question: "Kesim ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1. Buning natijasi shu bo‘ldiki, To‘laganning qanshariga musht tushdi. 2. Donolarning o‘giti shundayki, so‘zning lazzati gapirishda emas, balki eshitishdadir.3.Qizig‘i shundaki, shu ko‘rinishiga ovozi muloyim edi. 4.Umidim uldurkim, so‘zim martabasi avjdan quyi inmagay.",
    options: ["1,2,3,4", "3, 4", "1, 2, 3", "1, 3, 4"],
    answer: 0,
  },
  {
    question: "Aniqlovchi ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1. Saxiylikni odat qilgan bo‘lsa kim, Qo‘lidan davlati ketmasin uning. 2.Bu suvni ichgandan so‘ng kim yolg‘on gapirsa, qulog‘i o‘sib ketarmish. 3. Haqiqat shunday jonki, pardoz uning husnini buzadi. 4. Vaziyat shundayki, hamma og‘irlik bizga tushgan.",
    options: ["1, 2, 3", "1, 3, 4", "2, 3, 4", "1,2,3,4"],
    answer: 0,
  },
  {
    question: "sa shart mayli qo‘shimchasi yordamida bosh gapga bog‘langan ergash gapli qo‘shma gaplar qaysi javobda to‘g‘ri ko‘rsatilgan? 1. O‘simlikni qancha parvarish qilsang, shuncha mo‘l hosil olasan. 2. Oqsoqol qayerda bo‘lsa, o‘sha joyda ish bir tartibda boradi. 3. Boshingga tashvish tushmasa, qaytib kelmasding. 4. Kechqurun osh suzsak, bir nasiba kam.",
    options: ["3va4", "1va2", "1, 2, 3", "1,2,3,4"],
    answer: 0,
  },
  {
    question: "Saxiylikni odat qilgan bo‘lsa kim, Qo‘lidan davlati ketmasin uning. Ushbu qo‘shma gap qismlarini bog‘lash uchun xizmat qilayotgan vositani ko‘rsating.",
    options: ["nisbiy so‘zlar yordamida", "bog‘lovchi vazifasidagi bo‘lsa so‘zi yordamida", "sa shart mayli qo‘shimchasi yordamida", "grammatik vositalarsiz, ohang yordamida"],
    answer: 0,
  },
  {
    question: "Qaysi qatordagi ergashgan qo‘shma gap tarkibida bosh gap ergash gapdan oldin qo‘llangan?",
    options: ["Kamtar bo‘l, chunki kamtarlik insonni kamolotga boshlaydi.", "Men bilgan yovuz kishilar u yerda bor, shuning uchun men bormayman.", "Olim bo‘lsang, olam seniki.", "Qo‘rqoq keta turib maqtansa, jasur qaytib kelib maqtanadi."],
    answer: 0,
  },
  {
    question: "Ergashtiruvchi bog‘lovchili ergashgan qo‘shma gap berilgan qatorni toping.",
    options: ["Misralarda so‘zlar gavhar kabi yonadi, go‘yo yangi ranglar, yangi jilvalar bilan porlaydi.", "Shunday yaxshi odatlarimiz borki, ularga hurmat bilan qarash lozim.", "Shamol qay tarafga essa, maysalar ham o‘sha tomonga egiladi.", "Kimda aql oz bo‘lsa, undagi shuhratparastlik shunchalar kuchayar."],
    answer: 0,
  },
  {
    question: "Maqsad bog‘lovchisi qo‘llangan ergashgan qo‘shma gapni toping.",
    options: ["Ona yerimizni asrang, toki bu meros avlodlarga sog‘-omon yeta olsin.", "Odamlar yaxshi yashasin deb, mahallamizni obod qildik.", "Hosil mo‘l bo‘lishi uchun, bahordan ter to‘kdik.", "Ular mening aytganimni qilishadi, chunki men oilamizning kenjatoyiman."],
    answer: 0,
  },
  {
    question: "Ergash gap bosh gapga deb so‘zi yordamida birikkanda qanday qo‘shma gap hosil bo‘ladi?",
    options: ["barcha javoblar to‘g‘ri", "maqsad ergash gapli qo‘shma gap", "sabab ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Ko‘rsatish olmoshili ergashgan qo‘shma gap berilgan qatorni toping.",
    options: ["Shuni doimo yodingda tutki, biz hammamiz seni yaxshi ko‘ramiz.", "Kim harakat qilsa, u baraka topadi.", "Nima ro‘zg‘orga kerak bo‘lsa, dadam o‘shani bozordan keltiraverar edi.", "Odamlarga qanchalik yaxshilik qilsang, el seni shunchalik e'zozlaydi."],
    answer: 0,
  },
  {
    question: "Qaysi qatorda ergashgan qo‘shma gapning sodda gap bilan ma'nodoshligi noto‘g‘ri berilgan?",
    options: ["Kimki mustaqil fikr yuritmasa, uni boshqalar oson egib oladi. - Mustaqil fikrlamagan odamning egilishi oson bo‘ladi.", "Shuni bilingki, kengga keng dunyo, torga tor dunyo. - Dunyoning kengga keng, torga torligini bilib oling.", "Saxiylikni odat qilgan bo‘lsa, qo‘lidan davlati ketmasin uning. - Saxiylikni odat qilgan odamning qo‘lidan davlati ketmasin.", "Shunday oilalar borki, tarbiyaga e'tibor berishmaydi. - Tarbiyaga e'tibor bermaydigan oilalar bor."],
    answer: 0,
  },
  {
    question: "Qizig‘i shundaki, shu ko‘rinishiga ovozi muloyim edi. Ushbu gap ...",
    options: ["kesim ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap", "kiritma gapli sodda gap"],
    answer: 0,
  },
  {
    question: "Nisbiy so‘z yordamida birikkan ega ergash gapli qo‘shma gapni toping.",
    options: ["Kimki ilm urug‘ini sepsa, u ulug‘lik mevasini teradi.", "Shunisi qiziqki, uyquda ham miya o‘z faoliyatini to‘xtatmaydi.", "Bu savollardan ma'lum bo‘ldiki, aybnoma uydirma emas.", "Eng yaxshi yo‘l shuki, yaxshi do‘st yor-diyordan ayrilishni ixtiyor etmaydi."],
    answer: 0,
  },
  {
    question: "Kim nisbiy so‘zi qaysi ergashgan qo‘shma gap tarkibida qo‘llanishi mumkin?",
    options: ["barcha javoblar to‘g‘ri", "ega ergash gapli qo‘shma gap", "aniqlovchi ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Odam borki, odamlarning naqshidir.(A.Navoiy) Ushbu gap qo‘shma gapning qaysi turiga kiradi?",
    options: ["aniqlovchi ergash gapli qo‘shma gap", "kesim ergash gapli qo‘shma gap", "shart ergash gapli qo‘shma gap", "o‘xshatish ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Aniqlovchi ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1.Kimning quroli bilim bo‘lsa, uni porloq kelajak kutadi. 2.Kimning ko‘ngli to‘g‘ri bo‘lsa, yo‘li ham to‘g‘ri bo‘ladi. 3. Hayot shundayki, uning sinovlaridan hamma ham muvaffaqiyatli o‘tolmaydi. 4.Sevgi shunday navbahorki, u tikandan gul qilur.",
    options: ["2, 4", "1, 2", "2, 3, 4", "1, 2, 3, 4"],
    answer: 0,
  },
  {
    question: "Berilgan gaplarning qaysi biri havola bo‘lakli qo‘shma gap sanaladi? 1.Shunday odamlar borki, odamlarning naqshidir. 2.Toleim shulki, Vatanda bir guliston tanladim. 3.Kimning himmati baland bo‘lsa, uning qadr-qimmati ham baland bo‘ladi. 4.Har kimki hayotga xo‘mrayib boqsa, hayot ham unga zarda bilan boqadi.",
    options: ["1, 2, 3, 4", "1 va 2", "3 va 4", "1, 2, 3"],
    answer: 0,
  },
  {
    question: "Kishi dardiga kim hamdard emasdir, Kishi nazdida ul mard emasdir. Ushbu gap. . .",
    options: ["ega ergash gapli qo‘shma gap.", "bog‘lovchisiz qo‘shma gap.", "natija ergash gapli qo‘shma gap.", "shart ergash gapli qo‘shma gap."],
    answer: 0,
  },
  {
    question: "Umidim uldurkim, so‘zim martabasi avjdin quyi inmagay. Navoiy qalamiga mansub ushbu satrlar qo‘shma gapning qaysi turi sanaladi?",
    options: ["kesim ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap", "aniqlovchi ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Kimki bir tovoq osh-chun qul ersa, kerakdir yuziga qozon qarosi. Ushbu gap qo‘shma gapning qaysi turi sanaladi?",
    options: ["aniqlovchi ergash gapli qo‘shma gap", "ega ergash gapli qo‘shma gap", "to‘ldiruvchi ergash gapli qo‘shma gap", "hol ergash gapli qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Birovning aynan keltirilgan gapi qanday nomlanadi?",
    options: ["ko‘chirma gap", "muallif gapi", "o‘zlashtirma gap", "qo‘shma gap"],
    answer: 0,
  },
  {
    question: "So‘zlovchining gapi qanday nomlanadi?",
    options: ["muallif gapi", "ko‘chirma gap", "o‘zlashtirma gap", "o‘shma gap"],
    answer: 0,
  },
  {
    question: "O‘zgalarning hech o‘zgarishsiz nutqqa olib kirilgan gapi qanday nomlanadi?",
    options: ["ko‘chirma gap", "muallif gapi", "o‘zlashtirma gap", "qo‘shma gap"],
    answer: 0,
  },
  {
    question: "O‘zgalarning mazmuni saqlanib, shakli o‘zgartirilgan gapi qanday nomlanadi?",
    options: ["o‘zlashtirma gap", "ko‘chirma gap", "muallif gapi", "qo‘shma gap"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gap darak gap bo‘lsa, nuqta qayerga qo‘yiladi?",
    options: ["qo‘shtirnoqdan so‘ng", "qo‘shtirnoq ichiga", "qo‘shtirnoq ichi va qo‘shtirnoqdan so‘ng", "tinish belgisi qo‘yilmaydi"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gap qanday gap bo‘lsa, tinish belgisi qo‘shtirnoq ichiga yoziladi?",
    options: ["1 va 2", "1. so‘roq gap", "2. undov gap", "3. darak gap"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gap darak gap bo‘lsa, muallif gapi ko‘chirma gapning orasida kelsa, muallif gapidan keyin qanday tinish belgisi ishlatiladi?",
    options: ["vergul", "nuqta", "vergul yoki nuqta", "hech qanday tinish belgisi qo‘yilmaydi"],
    answer: 0,
  },
  {
    question: "Darak gap shaklidagi ko‘chirma gap kesimi o‘zlashtirma gapga aylantirilganda qanday gap bo‘lagi bo‘lib keladi?",
    options: ["tushum kelishigidagi harakat nomi yoki sifatdosh bilan ifodalangan to‘ldiruvchi", "qaratuvchi aniqlovchi", "kesim", "ega"],
    answer: 0,
  },
  {
    question: "Darak gap shaklidagi ko‘chirma gap egasi o‘zlashtirma gapga aylantirilganda qanday gap bo‘lagi bo‘lib keladi?",
    options: ["qaratuvchi aniqlovchi", "kesim", "ega", "tushum kelishigidagi harakat nomi yoki sifatdosh bilan ifodalangan to‘ldiruvchi"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gapli qo‘shma gaplarda qaysi gap bo‘lagi o‘zlashtirma gapning egasi bo‘lib gap boshida keladi?",
    options: ["muallif gapining egasi", "ko‘chirma gapning egasi", "ko‘chirma gapning kesimi", "muallif gapining kesimi"],
    answer: 0,
  },
  {
    question: "Qanday shakldagi gaplar ko‘chirma gapga aylantirilsa, ifoda maqsadiga ko‘ra o‘z shaklini o‘zgartiradi?",
    options: ["so‘roq va buyruq gaplar", "so‘roq gaplar", "buyruq gaplar", "darak gaplar"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gap tarkibidagi qaysi bo‘laklar tushirib qoldiriladi?",
    options: ["undov va kiritmalar", "undovlar", "kiritmalar", "undalmalar"],
    answer: 0,
  },
  {
    question: "Undalmalar o‘zlashtirma gapning qaysi bo‘lagiga aylantiriladi?",
    options: ["chiqish kelishigidagi to‘ldiruvchiga", "jo‘nalish kelishigidagi to‘ldiruvchiga", "tushum kelishigini olgan to‘ldiruvchiga", "ko‘makchili to‘ldiruvchiga"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gap o‘zlashtirma gapga aylantirilganda yuzaga keladigan shakliy o‘zgarishlar qaysi javobda noto‘g‘ri izohlangan?",
    options: ["ko‘chirma gapning kesimi o‘zlashtirma gapning kesimi bo‘lib keladi", "ko‘chirma gapning egasi qaratqich aniqlovchiga aylantiriladi", "muallif gapining egasi o‘zlashtirma gapning egasiga aylanadi", "undalma chiqish kelishigidagi to‘ldiruvchiga aylantiriladi"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gaplarni o‘zlashtirma gapga aylantirishda ko‘chirma gap tarkibidagi undalma qay shaklda bo‘ladi?",
    options: ["chiqish kelishigidagi to‘ldiruvchiga aylantiriladi", "undalma tushirib qoldiriladi", "qaratuvchi aniqlovchiga aylantiriladi", "tushum kelishigidagi sifatdosh yoki harakat nomi bilan ifodalangan to‘ldiruvchiga aylantiriladi"],
    answer: 0,
  },
  {
    question: "“Qizim, umring uzoq bo‘lsin”, - dedi yo‘lovchi. Qaysi qatorda mazkur ko‘chirma gapli qo‘shma gap o‘zlashtirma gapga to‘g‘ri aylantirilgan?",
    options: ["Yo‘lovchi qiziga umri uzoq bo‘lishini tiladi", "Yo‘lovchi qizga umri uzoq bo‘lishini aytdi", "Yo‘lovchi: «Umring uzoq bo‘lsin, qizim», - dedi", "Yo‘lovchi qizqa umrining uzoq ekanini uqtirdi"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gapli qo‘shma gaplar o‘zlashtirma gapga aylantirilganda ko‘chirma gap tarkibidagi undov so‘zlar qanday bo‘lakka aylanadi?",
    options: ["undov so‘zlar tushirib qoldiriladi", "chiqish kelishigidagi to‘ldiruvchiga", "o‘zlashtirma gapning egasiga", "tushum kelishigidagi to‘ldiruvchiga"],
    answer: 0,
  },
  {
    question: "Darak gap shaklidagi ko‘chirma gaplar o‘zlashtirma gapga aylantirilganda darak gap egasi qanday shaklda bo‘ladi?",
    options: ["qaratuvchi aniqlovchiga aylantiriladi", "ega tushirib qoldiriladi", "o‘zlashtirma gap egasi bo‘lib gap boshida keladi", "sifatdosh yoki harakat nomi bilan ifodalangan to‘ldiruvchiga aylantiriladi"],
    answer: 0,
  },
  {
    question: "Berilgan ko‘chirma gapli qo‘shma gaplarning qaysi birida ko‘chirma gap qismi bog‘langan qo‘shma gapga teng?",
    options: ["Ikkinchi vazir: «Bu asir podshohni haqorat qildi va sha’niga yomon gaplar aytdi», - debdi", "Shunda podshoh jahl bilan debdi: «Sen aytgan rost gapdan ko‘ra uning yolg‘oni menga ko‘proq ma’qul tushdi, chunki uning yolg‘oni xayrixohlik yu- zasidan aytilgan edi»", "Sofdil vazirlardan biri: «Ey pod- shohi olam, har kim g‘azabini ichiga yutsa, u gunohkorning gunohidan o‘ta- di», - debdi", "Ro‘paradagi tog‘ning qora bag‘ri- dan tutun ko‘tarildi va u yerdan yo‘tal tovushi eshitildi"],
    answer: 0,
  },
  {
    question: "Berilgan ko‘chirma gapli qo‘shma gaplarning qaysi birida ko‘chirma gap qismi sabab ergash gapli qo‘shma gapga teng?",
    options: ["Shunda podshoh jahl bilan debdi: «Sen aytgan rost gapdan ko‘ra uning yolg‘oni menga ko‘proq ma’qul tushdi, chunki uning yolg‘oni xayrixohlik yu- zasidan aytilgan edi»", "Sofdil vazirlardan biri: «Ey pod- shohi olam, har kim g‘azabini ichiga yutsa, u gunohkorning gunohidan o‘ta- di», — debdi", "Ikkinchi vazir: «Bu asir podshohni haqorat qildi va sha'niga yomon gaplar aytdi», - debdi", "Soliqni bermangiz demayman, chunki sizning itoatingiz menga bunday rohatlar bergay"],
    answer: 0,
  },
  {
    question: "Xalqimiz deydi Sabr tagi sariq oltin",
    options: ["ikki nuqta, qo‘shtirnoq, tire, qo‘shtirnoq, nuqta", "ikki nuqta, qo‘shtirnoq, qo‘shtirnoq, nuqta", "ikki nuqta, qo‘shtrinoq, tire, qo‘shtirnoq", "ikki nuqta, qo‘shtirnoq, tire, nuqta, qo‘shtirnoq"],
    answer: 0,
  },
  {
    question: "Agar ko‘chirma gap o‘zlashtirma gapga aylantirilsa, ko‘chirma gapdagi qaysi sintaktik birlik to‘ldiruvchi vazifasini bajaradi?",
    options: ["undalma", "aniqlovchi", "ega", "to‘ldiruvchi"],
    answer: 0,
  },
  {
    question: "Ko‘chirma gap o‘zlashtirma gapga aylantirilganda ko‘chirma gap tarkibidagi qaysi bo‘laklik ekanlik kabi shakllarni olib, o‘z vazifasini o‘zgartiradi?",
    options: ["kesim", "ega", "to‘ldiruvchi", "aniqlovclii"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda ko‘chirma gapi aniqlovchi ergash gapli qo‘shma gap bo‘lgan ko‘chirma gapli qo‘shma gap berilgan?",
    options: ["Javob berdilar: «Ul shunday olovki, o‘z yoquvchisini kuydiradi».", "Xalqimiz deydi: «Kimki bo‘lsa dilozor, undan el-yurt bezor».", "«Odami ersang, demagil odami, Oni kim yo‘q xalq g‘amidin g‘ami», - deydi A.Navoiy.", "Yurtboshimiz dedi: «Shuni unutmangki, vatanning istiqboli sizning qo‘lingizda»."],
    answer: 0,
  },
  {
    question: "Qaysi qatordagi ko‘chirma gapli qo‘shma gapning ko‘chirma gap qismi ega ergash gapli ergashgan qo‘shma gapdan iborat?",
    options: ["Suqrot aytadi: «Takabburlik va zulm - ulug‘likning ofati, muloyimlik va tavoze esa insonning ziynatidir».", "Odil sud dedi: «Bu savollardan ma’lum bo‘ldiki, aybnoma uydirma emas».", "Sofdil vazirlardan biri: “Ey podshohi olam, har kim g‘azabini ichiga yutsa, u gunohkorning gunohidan o‘tadi” debdi.", "Donolar deydi: «Bilingki, jim turib salomat bo‘lish, gapirib malomatga qolishdan afzal»."],
    answer: 0,
  },
  {
    question: "Nabijon ham lomni azot ko‘tardi-da, chorbog‘ sari yura ketdi. Ush gap haqida berilgan noto‘g‘ri hukmni toping.",
    options: ["ergashgan qo‘shma gap", "bog‘langabn qo‘shma gap", "bitta yasama so‘z qatnashgan", "yordamchi so‘z turkumlarining barcha turi qatnashgan"],
    answer: 0,
  },
  {
    question: "Menga ruchkangizni berib tursangiz, – deb iltimos qildi singil akasidan. Ko‘chirma gap tarkibidagi ochiq bo‘g‘inlar sonini aniqlang.",
    options: ["5 ta", "8 ta", "7 ta", "10 ta"],
    answer: 0,
  },
  {
    question: "Qaysi bandda paronimlarni qo‘llash bilan bog‘liq xatolikka yo‘l qo‘yilgan?",
    options: ["Tushda ko‘rsang, “Ganch” debdilar ilonni", "Hushda ko‘rsang, “Yanch” debdilar ilonni", "Rahmon aytur: “O‘ldir, sindir, ol jonin”", "Shayton aytur: “Qo‘rib yotar o‘ljani”"],
    answer: 0,
  },
  {
    question: "Holvani hokim yer, kaltakni yetim. Ushbu gapda o‘zaro zidlik munosabatiga kirishgan so‘zlar qaysi gap bo‘lagi vazifasida kelgan?",
    options: ["to‘ldiruvchi, ega", "faqat to‘ldiruvchi", "faqat ega", "antonym so‘zlar qatnashmagan"],
    answer: 0,
  },
  {
    question: "Qaysi qatorda imloviy xatoga yo‘l qo‘yilgan? 1. Atrof jim-jit. 2. Mana, qorbobo tashrif buyurmoqda. 3. Mehmonlar kelishayapti. 4. Orzuyim amalga oshdi.",
    options: ["1, 2, 3, 4", "3, 4", "Faqat 3", "1, 2"],
    answer: 0,
  },
  {
    question: "Orzum shul o‘chmasin yongan chirog‘ing. Mazkur bog‘lovchisiz qo‘shma gap qismlari o‘rtasida qanday tinish belgisi ishlatiladi, nima uchun?",
    options: ["ikki nuqta; izohlash munosabati ifodalangani uchun", "tire; sababini ifodalagani uchun", "nuqtali vergul; mazmunan uzoq bo‘lgani uchun", "vergul; voqea-hodisa ketma-ket ro‘y bergani uchun"],
    answer: 0,
  },
  {
    question: "Ruboiyni ichida // o‘qidi yuzini tabassum qopladi. Ushbu bog‘lovchisiz qo‘shma gap qismlari orasiga qanday tinish belgisi qo‘yiladi?",
    options: ["vergul", "tire", "nuqtali vergul", "ikki nuqta"],
    answer: 0,
  },
  {
    question: "Ko‘plik shakli hurmat ma'nosini ifodalaganda, ko‘plik va egalik qo‘shimchasi qanday o‘rinlashadi?",
    options: ["ko‘plik qo‘shimchasi hurmat ma'nosini ifodalaganda, qaysi shaxsdagi egalik qo‘shimchasi bilan qo‘llanishiga ko‘ra undan oldin yoki keyin kelishi mumkin", "hurmat ma'nosini ifodalagan ko‘plik shakli hamma vaqt egalik qo‘shimchasidan keyin keladi", "hurmat ma'nosini ifodalagan ko‘plik shakli hamma vaqt egalik qo‘shimchasidan oldin keladi", "ko‘plik qo‘shimchasi hurmat ma'nosini ifodalaganda, egalik qo‘shimchasining qo‘llanish-qo‘llanmasligi ahamiyatga ega emas"],
    answer: 0,
  },
  {
    question: "Qaysi gapda ikki nuqta ishlatiladi?",
    options: ["Bildi ota foydasizdir qiynamoq.", "Ter to‘kildi dur yetishtirildi.", "Ertalabki shafaq olovday tovlanmaydi u och qizg‘ish tusda yoyiladi.", "Novcha teraklar ustida oyning kumush parchasi suzadi shamol novda nihollarni tebratadi."],
    answer: 0,
  },
  {
    question: "Qaysi uslubda soddalik, ta’sirchanlik, tushunarlilik, adabiy til me’yorlariga qat’iy amal qilinadi?",
    options: ["badiiy", "ilmiy", "publitsistik", "so‘zlashuv"],
    answer: 0,
  },
  {
    question: "O‘qituvchi dars mashg‘ulotida qanday uslubdan foydalanadi?",
    options: ["Ilmiy.", "So‘zlashuv.", "Badiiy", "Rasmiy"],
    answer: 0,
  },
  {
    question: "Qaysi uslub bir jihati bilan boshqa uslublardan farq qiladi?",
    options: ["Ilmiy uslub", "So‘zlashuv uslub", "Publitsistik uslub", "Badiiy uslub"],
    answer: 0,
  },
  {
    question: "Muloqot vaziyati va sharoitiga muvofiq qaysi uslublar nutqning yozma shakliga mansub?",
    options: ["Barcha javoblar", "Publitsistik", "Badiiy", "Ilmiy"],
    answer: 0,
  },
  {
    question: "Kinoya , piching, qochimlarga boy nutq uslubi qaysi ?",
    options: ["2. so‘zlashuv", "1. og‘zaki va yozma", "3. badiiy", "2,3 javoblar"],
    answer: 0,
  },
  {
    question: "Kafolat muddati, davo, ariza, buyruq , ish qog‘ozlari kabi tushunchalar asosan qaysi uslubda qo‘llaniladi ?",
    options: ["rasmiy", "ilmiy", "publistiktik", "so‘lashuv va rasmiy"],
    answer: 0,
  },
  {
    question: "Badiiy uslubga xos so‘zlar qaysi qatorda to‘g‘ri berilgan ?",
    options: ["dil, fano, homush, sarmast", "hikoya, ruboiy , she’r , kelin", "obi hayot , kamalak , falokat", "samo, turna qator , koz’ binafsha"],
    answer: 0,
  },
  {
    question: "Lochin yirtqich qushlar turkumining lochinsimonlar oilasiga mansub qush. Bu qanday uslubdagi gap?",
    options: ["Ilmiy", "Badiiy", "Publistik", "So`zlashuv"],
    answer: 0,
  },
  {
    question: "Ilmiy ma`ruzlar qanday shaklda o`qiladi?",
    options: ["Yozma", "Og`zaki", "Adabiy", "Me`yoriy"],
    answer: 0,
  },
  {
    question: "Badiiy uslubga xos so‘zni toping.",
    options: ["Ne’mat", "Taom", "Ovqat", "Xo‘rak"],
    answer: 0,
  },
  {
    question: "Nutqni to‘g‘ri va ta’sirli tuzishda qaysi uslub yetakchilik qiladi?",
    options: ["Badiiy", "Publitsistik", "So‘zlashuv", "Rasmiy"],
    answer: 0,
  },
  {
    question: "Inson o’zining hayotiy kuchini mehnat qilish jarayonida ko’rsatmasa, mehnatni quvonch va baxt manbayi deb bilmasa, yayrab-yayrab ishlamasa, bu mehnat unga yoqimsiz bo’ladi. Ushbu gapdagi tobe so’z vazifasini bajara olgan yasama so’zlar sonini aniqlang.",
    options: ["3ta", "4ta", "5ta", "6ta"],
    answer: 0,
  },
  {
    question: "Har ikkala qismi ham yasama, ham tovush o’zgarishiga uchragan so’zlarning o’zaro tobe aloqaga kirishishi qaysi gapda uchraydi?",
    options: ["Yaxshi kitob muallifning odamzod uchun atalgan tortig’idir", "Vaqt o’tgan sari odam yaxshilik, ezgulik kabi umr ishariga tashna bo’lib yashaydi.", "Is’hoq birdaniga kecha bo’lib o’tgan voqeani esladi", "Shuni bilki, yalqovlik muhtojlik eshigidir."],
    answer: 0,
  },
  {
    question: "Onalar o’g’illari, erlarining bo’yniga osilib yig’lashar, otalar unsiz faryod qilishar, bolalar onalarining pinjiga tiqilib dodlashar edi. Berilgan gapda faqat hokim so’z nisbat qo’shimchasi bilan shakllangan so’z birikmalari nechta?",
    options: ["3ta", "5ta", "4ta", "2ta"],
    answer: 0,
  },
  {
    question: "Fe’ldan yasalgan ot yasama fe’lga tobelangan gapni belgilang",
    options: ["Inshodagi xatoliklar nisbati o’zgarishi umumiy ko’rsatkichga ta’sir qilmaydi.", "Yolg’iz suyanchig’imsan g’amlarim olib, barcha shodligini menga baxsh etgan.", "Kitob haqida o’qituvchimizning aytganlari hamon qulog’im ostida jaranglab turadi.", "Hoshimjon tashlandiq uydan sehrli qalpoqcha topib oladi"],
    answer: 0,
  },
  {
    question: "Mustaqillik farzandlari O’zbekiston nomini dunyoga tanitmoqda, uning shuhratini olam uzra yoymoqda. Berilgan gapda otning fe’lga tobelanishi necha o’rinda kuzarilgan?",
    options: ["5ta", "2ta", "4ta", "3ta"],
    answer: 0,
  },
  {
    question: "Akademiya nima?",
    options: ["Kadrlar tayyorlash va bilimlarning keng sohalari bo‘yicha oliy va oliy o‘quv yurtidan keyingi ta’lim dasturlarini amalga oshirishga imkon beruvchi, yuridik maqomga ega ta’lim muassasasi.", "Me’yordan, umumiy qonuniyatlardan chetlanish, noto‘g‘ri rivojlanish.", "O‘zlashtirilgan bilimlarni amaliyotda qo‘llash ko‘nikmalarini shakllantiruvchi usul.", "Shaxsga tabiat va jamiyat taraqqiyoti to‘g‘risidagi bilimlarni berish, uning aqliy (bilish) qobiliyati, tafakkuri va dunyoqarashini shakllantirishga yo‘naltirilgan pedagogik jarayon"],
    answer: 0,
  },
  {
    question: "Axloqiy ong nima?",
    options: ["Shaxsga axloqiy me’yorlar va xulq-atvor qoidalari to‘g‘risidagi nazariy bilimlarni berish asosida hosil qilinuvchi ong shakli.", "Ijtimoiy munosabatlar hamda shaxs xatti-harakatini tartibga soluvchi, muayyan jamiyat tomonidan tan olingan va rioya qilinishi zarur bo‘lgan xulq-atvor qoidalari, mezonlari yig‘indisi.", "O‘zga millat va elatlarning haq-huquqlari, erki, urf-odatlari, an’analari, turmush tarzi, tili hamda vijdon erkinligini hurmat qilish, ularning manfaatlariga ziyon yetkazmaslikni ifoda etuvchi shaxsga xos ma’naviy-axloqiy fazilat.", "shaxsga tabiat va jamiyat taraqqiyoti to‘g‘risidagi bilimlarni berish, uning aqliy (bilish) qobiliyati, tafakkuri va dunyoqarashini shakllantirishga yo‘naltirilgan pedagogik jarayon"],
    answer: 0,
  },
  {
    question: "Anomaliya soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "lotincha", "arabcha", "inglizcha"],
    answer: 0,
  },
  {
    question: "Shaxsning ongida tushunchalar, sxemalar, ma’lum obrazlar ko‘rinishida aks etuvchi borliq haqidagi tizimlashtirilgan ilmiy ma’lumotlar majmui nima?",
    options: ["bilim", "dars", "din", "baho"],
    answer: 0,
  },
  {
    question: "Dars nima ?",
    options: ["Bevosita o‘qituvchi rahbarligida muayyan o‘quvchilar guruhi bilan olib boriladigan ta’lim jarayonining asosiy shakli", "Muayyan fan bo‘yicha ta’lim maqsadi, o‘quv dasturi va didaktik talablarga muvofiq belgilangan ilmiy bilimlar to‘g‘risidagi ma’lumotlarni beruvchi manba.", "Bilim (ma’lumot,axborot)larni so‘z yordamida (og‘zaki) yetkazib berish, ifoda etish.", "O‘quv jarayonining samaradorligini aniqlash, baholash va tahlil qilish"],
    answer: 0,
  },
  {
    question: "Bilish, ilmiy bilimlarning shakllanishi, xususiyatlari, qonuniyatlari, uslublari, ilmiy tafakkur shakllari, shuningdek, insonga xos bo‘lgan borliqni anglash qobiliyati haqidagi nazariya, ta’limot qaysi?",
    options: ["Gnoseologiya", "Verbal", "Baynalmilal", "Didaktika"],
    answer: 0,
  },
  {
    question: "Didaktika soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "inglizcha", "arabcha", "lotincha"],
    answer: 0,
  },
  {
    question: "Dunyoqarash nima?",
    options: ["tabiat, jamiyat, tafakkur hamda shaxs faoliyati mazmunining rivojlanib borishini belgilab beruvchi dialektik qarashlar va e’tiqodlar tizimi.", "bevosita o‘qituvchi rahbarligida muayyan o‘quvchilar guruhi bilan olib boriladigan ta’lim jarayonining asosiy shakli.", "o‘quv jarayonining samaradorligini aniqlash, baholash va tahlil qilish.", "o'rganilayotgan obyekt, hodisa va jarayonlarni modellashtirish asosida o‘quvchining bilishga bo‘lgan qiziqish."],
    answer: 0,
  },
  {
    question: "Jamoa a’zolari tomonidan birdek qo‘llab quvvatlanuvchi barqarorlashgan odat deb nimaga aytiladi?",
    options: ["jamoa anʼanalari", "jamoaning norasmiy tuzilmasi", "jamoa qoidalari", "jamoa rasmiy tuzilmasi"],
    answer: 0,
  },
  {
    question: "Aniq maqsadga yo'naltirilgan anglash jarayoni qaysi?",
    options: ["idrok", "ong", "tafakkur", "sezgi"],
    answer: 0,
  },
  {
    question: "Axloq soʻzi qaysi tildan olingan?",
    options: ["arabcha", "lotincha", "inglizcha", "yunoncha"],
    answer: 0,
  },
  {
    question: "Baynalminallik nima?",
    options: ["O‘zga millat va elatlarning haq-huquqlari, erki, urf-odatlari, an’analari, turmush tarzi, tili hamda vijdon erkinligini hurmat qilish, ularning manfaatlariga ziyon yetkazmaslikni ifoda etuvchi shaxsga xos ma’naviy-axloqiy fazilat.", "Muayyan fan bo‘yicha ta’lim maqsadi, o‘quv dasturi va didaktik talablarga muvofiq belgilangan ilmiy bilimlar to‘g‘risidagi ma’lumotlarni beruvchi manba.", "Mutaxassisliklar yoʻnalishi bo'yicha fundamental va amaliy bilim beradigan, ta’lim olish muddati kamida to‘rt yil davom etadigan tayanch oliy ta’lim.", "Bevosita o‘qituvchi rahbarligida muayyan o‘quvchilar guruhi bilan olib boriladigan ta’lim jarayonining asosiy shakli."],
    answer: 0,
  },
  {
    question: "Yunoncha “oʻrgatuvchi” degan maʼnoni anglatadigan atama qaysi?",
    options: ["didaktika", "verbal", "dars", "axloq"],
    answer: 0,
  },
  {
    question: "Pedagogikada ta’limning xususiy qonuniyatlari nechta?",
    options: ["5 ta", "4 ta", "6 ta", "2 ta"],
    answer: 0,
  },
  {
    question: "Ta’lim jarayonida o‘quvchilar tomonidan o‘quv dasturida belgilangan muayyan mavzularni o‘zlashtirilish bo‘yicha bilim, ko‘nikma va malakalari darajasini aniqlash, baholash shakli qaysi?",
    options: ["joriy nazorat", "oraliq nazorat", "takrorlash", "yakuniy nazorat"],
    answer: 0,
  },
  {
    question: "Adaptatsiya soʻzi qaysi tildan olingan?",
    options: ["lotincha", "yunoncha", "inglizcha", "arabcha"],
    answer: 0,
  },
  {
    question: "Ijtimoiylashuv nima?",
    options: ["ijtimoiy munosabatlar jarayonida faol ishtirok etishi asosida shaxsning hayot va ishlab chiqarish jarayoniga moslashuvi", "anomal bolaning psixofiziologik imkoniyatlariga tayangan holda uning ijtimoiy munosabatlar jarayonida ishtirok etishi uchun zarur sharoit yaratish, ijtimoiy faoliyat va mehnatga jalb etish.", "oʻquvchilarda ma’naviy axloqiy sifatlar, eʼtiqod hamda dunyoqarashni shakllantirish maqsadida ularning ongi, his-tuyg‘usi va irodasiga ta’sir ko‘rsatish usullari", "anomal bolalar individual yoki guruhli xulqlarining ijtimoiy qadriyatlar va xulq atvor qoidalari tizimiga mos kelishi."],
    answer: 0,
  },
  {
    question: "Tarbiyalanuvchiga hissiy-og‘zaki ta’sir etish usuli qaysi?",
    options: ["izohlash", "baholash", "tanbeh berish", "jazolash"],
    answer: 0,
  },
  {
    question: "Yosh xususiyatlari nima?",
    options: ["muayyan bir yosh davriga xos boʻlgan anatomik, fiziologik (jismoniy) va psixologik xususiyatlar", "xatti-harakatlarini shartli refleks yordamidagina tashkil eta oluvchi biologik mavjudot", "turli ko‘rinishdagi jamoa faoliyatini yo‘lga qo‘yishning tashkiliy jihatlari.", "inson aqliy faoliyatining yuksak shakli sanalib, ijtimoiy voqea-hodisalar, jarayonlarga nisbatan ilmiy yondashuv"],
    answer: 0,
  },
  {
    question: "Kategoriya nima?",
    options: ["fanning mohiyatini ochib beruvchi eng muhim, asosiy tushuncha", "yaxlit ta’lim jarayonini qamrab oluvchi hamda murakkab psixofiziologik va ijtimoiy-pedagogik chora tadbirlarning amalga oshirilishini nazarda tutuvchi pedagogik tizim", "kadrlar tayyorlash tizimining bosh subyekti va obyekti, ta’lim sohasidagi xizmatlarning iste’molchisi va ularni amalga oshirish.", "shaxsning anomal rivojlanishi xususiyatlariga ko‘ra umumiy pedagogik ta’sir ko‘rsatish chora tadbirlari tizimi."],
    answer: 0,
  },
  {
    question: "Nima ijtimoiy munosabatlar jarayonida pedagogik g‘oyalarning tutgan o‘rni va roli, shaxsni kasbiy va ijtimoiy faoliyatga yo‘naltirish muammolarini o‘rganadi?",
    options: ["ijtimoiy pedagogika", "ijtimoiy-iqtisodiyot", "ijtimoiy reabilitatsiya", "ijtimoiy adaptatsiya"],
    answer: 0,
  },
  {
    question: "Individuallik nima?",
    options: ["shaxsning o‘ziga xos xususiyatlari.", "oʻzgalarga tegishli his tuygʻular yigʻindisi", "jamoaviy birlik hissi", "oila birlik hissi"],
    answer: 0,
  },
  {
    question: "Korreksiya qaysi tildan olingan?",
    options: ["lotincha", "arabcha", "inglizcha", "yunoncha"],
    answer: 0,
  },
  {
    question: "Ma’lum usullar yordamida tashkil etilgan bilimlarni o‘rganish jarayoni o‘quvchilar tomonidan o‘quv faoliyati usullarini egallab olishga yo‘naltirilgan faoliyat qaysi?",
    options: ["oʻqish", "tinglash", "soʻzlab berish", "yodlash"],
    answer: 0,
  },
  {
    question: "Savol va javob shaklidagi dialogik ta’lim metodi qaysi?",
    options: ["suhbat", "test", "savol javob", "oʻyin"],
    answer: 0,
  },
  {
    question: "\"Paradigma\" soʻzining maʼnosi nima?",
    options: ["misol, namuna", "suhbat, dialog", "qarshilik, zidlik", "ragʻbat"],
    answer: 0,
  },
  {
    question: "Estetika soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "lotincha", "fransuzcha", "inglizcha"],
    answer: 0,
  },
  {
    question: "Kadrlar tayyorlash tizimining bosh subyekti va obyekti nima?",
    options: ["shaxs", "diplom", "jamiyat", "ustoz"],
    answer: 0,
  },
  {
    question: "“O‘qituvchi matonatli sof vijdonli, rostgo‘y, bolani tarbiyalash yo‘llarini, axloq qoidalarini yaxshi biladigan odam bo‘lmog‘i lozim. Muallim o‘quvchining butun ichki va tashqi dunyosini o‘rganib,uning aql qatlamlariga kirolmog‘i lozim” ushbu fikr kimga tegishli?",
    options: ["Abu Ali ibn Sino", "Qoshgʻariy", "Abdulla Avloniy", "Beruniy"],
    answer: 0,
  },
  {
    question: "Goʻdaklik davri qaysi davrlarni oʻz ichiga oladi?",
    options: ["tugʻilgandan to 1 yoshgacha boʻlgan davrni", "1 yoshdan 3 yoshgacha", "3 yoshdan 5 yoshgacha", "2 yoshdan 4 yoshgacha"],
    answer: 0,
  },
  {
    question: "Dunyoqarash negizida aks etuvchi ijtimoiy-falsafiy, huquqiy, ma’naviy-axloqiy, estetik-iqtisodiy, hamda ekologik bilimlaming takomillashgan ko‘rinishi muayyan g‘oyaga cheksiz ishonch deb nimaga aytiladi?",
    options: ["eʼtiqod", "sigʻinish", "izohlash", "butkul vos kechish"],
    answer: 0,
  },
  {
    question: "Konsepsiya soʻzi qaysi tildan olingan?",
    options: ["lotin tilidan", "arab tilidan", "fransuz tilidan", "yunon tilidan"],
    answer: 0,
  },
  {
    question: "Kishilarning nikoh yoki qon-qarindoshlik rishtalari, umumiy turmush tarzi, axloqiy mas’uliyat hamda o‘zaro yordamga asoslanuvchi kichik guruhi nima deb ataladi?",
    options: ["oila", "doʻstlik", "aka-singillik", "dushmanlik"],
    answer: 0,
  },
  {
    question: "Madaniyat soʻzi qaysi soʻzdan olingan!",
    options: ["cultura", "logo", "estozio", "olygos"],
    answer: 0,
  },
  {
    question: "Malakali raqobatbardosh kadrlar tayyorlashning asosi nima?",
    options: ["uzluksiz taʼlim", "bilim", "musobaqa", "jamiyat"],
    answer: 0,
  },
  {
    question: "“O‘qituvchi o‘z or-nomusini qadrlashi, adolatli bo‘lmog‘i lozim. Ana shundagina u insonlikning yuksak darajasiga ega bo‘ladi va baxt cho‘qqisiga erishadi” ushbu fikr kimga tegishli?",
    options: ["Al Farobiy", "Qoshgʻariy", "ibn Sino", "Jomiy"],
    answer: 0,
  },
  {
    question: "Eng yengil jazo chorasi qaysi?",
    options: ["ogohlantirish", "hayfsan berish", "tanbeh berish", "uyaltirish"],
    answer: 0,
  },
  {
    question: "Dunyoqarash turlari nechta?",
    options: ["3 ta", "5 ta", "2 ta", "6 ta"],
    answer: 0,
  },
  {
    question: "Mifologik soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "fransuzcha", "inglizcha", "arabcha"],
    answer: 0,
  },
  {
    question: "Tamoyil soʻzi qaysi tildan olingan?",
    options: ["arab tilidan", "grek tilidan", "yunon tilidan", "lotin tilidan"],
    answer: 0,
  },
  {
    question: "Og‘zaki bayon qila turib, rasmlar, chizmalar, jadvallar, doskadagi yozuvlarga diqqatni tortish - bu qaysi metod?",
    options: ["Illustratsiya metodi", "test metodi", "Demonstratsiya metodi", "savol-javob metodi"],
    answer: 0,
  },
  {
    question: "Mafkura soʻzi qaysi tildan olingan?",
    options: ["arabcha", "fransuzcha", "lotincha", "yunoncha"],
    answer: 0,
  },
  {
    question: "“Agar shogird nodonlikka erishsa ham unga (muallimga) qulluq qilsa arziydi” ushbu fikr kimga tegishli?",
    options: ["A.Navoiy", "Jomiy", "Beruniy", "Farobiy"],
    answer: 0,
  },
  {
    question: "O‘quvchi shaxsini va uning vaqtinchalik ruhiy holatlarini juda yaxshi tushuna bilish bilan bogʻliq boʻlgan psixologik kuzatuvchanlik - bu qaysi qobilyat?",
    options: ["kuzatuvchanlik qobilyati", "nutq qobilyati", "bilish qobiliyati", "tashkilotchilik qobilyati"],
    answer: 0,
  },
  {
    question: "... - foydalanishga qulay shaklda yaratilgan muayyan fanni yoki ta’lim yo‘nalishini o‘zlashtirish uchun zarur bo‘lgan, isbot talab qilmaydigan ma’lumotlar, ilmiy ko‘rsatkich va oʻlchamlar, turli belgi va raqamlardan, ilmiy, ijtimoiy-siyosiy, amaliy, iqtisodiy, madaniy va boshqa sohalardagi qisqa ma’lumotlardan tashkil topgan nashr.",
    options: ["maʼlumotlar toʻplami", "lugʻat", "darslik", "izohli lugʻat"],
    answer: 0,
  },
  {
    question: "... - yangi mavzu tushuntirilgandan keyin o‘tkaziladi, so‘ngra yangi mavzuga oid intelektual va amaliy topshiriqlar bajariladi.",
    options: ["mustahkamlash suhbati", "kirish suhbati", "yakuniy suhbat", "takrorlash suhbati"],
    answer: 0,
  },
  {
    question: "Inoapparat, LETI kabi texnik vositalar asosida, shuningdek, televizor ko‘rsatuvlaridan, videotasvirlardan foydalanib, turli tasvirlarni namoyish qiladi - bu qaysi metod?",
    options: ["Demonstratsiya metodi", "Illustratsiya metodi", "koʻrgazmalilik metodi", "savol-javob metodi"],
    answer: 0,
  },
  {
    question: "Neologiya soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "lotincha", "arabcha", "fransuzcha"],
    answer: 0,
  },
  {
    question: "Praksologiya soʻzining maʼnosi?",
    options: ["amalyotga qoʻllash haqidagi taʼlimot", "yangilik haqidagi taʼlimot", "isbotlanmaydigan taʼlimot", "tarix haqidagi taʼlimot"],
    answer: 0,
  },
  {
    question: "Fransiya pedagoglari sinf o‘quvchilarini nechta tabaqaga ajratib o‘qitishni afzal ko‘radilar?",
    options: ["3 ta", "2 ta", "4 ta", "tabaqaga ajratishni yoqlashmaydi"],
    answer: 0,
  },
  {
    question: "... - matematika va gumanitar fanlar yo‘nalishidagi o‘quvchilar.",
    options: ["gomogenlar", "yarim gomogenlar", "gegeron", "svitserlar"],
    answer: 0,
  },
  {
    question: "Nutq yordamida,shuningdek, imo-ishora vositasida o‘z fikr va tuyg‘ularini aniq va ravshan ifodalash qobiliyati - bu qaysi qobilyat?",
    options: ["nutq qobilyati", "tashkilotchilik qobiliyati", "kuzatuvchanlik qobilyati", "tushuntirish qobiliyati"],
    answer: 0,
  },
  {
    question: "«Ishonch bilan gapir, ana shunda so‘z ham, tinglovchilarni mahliyo qilish ham o‘z-o‘zidan kelaveradi» ushbu fikr kimga tegishli?",
    options: ["Gyote", "A. Oripov", "Pushkin", "Mokarenka"],
    answer: 0,
  },
  {
    question: "... - so‘zlarning mazmunini izohlaydigan, har bir so‘zning grammatik, etimologik va stilistik tavsifi berilgan, ularni qo‘llashga oid misollar va boshqa ma’lumotlar keltirilgan, qo‘shimcha adabiyot sifatida foydalaniladigan nashr.",
    options: ["izohli lugʻat", "darslik", "leksiyalar toʻplami", "maʼlumotlar toʻplami"],
    answer: 0,
  },
  {
    question: "... - ikki yoki undan ortiq mavzu bo‘yicha o‘tkaziladi. Takrorlash yoʻli bilan malakalar takomillashtiriladi. Umumlashtiruvchi suhbat katta boʻlim o‘tilgandan so‘ng, o‘quv boshida, oxirida tashkil etiladi.",
    options: ["takrorlash suhbati", "kirish suhbati", "mustahkamlash suhbati", "yakuniy suhbat"],
    answer: 0,
  },
  {
    question: "Aksiologiya soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "arabcha", "inglizcha", "lotincha"],
    answer: 0,
  },
  {
    question: "Yarim gomogenlar kim?",
    options: ["tabiiy fanlarni o‘zlashtirayotgan o‘quvchilar", "matematika va gumanitar fanlar yo‘nalishidagi o‘quvchilar.", "inoapparat, LETI kabi texnik vositalar asosida oʻqidiganlar", "past oʻzlashtiruvchi oʻquvchilar"],
    answer: 0,
  },
  {
    question: "Yaponiya taʼlim tizimi qanday?",
    options: ["9 yillik majburiy taʼlim", "12 yillik majburiy taʼlim", "11 yillik ixtiyoriy taʼlim", "11 yillik majburiy taʼlim"],
    answer: 0,
  },
  {
    question: "Pedagoglar bilan o‘quvchilar o‘rtasidagi do‘stona munosabatlarni rivojlantirishga asoslanadi va umumiy ishda ularni hamkorligini amalga oshirish vositasi nima?",
    options: ["ishonch", "buyruq", "tushuntirish", "iltimos"],
    answer: 0,
  },
  {
    question: "... -egallangan bilim, ko’nikma va malakalarni kundalik va kasbiy faoliyatda qo’llay olish qobiliyati.",
    options: ["kompetensiya", "deformatsiya", "koʻnikma", "rivojlanish"],
    answer: 0,
  },
  {
    question: "... - hayotiy ta’sir etish va oqibatlarning barcha miqdoriy imkoniyatlari natijasida kelib chiqadigan aql kuchi va fikrlashning rivojlanish jarayonini tushunish mumkin.",
    options: ["aqliy rivojlanish", "fikrlash", "shakllanish", "dunyoqarashni kengayishi"],
    answer: 0,
  },
  {
    question: "Birinchidan o‘quvchilar jamoasini uyushtirish, jipslashtirish,muhim vazifalarni hal etishga ruhlantirishni, ikkinchidan o‘z ishini uyushtirishni nazarda tutadi - bu qaysi qobilyat?",
    options: ["tashkilotchilik qobiliyati", "bilish qobiliyati", "nutq qobilyati", "kuzatuvchanlik qobilyati"],
    answer: 0,
  },
  {
    question: "... - o‘qituvchilar (professor-o‘qituvchilar) va bilim oluvchilar uchun mo‘ljallangan boʻlib, unda bir darsning maqsadi, dars o‘tish vositalari va ulardan foydlanish usullari, darsning mazmuni, amaliy mashg‘ulotlar, qo‘shimcha topshiriqlar va boshqalar haqida tavsiyalar bayon qilinadigan, ta’lim muassasalarining ilmiy (pedagogik) kengashi tavsiyasi asosida chop etiladigan nashr.",
    options: ["metodik qoʻllanma", "darslik", "sharh", "leksiyalar toʻplami"],
    answer: 0,
  },
  {
    question: "...- yangi mavzuni o‘rganishdan oldin o‘tkaziladi. Nazorat suhbati bilimlarni sinab ko‘rish maqsadida tashkil etiladi.",
    options: ["kirish suhbati", "mustahkamlash suhbati", "takrorlash suhbati", "yakuniy suhbat"],
    answer: 0,
  },
  {
    question: "Aksiologiya soʻzining maʼnosi?",
    options: ["qadryatlar haqidagi taʼlimot", "yangilik haqidagi taʼlimot", "amalyotga qoʻllash haqidagi taʼlimot", "tarix haqidagi taʼlimot"],
    answer: 0,
  },
  {
    question: "Bolalarni muayyan xatti-harakatlarga rag‘batlantirishning yashirin shakli nima?",
    options: ["shaʼma", "iltimos", "tana", "buyruq"],
    answer: 0,
  },
  {
    question: "... - shaxsning fiziologik va intellektual o‘sishida namoyon bo‘ladigan miqdor va sifat o‘zgarishlar mohiyatini ifoda etuvchi murakkab jarayon.",
    options: ["rivojlanish", "shakllantirish", "kompensatsiya", "malaka"],
    answer: 0,
  },
  {
    question: "... – o‘quvchilarda insoniyat tomonidan yaratilgan moddiy va ma’naviy madaniyat asoslari haqidagi tasavvurni shakllantirish, ularda madaniy xulq-atvor xislatlarini tarkib toptirish uchun xizmat qiladi.",
    options: ["Madaniyatshunoslik", "Falasafa", "Dinshunoslik", "Fiziologiya"],
    answer: 0,
  },
  {
    question: "Metodika - bu ...",
    options: ["xususiy fanlarni o‘qitish mazmuni, qonuniyatlari, tashkiliy shart-sharoitlarini tadqiq etadi.", "ta’lim muassasalarining faoliyatini tashkil etish, boshqarish, nazorat qilish hamda istiqbollarini belgilash masalalarini o‘rganadi", "jismoniy yoki ruhiy rivojlanishida nuqsoni bo‘lgan bolalarni tarbiyalash va o‘qitish bilan bog‘liq muammolarni o‘rganadi", "pedagogikaning umumnazariy masalalari, qonuniyatlari va tamoyillari hamda tasniflashga oid masalalarni o‘rganadi."],
    answer: 0,
  },
  {
    question: "Pedagogik kuzatish jarayonida ega bo‘lingan ma’lumotlarni boyitish, mavjud holatga to‘g‘ri baho berish, muammoning yechimini topishga imkon beruvchi pedagogik shart-sharoitlarni yaratish, tajriba-sinov ishlari subyektlari imkoniyatlarini muammo yechimiga jalb etishga yordam beradigan metod qaysi?",
    options: ["suhbat metodi", "test metodi", "hikoya metodi", "savol javob metodi"],
    answer: 0,
  },
  {
    question: "Fenomenologik paradigma qanday?",
    options: ["qadriyatga yoʻnaltirilgan paradigma", "bilimga yoʻnaltirilgan paradigma", "xulq atvorga doir paradigma", "insonparvarlik paradigmasi"],
    answer: 0,
  },
  {
    question: "Gegeronlar kim?",
    options: ["barcha fanlami har xil saviyada o‘zlashtirayotgan o‘quvchilar.", "tabiiy fanlarni o‘zlashtirayotgan o‘quvchilar", "matematika va gumanitar fanlar yo‘nalishidagi o‘quvchilar.", "past oʻzlashtiruvchi oʻquvchilar"],
    answer: 0,
  },
  {
    question: "Fanning mohiyatini ochib beruvchi eng muhim, asosiy tushuncha deb nimaga aytiladi?",
    options: ["kategoriya", "lugʻat", "izoh", "maʼlumot"],
    answer: 0,
  },
  {
    question: "... - bu aqliy faoliyatning ham rivojlanish davri sanaladi. Ular o’z fikrlarini mustaqil ifodalashga harakat qilib,shaxslik xislatlarini namoyish eta boshlaydilar.",
    options: ["oʻspirinlik", "ilk bolalik", "yoshlik", "katta yosh"],
    answer: 0,
  },
  {
    question: "Pedagogik jarayon qonuniyatlari asosida uni samarali tashkil qilishga nisbatan muayyan qo’yiladigan muhim talablar nima deb ataladi?",
    options: ["tamoyillar", "qonuniyatlar", "struktura", "shart-sharoitlar"],
    answer: 0,
  },
  {
    question: "... - aniq vaqt doirasida ilmiy jamoatchilikka muammolarni aniqlash va ularni hal etish modeli sifatida taqdim etiladigan barcha ilmiy yutuqlarga tegishli tadqiqot vazifalarini hal etish namunasi sifatida qabul qilingan nazariya.",
    options: ["paradigma", "natija", "kompetensiya", "vosita"],
    answer: 0,
  },
  {
    question: "Taʼlimning nechta keng tarqalgan paradigmasi mavjud?",
    options: ["4 ta", "5 ta", "2 ta", "1 ta"],
    answer: 0,
  },
  {
    question: "Anʼanaviy paradigma qanday?",
    options: ["bilimga yoʻnaltirilgan paradigma", "qadriyatga yoʻnaltirilgan paradigma", "xulq atvorga doir paradigma", "insonparvarlik paradigmasi"],
    answer: 0,
  },
  {
    question: "Qachon oʻquvchiga 5 baho qoʻyiladi?",
    options: ["o‘quvchi dasturdagi materialni to‘liq o‘zlashtirib olgan bo‘lsa", "o‘quvchi o‘rganilgan mavzuning mohiyatini bilsa", "o‘quvchi o‘rganilgan mavzuni o‘zlashtirgan, lekin mustaqil tushuntirib berishda o‘qituvchining aniqlashtiruvchi savollariga ehtiyoj sezsa", "og‘zaki javob berishda jiddiy xatolarga yo‘l qo‘ymasdan, o‘qituvchining qo‘shimcha savollari bilan xatolarini to‘g‘rilay olsa"],
    answer: 0,
  },
  {
    question: "Qachon oʻquvchiga 3 baho qoʻyiladi?",
    options: ["o‘quvchi o‘rganilgan mavzu haqida tushunchaga ega, biroq mavzuni o‘zlashtirmagan", "og‘zaki javob berishda jiddiy xatolarga yo‘l qo‘ymasdan, o‘qituvchining qo‘shimcha savollari bilan xatolarini to‘g‘rilay olsa", "o‘quvchi dasturdagi materialni to‘liq o‘zlashtirib olgan bo‘lsa", "savollarning mantiqiy tuzilishini o‘zgartirib berganda, javob berishga qiynalsa"],
    answer: 0,
  },
  {
    question: "Anketa soʻzi qaysi tildan olingan?",
    options: ["fransuzcha", "lotincha", "inglizcha", "yunoncha"],
    answer: 0,
  },
  {
    question: "“Ushbu metod yordamida pedagogik kuzatish va suhbat jarayonida to‘plangan dalillar boyitiladi” ushbu fikr qaysi metodga tegishli?",
    options: ["anketa metodi", "test metodi", "savol javob metodi", "suhbat metodi"],
    answer: 0,
  },
  {
    question: "Bizning sayyoramizdagi eng qadimiy ta’limiy paradigmalardan biri qaysi?",
    options: ["anʼanaviy paradigma", "fenomenologik paradigma", "Ezoterik paradigma", "texnokratik paradigma"],
    answer: 0,
  },
  {
    question: "Qachon oʻquvchiga 4 baho qoʻyiladi?",
    options: ["oʻquvchi oʻrganilgan mavzuni oʻzlashtirgan, lekin mustaqil tushuntirib berishda oʻqituvchining aniqlashtiruvchi savollariga ehtiyoj sezsa", "savollarning mantiqiy tuzulishini o‘zgartirib berganda, javob berishga qiynalsa", "yozma ishda qo‘pol xatolarga yoʻl qoʻysa", "egallangan bilimlarni amaliyotda qo‘llay olsa"],
    answer: 0,
  },
  {
    question: "Oʻquvchi oʻrganilgan mavzuni bayon qilishda, yozma ishlarda xatolarga yoʻl qoʻymasdan, ma’lumotlarni tushuntirib bera olsa nechchi baho qoʻyiladi?",
    options: ["5 baho", "4 baho", "2 baho", "3 baho"],
    answer: 0,
  },
  {
    question: "Oʻquvchining yozma ishda xatolari bor boʻlsa nechchi baho qoʻyiladi?",
    options: ["3 baho", "5 baho", "4 baho", "2 baho"],
    answer: 0,
  },
  {
    question: "Tarbiyaning maqsadi nima?",
    options: ["hаr tоmоnlаmа bаrkаmоl shахsni shаkllаntirish", "bolani rivojlantirish", "Foydasi tegadigan shaxs shakllantirish", "Koʻnikma hosil qilish"],
    answer: 0,
  },
  {
    question: ".... - mavjud fazilatlari, xatti-harakati, xulq atvorini tahlil qilish asosida oʻz shaxsiga baho berishga yoʻnaltirilgan faoliyat usuli.",
    options: ["oʻz-oʻzini baholash usuli", "oʻz- oʻzini tahlil qilish", "oʻz-oʻzini boshqarish", "oʻz-oʻzini anglash"],
    answer: 0,
  },
  {
    question: "Oʻquvchining ma’lum xatti-harakatlariga jamoa yoki uning tarbiya uchun mas’ul boʻlgan subyektla(ota-onalar, vasiylar, jamoatchilik vakillari va boshqalar) oldida baho berish. Bu qaysi metod?",
    options: ["uyaltirish", "ragʻbatlantirish", "tanbeh berish", "hayfsan berish"],
    answer: 0,
  },
  {
    question: "Pedagogika soʻzining manosi?",
    options: ["bola yetaklayman", "bola tarbiyalovchi", "oʻqituvchi", "barcha javoblar toʻgʻri"],
    answer: 0,
  },
  {
    question: "Pedagogika qaysi soʻzdan olingan?",
    options: ["yunoncha", "lotincha", "arabcha", "forscha"],
    answer: 0,
  },
  {
    question: "Pedagogikaning muhim tarkibiy qismlaridan biri bo‘lib, tarbiya jarayonining mazmuni, tarbiya turlari, shakl, metod, vosita va usullari, uni tashkil etish masalalarini oʻrganish bu…",
    options: ["Tarbiya nazariyasi", "Pedagogik nazariya", "Tarbiya vazifasi", "Tarbiya metodi"],
    answer: 0,
  },
  {
    question: "Maxsus tayyorlangan kishilar rahbarligida o‘tkaziladigan, o‘quvchilarni bilim, ko‘nikma va malakalar bilan qurollantiradigan, ularning bilish qobilyatlarini o‘stiradigan va dunyoqarashini tarkib toptiradigan jarayon bu …",
    options: ["taʼlim", "tarbiya", "dars", "amaliyot"],
    answer: 0,
  },
  {
    question: "Yosh avlodni ma’lum faoliyatiga tayyorlash uchun ma’lum maqsadga qaratilgan rejali va bir tizimda tasir etish jarayon bu …",
    options: ["Tarbiya", "Ta’lim", "Dars", "Mashg‘ulot"],
    answer: 0,
  },
  {
    question: "Ta’lim-tarbiya jarayonida olingan va tartibga solingan bilim, egallangan ko‘nikma va malakalar, hamda tarkib topgan dunyoqarashlar majmui …",
    options: ["Maʼlumot", "Tarbiya", "Talim", "Toʻgarak"],
    answer: 0,
  },
  {
    question: "Ta’lim-tarbiya jarayoni, mazmuni, qonuniyatlari, tamoyillari, shakl, metod va vositalari bu …",
    options: ["Pedagogika fanining predmeti", "Pedagogikaning vazifasi", "pedagogikaning maqsadi", "Tarbiya jarayoni"],
    answer: 0,
  },
  {
    question: "Pedagogika qaysi fanlar bilan aloqador: 1) psixologiya2)anatomiya3) fiziologiya",
    options: ["1,2,3", "2,3", "1,3", "1,2"],
    answer: 0,
  },
  {
    question: "Pedagogikaning asosiy tushunchalari qaysilar: 1) o‘qitish 2) ma’lumot 3) inson kamoloti 4) inson shakllanishi",
    options: ["1,2,3,4", "2,3,4", "3,4", "1,3,4"],
    answer: 0,
  },
  {
    question: "Oʻqituvchi va o‘quvchining birgalikdagi faoliyati va bu jarayonda bolalarning malumot olishi, o‘quv, ko‘nikma va malakasini egallashi, tarbiyalanib, rivojlanib borishi bu …",
    options: ["oʻqitish", "Ma’lumot", "Tarbiya", "Inson kamoloti"],
    answer: 0,
  },
  {
    question: "Insonning keng ma’noda ichki va tashqi omillar ta’sirida shakllanish jarayoni bu …",
    options: ["Inson kamoloti", "Oʻqitish", "Tarbiya", "Insonning shakllanishi"],
    answer: 0,
  },
  {
    question: "Insonning hayot yo‘li davomida rivojlanishining o‘ziga xos shakli bo‘lib, maxsus olib boriladigan tarbiyaviy ta’sir natijasi bu … .",
    options: ["Insonning shakllanishi", "Inson kamoloti", "Tarbiya", "D ) Oʻqitish"],
    answer: 0,
  },
  {
    question: "Zamonaviy sharoitda pedagogik yo‘nalishda tadqiqotlarni olib borishda asosan nechta metoddan foydalanilmoqda?",
    options: ["8 ta", "10 ta", "3 ta", "4 ta"],
    answer: 0,
  },
  {
    question: "Bu metod pedagogik kuzatish jarayonida ega bo‘lingan ma’lumotlarni boyitish, mavjud holatga to‘g‘ri baho berish, muammoning yechimini topishga imkon beruvchi pedagogik shart-sharoitlarni yaratish, tajriba-sinov ishlari subyektlari imkoniyatlarini muammo yechimiga jalb etishga yordam beradi. Ushbu fikrlar qaysi metod haqida?",
    options: ["Suhbat", "Kuzatish", "Test", "Anketa"],
    answer: 0,
  },
  {
    question: "Uni qo‘llash jarayonida ta’lim muassasalarining o‘quv tarbiya ishlari jarayonini o‘rganish asosida tadqiq etilayotgan muammo holat aniqlanadi, tajriba avvali va yakunida qo‘lga kiritilgan ko‘rsatkichlar o‘rtasidagi farq to‘g‘risidagi ma’lumotga ega bo‘linadi. Ushbu fikrlar qaysi metod toʻgʻrisida?",
    options: ["Kuzatish", "Suhbat", "test", "Anketa"],
    answer: 0,
  },
  {
    question: "Faransuzcha tekshirish maʼnosini bildiruvchi metod bu …",
    options: ["Anketa", "Test", "Suhbat", "Kuzatish"],
    answer: 0,
  },
  {
    question: "Qaysi metod turida asosan yozma javob beriladi?",
    options: ["Anketa", "Test", "Suhbat", "Kuzatish"],
    answer: 0,
  },
  {
    question: "Respondent tomonidan tadqiq etilayotgan muammoning u yoki bu jihatini yorituvchi hodisaga nisbatan munosabat bildirilishini taminlaydi.Ushbu fikrlar qaysi metod haqida?",
    options: ["Anketa metodi", "Test metodi", "Intervyu metodi", "suhbat metodi"],
    answer: 0,
  },
  {
    question: "Ushbu metod respondentlar tomonidan muayyan fan sohasi yoki faoliyat (shu jumladan, kasbiy faoliyat) bo‘yicha o‘zlashtirilgan nazariy bilim va amaliy ko‘nikma, malakalar darajasini aniqlashga xizmat qiladi.Ushbu fikrlar qaysi metod haqida?",
    options: ["Test", "Anketa", "Suhbat", "Kuzatish"],
    answer: 0,
  },
  {
    question: "Tadqiqotni olib borish jarayonida ushbu metodni qo‘llashdan ko‘zlangan maqsad tanlangan muammoning falsafiy, psixologik hamda pedagogik yo‘nalishlarda o‘rganilganlik darajasini aniqlashdan iborat bo‘lib, tadqiqotchi ilgari surayotgan g‘oyaning nazariy jihatdan haqqoniyligini asoslashga xizmat qiladi.Ushbu fikrlar qaysi metod haqida?",
    options: ["Pedagogik tahlil metodi", "Test", "Anketa", "Kuzatish"],
    answer: 0,
  },
  {
    question: "Mazkur metod o‘quvchilarning muayyan yo‘nalishlardagi layoqati, qobiliyati, shuningdek, ma’lum fan sohalari bo‘yicha bilim, ko‘nikma va malakalari darajasini aniqlash maqsadida qo‘llaniladi. Ushbu fikrlar qaysi metod haqida?",
    options: ["Bolalar ijodini oʻrganish metodi", "Kuzatish", "Suhbat", "Test"],
    answer: 0,
  },
  {
    question: "Lotincha “ sinab koʻrish”, “tajriba qilish” maʼnolarini ifodalovchi metod bu …",
    options: ["Pedagogik tajriba metodi", "Bolalar ijodini oʻrganish metodi", "Suhbat metodi", "Test metodi"],
    answer: 0,
  },
  {
    question: "Bu metodidan muammo yechimini topish imkoniyatlarini o‘rganish, mavjud pedagogik sharoitlarning maqsadga erishishning kafolatlay olishi, ilgari surilayotgan tavsiyalarning amaliyotda o‘z inikosiga ega bo‘la olishi hamda samaradorligini aniqlash maqsadida foydalaniladi.Ushbu fikrlar qaysi metod haqida?",
    options: ["Pedagogik tajriba", "Suhbat", "Test", "Anketa"],
    answer: 0,
  },
  {
    question: "Ta’lim va tarbiya jarayonini yaxlitlikda o‘rganadigan fan sohasi. Pedagogika fani shaxsni rivojlantirishning ikki muhim jihati uni o‘qitish va tarbiyalashga asosiy e’tiborni qaratganligi bois didaktika (ta’lim nazariyasi) va tarbiya nazariyasi fanning muhim tarkibiy qismlari bu …",
    options: ["Pedagogika", "Ta’lim nazariyasi", "Didaktika", "Ta’lim"],
    answer: 0,
  },
  {
    question: "Ruhiy jihatdan taraqqiy etgan, o‘z xususiyati va sifatlari bilan boshqalardan farq qiladigan muayyan jamiyatning a'zosi bu …",
    options: ["Shaxs", "Jamoa", "Jamiyat", "oila"],
    answer: 0,
  },
  {
    question: "Genlar, irsiy, anatomik, fiziologik, ruhiy tashkiliy jihatlar orqali o‘tadigan birliklar bu",
    options: ["Biologik omil", "Ruhiy omil", "Ijtimoiy omil", "Irsiyat"],
    answer: 0,
  },
  {
    question: "Narsa va hodisalarning mohiyati va mazmuniga aloqador materialning eslab qolinishi, esga tushirilishi va bog‘liq murakkab faoliyat turi",
    options: ["Mnemik faoliyat", "Imajitiv faoliyat", "Pertseptiv faoliyat", "Ijtimoiy omil"],
    answer: 0,
  },
  {
    question: "Bolalar faoliyatini oqilona, maqsadga muvofiq ravishda va har tomonlama tashkil qilish, ularni axloq mezonlari va xulq-atvor qoidalarini bajarishga odatlantirish bu …",
    options: ["Mashgʻulot", "Jazolash", "Ragʻbatlantirish", "Mashq"],
    answer: 0,
  },
  {
    question: "Tarbiyalanuvchining xatti-harakati va faoliyatiga salbiy baho berish bu …",
    options: ["Jazolash", "Mashq", "Ragʻbatlantirish", "Metod"],
    answer: 0,
  },
  {
    question: "Bevosita oʻqituvchi rahbarligida muayyan oʻquvchilar guruhi bilan olib boriladigan taʼlim jarayonining asosiy shakli bu …",
    options: ["Dars", "Mashq", "Ta'lim", "Tarbiya"],
    answer: 0,
  },
  {
    question: "Oʻqituvchi va oʻquvchilar oʻrtasida tashkil etiluvchi hamda ilmiy bilimlarni oʻzlashtirishga yoʻnaltirilgan pedagogik jarayon bu …",
    options: ["Taʼlim jarayoni", "Dars", "Pedagogik jarayon", "Taʼlim mazmuni"],
    answer: 0,
  },
  {
    question: "Taʼlim muassasalarining faoliyatini yoʻlga qoʻyish, boshqarish, nazorat qilish hamda istiqbollarini belgilash bu …",
    options: ["Taʼlimni baholash", "Ta'lim mazmuni", "Ta'lim jarayoni", "Ta'lim maqsadi"],
    answer: 0,
  },
  {
    question: "Har bir darsda o‘qituvchining o‘quvchining o‘quv va kognitiv faoliyatini muntazam ravishda kuzatishi bu …",
    options: ["Joriy nazorat", "Oraliq", "Yakuniy", "Test"],
    answer: 0,
  },
  {
    question: "Ingliz tilidan oʻzlashgan soʻz boʻlib, sifat tushunchasining baho, son xarakteristikasidir. Reyting – bu yig‘ma baholash yoki oldingisini hisobga oladigan baholash?",
    options: ["Reyting", "Bal", "Baho", "Ragʻbatlantirish"],
    answer: 0,
  },
  {
    question: "Yunoncha metodos “yoʻl” – maqsadga erishish yoʻli, harakat yoʻli bu ...",
    options: ["Metod", "Baho", "Usul", "Test"],
    answer: 0,
  },
  {
    question: "Shaxsning intellektual madaniyatini, kognitiv motivlarini, aqliy kuchini, tafakkurini, dunyoqarashini va intellektual erkinligini shakllantirish?",
    options: ["Aqliy tarbiya", "Jismoniy tarbiya", "Iqtisodiy tarbiya", "Ekologik tarbiya"],
    answer: 0,
  },
  {
    question: "Borliqdagi va san’atdagi goʻzallikni tushunish, ulardan zavqlanish va uni yaratishga intilishni tarkib toptirish?",
    options: ["Nafosat tarbiyasi", "Iqtisodiy tarbiya", "Jismoniy tarbiya", "Ekologik tarbiya"],
    answer: 0,
  },
  {
    question: ".... - o‘quvchilarning intellektual qobiliyatlarini jadal o‘stirishni, ularning chuqur, tabaqalashtirilgan va kasb hunarga yo‘naltirilgan bilim olishlarini ta’minlaydi?",
    options: ["akademik litseylar", "oliy taʼlim", "oʻrta taʼlim", "magistiratura"],
    answer: 0,
  },
  {
    question: "... – O‘zbekiston Respublikasi Davlat byudjeti mablag‘lari hisobidan moliyalashtiriladigan, ishlab chiqarishdan ajralgan holda mutaxassislikni chuqur o‘rganish va doktorlik dissertatsiyasini tayyorlash va himoya qilish maqsadida ular tomonidan ilmiy izlanishlar olib borish bo‘yicha fan doktori (DS ilmiy darajasi izlanuvchilari uchun OTM va ITMlarida tashkil etiladigan oliy malakali ilmiy va ilmiy-pedagog kadrlar ixtisosliklari bo‘yicha oliy o‘quv yurtidan keyingi ta’lim shakli.",
    options: ["Doktorantura", "Magistiratura", "Tayanch doktorantura", "Mustaqil izlanuvchanlik"],
    answer: 0,
  },
  {
    question: "... - Oʻzbekiston Respublikasi Davlat byudjeti mablag‘lari hisobidan moliyalashtiriladigan, ishlab chiqarishdan ajralgan holda mutaxassislikni chuqur oʻrganish va doktorlik dissertatsiyasini tayyorlash va himoya qilish maqsadida ular tomonidan ilmiy izlanishlar olib borish bo‘yicha falsafa doktori (Ph ilmiy darajasi izlanuvchilari uchun OTM va ITMlarida tashkil etiladigan oliy malakali ilmiy va ilmiy-pedagog kadrlar ixtisosliklari bo‘yicha oliy o‘quv yurtidan keyingi ta’lim shakli.",
    options: ["Tayanch doktorantura", "Doktorantura", "Mustaqil izlanuvchanlik", "Magistiratura"],
    answer: 0,
  },
  {
    question: "... - ishlab chiqarishdan ajralmagan holda doktorlik dissertatsiyasini tayyorlash va himoya qilish maqsadida mutaxassislikni chuqur oʻrganish va ular tomonidan ilmiy izlanishlar boʻyicha falsafa doktori (Ph yoki fan doktori (DS ilmiy darajalari izlanuvchilari uchun OTM va ITMlarda tashkil etiladigan oliy malakali ilmiy va ilmiy-pedagog kadrlar boʻyicha oliy oʻquv yurtidan keyingi ta’lim shakli.",
    options: ["Mustaqil izlanuvchanlik", "Magistiratura", "Doktorantura", "Tayanch doktorantura"],
    answer: 0,
  },
  {
    question: "Ta’lim muassasalarining faoliyatini yoʻlga qoʻyish,oʻquv binolarini qurish, ta’lim-tarbiya jarayonlarini tashkil etish va ularning moddiy-texnika va zamonaviy texnologiyalar bilan jihozlash kabi masalalarning iqtisodiy jihatlarini anglashga xizmat qiladigan fan qaysi?",
    options: ["iqtisod", "etika", "fiziologiya", "sotsiologiya"],
    answer: 0,
  },
  {
    question: "Ijtimoiy munosabatlar mazmuni, ularni tashkil etish shartlari xususida ma’lumotlarga ega boʻlish asosida ta’lim- tarbiya jarayoni ishtirokchilarining oʻzaro munosabatlarini samarali tashkil etish uchun imkoniyat yaratadigan fan qaysi?",
    options: ["sotsiologiya", "falsafa", "etika", "fiziologiya"],
    answer: 0,
  },
  {
    question: "Pedagogika fani taraqqiyoti, ta’lim-tarbiya jarayonlarining dinamik, dialektik xususiyatlarini inobatga olish, shuningdek, tarixiy tajribani yosh avlodga oʻrgatish uchun manba boʻlib xizmat qiladigan fan qaysi?",
    options: ["tarix", "falsafa", "gigiena", "estetika"],
    answer: 0,
  },
  {
    question: "Oʻquvchilarda insoniyat tomonidan yaratilgan moddiy va ma’naviy madaniyat asoslari haqidagi tasavvurni shakllantirish, ularda madaniy xulq-atvor xislatlarini tarkib toptirish uchun xizmat qiladigan fan qaysi?",
    options: ["madaniyatshunoslik", "iqtisod", "psixologiya", "sotsiologiya"],
    answer: 0,
  },
  {
    question: "Shaxs rivojlanishi jarayonining dialektik xususiyatlari, muayyan pedagogik gʻoya, qarash hamda ta’limotlarning falsafiy jihatlari kabi masalalarni tahlil etishga imkon beradigan fan qaysi?",
    options: ["falsafa", "tarix", "sotsiologiya", "estetika"],
    answer: 0,
  },
  {
    question: "Shaxs ma’naviyatini shakllantirish, unda eng oliy insoniy sifatlar, axloqiy ong va ma’naviy-axloqiy madaniyatni tarbiyalashda muhim oʻrin tutuvchi nazariy gʻoyalarni pedagogik jarayonga tatbiq etishda alohida oʻrin tutadigan fan qaysi?",
    options: ["etika", "gigiena", "estetika", "sotsiologiya"],
    answer: 0,
  },
  {
    question: "Muayyan harakat yoki faoliyatni bajarishning avtomatlashtirilgan shakli nima?",
    options: ["Malaka", "Bilim", "Ma’lumot", "Ko‘nikma"],
    answer: 0,
  },
  {
    question: "Ta’lim -tarbiya natijasida o‘zlashtirilgan va tizimlashtirilgan bilim, hosil qilingan ko‘nikma va malakalar hamda tarkib topgan dunyoqarash majmui nima?",
    options: ["Ma’lumot", "Bilim", "Ko‘nikma", "Malaka"],
    answer: 0,
  },
  {
    question: "Kar va gung tarbiyalanuvchilar ta’lim-tarbiyasi masalalari bilan shug‘ullanuvchi tarmoq qaysi?",
    options: ["Surdopedagogika", "Defektologiya", "Tiflopedagogika", "Oligofrenopedagogika"],
    answer: 0,
  },
  {
    question: "Ko‘zi ojizlar ta’lim-tarbiyasi bilan shug‘ullanadigan tarmoq qaysi?",
    options: ["Tiflopedagogika", "Oligofrenopedagogika", "Surdopedagogika", "Defektologiya"],
    answer: 0,
  },
  {
    question: "Aqli ojizlar ta’lim-tarbiyasi bilan shug‘ullanadigan tarmoq qaysi?",
    options: ["Oligofreno pedagogika", "Surdo pedagogika", "Defektologiya", "Tiflo pedagogika"],
    answer: 0,
  },
  {
    question: "Oʻquv-tarbiya jarayonida bolalarning fiziologik, anatomik xususiyatlarda dialektikani inobatga olinishi uchun boshlang‘ich asoslarni beruvchi fan qaysi?",
    options: ["Fiziologiya", "Biologiya", "Gigiyena", "Texnologiya"],
    answer: 0,
  },
  {
    question: "Oʻquvchilarning salomatligini muhofazalash, ularning jinsiy jihatdan to‘g‘ri shakllantirishda nazariy va amaliy g‘oyalari bilan yordam beradigan fan bu....?",
    options: ["Gigiyena", "Biologiya", "Texnologiya", "Fiziologiya"],
    answer: 0,
  },
  {
    question: "Muayyan, aniq maqsad hamda ijtimoiy-tarixiy tajriba asosida yosh avlodni har tomonlama o‘stirish, uning ongi, xulq-atvori va dunyoqarashini tarkib toptirish jarayoni?",
    options: ["Tarbiya", "Ta’lim", "Hayot jarayoni", "Shaxs"],
    answer: 0,
  },
  {
    question: "O‘quvchilarni nazariy bilim, amaliy ko‘nikma va malakalar bilan qurollantirish, ularning bilish qobiliyatlarini o‘stirish va dunyoqarashlarini shakllantirishga yo‘naltirilgan jarayon?",
    options: ["Ta’lim olish", "Bilim olish", "Ma’lumot olish", "Tarbiya olish"],
    answer: 0,
  },
  {
    question: "Shaxsda ma’naviy-axloqiy, ruhiy-intellektual, hissiy-irodaviy sifatlarni tarkib toptirish uchun zamin yaratadigan fan qaysi?",
    options: ["Psixologiya", "Tarix", "Madaniyatshunoslik", "Etika"],
    answer: 0,
  },
  {
    question: "Qanday qadriyat kishilar maʼnaviy faoliyati mahsuli , bilishning murakkab jarayoni natijasida vujudga kelgan bilim va malakalari samarasidir?",
    options: ["ma’naviy", "moddiy", "milliy", "madaniyat"],
    answer: 0,
  },
  {
    question: "Oqibat natijasida insonning ruhiy ehtiyojlari ,manfaatlari va faoliyat turlariga bogʻliq qadriyat bu –",
    options: ["ma’naviy", "milliy", "madaniy", "moddiy"],
    answer: 0,
  },
  {
    question: "Ma’lum bir shaxs yoki kishilar guruhida alohida ahamiyatga ega boʻlgan ma’naviyat turi bu -",
    options: ["qadriyat", "madaniyat", "din", "moddiy"],
    answer: 0,
  },
  {
    question: "Nima inson olgan bilimlarini hayotda qoʻllayotganda boshqalarni zavqlana olish holatiga aylanadi?",
    options: ["madaniyat", "qadriyat", "ma’naviyat", "moddiy"],
    answer: 0,
  },
  {
    question: "Shaxsning muayyan faoliyatni tashkil eta olish qobiliyati?",
    options: ["Ko‘nikma", "Malaka", "Ma’lumot", "Bilim"],
    answer: 0,
  },
  {
    question: "... - ijtimoiy pedagogik muammo bo‘lib, inson ruhiy olamidagi, uning atrofidagi muhitning o‘zgarish hollari bilan bog‘liq.",
    options: ["deviatsiya", "konsepsiya", "kriminal", "delinkven"],
    answer: 0,
  },
  {
    question: "Inson organining faoliyat yurgizishiga yoki rivojlanishiga halaqit beradigan doimiy yoki vaqtinchalik kamchiliklar, shuningdek, har qanday yuqumli xastaliklar qanday nuqson hisoblanadi?",
    options: ["jismoniy nuqson", "aqliy nuqson", "ruhiy nuqson", "ogʻir nuqson"],
    answer: 0,
  },
  {
    question: "Insonning ruhiy rivojlanishidagi doimiy yoki vaqtinchalik kamchilik kiradi. Bularga nutq va miya faoliyatining, shuningdek, aqliy rivojlanishning buzilishlari qanday nuqson hisoblanadi?",
    options: ["aqliy nuqson", "ruhiy nuqson", "murakkab nuqson", "ogʻir nuqson"],
    answer: 0,
  },
  {
    question: "Belgilangan tartibda tasdiqlangan jismoniy va ruhiy kamchiliklarni oʻzida mujassam etadigan nuqson nima deyiladi?",
    options: ["murakkab nuqson", "ruhiy nuqson", "jismoniy nuqson", "ogʻir nuqson"],
    answer: 0,
  },
  {
    question: "Profilaktika soʻzini maʼnosini nima?",
    options: ["oldini olish", "yordam berish", "tekshirish", "jinoyat"],
    answer: 0,
  },
  {
    question: "... - muomalaga layoqatsiz shaxslarning shaxsiy va mulkiy huquqlarini himoya qilish.",
    options: ["vasiylik", "javobgarlik", "himoya", "homiylik"],
    answer: 0,
  },
  {
    question: "... - biror shaxsni himoya etish, tarafini olish, majburiyatni oz zimmasiga olish.",
    options: ["homiylik", "vasiylik", "javobgarlik", "himoya"],
    answer: 0,
  },
  {
    question: "Bola manfaatiga yoʻnalgan oila nima deb ataladi?",
    options: ["avtanom oila", "kvaziavtanom", "Monogom oila", "Ijtimoiy himoyaga muhtoj oila"],
    answer: 0,
  },
  {
    question: "... - har bir bosqichda o‘z faoliyatini tahlil qilish, uning salbiy va ijobiy tomonlarini aniqlash, olingan natijalarni bola shaxsiyatiga ta’sirini o‘rganish.",
    options: ["Ijtimoiy pedagog refleksiyasi", "Ijtimoiy pedagogik faoliyat texnalogiyasi", "Ijtimoiy pedagogik profilaktika", "ijtimoiy pedagogik reabilitatsiya"],
    answer: 0,
  },
  {
    question: "... - bolaning ijtimoiylashuvi va toʻla qonli rivojlanishi uchun psixologik, pedagogik sharoitlar yaratib beruvchi ijtimoiy pedagogik chora- tadbirlar tizimi.",
    options: ["Ijtimoiy pedagogik yordam", "Ijtimoiy pedagog refleksiyasi", "Ijtimoiy pedagogik reabilitatsiya", "Ijtimoiy pedagogik profilaktika"],
    answer: 0,
  },
  {
    question: "Maktab uchun ham, direktor uchun ham majburiy hisoblanadigan qarorlarni kim qabul qiladi?",
    options: ["pedagogik kengash", "direktor", "maʼnaviyat ishlari rahbari", "direktor oʻrinbosari"],
    answer: 0,
  },
  {
    question: "Pedagogik jamoa va o‘quvchilar bilan hamkorlikda fikrlashib ish olib borish boshqaruvning qaysi uslubga xos?",
    options: ["demokratik uslub", "liberal uslub", "hamjihatlik uslubi", "avtoritar uslub"],
    answer: 0,
  },
  {
    question: "Yakka hokimlik usulida barcha ishlami o‘zi hal etishga harakat qilishi “Men” ini yuqori qo‘yish boshqaruvning qaysi uslubga xos?",
    options: ["avtoritar uslub", "hamjihatlik uslubi", "liberal uslub", "demokratik uslub"],
    answer: 0,
  },
  {
    question: "Oʻz ishiga, vazifalariga e’tiborsizlik bilan qarash, mas’uliyatni sezmaslik boshqaruvning qaysi uslubiga xos?",
    options: ["liberal uslub", "demokratik", "hamjihatlik uslubi", "avtoritar uslub"],
    answer: 0,
  },
  {
    question: "... - bu insonning keng ma’noda ichki va tashqi omillar ta’sirida shakllanish jarayonidir. Bu jarayonda tarbiyaning muhim ahamiyat kasb etishi tushuniladi.",
    options: ["insonni shakllanishi", "inson huquqlari", "inson kamoloti", "insonni rivojlanishi"],
    answer: 0,
  },
  {
    question: "Fikrlashning original usulining sinonimlar yani odatdagi, qabul qilingan chegaralarni buzish qobiliyati nima deyiladi?",
    options: ["ijod", "tafakkur", "salohiyat", "fikrlash"],
    answer: 0,
  },
  {
    question: "Jaqiqiy va haqiqiy boʻlmagan yangi obyektlar obrazlarini yaratish qobiliyati nima deyiladi?",
    options: ["hayol surish", "fahmlash", "fikrlash", "izohlash"],
    answer: 0,
  },
  {
    question: "Muayyan millat, elatning etnopsixologik xususiyatlari, qarashlari, orzu-umidlari, intilishlari va maqsadi, hududiy, ijtimoiy-gʻoyaviy birlik mohiyatini anglatishga xizmat qiluvchi tasviriy belgilar majmui nima deb ataladi?",
    options: ["davlat ramzlari", "konstitutsiya", "D.T.S.", "davlat anʼanalari"],
    answer: 0,
  },
  {
    question: "... - oʻquvchilarga dastlabki ekologik bilimlarni berish, ularning mavjud ekologik bilimlarini boyitish, ularda tabiat va atrof-muhit muhofazasini tashkil etish konikma va malakalarni shakllantirishga qaratilgan pedagogik jarayon.",
    options: ["ekologik tarbiya", "estetik tarbiya", "etik tarbiya", "diniy tarbiya"],
    answer: 0,
  },
  {
    question: "... - muayyan oʻquv fani boʻyicha bilim, koʻnikma va malakalar mazmuni, umumiy vaqtning mavzularni oʻrganilishi boʻyicha taqsimlanishi, mavzularning ketma-ketligini belgilash hamda ularning oʻrganilish darajasini yorituvchi meyoriy hujjat.",
    options: ["oʻquv dasturi", "oʻquv reja", "oʻquv majmui", "ilmiy reja"],
    answer: 0,
  },
  {
    question: "Ekologiya soʻzi qaysi tildan olingan?",
    options: ["yunoncha", "inglizcha", "lotincha", "arabcha"],
    answer: 0,
  },
  {
    question: "Sezgi bergan narsalarning haqiqiy ma’nosini tezlik bilan tushunishga yordam beruvchi quvvat nima?",
    options: ["ziyraklik", "diqqat", "fahmlash", "aql"],
    answer: 0,
  },
  {
    question: "O‘quvchidagi xulqiy kamchilik yoki biron-bir noaxloqiy xatti-harakatlarni bartaraf etish maqsadida qanday jazo qo‘llaniladi?",
    options: ["hayfsan berish", "jismoniy jazo", "ruhiy jazo", "haydab yuboriladi"],
    answer: 0,
  },
  {
    question: "... - oliy ta’lim muassasasida o‘quv yilining yarmini tashkil etuvchi oʻzaro bog‘langan fanlarning ma’lum majmuini o‘zlashtirishga mo‘ljallangan va ular bo‘yicha yakuniy nazorat bilan tugallanadigan qismi.",
    options: ["Oʻquv semestri", "chorak", "joriy nazorat", "oʻquv yili"],
    answer: 0,
  },
  {
    question: "... - o‘qituvchi tomonidan mavzuga oid dalil, hodisa va voqealarning yaxlit yoki qismlarga bo‘lib, tasviriy vositalar yordamida obrazli tasvirlash yo‘li bilan ixcham, qisqa va izchil bayon qilinishi.",
    options: ["hikoya", "sheʼr", "roman", "doston"],
    answer: 0,
  },
  {
    question: "... - axborotdan foydalanish va turli harakatlami ko‘rsatilgan tartibda mustaqil bajarish ko‘nikmalarini egallash.",
    options: ["oʻrganish", "oʻzlashtirish", "tushunish", "yodlash"],
    answer: 0,
  },
  {
    question: "Biror narsa, hodisa, jarayonni o‘rganish yoki amalga oshirish uchun qo‘llash lozim bo‘lgan usullar majmuasi nima?",
    options: ["usul", "shakl", "qoida", "uslub"],
    answer: 0,
  },
  {
    question: "Biror texnologiya mutaxassisi nima deb ataladi?",
    options: ["Texnolog", "Oʻqituvchi", "trener", "murabbiy"],
    answer: 0,
  },
  {
    question: "O‘quvchilarning qiziqish va qobiliyatlarini rivojlantirish maqsadida sinfdan yoki maktabdan tashqari sharoitda uyushtiriluvchi qo‘shimcha ta’lim shakli nima deb ataladi?",
    options: ["toʻgarak", "musobaqa", "bellashuv", "dars"],
    answer: 0,
  },
  {
    question: "Bоshlаng‘ich mаtеmаtikа kursining mаzmunini nimаlаr tаshkil qilаdi?",
    options: ["Nаturаl sоn, 0 vа ulаr ustidа 4 аmаl,xossalari, аmаllаrdаgi kоmpоnеntlаr vа nаtijа оrаsidаgi bоg‘lаnishlаr, asosiy miqdorlar", "Hаqiqiy sоnlаr ustidа 4 аmаl, ko‘pаytirishning o‘rin аlmаshtirish хоssаsi, xossalari, аmаllаrdаgi kоmpоnеntlаri", "Qo‘shish vа ko‘pаytirishning o‘rin аlmаshtirish хоssаsi, ko‘pаytirish vа bo‘lishning tаqsimоt qоnuni, хоssаlаrdаn chiqаdigаn nаtijа", "Bоshlаng‘ich mаtеmаtikа kursining mаzmunini nimаlаr tаshkil qilаdi, ko‘pаytirishning o‘rin аlmаshtirish хоssаsi"],
    answer: 0,
  },
  {
    question: "Elеmеntаr mаtеmаtik tаsаvvurlаrni shаkllаntirish mеtоdikаsining didаktik prinsiplаri to‘lаligini аniqlаng. 1) Ilmiylik prinsipi 2) Ko‘rsаtmаlilik prinsipi 3) Оnglilik prinsipi 4) Аktivlik prinsipi 5) Puхtа o‘zlаshtirish prinsipi 6) Sistеmаlilik prinsipi 7) Kеtmа-kеtlik prinsip",
    options: ["1,2,3,4,5,6,7", "1,3,5,6,8, 4, 9", "1,4,6,7, 3, 2, 7", "3,2,7,6,3, 2, 3"],
    answer: 0,
  },
  {
    question: "Mаtеmаtikа o‘qitish uslubliyoti fаnidаn fоydаlаnаdigаn tаdqiqоt mеtоdi qаysi jаvоbdа to‘g‘ri ko‘rsаtilgаn?",
    options: ["Kuzаtish, tаjribа, mаktаb hujjаtlаrini o‘rgаnish, o‘quvchilаr, o‘qituvchilаr ishlаrini o‘rgаnish, suhbаt, so‘rоvnоmаlаr o‘tkаzish", "Kuzаtish, sаvоl-jаvоb o‘tkаzish o‘quvchilаr, o‘qituvchilаr ishlаrini o‘rgаnish", "Lаbоrаtоriya ishlаrini o‘tkаzish, o‘quvchilаr, o‘qituvchilаr ishlаrini o‘rgаnish", "So‘rоvnоmаlаr o‘tkаzish, sаvоl-jаvоb o‘tkаzish, o‘qituvchilаr ishlаrini o‘rgаnish"],
    answer: 0,
  },
  {
    question: "Mаtеmаtikаning bоshlаng‘ich kursi qаndаy vаzifаlаrini hаl qilishi kеrаk?",
    options: ["Tа’limiy, tаrbiyaviy, аmаliy", "Tа’limiy, tаrbiyaviy, ma’naviy", "Tаrbiyaviy, аmаliy, dunyoviy", "Amаliy, tаrbiyaviy, ma’naviy"],
    answer: 0,
  },
  {
    question: "Boshlangich sinfda o‘qiladigan matematika kursining strukturasini ko‘rsating.",
    options: ["Arifmetika, algebra va geometriya elementlari, miqdorlar va kasrlar", "Matematika va geometriya, algebra va geometriya elementlari", "Matematika va arifmetika, algebra va geometriya elementlari", "Matematika va arifmetika, algebra va geometriya elementlari"],
    answer: 0,
  },
  {
    question: "Аsоsiy miqdоrlаr bilаn o‘quvchilаr qаysi sinflаrdа tаnishаdilаr.",
    options: ["1-,2-,3-,4- sinflаrdа", "1-,2-,sinflаrdа", "3-,4- sinflаrdа", "1- sinfdа"],
    answer: 0,
  },
  {
    question: "To‘g‘ri to‘rtburchak shklidagi maydonning eni 200 m, bo‘yi 300 m bo‘lsa, maydon atrofida devor uzunligi qancha?",
    options: ["1000 m", "500 m", "600 m", "800 m"],
    answer: 0,
  },
  {
    question: "100 ichida nomerlashni vazifalari",
    options: ["Bittalab va guruhlab sanash, 100 ichida sonlarni yozish va o‘qish, bir xonali va ikki xonali son tushunchasi, ikki xonali sonni birlik va o‘nliklar yigindisi shaklida yozish.", "100 ichida sonlarni yozish va o‘qish, birliklar va o‘nliklarni o‘z o‘rnida yozish", "Bir xonali va ikki xonali son tushunchasini o‘zlashtirish, xona qo‘shiluvchilari yig‘indisi", "Bittalab va o‘ntalab sanash, yigindi shaklida yozish, taqqoslash"],
    answer: 0,
  },
  {
    question: "Sonlarni nomerlash bu:",
    options: ["Sonlarni o‘qish va yozish", "Sonlarni xona birliklariga ajratish", "Amal bajarish, sonlarda yozish", "Raqamlashni yozish"],
    answer: 0,
  },
  {
    question: "40 m ni santimetrda ifodalang.",
    options: ["4000 sm", "400 sm", "40000 sm", "40 sm"],
    answer: 0,
  },
  {
    question: "Dastlab uzunlik haqidagi tasavvurni shakllantirish, olchash, birliklar bilan tanishtirish qaysi tushuncha orqali tushuntiriladi?",
    options: ["To‘g‘ri chiziq yordamida", "Ma’lum masofa, chiziq orqali", "Tezlik orqali, chiziq orqali", "Kesma uzunligi tushunchasi orqali"],
    answer: 0,
  },
  {
    question: "100 ichida nomerlash bosqichlari:",
    options: ["Ikkita bosqich 11 - 20, 21 - 100 gacha bosqichlar o‘rganiladi", "10 - 20, 21 – 100 gacha bosqichlar ajratilib o‘rganiladi", "3 ta bosqich 1 - 10, 11 - 20, 21 – 100 o‘rganiladi", "Bir bosqichda 1-100 gacha o‘rganiladi"],
    answer: 0,
  },
  {
    question: "Ko‘p xonali sonlarni nomerlashga o‘rgatishning birinchi bosqichi",
    options: ["Sinflarga ajratishni o‘rganish", "Besh-olti xonali sonlarni o‘qish va yozish", "Olti xonali sonlarni o‘qish va yozish", "Millionlar sinflarini hosil qilish"],
    answer: 0,
  },
  {
    question: "764 ta birlik 501 ta minglik. Sonni raqam bilan yozing.",
    options: ["501764", "764 501", "7640501", "5010764"],
    answer: 0,
  },
  {
    question: "25 000 000 da nechta to‘liq yuzlik bor.",
    options: ["250000", "250", "25", "25000"],
    answer: 0,
  },
  {
    question: "O‘quvchlаrning mustаqil faollik dаrаjаsigа ko‘rа tаsniflаnuvchi mеtоdlаrni ko‘rsаting",
    options: ["Izоhli illyustrаtiv mеtоd, rеprоduktiv mеtоd, bilimlаrni muammoli bаyon qilish, qismаn izlаnish, tаdqiqоt mеtоd, bilimlаrni muammoli bаyon qilish.", "Suhbat, didaktik oyin, qismаn tushintirish, tаdqiqоt qilish, bilimlаrni muammoli bаyon qilish.", "Оg‘zаki mеtоd, evristik suhbаt, bilimlаrni aniqlash va bаyon qilish.", "Musаtqil ish, dаrslik bilаn ishlаsh qismаn o‘rgatish, tаyyorlash mеtоd, bilimlаrni muammoli bаyon qilish"],
    answer: 0,
  },
  {
    question: "Tushuntirish metodidan o`qituvchi qay paytda foydalanishi mumkin",
    options: ["Qiyinroq yangi tushunchalarni o`rgatishda", "Misol yechishga o`rgatishda", "Masala yechishga o`rgatishda", "Mustaqil ish vaqtda"],
    answer: 0,
  },
  {
    question: "Uzunligi 24 cm bo`lgan kesmaning uchdan bir bo`lagini toping.",
    options: ["8 cm", "9cm", "3cm", "15cm"],
    answer: 0,
  },
  {
    question: "Mаtеmаtikаdаn bоshlаng‘ich sinflаrdа o‘tkаzilаdigаn sinfdаn tаshqаri ish shаkllаri qаysi jаvоbdа to‘liq ko‘rsаtilgаn?",
    options: ["Mаtеmаtik o‘n minutlik, qiziqаrli mаtеmаtikа sоаtlаr,to‘garaklar, ekskursiyalаr, kоnkurslаr vа оlimpiаdаlаr, mаtbuоt, mаtеmаtikа burchаgi, kechalar", "Mаtеmаtik o‘n minutlik qiziqаrli mаtеmаtikа sоаtlаr, mаtеmаtik ekskursiyalаr", "Mаtеmаtik mаtbuоt, mаtеmаtik burchаk, kоnkurslаr vа оlimpiаdаlаr mаtbuоt, burchаk, kechalar.", "Mаtеmаtik kоnkurslаr vа оlimpiаdаlаr, kоnkurslаr vа оlimpiаdаlаr mаtbuоt, burchаk, kechalar"],
    answer: 0,
  },
  {
    question: "Quyidаgilаrning qаysilаri bоshlаng‘ich sinf matematika dаrs turlаrigа kirаdi",
    options: ["Yangi bilm berish, nazorat darslari, bilimlаrni muammoli bаyon qilish, bilimlаr mаlаkаlаr vа ko‘nikmаlаrni mustаhkаmlаsh dаrslаri", "O‘tilgаnlаrni tаkrоrlаsh dаrslаri bilim vamalaka,konikmalarni sinash darslari", "O‘tilgаnlаrni tаkrоrlаsh dаrslаri , bilim vamalaka,konikmalarni sinash darslar,i qismаn izlаnish, tаdqiqоt mеtоd, bilimlаrni muammoli bаyon qilish", "Bilimlаr mаlаkаlаr vа ko‘nikmаlаrni mustаhkаmlаsh dаrslаri"],
    answer: 0,
  },
  {
    question: "Yangi mаtеriаllаrni o‘rgаnish dаrslаri tаrkibi nеchа bоsqichdаn ibоrаt?",
    options: ["6-bоsqichdаn", "2-3 bоsqichdаn", "9-bоsqichdаn", "4-bоsqichdаn"],
    answer: 0,
  },
  {
    question: "Tenglamani yeching: a – 50 – 700 – 8 000 = 90 000",
    options: ["a = 98 750", "a= 85 079", "a= 78 950", "a= 97 580"],
    answer: 0,
  },
  {
    question: "Dаrs mаqsаdini qo‘yish, uy vаzifаsini tеkshirish, turli mаshqlаr, amаliy lаbаrаtоriya ishlаri, mustаqil ish bаjаrish, dаrsni yakunlаsh vа uy vаzifаlаrini bеrish qаysi dаrs turigа kirаdi?",
    options: ["Mustаhkаmlаsh dаrsi", "Yangi bilim vа tushunchаlаr bеrish", "O‘quvchilаr bilimini sinаsh dаrsi", "Tаkrоrlаsh vа umumlаshtirish dаrsi"],
    answer: 0,
  },
  {
    question: "Uy vаzifаlаrini tеkshirish, dаrs mаqsаdini qo‘yish, yangi tushunchаni оlish, dаrsni yakunlаsh, uy vаzifаlаrini bеrish qаysi dаrs turigа kirаdi?",
    options: ["Yangi bilim vа ko‘nikmаlаr hоsil qilish", "O‘quvchilаr bilimini sinаsh dаrsi", "Mustаhkаmlаsh dаrsi", "Tаkrоrlаsh vа umumlаshtirish dаrsi"],
    answer: 0,
  },
  {
    question: "Uy vаzifаlаrini tеkshirish, mustаqil ishlаr bаjаrish, turli tоpshiriqlаr vа mаshqlаr bаjаrish, dаrsni хulоsаlаsh, uy vаzifаlаrini bеrish qаysi dаrs turigа kirаdi?",
    options: ["Tаkrоrlаsh, o‘zlаshtirish dаrsi", "O‘quvchilаr bilimini sinаsh dаrsi", "Yangi bilim vа ko‘nikmаlаr hоsil qilish", "Mustаhkаmlаsh dаrsi"],
    answer: 0,
  },
  {
    question: "Matematika darslarida kichik yoshdagi o`quvchilarning bilish faoliyatlari qanday kuzatish turiga kiradi?",
    options: ["Tutash kuzatish", "O`quvchilarni o`rganish", "O`quvchilarni o`rganish", "Tanlanma kuzatish"],
    answer: 0,
  },
  {
    question: "Bоshlаng‘ich sinflаrdа mаtеmаtiка o‘qitishning tаshkiliy shаkllаrigа nimаlаr кirаdi?",
    options: ["Dars, uygа vаzifаlаrni mustаqil bаjаrish, o‘quvchilаrni yaкка tаrtibdа guruh vа jаmоа bo‘lib ishlаshlari", "Uygа vаzifаlаrni mustаqil bаjаrish, eкsкursiyalаr, sinfdаn tаshqаri ishlаr", "O‘quvchilаrni yaкка tаrtibdа guruh vа jаmоа bo‘lib ishlаshlаri, eкsкursiyalаr, sinfdаn tаshqаri ishlаr", "Dаrs, vаzifаlаrni mustаqil bаjаrish, eкsкursiyalаr, sinfdаn tаshqаri ishlаr"],
    answer: 0,
  },
  {
    question: "Matematika darslarida o`quvchilarning mustaqil ishlari qanday kuzatish turiga kiradi?",
    options: ["Tanlanma kuzatish", "O`quvchilarni o`rganish", "Bevosita kuzatish", "Sodda kuzatish"],
    answer: 0,
  },
  {
    question: "Mаtеmаtikаdаn sinfdаn tаshqаri ish dеyilgаndа qаndаy mаshg‘ulоtlаr tushunilаdi?",
    options: ["O‘quvchilаr bilаn dаrsdаn tаshqаri vаqtdа tаshkil qilingаn dаstur bilаn bоg‘liq bo‘lgаn mаtеriаl аsоsidа", "O‘qituvchi rаhbаrligidа dаrsdаn kеyin majburiy rаvishdа o‘tkаzilаdigаn mаshg‘ulоtlаr", "O‘quvchilаr bilаn dаrslаr tаshqаri vаqtdа o‘tkаzilаdigаn mаjburiy mаshg‘ulоrlаr", "O‘qituvchi rаhbаrligidа dаrsdаn kеyin iхtiyoriy rаvishdа o‘tkаzilаdigаn mаshg‘ulоtlаr"],
    answer: 0,
  },
  {
    question: "Mаtеmаtikа dаrslаri оldigа qo‘yilgаn tаlаb quyidаgi jаvоblаrning qаysi biridа to‘liq keltirilgan?",
    options: ["Dаrsning mаzmuni dаsturgа mоs kеlishi vа uning mаqsаdlаridаn kеlib chiqishi kеrаk , o‘quvchilаrgа g‘оyaviylik vа umuminsоniy e’tiqоdlаrni tаrbiyalаsh, dаrs mаzmuni", "O‘quv mаtеriаlining o‘quvchilаrgа tushunаrli vа ulаrning vaqtlari еtаdigаn bo‘lishi kеrаk", "Dаrsning mаzmuni dаsturgа mоs kеlishi vа uning mаqsаdlаriga y6aqin kеlib chiqishi kerak", "O‘quvchilаrgа g‘оyaviylik vа umuminsоniy e’tiqоdlаrni tаrbiyalаsh, dаrs mаzmuni, turmush bilаn shахsiy tаjribаsi, madaniyatga bоg‘liq bo‘lishi kеrаk"],
    answer: 0,
  },
  {
    question: "Bilimlаr, mаlаkаlаr vа ko‘nikmаlаrni mustаhkаmlаsh dаrslаri tаrkibini аniqlаng?",
    options: ["Dаrs mаqsаdini qo‘yish, uy vаzifаni tеshirish vа o‘rgаnilgаn mаtеriаl, mаshqlаr, аmаliy lаbоrаtоriya ishlаri vа mustаqil ishlаr tаrzidа mustаhkаmlаsh", "Dars maqsadini qoyish, topshiriqlarni bajarish,darsni yakunlash. Dаrsni yakunlаsh vа uygа vаzifаni bеrish", "Uy vаzifаni tеshirishi, dаrs mаqsаdini qo‘yish yangi mаtеriаlni o‘rgаnish, uygа vаzifаni tоpshirish", "O‘tilgan materiallarni sorash,topshiriqlarni bajarish, uyga bazifa berish"],
    answer: 0,
  },
  {
    question: "Maxsus tashkil qilingan, tadqiqotchi tomonidan nazorat qilib turiladigan va sistematik ravishda o`zgartirib turiladigan sharoitda o`tkaziladigan metod bu?",
    options: ["Eksperiment", "Anketalashtirish", "Suhbat", "Kuzatish"],
    answer: 0,
  },
  {
    question: "Ko‘rsatmali qo‘llanmalar qanday turlarga bo‘linadi?",
    options: ["Tabiiy qo‘llanmalar, tasviriy qo‘llanmalar", "Sun’iy qo‘llanmalar, yasama qo‘llanmalar", "Javoblar, raqamlar, o‘quv qurollari", "Qo‘lda tayyorlangan qo‘llanmalar, ishlab chiqarilgan qo‘llanamalar"],
    answer: 0,
  },
  {
    question: "O`quvchilar bilan aloqa o`rnatishda, ular bilan bemalol, erkin muloqotda bo`lish imkoniyati qaysi metodda ko`proq foydalanadi?",
    options: ["Suhbat", "Kuzatish", "Eksperiment", "Anketalashtirish"],
    answer: 0,
  },
  {
    question: "Biror masalaga nisbatan fikrlarni aniqlash ba’zi faktlarni to‘plash talab qilingan hollarda qanday metoddan foydalaniladi?",
    options: ["Anketalashtirish", "Suhbat", "interfaol metod", "Suhbat"],
    answer: 0,
  },
  {
    question: "Boshlangich sinfda o‘qiladigan matematika kursining strukturasini ko‘rsating",
    options: ["Arifmetika, algebra va geometriya elementlari, miqdorlar va kasrlar.", "Matematika va arifmetika, algebra", "Matematika va arifmetika.", "Arifmetik 4 amal, tenglama va tengsizlik"],
    answer: 0,
  },
  {
    question: "Abak nima",
    options: ["Abak arabcha so`zdan olingan bo`lib, hisoblash taxtasi degan ma`noni bildiradi, sonlarni raqamlashda foydalaniladi", "Abak inglizcha so`z bolib, sonlar ustida amallar bajarish uchun ishlatiladi", "Abak lotinha so`z bolib, son yozuvi degan ma`noni bildiradi sonlar ustida amallar bajarish uchun ishlatiladi", "Abak yunoncha so`z bolib, sonlarni taqqoslash foydalanadi, sonlar ustida amallar bajarish uchun ishlatiladi"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflar uchun matematika darsligining asosiy xususiyatlari qaysi javobda to‘liq to‘g‘ri keltirilgan?",
    options: ["Matematika darsligi o‘qitish vositasi bo‘lib, dastur materialining mazmuni va uni ko‘rib chiqish tizimini belgilab beradi. O‘qituvchi uchun usuliy qo‘llanma, o‘quvchining bilish faoliyatini oshiruvchi kitob", "Matematika darsligi o‘quv qo‘llanma bo‘lib, o‘qituvchi uchun usuliy qo‘llanma, o‘quvchi bilim olishiga yo‘naltirilgan kitob", "Matematika darsligi – o‘qitishda foydalaniladigan kitob, o‘quvchining bilish faoliyatini oshiruvchi kitob", "Matematika darsligi DTS talabiga javob beruvchi o‘qituvchi uchun qo‘llanmadir, o‘qituvchi uchun usuliy qo‘llanma."],
    answer: 0,
  },
  {
    question: "Qanday maktablarga bir komplekti maktab deyiladi?",
    options: ["Bir o‘qituvchi hamma (I-IV) sinflar bilan bir vaqtda ishlaydigan maktab bir komplektli maktab deyiladi", "2 ta o‘qituvchi boshqaradigan maktab bir komplektli maktab deyiladi", "Hamma sinflardan bittadan bo‘lgan maktab bir komplektli maktab deyiladi", "Faqat 1ta o‘qituvchi boshqaradigan maktab bir komplektli maktab deyiladi"],
    answer: 0,
  },
  {
    question: "Qanday maktablarga ikki komplekti maktab deyiladi?",
    options: ["Ikkita o‘qituvchi uchta ba’zan 4 ta sinf bilan ishlaydigan maktabga ikki komplektli maktabdir", "Hamma sinflardan bittadan bo‘lgan maktab ikki komplektli maktab deyiladi", "2 ta o‘qituvchi boshqaradigan maktab ikki komplektli maktab deyiladi", "Faqat 1 ta o‘qituvchi boshqaradigan maktab ikki komplektli maktab deyiladi"],
    answer: 0,
  },
  {
    question: "Qanday holatlarda oz komplektli maktablar ochiladi?",
    options: ["Qishloqlarda bir sinfga belgilangan normadan ancha kam bo‘lgan 7 yoshli bolalar bo‘lganda oz komplektli maktablar ochiladi", "Aholi soni kam bo‘lgan qishloq joylarda oz komplektli maktablar ochiladi", "Aholi soni zich bo‘lgan qishloq joylarda oz komplektli maktablar ochilad", "Yoshi 7 ga to‘lgan bolalar soni kam bo‘lgan qishloq joylarida oz komplektli maktab ochiladi"],
    answer: 0,
  },
  {
    question: "Sonlarni yozma qo‘shish va ayirishda hisoblash qaysi xonadan boshlanadi?",
    options: ["Birlar xonasidan", "Yuqori xonadan", "Chapdan o‘ngga", "O‘ngdan chapga"],
    answer: 0,
  },
  {
    question: "Oz komplektli maktabda ishlashda o‘qituvchi va o‘quvchilar uchun qiyinchilik va to‘siqlar bor. Qaysi javobda bular to‘liq o‘z ifodasini topgan?",
    options: ["O‘qituvchining kundalik darsga tayyorlanishi, bir vaqtda turli sinflarda ishlashda diqqatning teng taqsimlanishi, o‘quvchilarning mustaqil ishlashlarida o‘qituvchidan yetarli maslahat ololmasligi", "O‘quvchilarga xohlagan vaqtda yordam berolmasligi, o‘quvchilarning mustaqil ishlashlari", "O‘quvchilarning mustaqil ishlashlarida o‘qituvchidan yetarli maslahat ololmasligi", "O‘qituvchining darsga tayyorlanishi, o‘quvchilarning mustaqil ishlashlari"],
    answer: 0,
  },
  {
    question: "Oz komplektli maktab o‘quvchilari uchun ta’limning afzalligi qaysi javobda to‘g‘ri keltirilgan?",
    options: ["Sinf o‘quvchilar soni kamligi, o‘quvchilar bilimining tez-tez nazorat qilinishi, o‘quchilarning mustaqil ishlashlariga ko‘proq vaqt ajratilishi, yuqori sinf o‘quvchilarining quyi sinf o‘quvchilariga ko‘maklashishi", "O‘quvchilar xohlagan vaqtda o‘qituvchi tomonidan yordam berilishi, o‘quvchilar bilimi tez-tez tekshirilishi, o‘quchilarning mustaqil ishlashlariga ko‘proq vaqt ajratilishi", "O‘qituvchining o‘quvchilar bilan tez-tez muloqoti, yangi materialning o‘quvchilar tomonidan mustaqil o‘zlashtirilishi, yuqori sinf o‘quvchilarining quyi sinf o‘quvchilariga ko‘maklashishi", "Mustahkamlovchi mashqlarning o‘quvchilar tomonidan mustaqil bajarilishi, yuqori sinf o‘quvchilarining quyi sinf o‘quvchilariga ko‘maklashishi"],
    answer: 0,
  },
  {
    question: "Xonada barcha 12ta shamlar yoqilgan edi. Javlon 7 ta shamni ochirdi.Xonada 2 kundan keyin nechta sham qoladi?",
    options: ["7", "4", "5", "19"],
    answer: 0,
  },
  {
    question: "Tadqiq etilayotgan manbaga tegishli adabiy manbalarni o`rganish va tahlil qilish qanday metodga tegishli?",
    options: ["Nazariy metod", "Kuzatish", "Eksperiment", "Anketalashtirish"],
    answer: 0,
  },
  {
    question: "Tushuntirish, suhbаt, hikоya dаrslik bilаn ishlаsh o‘qitish mеtоdlаrining qаysi turigа tеgishli?",
    options: ["Оg‘zаki mеtоdlаr", "Аmаliy ishlаr", "Qismаn izlаnish, evristik suhbаt", "Mаshq"],
    answer: 0,
  },
  {
    question: "Ikki va undan ortiq amalli misollar qanday bajariladi?",
    options: ["Bosqichma-bosqich", "Bir yo‘l bilan javob chiqariladi", "Teskari usul", "Tenglama asosida"],
    answer: 0,
  },
  {
    question: "Ko‘p xonali sonlar ... bo‘yicha o‘qiladi. Nuqtalar o‘rniga qo‘yish lozim bo‘lgan so‘zni toping",
    options: ["Sinflar", "Razryadlar", "Xonalar", "Chapdan o‘ngga"],
    answer: 0,
  },
  {
    question: "Ko‘p хоnаli sоnlаrni raqamlashni o‘rgаnishdа o‘qituvchining аsоsiy vаzifаsi nimаdаn ibоrаt?",
    options: ["Yangi sаnоq birligi tushunchаsini tаrkib tоptirish, sinf tushunchаsi mоhiyatini оchish vа shu аsоsidа ko‘p хоnаli sоnlаrni o‘qish vа yozishgа o‘rgаtish", "Yangi sаnоq birligi-minglik tushunchаsini tаrkib tоptirish", "Sinf tushunchаsi mоhiyatini оchish vа shu аsоsidа ko‘p хоnаli sоnlаrni o‘qish vа yozishgа o‘rgаtish sоnlаrni ko‘paytirishga оid bilimlаrni аniqlаsh", "Bоlаlаrni o‘nlik sаnоq sistеmаsigа оid bilimlаrni аniqlаsh vа puхtаlаsh, sоnlаrni yozishning pоzitsiоn prinsipigа оid bilimlаrni аniqlаsh vа umumlаshtirish"],
    answer: 0,
  },
  {
    question: "Ikkinchi sinfning 26 ta birligi va birinchi sinfning 26 ta birligidan iborat sonni toping",
    options: ["26026", "260206", "260026", "262602"],
    answer: 0,
  },
  {
    question: "To‘g‘ri to‘rtburchak shaklidagi maydonning yuzi 320 000 m2, uning eni 400 m. Bo‘yini toping.",
    options: ["800 m", "8000 m", "80 m", "8 m"],
    answer: 0,
  },
  {
    question: "Bоshlаng‘ich mаtеmаtikа kursining mаzmunini nimаlаr tаshkil qilаdi?",
    options: ["Nаturаl sоn, 0 vа ulаr ustidа 4 аmаl,xossalari, аmаllаrdаgi kоmpоnеntlаr vа nаtijа оrаsidаgi bоg‘lаnishlаr, asosiy miqdorlar", "Hаqiqiy sоnlаr ustidа 4 аmаl", "Qo‘shish vа ko‘pаytirishning o‘rin аlmаshtirish хоssаsi, ko‘pаytirish vа bo‘lishning tаqsimоt qоnuni, хоssаlаrdаn chiqаdigаn nаtijа", "Bоshlаng‘ich mаtеmаtikа kursining mаzmunininaturalsonlar tаshkil qilаdi"],
    answer: 0,
  },
  {
    question: "Dehqonni 260 kg bug‘doyi bor. Dehqon shu bug‘doyni 4 dan bir qismini olib qolib qolganini sotdi.Qancha sotgan?",
    options: ["195 kg", "65 kg", "200 kg", "60 kg"],
    answer: 0,
  },
  {
    question: "Mashina soatiga 75 km/soat tezlik bilan yo‘l bosdi. U shu yurishda 4 soatda necha km yo‘l bosadi?",
    options: ["300km", "310km", "416km", "79km"],
    answer: 0,
  },
  {
    question: "Vаqtgа оid tаsаvvurlаrni tаrkib tоptirish (yil, оy, hаftа, sutkа, sоаt, minut) nimа yordаmidа аmаlgа оshirilаdi?",
    options: ["Tаbеl-kаlеndаr vа sоаt mоdеli yordаmidа", "Sоаt mоdеli yordаmidа", "Quyosh vа sоаt yordаmidа", "Yil, hаftа yordаmidа"],
    answer: 0,
  },
  {
    question: "Tenglamaning qiymatini toping X+43=9*15",
    options: ["92", "89", "99", "100"],
    answer: 0,
  },
  {
    question: "Uzunlik o‘lchоv birligi qаysi jаvоbdа to‘g‘ri ko‘rsаtilgаn?",
    options: ["cm, dm, m, km,mm", "Kg, g, m, sr", "cm2, dm2, m2, km2", "cm2, dm2, m2"],
    answer: 0,
  },
  {
    question: "Bоshlаng‘ich mаtеmаtikа kursi mаtеriаli dаsturi qаndаy kоnsеntrlаrgа bo‘lib o‘rgаnilаdi?",
    options: ["O‘nlik, yuzlik, minglik, ko‘p хоnаli sоnlаr", "Ko‘p хоnаli sоnlаr", "O‘nlik vа yuzlik", "Yuzlik vа minglik"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda raqmlash metodikasi nimani nazarda tutadi?",
    options: ["Natural sonlar va nol haqidagi ma’lumotlarni o‘nlik, yuzlik, minglik, ko‘p honali sonlar konsentrlari bo‘yicha kiritishni", "Doira,kvadrat,uchburchakni bir-biridan farq farq qila bilishlari va nomini ayta olishi", "Sonlarni taqqoslash", "Miqdorlar yordamida narsalarni taqqoslashni"],
    answer: 0,
  },
  {
    question: "Poyezd 60 km/soat tezlik bilan 4 soat yursa qancha masofani bosib o‘tadi?",
    options: ["240 km", "789 km", "200 km", "320 km"],
    answer: 0,
  },
  {
    question: "Bo‘chkada bo‘yoq bor. Uning 3 kg dan 36 ta idishga quydi. Jami bo‘yoq qancha?",
    options: ["108 kg", "39 kg", "100kg", "33kg"],
    answer: 0,
  },
  {
    question: "Karimni 6080 so‘m puli bor. U magazindan barcha puliga nimalar olishi mumkin. Magazinda kgi 1500 so‘mdan konfet va 20 so‘mdan gugurt bor.",
    options: ["4 kg konfet 4 ta gugurt", "4 kg konfet 1 ta gugurt", "5 kg konfet 3 ta gugurt", "7 ta gugurt 3 kg konfet"],
    answer: 0,
  },
  {
    question: "570 + 300 misolni yechishda qo‘shishning qanday xossalaridan foydalanamiz?",
    options: ["Yig‘indiga sonni qo‘shish", "Monotonlik", "Assotsiativlik", "Distributivlik (taqsimot)"],
    answer: 0,
  },
  {
    question: "Bo‘lish amalini ma’nosini tushuntirish asosini ayting.",
    options: ["Ko‘paytirishga teskari", "Ko‘paytirish asosidagi", "Aksiomatik asosida", "Masala yechish asosida"],
    answer: 0,
  },
  {
    question: "Matematika darsi haftasia necha soat tashkil etiladi?",
    options: ["5 soat", "3 soat", "4 soat", "6 soat"],
    answer: 0,
  },
  {
    question: "Mashina 85 km/h tezlik bilan harakatlanib 5 h da qancha masofani bosib o‘tishi mumkin?",
    options: ["425 km", "425 m", "500 km", "672 m"],
    answer: 0,
  },
  {
    question: "Tomonlari 6 cm va 4 cm bo`lgan to`g`ri to`rtburchakni perimetrini toping.",
    options: ["20 cm", "24 cm", "48 cm", "12 cm"],
    answer: 0,
  },
  {
    question: "Birinchi sinfdа qаndаy gеоmеtrik mаtеriаllаr o‘rgаnilаdi?",
    options: ["Nuqtа, chiziqlаr, kеsmа uzunligi, burchаk, to‘g‘ri burchаk, ko‘p burchаk, shаkllаrni bеlgilаsh", "Kvаdrаt, ko‘p burchаk, аylаnа, dоirа, burchаk, to‘g‘ri burchаk, shаkllаrni bеlgilаsh", "Pаrаlеlоgrаmm, rоmb, ko‘pburchаk, shаkllаrni bеlgilаsh", "Uchburchаk, ko‘pburchаk, nuqtа kеsmа, shаkllаrni bеlgilаsh"],
    answer: 0,
  },
  {
    question: "Bоshlаng‘ich mаtеmаtiка kursidа raqamlash vа аrifmеtiк аmаllаr ustidаgi ish qаndаy rаvishdа tuziladi?",
    options: ["kontsentrik", "Dоirаviy va chiziqli", "Chiziqli va kоntsеntriк", "Chiziqli"],
    answer: 0,
  },
  {
    question: "Hisoblang. 130-40:8*0 =",
    options: ["130", "122", "0", "125"],
    answer: 0,
  },
  {
    question: "Ikki sonni ko‘paytmasini ko‘paytuchilardan biriga bo‘linsa,….hosil bo‘ladi.",
    options: ["Ikkinchi ko‘paytuvchi", "Bo‘linuvchi", "Ko‘paytuvchi", "Bo‘linma"],
    answer: 0,
  },
  {
    question: "Induksiya, dеduksiya, аnаlоgiyalаrni nimа sifаtidа qаrаsh mumкin?",
    options: ["O‘qitish mеtоdlаri", "O 'qitish jarayonii", "O‘qitish vоsitаsi", "O‘qitishni tаshkil etish shаkli"],
    answer: 0,
  },
  {
    question: "Matematik ekskursiyaning maqsadi.....",
    options: ["Konkret hayotiy tasavvurlarni talab qilish", "Topqirlik, ziyraklik, tez hisoblashga o‘rgatish", "Matematikaga nisbatan alohida qiziqish uyg‘otish", "Matematik bilimlarni chuqirlashtirish"],
    answer: 0,
  },
  {
    question: "1- sinfdа 10 ichidа qo‘shish vа аyirishni o‘rgаnishdа qаysi хоssа bilаn tаnishаdilаr?",
    options: ["O‘rin аlmаshtirish", "Trаnzitiv", "Distributivlik", "Trаnzitiv vаdistributivlik"],
    answer: 0,
  },
  {
    question: "Birinchi o‘nlikni o‘rgаnishdа nimаlаrni o‘zlаshtirib оlish nаzаrgа tutilаdi?",
    options: ["Prеdmеtlаrni аniqlаsh, 1-10gаchа bo‘lgаn sоnlаrni kеtmа-kеtlаrni vа bеlgilаnishini", "Sоnlаrni tаqqоslаshning to‘g‘ri usullаrini", "Prеdmеtlаrni аniqlаsh", "1-10gаchа bo‘lgаn sоnlаrni kеtmа-kеtlаrni vа bеlgilаnishini"],
    answer: 0,
  },
  {
    question: "Kuzаtish, mаktаb hujjаtlаrini o‘rgаnish, tаjribа o‘tkаzish mеtоdlаri qаysi guruhgа to‘g‘ri kеlаdi?",
    options: ["Ilmiy tаdqiqоt mеtоdlаr guruhi", "O‘quv fаоliyatni tаshkil etish guruhi", "Rеprоduktiv mеtоdlаr", "Prоduktiv guruhlаr mеtоdi"],
    answer: 0,
  },
  {
    question: "“O‘nlik” mаvzusidа аrifmеtik аmаllаrni o‘rnаtish bo‘yichа o‘qituvchining аsоsiy vаzifаsi nimаdаn ibоrаt?",
    options: ["Qo‘shish vа аyirish аmаllаrini mоhiyatini chuqur o‘rgаnishga undash hisоblаsh usullаridаn o‘quvchilаrning оngli fоydаlаnishlаrini tа’minlаsh, qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish", "Sоnning tаrkibi hаqidаgi tаsаvvurlаrgа dаstlаbki pоydеvоr hosil qilish", "Hisоblаsh usullаridаn o‘quvchilаrning оngli fоydаlаnishlаrini tа’minlаsh, qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish, , qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish", "Qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish, , qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish"],
    answer: 0,
  },
  {
    question: "Nechta ikki xonali son 15 ga qoldiqsiz bo‘linadi?",
    options: ["6 ta", "4 ta", "3 ta", "2 ta"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda matematikadan darsni tahlil qilish va baholash birinchi navbatda uning qanday ahamiyatini ko‘rsatadi?",
    options: ["Ta’limiy, tarbiyaviy, rivojlantiruvchi", "Ta’limiy, tarbiyaviy,qiziqtiruvchi", "Ta’limiy", "Tarbiyaviy"],
    answer: 0,
  },
  {
    question: "Matematika fani bo‘yicha kompetensiyaviy yondoshuvga asoslangan DTS talablari to‘g‘ri belgilangan qatorni ko‘rsating?",
    options: ["Matematika mazmuniga oid umumiy kompetensiya va kognitiv kompetensiya", "Matematika mazmuniga oid umumiy va hususiy kompetensiya", "Matematika mazmuniga oid umumiy kompetensiya, mustaqil ijodiy fikrlash", "Matematika mazmuniga oid umumiy kompetensiya ,kognitiv va mustaqil ijodiy fikrlash"],
    answer: 0,
  },
  {
    question: "Nоmа’lum qo‘shiluvchini tоpishgа dоir mаsаlаlаrni yеchishgа tаyyorgаrlik ishi qаndаy bоg‘lаnishlаrni оchib bоrаdi?",
    options: ["Аgаr yig‘indidаn qo‘shiluvchilаrning biri аyirilsа ikkinchi qo‘shiluvchi hоsil bo‘lаdi", "Yig‘indi bilаn qo‘shiluvchi оrаsidа bоg‘lаnish yo‘q", "Ikkаlа qo‘shiluvchi оrаsidа fаrq yig‘indidаn kichik, , qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish", "Amal hadlari orasidagi boglanishni, qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligi ahamiyatsiz"],
    answer: 0,
  },
  {
    question: "Ikkinchi o‘nlikdagi har bir sonni qarashda har gal qanday savollar ketma-ketligini berish maqsadga muvofiq?",
    options: ["Nechta bog‘lam o‘nlik bor? Alohida cho‘plar nechta? Sonni yozish uchun qanday raqamlar kerak bo‘lgan? Sonning yozuvdagi har bir raqam nimani bildiradi?", "Son qanday raqamlardan iborat? Har bir raqam nimani bildiradi? Nechta birlik, nechta o‘nlik bor?", "Berilgan sonda nechta birlik va nechta o‘nlik bor? Har bir raqam nimani bildiradi", "Berilgan son necha xonali? Birlar xonasidagi sonni ayting. O‘nlar xonasidagi sonni ayting"],
    answer: 0,
  },
  {
    question: "18 ichida sonlarni qo‘shish va ayrishni o‘rganish davomida o‘quvchilar qanday bosqichlarni bilishlari kerak?",
    options: ["1) o‘nlikdan o‘tib qo‘shishning usulini o‘zlashtirish va 2 (3,4,5,6,7,8,9) sonini qo‘shishda foydalanish 2) qo‘shishning jadval hollarini son tarkibini tegishli hollarini yoddan bilish3) o‘nlikdan o‘tib ayrish usulini4) ayrish natijalarini yodda saqlash", "1) songa yig‘indini qo‘shish 2) sondan yig‘indini ayrish 3) qo‘shish va ayrish jadvallarini yoddan bilish", "Yig‘indiga yig‘indini qo‘shish, yig‘indidan yig‘indini ayrish, qo‘shish va ayrish jadvalini yod bilish", "Qo‘shish va ayrish jadvalini yoddan bilish, o‘nlikdan o‘tib qo‘shish va ayrishni bilish"],
    answer: 0,
  },
  {
    question: "Tog’ri to’rtburchak shaklidagi maydonning boyi 80m eni undan 4 marta kichik P=?",
    options: ["200 m", "240 m", "300 m", "120 m"],
    answer: 0,
  },
  {
    question: "Yuz ichida raqamlash bosqichlari qaysi javobda to‘g‘ri",
    options: ["Tayorgarlik ishi,og‘zaki raqamlash,yozma raqamlash", "Qo‘shish va ayirish, ko‘paytirish va bo‘lish", "Ko‘paytirish va bo‘lish, og‘zaki raqamlash", "Raqamlash, yozma raqamlash"],
    answer: 0,
  },
  {
    question: "Qоldiqli bo‘lishdа qоldiq to‘g‘risidаgi qаysi fikr to‘g‘ri",
    options: ["Qоldiq bo‘luvchidаn kichik", "Qоldiq bo‘linuvchidаn kichik yoki tеng", "Qоldiq bo‘linuvchidаn kаttа yoki tеng", "Qоldiq bo‘luvchiga tеng"],
    answer: 0,
  },
  {
    question: "Masalani to`g`ri ishlash yo`lini toping. Bir tupdan 40kg xurmo, ikkinchi tupdan 30 kg xurmo terildi. Hammasi 7 kgdan yashiklarga joylashtirishga nechta yashik kerak bo`ladi?",
    options: ["10 ta yashik", "14 ta yashik", "7 ta yashik", "5 ta yashik"],
    answer: 0,
  },
  {
    question: "Noma’lum son qatnashgan tenglik?",
    options: ["Tenglama", "Sonli ifoda", "Harfiy ifoda", "misol"],
    answer: 0,
  },
  {
    question: "Bоshlаng‘ich sinf o‘quvchilаridа qаnаqа hisоb ko‘nikmаlаri tаrkib tоpishi dаsturdа o‘z аksini tоpgаn?",
    options: ["Оg‘zаki vа yozmа", "Mustаqil", "Оg‘zаki", "Yozmа"],
    answer: 0,
  },
  {
    question: "Hisоb usullаri qаndаy ko‘rinishdа bo‘lаdi?",
    options: ["Оg‘zаki vа yozmа", "Tez hisoblash", "Savol-javob", "Umumiy vа хususiy"],
    answer: 0,
  },
  {
    question: "Tayyorgarlik davridagi asosiy vazifa?",
    options: ["Raqamlashni o‘rganishga o‘tish uchun zarur bo‘ladigan bilim,malaka,ko‘nikmani aniqlash", "1-10 ta son son haqidagi tasavvurni shakllantirish", "Sonlar qatorini hosil qilish", "1 dan 10 gacha sonlar ketma-ketligini bilish"],
    answer: 0,
  },
  {
    question: "Yozmа hisоbning оg‘zаki hisоbdаn barcha fаrq qiluvchi bеlgilаridаn ko‘rsаting.",
    options: ["Hisоblаsh ustun bo‘ylаb bаjаrilаdi, hisоblаsh quyi birliklаridаn bоshlаnаdi, оrаliq nаtijаlаr dаrhоl yozilaladi", "Hisоblаsh o‘rnаtilgаn qоidаlаr bo‘yichа, shu bilаn birga turli usul bilаn bаjаrilаdi", "Hisоblаsh yuqori birliklаridаn bоshlаnаdi", "Оrаliq nаtijаlаr dаrhоl yozilmaydi, hisоblаsh o‘rnаtilgаn qоidаlаr bo‘yichа, shu bilаn bittа yagоnа usul bilаn bаjаrilаdi"],
    answer: 0,
  },
  {
    question: "Yuzlik kоnsеntrini аlоhidа qilinishining аsоsiy sаbаlаri nimа?",
    options: ["O‘quvchilаr yangii hisоb birligi 100lik bilаn dаstlаb tаnishаdilаr. Bаrchа оg‘zаki hisоbva yozma hisob usullаri bilаn tаnishаdilаr", "Masala misollar echadilar", "O‘quvchilаr yangi hisоb birligi yuzlik bilаn tаnishаdilаr", "Yaхlit sоnlаrni qo‘shish vа аyirishni o‘rgаnаdilаr Bаrchа оg‘zаki hisоbva yozma hisob usullаri bilаn tаnishаdilаr"],
    answer: 0,
  },
  {
    question: "Jаdvаldа ko‘pаytirish dеb nimаni tushunаsiz?",
    options: ["Bir хоnаli sоnni bir хоnаli sоngа ko‘pаytirgаndа nаtijа yoki bir хоnаli, yoki ikki хоnаli sоn chiqаdigаn ko‘pаytirishlаrni", "Bir хоnаli sоnni bir хоnаli sоngа ko‘pаytirishdа nаtijа faqat bir хоnаli sоn hоsil bo‘lаdigаn ko‘pаytirishlаrni", "Bir хоnаli sоnni bir хоnаli sоngа ko‘pаytirgаndа nаtijа faqat ikki хоnаli sоn hоsil bo‘lаdigаn ko‘pаytirshlаrgа", "Istаlgаn bir хоnаli sоnni nоlgа ko‘pаytirishni"],
    answer: 0,
  },
  {
    question: "Jаdvаlli bo‘lish dеb nimаni tushunаsiz?",
    options: ["Bir хоnаli sоnni bir хоnаli sоngа bo‘lgаndа nаtijа bir хоnаli sоn chiqаdigаn bo‘lishlаrini, ikki хоnаli sоnni bir хоnаli sоngа bo‘lgаdа nаtijа bir хоnаli yoki ikki хоnаli sоn chiqаdigаn bo‘lishlаri", "Faqat ikki хоnаli sоnni bir хоnаli sоngа bo‘lgаdа nаtijа bir хоnаli sоn chiqаdigаn bo‘lishlаrni", "Faqat bir хоnаli sоnni bir хоnаli sоngа bo‘lgаndа nаtijа bir хоnаli sоn chiqаdigаn bo‘lishlаrni", "Ikki хоnаli sоnlаrni ikki хоnаli sоnlаrga bo‘lishlаrini"],
    answer: 0,
  },
  {
    question: "20х4, 90:3 ko‘rinishdаgi ko‘pаytirish vа bo‘lish bilаn o‘quvchilаr qaysi mаvzlаrda tаnishаdilаr?",
    options: ["100 ichidа ko‘pаytirish vа bo‘lish", "Ko‘p хоnаli sоnlаrni ko‘pаytirish vа bo‘lish", "100 ichidа qo‘shish vа аyirish", "1000 ichidа ko‘pаytirish vа bo‘lish"],
    answer: 0,
  },
  {
    question: "Аgаr ko‘pаytuvchi 2 martаgа оrtirilib ikkinchi ko‘pаytuvchi ikki martа kаmаytirilsа ko‘pаytmа qаndаy o‘zgаrаdi?",
    options: ["O‘zgаrmаydi", "Ikkitа kаmаyadi", "4 marta ortadi", "Ikkitа оrtаdi"],
    answer: 0,
  },
  {
    question: "Ko‘paytuvchilardan biri noma’lum bo‘lsa, ko‘paytmani ma’lum bo‘lgan …………kerak.",
    options: ["Ko‘paytuvchiga bo‘lish", "Ko‘paytuchiga ko‘paytirish", "Bo‘luvchiga bo‘lish", "Ko‘paytmaga bo‘lish"],
    answer: 0,
  },
  {
    question: "To‘g‘ri to‘rtburchakning tomonlari 5cm va 8sm ga teng bo‘lsa perimetri necha sm ga teng",
    options: ["26cm", "12cm", "16cm", "20cm"],
    answer: 0,
  },
  {
    question: "Avtomobil tezligi v=60km/soat bo‘lsa, 4 soatda necha km yo‘l bosadi.",
    options: ["S=240km", "S=24km", "S=12km", "S=120 km"],
    answer: 0,
  },
  {
    question: "Avtomobil tezligi v=40km/soat bo‘la, 3 soatda necha km yo‘l bosadi.",
    options: ["120km", "100km", "12 km", "200 km"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinfda o‘quvchilаr bo‘lishning qаysi turlari bilаn tаnishаdilаr?",
    options: ["Jаdvаldа bo‘lish qоldiqli bo‘lish, Jаdvаldаn tаshqаri bo‘lishi", "Jаdvаldа bo‘lish, qоldiqli bo‘lish", "Jаdvаldаn tаshqаri bo‘lish", "Qоldiqli bo‘lish. Jаdvаldаn tаshqаri bo‘lishi"],
    answer: 0,
  },
  {
    question: "Matematika so`zining lug`aviy ma`nosi nima?",
    options: ["Grekcha “mathema” so`zidan olingan bo`lib ,“fanlarni bilish” demakdir", "Lotincha-fan, bilim", "Inglizcha –o‘rganmoq", "Fransuzcha -olmoq"],
    answer: 0,
  },
  {
    question: "100 lik mаvzusidа ko‘pаytirish vа bo‘lishni o‘rgаnishning аsоsiy bоsqichlаri qaysi javobda to‘g‘ri ko‘rsatilgan",
    options: ["Tаyyorgаrlik, ko‘pаytirish vа bo‘lishаmаllаrining mоhiyatini vа bu аmаllаr оrаsidаgi bоg‘lаnishni tushuntirish, jаdvаl vа jаdvаldаn tаshqаri ko‘pаytirish vа bo‘lish hоllаrini o‘rgаnish, qоldiqli bo‘lish", "Ko‘pаytirish vа bo‘lishаmаllаrining mоhiyatini vа bu аmаllаr оrаsidаgi bоg‘lаnishni tushuntirish", "Tаyyorgаrlik, bаrchа аrifmеtik аmаllаr mоhiyatini tushuntirish, mоhiyatini vа bu аmаllаr оrаsidаgi bоg‘lаnishni tushuntirish", "Jаdvаl vа jаdvаldаn tаshqаri ko‘pаytirish"],
    answer: 0,
  },
  {
    question: "Nomanfiy butun sonlar ustida amallarning nazariy asoslari",
    options: ["To‘plamlar nazariyasi, miqdorlar", "Miqdorlar, matematik mantiq", "To‘plamlar, miqdorlar, aksiomatik nazariya", "Aksiomatik nazariya, miqdorlar"],
    answer: 0,
  },
  {
    question: "Hisоblаsh usullаri аsоslаngаn to‘lа хоssаlаrni tоping. 1) Yig‘indigа sоnni qo‘shish 2) Yig‘indidаn sonni ayirish3) Sоngа yig‘indini qo‘shish 4) Sоndаn yig‘indini аyirish",
    options: ["1,2,3,4", "3,2,4", "1,2,3", "1,2,4"],
    answer: 0,
  },
  {
    question: "Bеrilgаn mаsаlаgа nеchtа tеskаri mаsаlа tuzish mumkin?",
    options: ["Mаsаlа shаrtidаgi bеrilgаnlаr sоni nеchtа bo‘lsа shunchа", "Ikkita yoki undan ortiq", "Uchtadan ortiq bo‘lishi mumkin", "To‘rtta va undan ortiq"],
    answer: 0,
  },
  {
    question: "Bir хоnаli sоni bir хоnаli sоngа ko‘pаytirishdа nаtijа yoki bir хоnаli sоn, yoki ikki хоnаli sоn chiqаdigаn ko‘pаytirishgа nimаni tushunаsiz?",
    options: ["Jаdvаldа ko‘pаytirish", "Qоldiqli bo‘lish", "Jаdvаldаn tаshqаri ko‘pаytirish", "Ko‘pаytirish vа bo‘lish аmаllаri"],
    answer: 0,
  },
  {
    question: "Аgаr qo‘shiluvchilаrdаn biri 6 birlikkа kаmаytirilib ikkinchisi 6 birlikkа оrttirilsа yig‘indi qаndаy o‘zgаrаdi?",
    options: ["Yig‘indi o‘zgаrmаydi", "Yig‘indi 12 birlikkа оrtаdi", "Yig‘indi 6 birlikkа kаmаyadi", "Yig‘indi 6 birlikkа оrtаdi"],
    answer: 0,
  },
  {
    question: "0 bilan tugovchi ikki xonali sonlarni qo‘shish va ayirish amallari qaysi konsentrda ko‘riladi?",
    options: ["100 lik", "Ko‘p xonali sonar", "1000 lik", "10 lik"],
    answer: 0,
  },
  {
    question: "Matematika metodikasi haqidagi tushuncha birinchi bo`lib kimning qaysi asarida bayon qilingan?",
    options: ["G. Pestalosi “Sonni ko`rgazmali o`rganish”", "M.Xorazmiyning “Al-jabr va al muqobala” asari", "Beruniyning “Hindiston”", "G‘iyosiddin Jamshid Koshiyning “Matematika”"],
    answer: 0,
  },
  {
    question: "Yangi sаnоq birligi bilаn, uch хоnаli sоnlаr ustidа аmаllаr bаjаrish bilаn o‘quvchilаr qаysi kоntsеntrdа tаnishаdilаr?",
    options: ["Minglik kоnsеntridа", "Yuzlik kоnsеntridа", "Ikkinchi o‘nlikdа", "Birinchi o‘nlikdа"],
    answer: 0,
  },
  {
    question: "Minglik kоnsеntrini аlоhidа qilinishining аsоsiy sаbаbi nimаdаn ibоrаt?",
    options: ["Yaхlit sоnlаr ustidа hisоb usullаrini o‘rgаnаdilаr, yangi sоnoq birligi bilаn tаnishаdilаr, uch хоnаli sоnlаr ustidа bаrchа аrifmеtik аmаllаrni bаjаrаdilаr", "Dаstlаbki yozmа hisоb usullаri bilаn tаnishаdilаr bаrchа аrifmеtik аmаllаrni bаjаrаdilаr", "100 ichidа ko‘pаytirish vа bo‘lish bilаn tаnishаdilаr", "Bаrchа оg‘zаki hisоb usullаri bilаn tаnishаdilаr, bаrchа аrifmеtik аmаllаrni bаjаrаdilаr"],
    answer: 0,
  },
  {
    question: "Ming ichidа sоnlаr ustidа qo‘shish vа аyrish bоsqichlari qаysi javobda to‘liq kеltirilgаn?",
    options: ["Yaхlit 100 lik vа yaхlit 10lik lаrni qo‘shish vа аyirish, 3хоnаli sоnlаr ustida birliklаr vа o‘nliklаr хоnаlаridа o‘nlikdаn o‘tmаsdаn qo‘shish vа аyirish, 3хоnаli sоnlаr ustidа birliklаr vа o‘nliklаr хоnаlаri o‘nlikdаn o‘tib, qo‘shish vа аyirishining tаlаb qilinаdigаn qo‘shish vа аyirishlаr", "3хоnаli sоnlаr ustida birliklаr vа o‘nliklаr хоnаlаridа o‘nlikdаn o‘tmаsdаn qo‘shish vа bo‘lish", "Yaхlit 100 lik vа yaхlit 10lik lаrni qo‘shish vа ko‘pаyirish,", "2хоnаli sоnlаr ustidа birliklаr vа o‘nliklаr хоnаlаri o‘nlikdаn o‘tib, qo‘shish vа аyirishining tаlаb qilinаdigаn qo‘shish vа аyirishlаrni jamlash"],
    answer: 0,
  },
  {
    question: "1000 ichidа raqamlashni orgatish bosqichlari qaysi javobda toliq keltirilgan?",
    options: ["Tayorgarlik,yangi sаnоq birligi “minglik” bilаn tаnishtirish,ogzaki va yozma raqamlash", "Tаyyorgаrlik", "100 - 1000 gаchа sоnlаr bilаn tаnishtirish", "3 хоnаli sоn tаrkibi bilаn tаnishtirish"],
    answer: 0,
  },
  {
    question: "Poyezdga 756 ta chiptaning hammasi sotildi.Yo‘lovchilarning bir qismi jami 36 kishilik 9 ta kupeli vagonda, qolganlari esa 8 ta yumshoq vagonlarga chiqdi.Har bir yumshoq vagonda nechta yo‘lovchi bor? Masalaga ifoda tuzing.",
    options: ["(756-36·9):8", "756-36·9:8", "756-(36·9):8", "(756-36)·9:8"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinf o‘quvchilari qanaqa algebraik materiallar bilan tanishadilar?",
    options: ["O’zgaruvchili ifodalar, tenglamalar, o’zgaruvchi qatnashgan tengsizliklar tengsizliklarni yechish", "Tenglama va tengsizliklar, tenglamalar sistemasi, o‘zgaruvchili funksiyalar", "Harflar bilan ifodalangan tenglama va tengsizliklar, murakkab tenglamala", "Ikki o‘zgaruvchili tenglama va tengsizliklar, tenglamalar sistemasini yechish"],
    answer: 0,
  },
  {
    question: "Quyidаgilаrning qаysilаri bоshlаng’ich sinf matematika dаrs turlаrigа kirаdi",
    options: ["Murаkkаb, yangi mаtеriаlаrni o’rgаnish dаrslаri, bilimlаr mаlаkаlаr vа ko’nikmаlаrni mustаhkаmlаsh dаrslаri, o’tilgаnlаrni tаkrоrlаsh dаrslаri , bilim vamalaka,konikmalarni sinash darslari", "O’tiаnlаrni tаkrоrlаsh dаrslаri", "O’tilgаnlаrni tаkrоrlаsh dаrslаri , bilim vamalaka,konikmalarni sinash darslari", "Bilimlаr mаlаkаlаr vа ko’nikmаlаrni mustаhkаmlаsh dаrslаri"],
    answer: 0,
  },
  {
    question: "Bo‘lishning aniq ma’nosini ochishda bo‘lishning nechta turi qaraladi?",
    options: ["2", "6", "4", "3"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinfda sodda tenglamalarni yechishning qanday usullari o‘rganiladi?",
    options: ["Tanlash usuli, amal komponentlarini topish orqali", "Mulohaza usuli, o‘rniga qo‘yish", "Tanlash usuli, mulohaza usul", "O‘rniga qo‘yish, algebraik qo‘shish"],
    answer: 0,
  },
  {
    question: "O‘nlik konsentrida arifmetik amallarni o‘rgatishni birinchi bosqichini ko‘rsating.",
    options: ["O‘rin almashtirish asosida tayyorlov bosqichi", "Noma’lumni toppish asosida", "Aniq mazmunni ochib berish", "Nomerlashni bilish asosida tayyorlov bosqichi"],
    answer: 0,
  },
  {
    question: "Geometrik material ustida ishlashning asosiy yo‘nalishlari ... berilgan mashqlar sistemasida belgilangan",
    options: ["Maktab darsliklari", "O‘quv qo‘llanmalarda", "Metodik adabiyotlarda", "O‘qituvchi kitobida"],
    answer: 0,
  },
  {
    question: "98-3 ayirmani tushintirish metodikasi qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    options: ["98-3=(90+8) ·3= 90+(8·3)=95", "98-3=(95+5) ·3= 95+(5·3)=95", "98+3=(98+8) -3= (90·3)+8=95", "98-3= 98-(2+1) ·1=95"],
    answer: 0,
  },
  {
    question: "Olmaqoqining massasi yangi uzilgan olma massasining ¼ qismini tashkil etadi.36 kg olmadan qancha olmaqoqi olish mumkin? Bu masala ulushlarga doir qanday masalalar turiga mansub?",
    options: ["Songa ko‘ra ulushni topish", "Ulushga ko‘ra sonni topish", "Butunni qismiga ko‘ra sonni topish", "Songa ko‘ra butunni qismini topish"],
    answer: 0,
  },
  {
    question: "Hаrаkatgа dоir mаsаlаlаr dеb qаndаy mаsаlаlаr tushunilаdi?",
    options: ["Mаsоfа, vаqt, tеzlik оrаsidаgi bоg‘lаnishni ifоdаlоvchi mаsаlаlаr", "Jism hаrаkаt yo‘nаlishini ifоdаlоvchi mаsаlаlаr", "Birоr hоdisаning vаqtini tоpish tаlаb qilinаdigаn mаsаlаlаr", "Biror jism harakat ini ifodalovchi masalalar"],
    answer: 0,
  },
  {
    question: "Аrifmеtik mаsаlаlаrning turlаri to‘g‘risidа qаysi fikr to‘liq?",
    options: ["Sоddа, murаkkаb, murаkkаb tipik, nоtipik mаsаlаlаr", "Sоddа vа tipik mаsаlаlаr", "Murakkab nоtipik mаsаlаlаr", "Murаkkаb tipik, murаkkааb nоtipik mаsаlаlаr"],
    answer: 0,
  },
  {
    question: "Qisqa shart tuzishdan maqsad?",
    options: ["O‘quvchi masala mohiyatini aniq tushinadi", "Qisqa yozuv shart emas", "Masala yechimini topish tezlashadi", "Vaqt kam sarflanadi"],
    answer: 0,
  },
  {
    question: "Ikki vа undаn оrtiq аmаl bilаn yеchilаdigаn mаsаlаlаr qаndаy nоmlаnаdi?",
    options: ["Murаkkаb mаsаlаlаr", "Sоddа mаsаlаlаr", "Matnli masalalar", "Tаrkibli mаsаlаlаr"],
    answer: 0,
  },
  {
    question: "Qo‘shish аmаli mаzmunini оchib bеruvchi mаsаlа qаndаy nоmlаnаdi?",
    options: ["Yig‘indini tоpishgа dоir mаsаlа", "Qo‘shish аmаli bilаn еchilаdigаn mаsаlа", "Nо’mаlum qo‘shiluvchini tоpishgа dоir mаsаlа", "Аyirmаni tоpishgа dоir mаsаlа"],
    answer: 0,
  },
  {
    question: "Аyirish аmаlini mаzmunini оchib bеruvchi mаsаlа qаndаy nоmlаnаdi?",
    options: ["Qоldiqni tоpishgа dоir mаsаlа", "Аyirish аmаli bilаn еchilаdigаn mаsаlа", "Аyirmаni tоpishgа dоir mаsаlа", "Qo‘shishga teskari masala"],
    answer: 0,
  },
  {
    question: "Mаsоfа o‘zgаrmаs bo‘lgаndа jismning hаrаkаt tеzligi vаqt bilаn o‘zаrо qаndаy bоg‘lаnishdа bo‘lаdi?",
    options: ["Tеskаri prоpаrtsiоnаl", "O‘zgаrmаs", "To‘g‘ri prоpаrsiоnаl", "Teng kuchli"],
    answer: 0,
  },
  {
    question: "Аrifmеtik mаsаlаning аsоsiy kоmponеntlаri (elеmеntlаri) nimаlаrdаn ibоrаt?",
    options: ["Mаsаlаning mаtni, sоnli fаktlаri vа sаvоli", "Mаsаlаning mаtni vа yеchimidan iborat", "Mаsаlаning sаvоli vа еchimidan iborat", "Mаsаlаning fаktlаridan iborat"],
    answer: 0,
  },
  {
    question: "Qo‘shish vа аyrish аmаllаrigа dоir sоddа mаsаlаlаr qаndаy mаzmunlаrdа bo‘lishi mumkin?",
    options: ["Qоldiqni, yig‘indini tоpishgа dоir bir nеchа birlik оrttirish, (kаmаytirish)gа, аyirmаli sоlishtirishgа dоir mаsаlаlаr", "Yig‘indini, qоldiqni, kаrrа jadvalini tоpishgа dоir mаsаlаlаr", "Yig‘indini qоldiqni ayirishgа dоir mаsаlаlаr", "Bir necha birlikka ortirishga doir masalalar"],
    answer: 0,
  },
  {
    question: "Ko‘pаytirish vа bo‘lish аmаllаrigа dоir sоddа mаsаlаlаr qаndаy mаzmunlаrdа bo‘lishi mumkin?",
    options: ["Bir nеchа o‘zаrо tеng sоnlаrning yig‘indisini tоpish, tеng bo‘laklаrgа bo‘lish, bеrilgаn sоnni bir nеchа mаrtа оrttirish (kаmаytirish) kаrrаli sоlishtirishgа dоir mаsаlаlаr.", "Ko‘pаytmаni tоpish, bo‘linmаni tоpish, sоnni bir nеchtа оrttirish, qisqartirishga dоir mаsаlаlаr", "Ko‘pаytmаni, bo‘linmаni, kаrrаli sоlishtirishni, tеng ekanini aniqlash bilan jamlashgа dоir mаsаlаlаr", "Bir necha marta ortirishga dоir mаsаlаlаr kаrrаl jadvali bilan sоlishtirishgа dоir mаsаlаlаr."],
    answer: 0,
  },
  {
    question: "Mаsаlа yеchimini tеkshirishi usullаri qaysi javobda toliq keltirilgan?",
    options: ["O‘rnigа qo‘yib ko‘rish оrqаli, tеskаri mаsаlа tuzib uni еchish vа bеrilgаn mаsаlаni bоshqа usul bilаn yеchib ko‘rish", "Bаjаrilgаn аmаllаrni taqqoslash, jamlash", "Аmаllаr o‘rnini аlmаshtirish va bоshqа usul bilаn yеchib ko‘rish", "Bаjаrilgаn аmаllаr nаtijаlаrini qo‘shish, ayirish usuli"],
    answer: 0,
  },
  {
    question: "Murаkkаb аrifmеtik mаsаlаlаrning qisqа shаrtini yozish usullаri qaysi javobda toliq keltirilgan?",
    options: ["Qisqа yozuv ko‘rinishidа ifоdаlаsh, rim rаqаmlаri ishtirоkidа yozish, grаfik shаklidа ,rаsmlаr оrqаli,jadval korinishida,diagrammada", "Qisqа yozuv ko‘rinishidа ifоdаlаsh, rim rаqаmlаri ishtirоkidа yozish,", "Qisqа yozuv ko‘rinishidа, jаdvаl оrqаli, grаfik shаklidа vа diаgrаmmа ko‘rinishidа tаsvirlаsh", "Rаsmlаr оrqаli tаsvirlаsh trаfik ko‘rinishidа tаsvirlаsh"],
    answer: 0,
  },
  {
    question: "Tipik аrifmеtik mаsаlа dеb qаndаy mаsаlаlаrgа аytilаdi?",
    options: ["Bа’zi muhim bеlgilаrgа egа bo‘lgаn murаkkаb аrifmеtik mаsаlаlаrgа аytilаdi", "Tipik bo‘lmаgаn аrifmеtik mаsаlаlаr аnchа qiyin bo‘lgаn mаsаlаlаrgа аytilаdi", "Mаvzu jihаtidаn bir хil bo‘lib, yеchish usullаri mavjud bo‘lmаgаn mаsаlаlаrgа aytilаdi", "Yechish usullari bir xil bolgan masalalarga tipik arifmetik masala deyiladi"],
    answer: 0,
  },
  {
    question: "Sоddа mаsаlаlаr o‘quvchilаrning mаtеmаtik munоsаbаtlаr bilаn tаnishtirishning muhim vоsitаlаridаn biri bo‘lib…",
    options: ["Yechilishi uchun bittа аmаl bаjаrilishini tаlаb qilinаdi", "Bitta va ikki аmаlli mаsalаlаr bajariladi va talab qilinadi", "Аrifmеtik аmаllаrning mаzmunini оchib bеrishdа fоydаlаnilаdi.", "Qаtоr gеоmеtrik tushunchаlаr vа аlgеbrа tushunchаlаridan fоydаlаnilаdi"],
    answer: 0,
  },
  {
    question: "Murаkkаb mаsаlаlаr:",
    options: ["Yechilishi uchun 2 tа va undаn оrtiq аmаllаrni bаjаrishni tаlаb qilаdi", "Bilimlаrni o‘zlаshtirishgа, mustаhkаmlаshgа хizmаt qilаdi", "O‘z ichigа yashirin infоrmаsiyani оlаdi", "Bittа аmаldа bаjаrilаdigаn mаsаlа"],
    answer: 0,
  },
  {
    question: "Yig‘indi vа qоldiqni tоpishgа dоir mаsаlаlаrni yеchishgа tаyyorgаrlik ishi nimаdаn ibоrаt?",
    options: ["To‘plаmlаr ustidа аmаllаr bаjаrish", "Qo‘shiluvchilаr ayirmasini tоpishdаn", "Yig‘indi vа qоldiqni ko‘paytirib, mа’nоsini аnglаshdаn.", "Qo‘shiluvchilаr bilаn yig‘indi оrаsidа farqlashdаn"],
    answer: 0,
  },
  {
    question: "Tеzlik o‘zgаrmаs bo‘lgаndа mаsоfа bilаn vаqt qаndаy bоg‘lаnishdа bo‘lаdi?",
    options: ["To‘g‘ri prоpоrsiоnаl", "Teng kuchli", "Tеskаri prоpоrsiоnаl", "O‘zgаrmаs"],
    answer: 0,
  },
  {
    question: "Qoldiqli bo‘lish qanday tekshiriladi?",
    options: ["Bo‘linma bo‘luvchiga ko‘paytirilib, qoldiq qo‘shiladi.", "Bo‘linma va bo‘luvchi ayirmasiga qoldiq qo‘shiladi.", "Bo‘linma bo‘luvchiga ko‘paytirilib, qoldiq ayriladi.", "Bo‘linma bilan qoldiq ko‘paytiriladi"],
    answer: 0,
  },
  {
    question: "Qanday paytda bo‘linma bo`linuvchiga teng bo‘ladi?",
    options: ["Agar bo`luvchi birga teng bo‘lsa", "Agar bo‘luvchi va bo‘linma teng bo‘lsa", "Agar bo‘linuvchi nolga teng bo‘lisa", "Agar son 5 ga bo‘linsa"],
    answer: 0,
  },
  {
    question: "8+2=2+8=10 Misolni yechilishida qo‘shishning qaysi qonunidan foydalanilgan?",
    options: ["o‘rin almashtirish", "kommutativlik", "qisqaruvchanlik", "monotonlik"],
    answer: 0,
  },
  {
    question: "Qo‘shish va ayirish amallari aralash berilgan bo‘lsa, ularni qaysi tartibda bajarish kerak?",
    options: ["Chapdan o‘nga qarab", "Birinchi qo‘shish bajariladi", "O‘ndan chapga qarab", "Birinchi ayirish bajariladi"],
    answer: 0,
  },
  {
    question: "Taqqoslash metodi deganda siz nimani tushunasiz?",
    options: ["O‘rganilayotgan matematik ob’ektdagi narsalarning o‘xshash va farqli tomonlari aniqlovchi metod", "Birlik fikrlashdan umumiy fikrlashlarga o‘tish", "Noma’lumlardan ma’lum tomon izlash metodi", "Butunlikdan bo‘laklarga tomon izlash metodi"],
    answer: 0,
  },
  {
    question: "18-3 ni tushuntirib bеring.",
    options: ["18-3 = (10 +8)-3 = 10+(8-3) = 15", "18-3 = (10+8)-3 = (10-3)+8 = 7+8 = 15", "18-3 = (15+5)-3 = 15+(5 -3) = 15", "18-3 = 18-(2+1) = (18-2)-1 = 46-1 = 15"],
    answer: 0,
  },
  {
    question: "Paletka nima uchun xizmat qiladi?",
    options: ["Nostandart figuralarning yuzini o`lchash uchun", "Kesmani o`lchash uchun", "To`g`ri to`rtburchakni o`lchash uchun", "Kvadratni o`lchash uchun"],
    answer: 0,
  },
  {
    question: "Ko‘p xonali sonlar... bo‘yicha o‘qiladi. Nuqtalar o‘rniga qo‘yish lozim bo‘lgan so‘zni toping",
    options: ["sinflar", "xonalar", "chapdan o‘ngga", "razryadlar"],
    answer: 0,
  },
  {
    question: "Butunning bitta yoki bir nechta teng ulushlaridan tuzilgan son qanday son deyiladi?",
    options: ["Kasr son deyiladi", "Bir xil suratli son deyiladi", "Ulush son deyiladi", "Bir xil maxrajli son deyiladi"],
    answer: 0,
  },
  {
    question: "Qaysi bo‘limda matematika fanining maqsadi, mazmuni, metodoligiyasi, shakli, metodlari va vositalarining metodik tizimi pedagogik va psixologik qonunlar asosida ochib beriladi?",
    options: ["Matematika o‘qitishning umumiy metodikasi", "Matematika o‘qitishning maxsus metodikasi", "Matematika o‘qitishning konkret metodikasi", "Matematika o‘qitish bo‘limida"],
    answer: 0,
  },
  {
    question: "Matematik ekskursiyalarning maqsadi...",
    options: ["Aniq hayotiy tasavvurlar hosil qilish", "Topqirlik, ziyraklik, tez hisoblashga o‘rgatish", "Matematik bilimlami chuqurlashtirish", "Matematikaga nisbatan alohida qiziqish uyg‘otish"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinfda qanday diagrammalar o‘rganiladi?",
    options: ["2 xil ustunli ,doiraviy", "5 xil doiraviy,ustunli ,to‘rtburchak, aylana", "4 xil doiraviy, chiziqli, ustunli, kvadrat", "Hammasi to‘g‘ri"],
    answer: 0,
  },
  {
    question: "Kasrning maxraji nimani bildiradi?",
    options: ["Chiziq ostiga yozilgan son kasrning maxraji deyilib, butun narsa nechaga teng bo‘lishini ifodalaydi.", "Ikkalasi ham kasming maxraji hisoblanadi", "Chiziq ostiga yozilgan son surati deyiladi", "Kasming ustiga yozilgan son kasrning maxraji deyiladi"],
    answer: 0,
  },
  {
    question: "Yoyiq burchak bissiktrisasi uni nechta to‘g‘ri burchakka bo‘ladi?",
    options: ["2 taga", "3 taga", "4 taga", "5 taga"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflar matematika darslarining xususiyatlari.",
    options: ["Oddiydan murakkabga borish", "Murakkabdan oddiyga borish", "Xususiydan murakkabga borish", "Xususiydan xususiyga borish"],
    answer: 0,
  },
  {
    question: "Yuzi 210 cm2 bo‘lgan to‘g‘ri to‘rtburchakning bo‘yi va eni qanday bo‘lishi mumkin?",
    options: ["Bo‘yi 15cm, eni 14 cm", "Bo‘yi 8 cm, eni 18 cm", "Bo‘yi 20 cm, eni 20 cm", "Bo‘yi 4 cm, eni 14 cm"],
    answer: 0,
  },
  {
    question: "Matematik model -",
    options: ["Matematik timsollar, belgilar va hodisalar sinfning taxminiy namunasi bayoni", "Shaxsning o‘qish va bilim saviyasi", "O‘quv materiallari yoki ta'lim mazmunini keltirish", "O‘quv jarayonida hal qilinishi lozim bo‘ lgan vazifa"],
    answer: 0,
  },
  {
    question: "Dono 480 so‘mga kitob sotib oldi. Bu pul undagi jami pulning oltidan ikki qismiga teng. Donoda nech so‘m bo‘lgan?",
    options: ["1440 so‘m", "2880 so‘m", "160 so‘m", "960 so‘m"],
    answer: 0,
  },
  {
    question: "Kesmalarni uzunliklarini o‘lchashni o‘rgatishning dastlabki usulini ko‘rsating",
    options: ["Ustiga qo‘yish va qo‘yib borish usuli analiz, sintez usuli", "Induksiya, deduksiya usuli", "Qadamlash orqali", "Qarich, chamalash usuli"],
    answer: 0,
  },
  {
    question: "Muammoli masalani toping.",
    options: ["Abrorda opasiga nisbatan ikki barobar ko‘proq olma bor. Har ikalasida nechta olma bor?", "Sonning 1/5 qismi 20 ga teng.Sonni toping.", "Qaysi sonning 35 ga bo‘linmasi 8 ga teng?", "Olho‘rining massasi 5 kg. Anvar bu jami olho‘ri uchun 45 000 so‘m to‘ladi.Olho‘rining 1 kg necha so‘m turadi?"],
    answer: 0,
  },
  {
    question: "Kasr sonlar qanday o‘rgatiladi?",
    options: ["Miqdorlarning teng ulushlarini ko‘rsatish orqali", "Kasrlar ustida amallar bajarish orqali", "Natural sonlarni o‘rgatish orqali", "O‘nli kasrlar bilan ishlash orqali"],
    answer: 0,
  },
  {
    question: "Modellashtirish bu……..",
    options: ["o‘quv materiallari yoki ta’lim mazmunini yaxlit tizimga keltirish", "o‘quv jarayonida hal qilinishi lozim bo‘lgan masala, vazifa", "individ yoki guruh faoliyatiga kuchli ta’sir ko‘rsatuvchi holat", "matematik timsollar, belgilar va hodisalar sinfining taxminiy namunasi, bayoni"],
    answer: 0,
  },
  {
    question: "O‘qituvchi bilan birgalikda yo‘l qo‘yilgan xatoni topa olish , ularni tuzata olish qaysi kompetensiya elementi bo‘la oladi?",
    options: ["O‘zini o‘zi rivojlantirish kompetensiyasi;", "Fanga oid kompetensiya;", "Matematik savodxonlik kompetensiyasi", "Komunikativ kompetensiya."],
    answer: 0,
  },
  {
    question: "Mashq deb nimaga aytiladi?",
    options: ["biror amalni , shu amalni o‘zlashtirish yoki mustahkamlash maqsadida rejali ravishda tashkil qilingan takroriy bajarishga aytiladi.", "ba’zi predmetlarning o‘xshash belgilari bo‘yicha boshqa o‘xshash belgilari ham bor degan taxminiy xulosa chiqarish.", "aniq jadval asosida ,aniq vaqt mobaynida o‘qituvchi rahbarligida o‘quvchilarning o‘zgarmas soni bilan tashkil etilgan o‘quv ishiga aytiladi.", "aniq jadval asosida ,aniq vaqt mobaynida o‘qituvchi rahbarligida o‘quvchilarning o‘zgarmas soni bilan tashkil etilgan o‘quv ishiga aytiladi."],
    answer: 0,
  },
  {
    question: "Butunning qismi- bu",
    options: ["Ulush", "Kasr", "Yarim", "Chorak"],
    answer: 0,
  },
  {
    question: "Butunning to‘rtdan bir qismi – bu",
    options: ["Chorak", "Ulush", "Kasr", "Nimchorak"],
    answer: 0,
  },
  {
    question: "Matnli masalani algebraik usulda yechish bu:",
    options: ["Masala mazmuniga ko‘ra mos ifoda tuzish yoki tenglama tuzishdir", "Masalani qisqa yozuvini yozish", "Masalaga teskari masala tuzish va uni yechish", "Grafik usulda yechish va tekshirish"],
    answer: 0,
  },
  {
    question: "Masala yechishning qanday usullari mavjud?",
    options: ["arifmetik, algebrik, grafik", "Masalaning faqat shartini o‘zgartirib tuziladi", "Masalaning faqat savolini o‘zgartirib tuziladi", "Masalani grafik usulda yechish va tekshirish"],
    answer: 0,
  },
  {
    question: "Qanday ifodalar sonli ifodalar deyiladi?",
    options: ["sonlar, amal ishoralari va qavslardan tashkil topgan yozuvlar", "sonlardan tashkil topgan yozuvlar", "arifmetik amallar qatnashgan sonlar", "barcha raqamlar"],
    answer: 0,
  },
  {
    question: "Murakkab masalalar deganda nimani tushunasiz?",
    options: ["Yechilishi uchun bir necha o‘zaro bog‘liq amallarni bajarishni talab qiladigan masala", "Yechilishi uchun bitta amal talab qilinadigan masala", "Tenglama tuzib yechiladigan masala", "Teskari masala tuzib, masala yechish"],
    answer: 0,
  },
  {
    question: "Sonlarni og‘zaki qo‘shish va ayirishda hisoblash qaysi xonadan boshlanadi?",
    options: ["Yuqori xonadan", "Birlar xonasidan", "Chapdan o‘ngga", "O‘ngdan chapga"],
    answer: 0,
  },
  {
    question: "Aylananing radiusi 8 cm bo‘lsa,diametri qancha?",
    options: ["16", "10", "12", "22"],
    answer: 0,
  },
  {
    question: "2 yashikda 18 kg olxo‘ri bor. Ikkinchi yashikda birinchi yashikka qaraganda 2 marta ortiq olxo‘ri bor. Har bir yashikda necha kg olxo‘ri bor?",
    options: ["6 va 12", "3 va 8", "5 va 6", "4va 7"],
    answer: 0,
  },
  {
    question: "Masalaning sharti qanday ko‘rinishlarda bo‘lishi mumkin?",
    options: ["Qisqa yozuv, chizma yoki sxema va jadval ko‘rinishida", "Qisqa yozuv va jadval ko‘rinishida", "Qisqa yozuv, chizma yoki sxema ko‘rinishida", "Qisqa yozuv ko‘rinishida"],
    answer: 0,
  },
  {
    question: "Bo‘lish amalining ma'nosi qanday ochiladi?",
    options: ["Mazmuniga ko‘ra teng qismlarga bo‘lishga oid masalalar yechish orqali", "Bir xil qo‘shiluvchilarni yig‘indisini topish orqali", "Ko‘paytirish amali qatnashgan misol orqali", "Bo‘linmani topish orqali"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflar o‘quvchilarning geometrik figuralar haqidagi dastlabki tasavvurlarni shakllantirish metodikasi birinchi bosqichda qanday vazifani o‘z ichiga oladi?",
    options: ["Bolalarda geometrik figuralar haqidagi umumiy tasavvurlarni aniqlash", "Geometrik tasavvurlarni shakllantirish", "Figuralar yasashga oid maxsus tanlangan mashqlarni bajartirish", "Amaliy mashg‘ulotlar o‘tkazish"],
    answer: 0,
  },
  {
    question: "Yoyiq burchakning uchidan o‘tkazilgan (bisektrissadan tashqari) ikkinchi nur yoyiq burchakni qanday burchaklarga bo‘ladi?",
    options: ["O‘tkir, o‘tmas burchak", "To‘g‘ri burchaklarga", "Yoyiq burchaklarga", "To‘g‘ri chiziq"],
    answer: 0,
  },
  {
    question: "Qanday burchaklar qo‘shni burchaklar deyiladi?",
    options: ["Bitta tomoni umumiy bo‘lgan burchaklarni", "Hamma tomoni umumiy bo‘lgan burchaklar", "ikkita tomoni umumiy burchaklar", "O‘tkir burchaklar"],
    answer: 0,
  },
  {
    question: "Kesmaning oxiri nima bilan belgilanadi?",
    options: ["Shtrix yoki nuqta bilan.", "Shtrix bilan", "Nuqta bilan", "Belgilanmaydi"],
    answer: 0,
  },
  {
    question: "Bitta nuqta orqali qancha to‘g‘ri chiziq va egri chiziq o‘tkazish mumkin?",
    options: ["Istalgancha", "Bitta", "Ikkita", "4-5 ta"],
    answer: 0,
  },
  {
    question: "Ikki nuqtadan qancha to‘g‘ri chiziq o‘tkazish mumkin?",
    options: ["Bitta", "Istalgancha", "3-4 ta", "2 ta"],
    answer: 0,
  },
  {
    question: "Qanday burchaklar o‘tkir burchaklar deyiladi?",
    options: ["900 dan kichik bo‘lgan burchaklarni", "hamma tomoni umumiy bo‘lgan burchaklar", "ikkita tomoni umumiy burchaklar", "O‘tkir burchaklar"],
    answer: 0,
  },
  {
    question: "Matematik to‘garakning asosiy vazifasi qanday?",
    options: ["Matematikaga alohida qiziqish ko‘rsatgan o‘quvchilar bilan bajariladigan chuqurlashtirilgan mashg‘ulot.", "Devoriy gazetalar chiqarish", "Matematikaga qiziqmaydigan o‘quvchilar bilan ishlash", "Matematik ekskursiyalar qilish."],
    answer: 0,
  },
  {
    question: "Ijtimoiy faol fuqarolik kompetentsiyasi ko‘rsatilgan qatorni belgilangan?",
    options: ["atrofdagilar bilan o‘zaro muloqot chog‘ida odob-ahloq qoidalariga rioya qila olish va guruhda ishlay olish", "masala yechish orqali kundalik vaziyatlarga nisbatan o‘zining ijobiy estetik-emotsional munosabatini shakllantira olish.", "sodda kundalik hodisalarni matematik tilda ifodalash usullaridan foydalana olish.", "aniq hisob-kitoblarga asoslangan holda shaxsiy rejalarni tuza olish"],
    answer: 0,
  },
  {
    question: "Hozirgi zamon matematikasi natural son tushunchasini asoslashda nimaga tayanadi?",
    options: ["To‘plamlar nazariyasiga", "Algebraik materiallarga", "Butun sonlar toplamiga", "Barcha sonlar toplamiga"],
    answer: 0,
  },
  {
    question: "Nuqtalar o‘rnidagi so‘zni toping: Raqam –………… shartli belgisidir.",
    options: ["Sonning", "Miqdorning", "Natural sonlarning", "To‘plamning"],
    answer: 0,
  },
  {
    question: "Bu yerda nechta raqam ishlatilgan? 1,2,3,4,5,6,7,8,9,10,11,1",
    options: ["10 ta", "12 ta", "15 ta", "9 ta"],
    answer: 0,
  },
  {
    question: "Berilgan sonlarni va eng sodda kasrlarni o‘qiydi, yozadi, taqqoslay oladi, tartibga solib, turli ko‘rinishlarda tasvirlay oladi” bu A1 darajasi qaysi kompetensiyani o‘z ichiga oladi?",
    options: ["matematika mazmuniga oid umumiy kompetensi", "O‘zini o‘zi rivojlantirish kompetensiyasi;", "Matematik savodxonlik kompetensiyasi", "Komunikativ kompetensiya."],
    answer: 0,
  },
  {
    question: "… matematikadan tizimli sinfdan tashqari ishning eng ko‘p tarqalgan shakli.",
    options: ["matematik to‘garak", "ekskursiya", "matematik kecha", "Viktororina"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda raqamlash metodikasi nimani nazarda tutadi?",
    options: ["natural sonlar va nol haqidagi ma’lumotlarni o‘nlik, yuzlik, minglik, ko‘p xonali sonlar konsentrlari bo‘yicha kiritishni", "Sonlarni o‘qishni va yozishni", "Sonlar ustida amallar bajarish ketma-ket;igi", "Matematik masalalarni yechis, 1 dan 10 gacha sonlar ketma-ketligini to‘la o‘zlashtirish"],
    answer: 0,
  },
  {
    question: "Xalq ogʻzaki ijodida ertak janrining bolalar tomonidan yaxshi qabul qilinib, qiziqib oʻqilishining sabablari qaysi javobda toʻgʻri koʻrsatilgan?",
    options: ["Tilining taʼsirchanligi, oʻtkirligi, ma’nodorligi, xalq tiliga yaqinligi.", "Koʻplab tilga tarjima qilinganligi, taʼsirchanligi, ma’nodorligi.", "Hajmining qisqaligi hamda tilining oʻtkirligi, ma’nodorligi.", "Hamma uchun tushunarli kichik janrlardan foydalanishi tufayli."],
    answer: 0,
  },
  {
    question: "“... ning oʻtkir, maroqli sujeti, voqea rivojidagi favqulodda ajoyib vaziyat bolalarni maftun qiladi, undagi mard, kuchli, topqir, dovyurak, chaqqon qahramonlar, ...ning gʻoyaviy yoʻnalishi, unda ezgulik kuchining - yaxshilikning doimo gʻalaba qilishi bolalarni oʻziga tortadi”. Nuqtalar oʻrniga mos soʻzni qoʻying",
    options: ["Ertak", "Masal", "Kichik janrlar", "Doston"],
    answer: 0,
  },
  {
    question: "“... qatnashuvchilar koʻpincha rahmdil, sahiy, adolatli hamda ularning aksi yovuz, baxil, ochkoʻz kishilar timsoli boʻlgan”. Kerakli janrni belgilang.",
    options: ["Ertak", "Masal", "Kichik janrlar", "Doston"],
    answer: 0,
  },
  {
    question: "Ertakning pedagogik qiymati nimalardan iborat, javob to‘liq berilgan qatorni belgilang.",
    options: ["Oʻquvchilar unda toʻgʻrilik, halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni yaxshilik, ezgulik roʻyobga chiqqanidan va yomonlik, yovuzlik mahkumlikka uchraganidan quvonadilar.", "Oʻquvchilar unda halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni yaxshilik, ezgulik roʻyobga chiqqanidan va yomonlik, yovuzlik mahkumlikka uchraganidan quvonadilar.", "Oʻquvchilar unda toʻgʻrilik, halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni ezgulik roʻyobga chiqqanidan va yomonlik, yovuzlik mahkumlikka uchraganidan quvonadilar.", "Oʻquvchilar unda toʻgʻrilik, halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni yaxshilik, ezgulik roʻyobga chiqqanidan va yomonlik, mahkumlikka uchraganidan quvonadilar"],
    answer: 0,
  },
  {
    question: "Ertak matni ustida ishlashda qanday ish turlaridan foydalaniladi?",
    options: ["Tanlab oʻqitish, savollarga javob berish, reja tuzish, qayta hikoyalash", "Ertak aytish, qahramonlarni grafik tasvirlash, reja tuzish", "Savollar tuzib javob berish, tanlab o‘qitish, qayta hikoyalash", "Reja tuzish, qayta hikoyalash va uni davom ettirish"],
    answer: 0,
  },
  {
    question: "Bu janrda hayvonlarning odatlari tahlil qilinadi, ammo ularni kishilar harakteriga taqqoslash tavsiya etilmaydi. Fikr qaysi janr haqida?",
    options: ["Ertak", "Masal", "Hikoya", "Doston"],
    answer: 0,
  },
  {
    question: "Kichik yoshdagi oʻquvchilar bu janrdagi hayvonlarning gapirmasligi, tulki va turna bir - birinikiga mexmonga bormasligini yaxshi biladilar, ammo uning dunyosini hayotiy hikoya kabi qabul qiladilar. Ushbu jumlalar qaysi janr uchun koʻproq mos tushadi?",
    options: ["Ertak", "Masal", "Hikoya", "Doston"],
    answer: 0,
  },
  {
    question: "Ertak ustida ishlashda bolalarda ertakni oʻqishdan tashqari yana qanday ko‘nikmalarga o‘rgatish zarur?",
    options: ["Aytib berishga o‘rgatish", "Xulosa qilishga o‘rgatish", "Ertakni davom ettirishga o‘rgatish", "Qahramonlarni almashtirishga o‘rgatish"],
    answer: 0,
  },
  {
    question: "Ertaklarda keltirilgan qaysi kichik janr ustida ishlash orqali ularda ilgari surilgan gʻoyalarni bolalar ongida yetkazish yod oldirish yoʻli bilan bogʻlanishli nutqini oʻstirish, nutqning taʼsirchanligini oshirish lozim.",
    options: ["Maqollar", "Topishmoqlar", "Matallar", "Tez aytishlar"],
    answer: 0,
  },
  {
    question: "Ertak matni bilan ishlashda unda qoʻllangan badiiy vositalar toʻliq berilgan qatorni aniqlang.",
    options: ["Jonlantirish, metafora, mubolagʻa", "Jonlantirish, metafora, kinoya", "Jonlantirish, metafora", "Ertaklarda faqatgina jonlantirishdan foydalaniladi"],
    answer: 0,
  },
  {
    question: "Ertakni oʻrganish darslarining qurilishi necha bosqichda olib boriladi?",
    options: ["9", "5", "8", "3"],
    answer: 0,
  },
  {
    question: "Ertakni oʻrganish darslarining qurilish bosqichi yakunida qanday topshiriq beriladi?",
    options: ["Uyda ertakni oʻqib yoki aytib berishga tayyorlanish", "Ertakni rejalar asosida qayta hikoyalash", "Ertakka mos matn tuzish", "Ertakni ro‘llarga bo‘lib aytish"],
    answer: 0,
  },
  {
    question: "Uyda ertakni oʻqib yoki aytib berishga tayyorlanish ertakni oʻrganish darslarining qurilishining nechanchi bosqichi hisoblanadi?",
    options: ["9", "5", "8", "3"],
    answer: 0,
  },
  {
    question: "Ertakni oʻrganish darslarining qurilishining dastlabki bosqichida qanday ish olib borish lozim.",
    options: ["Ertak bilan tanishtirish", "Uyga vazifa berish", "Qayta hikoyalash", "Ertakni davom ettirish"],
    answer: 0,
  },
  {
    question: "Ertak bilan tanishtirish bosqichi oʻz ichida nechta qismga boʻlinadi?",
    options: ["2", "5", "4", "3"],
    answer: 0,
  },
  {
    question: "Ertakni aytib berishga tayyorlanish bosqichda qaysi oʻqish turidan foydalaniladi?",
    options: ["Ichda oʻqish", "Shivirlab o‘qish", "Ovoz chiqarib o‘qish", "Istalgan turida o‘qish mumkin"],
    answer: 0,
  },
  {
    question: "Umumlashtiruvchi suhbatda asosan nimalarga eʼtibor qaratish zarur.",
    options: ["Ertak gʻoyasini ochish", "Ertakni rejalashtirish", "Ertakni qahramonlarini qayta nomlash", "Ertakni umumlashtirish"],
    answer: 0,
  },
  {
    question: "Ertakni oʻrganish darslarining qurilishi bosqichidagi lugʻat ishi qaysi tartibda amalga oshiriladi?",
    options: ["Soʻzlar maʼnosini tushuntirish", "Soʻzlar maʼnosini yod olish", "Soʻzlar maʼnosini almashtirish", "Badiiy obrazlarni tahlil qilish"],
    answer: 0,
  },
  {
    question: "“...da koʻpincha kishi hayotida boʻlgan bir epizodni tasvir etadi. Uning mazmuni ertakdagidan ortiqroq hayotiydir”. Nuqtalar oʻrniga mos soʻzni qoʻying.",
    options: ["Hikoya", "Ertak", "Doston", "Roman"],
    answer: 0,
  },
  {
    question: "Ohang jihatidan maʼlum bir tartibga solingan, his tuygʻu ifodasi sifatida vujudga kelgan hayajonli ritmik nutq nima?",
    options: ["She’r", "Hikoya", "Ertak", "Masal"],
    answer: 0,
  },
  {
    question: "Boshlangʻich sinflarda she’r tarzida yozilgan asarlar?",
    options: ["Hikoya, ertak", "Sheʼriy asarlar, bayon", "Ertak, roman", "Hikoya, roman"],
    answer: 0,
  },
  {
    question: "Sheʼrni oʻqish darslarida asosiy ish turi qanday?",
    options: ["Ifodali oʻqish", "Ongli oʻqish", "Mazmunli oʻqish", "Tez o‘qish"],
    answer: 0,
  },
  {
    question: "Sheʼriy hikoyani tahlil qilishda asosan qanday ish turlaridan foydalanish mumkin?",
    options: ["Hikoya tahlili", "Hikoyani so‘zlab berish", "Hikoyani umumlashtirish", "Hikoyani rejalashtirish"],
    answer: 0,
  },
  {
    question: "Turmush tajribalari zaminida tugʻilgan va sheʼriy shakldagi hikmatli soʻz?",
    options: ["Maqol", "Matal", "Hikmatli so‘zlar", "She’r"],
    answer: 0,
  },
  {
    question: "Xalq ogʻzaki ijodining eng qadimiy shakllaridan biri?",
    options: ["Maqol", "She’r", "Masal", "Hikoya"],
    answer: 0,
  },
  {
    question: "Maqol oʻrgatishning 1-bosqichi nechanchi sinfda amalga oshiriladi?",
    options: ["1-2-sinda", "1-4-sinda", "2-3-sinda", "3-4-sinda"],
    answer: 0,
  },
  {
    question: "3-4-sinflarda xalq ogʻzaki ijodi boʻlimi tarkibida qaysi mavzu alohida oʻrganiladi?",
    options: ["”Maqollar” mavzusi", "“Ertaklar” mavzusi", "“Topishmoq” mavzusi", "“Hikmatli soʻzlar” mavzusi"],
    answer: 0,
  },
  {
    question: "O‘qishning uch turidan qaysi biri o‘qish jarayonida keng qo‘llaniladi?",
    options: ["Ovoz chiqarib o‘qish", "Ichda o‘qish", "Shivirlab o‘qish", "Tez o‘qish"],
    answer: 0,
  },
  {
    question: "Psixologik izlanishlar qaysi o‘qish turining o‘qilayotgan matnni tushunishga keng yordam berishini ko‘rsatadi?",
    options: ["Ovoz chiqarib o‘qish", "Ichda o‘qish", "Shivirlab o‘qish", "Tez o‘qish"],
    answer: 0,
  },
  {
    question: "Ovoz chiqarib o‘qishning afzalliklarini ko‘rsating?",
    options: ["O‘quvchilarning lug‘ati boyiydi va nutqi o‘sadi", "O‘quvchilarda mustaqil ishlash ko‘nikmalari shakllanadi", "O‘qituvchi har bir o‘quvchining ichda o‘qish darajasini aniqlaydi", "O‘quvchilarda mexanik o‘qishga moyillik shakllanadi"],
    answer: 0,
  },
  {
    question: "1-2-sinflarda qaysi turdagi o‘qish usullari keng qo‘llaniladi?",
    options: ["Ovozli va shivirlab oqish", "Ichda va ovozli oqish", "Faqat ichda o‘qish", "Faqat ovozli o‘qish"],
    answer: 0,
  },
  {
    question: "3-4-sinflarda o‘qish darslarida qaysi usul samaraliroq hisoblanadi?",
    options: ["Ichda o‘qish", "Shivirlab o‘qish", "Ongli o‘qish", "Ovoz chiqarib o‘qish"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda badiiy asarni tahlil qilishda qanday mashqlar kamaytiriladi?",
    options: ["Takroriy bayon qilish mashqlari", "Ijodiy fikr bildirish mashqlari", "Asar qismlari ustida ishlash mashqlari", "To‘g‘ri, tez, ongli o‘qish mashqlari"],
    answer: 0,
  },
  {
    question: "O‘qish darslari o‘quvchilarda qaysi ko‘nikmalarni rivojlantirishga qaratilgan?",
    options: ["Mustaqil o‘qish va asarni tahlil qilish malakasini o‘stirish", "Yoddan o‘qish va asarni tahlil qilish malakasini o‘stirish", "Ichda o‘qish va asarni tahlil qilish malakasini o‘stirish", "Masalni o‘qish va asarni tahlil qilish malakasini o‘stirish"],
    answer: 0,
  },
  {
    question: "O‘quvchilarni matn bilan tanishtirish qaysi bosqichdan boshlanadi?",
    options: ["Tayyorgarlik bosqichi", "Tahlil bosqichi", "Yod olish bosqichi", "Qayta o‘qish bosqichi"],
    answer: 0,
  },
  {
    question: "STO’ darslari boshlang’ich sinflarda haftada nechi marta o’tkaziladi?",
    options: ["1-2-sinflarda haftada 1 marta, 3-4 sinflarda 2 haftada 1marta", "1-2sinflarda 2 haftada 1 marta, 3-4 sinflarda 2 haftada 1marta", "1-2sinflarda haftada 3 marta, 3-4sinflarda 3 haftada 1marta", "1-2sinflarda haftada 4 marta, 3-4sinflarda 1haftada 1marta"],
    answer: 0,
  },
  {
    question: "STO’ darslarining muhim vazifalasini belgilang?",
    options: ["Mustaqil o‘qish malakalarini tarbiyalash", "Adabiyotlar bilan tanishtirish", "Hikoyaviy o‘qish malakalarini tarbiyalash", "Maqol o‘qish malakalarini tarbiyalash"],
    answer: 0,
  },
  {
    question: "Mustaqil o’qish malakasini shakllantirish necha qismga bo’linadi?",
    options: ["3", "4", "5", "2"],
    answer: 0,
  },
  {
    question: "STO‘ga rahbarlik qilishning yordamchi shakllari to‘liq berilgan qatorni belgilang?",
    options: ["Kitobni targ‘ib qilish, yordam va kundalik tekshiruv, ommaviy ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish", "Yordam va kundalik tekshiruv, ommaviy ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish", "Kitobni targ‘ib qilish, yordam va kundalik tekshiruv, individual ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish", "Kitobni targ‘ib qilish, yordam va tekshiruv, ommaviy ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda dostonning nechta turi o‘rganiladi?",
    options: ["2", "3", "4", "1"],
    answer: 0,
  },
  {
    question: "Xotirani mustahkamlash, nutqni o‘stirish va o‘qish sur’atini oshirishga yordam beruvchi janrni belgilang?",
    options: ["Tez aytish", "Maqol", "Matal", "Topishmoq"],
    answer: 0,
  },
  {
    question: "Ichda o‘qish nechanchi sinfdan boshlanadi?",
    options: ["3-sinf", "2-sinf", "4-sinf", "1-sinf"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda badiiy asar ustida ishlash bosqichlari to‘liq berilgan qatorni belgilang?",
    options: ["Birinchi sintez, analiz, ikkinchi sintez", "Analiz, sintez, ikkinchi sintez", "Sintez, analiz, tahlil - sintez", "Birinchi sintez, sintez, analiz"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda badiiy asar ustida ishlashning qaysi bosqichida shaxslarning umumiy xususiyatlarini umumlashtirish ishlari amalga oshiriladi?",
    options: ["Ikkinchi sintez", "Analiz", "Sintez", "Birinchi sintez"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflrada badiiy asar ustida ishlashning qaysi bosqichida tasviriy vositalar bilan tanishtirish ishlari amalga oshiriladi?",
    options: ["Birinchi sintez", "Analiz", "Sintez", "Ikkinchi sintez"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda asar bilan tanishtirishning asosiy vazifasi nimadan iborat?",
    options: ["Asar mazmuni bilan tanishtirish", "Asarga reja tuzish", "Asarni yod olish", "Asarni xulosalash"],
    answer: 0,
  },
  {
    question: "O‘quvchilarning ertakni qayta aytib berishga tayyorlanishida o‘qishning qaysi turidan foydalaniladi?",
    options: ["Ichda o‘qish", "Ovoz chiqarib o‘qish", "Shivirlab o‘qish", "Tez o‘qish"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda bu janrdagi asarlarni o‘qitishdan asosiy maqsad bolalarga tabiat, kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat. Janrni belgilang.",
    options: ["Ilmiy – ommabop asarlar", "Ertak", "Hikoya", "Doston"],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda ilmiy – ommabop janrdagi asarlarni o‘qitishning asosiy maqsadi nima?",
    options: ["bolalarga tabiat, kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat.", "bolalarga tabiat, kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va ularni ongli o‘qish ko‘nikmalarini rivojlantirishdan iborat.", "bolalarga tabiat, kishilar ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat.", "bolalarga kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat."],
    answer: 0,
  },
  {
    question: "“Boshlang‘ich sinflarning o‘qish darslarida o‘quvchilar nutqining o‘sish darajasi… “ Fikrni to‘ldiring.",
    options: ["To‘g‘ri uyushtirilgan qayta hikoyalash", "mazmun yuzasidan savol tuzish", "Qisqartirib hikoyalash", "Asarni to‘liq o‘qish"],
    answer: 0,
  },
  {
    question: "Leksik-semantik birlik bu -.......",
    options: ["So‘z brikmasi", "So‘z", "Gap", "Matn"],
    answer: 0,
  },
  {
    question: "So‘z birikmasi gapdan qanday farqlanadi?",
    options: ["So‘z birikmasida o‘zaro bog‘liq ikki yoki undan ortiq so‘z bo‘ladi, gap esa tugallangan fikrni ifodalaydi.", "So‘z birikmasi mustaqil fikr bildiradi, gap esa fikrni ifodalay olmaydi.", "So‘z birikmasi har doim birgina so‘zni tashkil etadi, gap esa ikki yoki undan ortiq so‘zdan iborat bo‘ladi.", "So‘z birikmasida faqat bir xil turdagi so‘zlar bo‘ladi, gapda esa turli turdagi so‘zlar ishtirok etadi."],
    answer: 0,
  },
  {
    question: "Gap ustida ishlashning asosiy vazifasi nima?",
    options: ["O‘quvchilarni sintaktik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.", "O‘quvchilarni fonetik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.", "O‘quvchilarni leksik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.", "O‘quvchilarni morfologik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish."],
    answer: 0,
  },
  {
    question: "Boshlang‘ich sinflarda so‘z birikmasi ustida ishlash jarayonida necha turdagi mashqlardan foydalaniladi?",
    options: ["5 turdagi", "4 turdagi", "3 turdagi", "2 turdagi"],
    answer: 0,
  },
  {
    question: "Analiz yoki sintezning ustunligiga nisbatan gap ustida ishlash mashqlari nechchiga bo‘linadi va qaysilar?",
    options: ["2 analitik va sintetik", "3 analitik, sintetik va grammatik", "4 analitik, sintetik, grammatik va fonetik", "1 grammatik"],
    answer: 0,
  },
  {
    question: "O‘quvchilarning mustaqilligi va bilish jarayonining faollik darajasiga ko‘ra gap ustida ishlash mashqlari nechchiga bo‘linadi?",
    options: ["3", "2", "4", "5"],
    answer: 0,
  },
  {
    question: "Konstruktiv mashqlarga qanday mashqlar kiradi?",
    options: ["Gap tuzish va uni qayta tuzishga qaratilgan mashqlar", "Yodlash va qayta so‘zlash mashqlari", "Savollarga oddiy javob berish mashqlari", "Gapni sintaktik tahlil qilish mashqlari"],
    answer: 0,
  },
  {
    question: "O‘quvchilar o‘zlari erkin ravishda gap tuzishlari qaysi mashq turiga kiradi?",
    options: ["Ijodiy mashqlar", "Konstruktiv mashqlar", "Namuna asosidagi mashqlar", "Analitik mashqlar"],
    answer: 0,
  },
  {
    question: "Bog‘lanishli nutq tarifi to‘g‘ri berilgan qatorni toping.",
    options: ["Logik va grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq.", "Fonetik va grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq", "Stilistik va grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq", "Grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq"],
    answer: 0,
  },
  {
    question: "Bog‘lanishli matnning anchagina qiyin shakli bu -..........",
    options: ["Muhokama", "Hikoya", "Tasvirlash", "Bayon qilish"],
    answer: 0,
  },
  {
    question: "Namunaviy nutq necha xil usulda hikoya qilinadi ?",
    options: ["3 xil", "2 xil", "4 xil", "5 xil"],
    answer: 0,
  },
  {
    question: "Og‘zaki va yozma insho ustida ishlashning nechinchi bosqichida material yeg‘ish ishlari amalga oshiriladi?",
    options: ["1-bosqichida", "2-bosqichida", "3-bosqichida", "1-2-bosqichida"],
    answer: 0,
  },
  {
    question: "Nechanchi sinfdan boshlab maxsus tanlangan kichik matn asosida bayon yozishga oʻrgatiladi?",
    options: ["2-sinf", "3-sinf", "1-sinf", "4-sinf"],
    answer: 0,
  },
  {
    question: "Tanlab qayta hikoyalashning nechta turi mavjud?",
    options: ["3 ta", "2 ta", "4 ta", "5 ta"],
    answer: 0,
  },
  {
    question: "Boshlangʻich sinflarda ijodiy qayta hikoyalashning nechta turidan foydalaniladi?",
    options: ["4 ta", "3 ta", "5 ta", "6 ta"],
    answer: 0,
  },
  {
    question: ",,Insho” so‘zi qaysi tildan olingan?",
    options: ["Arabcha", "Forscha", "Yunoncha", "Grekcha"],
    answer: 0,
  },
  {
    question: "Rasm asosida inshoning nechta asosiy turi bor?",
    options: ["3", "2", "4", "1"],
    answer: 0,
  },
  {
    question: "Og‘zaki va yozma insho ustida ishlashning nechinchi bosqichida reja tuzish ishlari amalga oshiriladi?",
    options: ["2-bosqichida", "1-bosqichida", "3-bosqichida", "1-2-bosqichida"],
    answer: 0,
  },
  {
    question: "Og‘zaki va yozma insho ustida ishlash necha bosqichda bo‘ladi?",
    options: ["3-bosqichida", "4-bosqichida", "2-bosqichida", "5-bosqichida"],
    answer: 0,
  },
  {
    question: "Og‘zaki va yozma insho ustida ishlashning nechinchi bosqichida xatolarni to‘g‘rilash ishlari amalga oshiriladi?",
    options: ["3-bosqichida", "1-bosqichida", "2-bosqichida", "1-2-bosqichida"],
    answer: 0,
  },
  {
    question: "Sintaktik - uslubiy xatolarga qanday xatolar kiradi?",
    options: ["So‘z birikmasi va gap tuzish", "Nutqda va talaffuzda xato qilish", "So‘z shakli, so‘z yasovchi qoʻshimchalar", "So‘zlarni gapda to‘g‘ri qo‘llash"],
    answer: 0,
  },
  {
    question: "Insho yoki bayonni tahlil qilish darajasida xatolar ustida ishlash uchun necha daqiqa vaqt ajratiladi?",
    options: ["darsning ikkinchi qismi 20 -25 daqiqa", "darsning ikkinchi qismi 25 -30 daqiqa", "darsning ikkinchi qismi 5 -15 daqiqa", "darsning ikkinchi qismi 40 -45 daqiqa"],
    answer: 0,
  },
  {
    question: "O‘quvchilarni og‘zaki va yozma nutqini o‘stirishdagi muvaffaqiyat qaysi omillarga bog‘liq?",
    options: ["So‘zga e’tiborli bo‘lish, ko‘p mutolaa qilish, ifodali nutq; nutqiy tajriba; o‘qituvchining til ====", "nazariyasi va grammatikaga, leksikologiya va stilistika elementlariga asoslanish ko‘nikmasi", "So‘zga e’tiborli bo‘lish, mutolaa qilish, ifodali nutq; nutqiy tajriba; o‘qituvchining til nazariyasi va grammatikaga, leksikologiya va stilistika elementlariga asoslanish ko‘nikmasi", "So‘zga e’tiborli bo‘lish, ko‘p mutolaa qilish, ifodali nutq; nutqiy savodxonlik; o‘qituvchining til nazariyasi va grammatikaga, leksikologiya va stilistika elementlariga asoslanish ko‘nikmasi"],
    answer: 0,
  },
  {
    question: "So‘zga e’tiborli bo‘lish, ko‘p mutolaa qilish, ifodali nutq; nutqiy tajriba; o‘qituvchining til nazariyasi va grammatikaga, fonetika va stilistika elementlariga asoslanish ko‘nikmasi",
    options: ["Mustaqillik darajasiga tayyorgarlik ko'rish metodiga ko'ra insho necha turga bo‘linadi?", "2", "3", "4"],
    answer: 1,
  },
  {
    question: "5",
    options: ["“Tushunchaning muhim belgilarini ajratish maqsadida til materiallarini tahlil qilish, leksik ma’nodan kelib chiqib mavhumlashtirish”. Bu tushuncha ustida ishlashning nechinchi bosqichi hisoblanadi?", "1-bosqichi", "2-bosqichi", "3-bosqichi"],
    answer: 1,
  },
  {
    question: "4-bosqichi",
    options: ["Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirishning nechanchi bosqichida “yangi til materiali asosida o‘rganilayotgan tushunchani aniqlashtirish, mashlar ishlash, tushunchani ilgari o‘zlashtirilgan tushunchalar bilan bog‘liqligini aniqlash” borasida soʻz boradi?", "4-bosqichi", "2-bosqichi", "3-bosqichi"],
    answer: 1,
  },
  {
    question: "1-bosqichi",
    options: ["Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirishning nechanchi bosqichida “tushunchaning belgilarini umumlashtirish, ular orasidagi bog‘lanishni aniqlash, atamani berish” borasida soʻz boradi?", "2", "3", "4"],
    answer: 1,
  },
  {
    question: "1",
    options: ["Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirish jarayoni shartli ravishda necha bosqichga bo‘linadi?", "3", "2", "4"],
    answer: 1,
  },
  {
    question: "1",
    options: ["Oʻquvchilar gapdagi soʻz birikmasini topadilar va soʻz birikmasi tarkibidagi soʻzlar oʻzaro soʻz oʻzgartiruvchi qoʻshimchalar (kelishik, shax-son qoʻshimchalari) yoki ohang yordamida bogʻlanganini tushunadilar, ya'ni bogʻlanish grammatik vositalar bilan ifodalanishi koʻrsatadilar. Bu ishlar nechinchi sinfda amalga oshiriladi?", "4-sinfda", "3-sinfda", "2-sinfda"],
    answer: 1,
  },
  {
    question: "1-sinfda",
    options: ["Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirishning nechanchi bosqichida “tushuncha ta'rifini ifodalashni tushunish, belgilar mohiyati va ular orasidagi bogʻlanishni aniqlash” borasida soʻz boradi?", "3", "4", "1"],
    answer: 1,
  },
  {
    question: "2",
    options: ["Bosh kelishikdagi ot gapda qanday vazifani bajaradi?", "Ega", "Kesim", "Ikkinchi darajali bo‘lak"],
    answer: 1,
  },
  {
    question: "Hech qanday vazifani bajarmaydi",
    options: ["Gaplardagi bir boʻlakka qarashli va bir xil soʻroqqa javob boʻlgan boʻlaklar nima deb ataladi?", "Uyushiq boʻlaklar", "Undalma", "Kiritmalar"],
    answer: 0,
  },
  {
    question: "Ikkinchi darajali boʻlaklar",
    options: ["Grammatik mashqlar necha guruhga boʻinadi?", "2", "3", "4"],
    answer: 0,
  },
  {
    question: "5",
    options: ["Morfologik tahlil nechinchi sinfdan boshlanadi?", "3-sinfdan", "2-sinfdan", "4-sinfdan"],
    answer: 1,
  },
  {
    question: "4-sinf 2-choragidan",
    options: ["Besh jildlik ,,Oʻzbek tilining izohli lugʻati”da nechta soʻz va soʻz birikmasi berilgan?", "80 000 dan ortiq", "75 000 ta", "50 000 ta"],
    answer: 1,
  },
  {
    question: "60 000 dan ortiq",
    options: ["Oʻzbek tilining izohli lugʻatida qaysi soʻzning 40 DAN ortiq asosiy va frazeologizm bilan bogʻlangan maʼnoda ishlatilishi berilgan?", "Bosh", "Ko‘k", "Quloq"],
    answer: 1,
  },
  {
    question: "Ko‘z",
    options: ["Maktablarda lugʻat ustida ishlash metodikasi nechta asosiy yoʻnalishni koʻzda tutadi?", "4", "5", "6"],
    answer: 1,
  },
  {
    question: "3",
    options: ["Soʻzni kontekst asosida tushuntirish bu-....", "Oʻquvchilar tushunmaydigan soʻz ularga tushunarli soʻzlar qoʻllangan gap yoki matn yordamida tushuntirilishi", "Oʻquvchilarni izohdan mustaqil foydalanib , soʻz maʼnosini mustaqil tushunib olishga oʻrgatish", "Koʻchma maʼnoda ishlatiladigan soʻz va soʻz birikmalarini maqollar orqali tushuntirish"],
    answer: 1,
  },
  {
    question: "Izohli lug‘at bilan ishlash",
    options: ["Bir vaqtning oʻzida donni oʻradigan, yanchadigan, tozalaydigan qishloq xoʻjalik mashinasi. Yuqorida qaysi soʻzning izohi berib oʻtilgan?", "Kombayn", "Ekskavator", "Aerodrom"],
    answer: 1,
  },
  {
    question: "Traktor",
    options: ["Sinonimlar notoʻgʻri berilgan qatorni toping?", "Hushyor, goʻzal, sohibjamol", "Katta, ulugʻ, buyuk, azim", "Mamlakat, yurt, el, diyor"],
    answer: 1,
  },
  {
    question: "Falak, samo, koʻk, osmon",
    options: ["Sinonimlar bilan ishlash elementar tarzda nechanchi sinfdan boshlanadi?", "1-sinf", "2-sinf", "3-sinf"],
    answer: 1,
  },
  {
    question: "4-sinf",
    options: [",,Oʻzbek tili sinonimlarining izohli lugʻati” da ,,Katta” soʻzining nechta sinonimi berilgan ?", "13", "11", "12"],
    answer: 1,
  },
  {
    question: "14",
    options: ["Quyidagi soʻzlarga antonimlar tog‘ri berilgan qatorning toping", "1)Do‘st 2)Achchiq 3 )qora", "a)shirin b)Dushman c) oq", "1b ,2a, 3c"],
    answer: 3,
  },
  {
    question: "1a, 2c, 3b",
    options: ["1c, 2a 3b", "1b , 2c. 3 a", "Maktablarda nutq oʻstirishning muhim vazifasi qaysi javobda to‘liq ko‘rsatilgan?", "Lugʻat ustida ishlash, jarayonni boshqarish, ajratish va asoslash"],
    answer: 3,
  },
  {
    question: "Lugʻat ustida ishlash jarayonni boshqarish",
    options: ["Oʻquvchilarning lugʻatini boyitish jarayonini boshqarish", "Lugʻatlarning asosiy yoʻnalishlarini ajratish va asoslash", "Bayon uchun qanday matn tanladi?", "Kichik hajmdagi, kompozitsiyasi sodda, til tomonidan mos"],
    answer: 3,
  },
  {
    question: "Katta hajmdagi, kompozitsiyasi sodda, til tomonidan mos",
    options: ["Kichik hajmdagi, kompozitsiyasi murakkab, til tomonidan mos", "Kichik hajmdagi, murakkab kompozitsiyali, til tomonidan mos", "Boshlang’ich sinflarda bayon nechanchi sinfdan boshlanadi?", "2"],
    answer: 3,
  },
  {
    question: "1",
    options: ["3", "4", "Boshlang’ich sinflarda 2-sinfda nechta so‘zli bayon tavsiya etiladi?", "30-40"],
    answer: 3,
  },
  {
    question: "20-30",
    options: ["40-60", "70-90", "Boshlang’ich sinflarda 3-sinfda nechta so‘zli bayon tavsiya etiladi?", "40-60"],
    answer: 3,
  },
  {
    question: "20-30",
    options: ["50-60", "70-90", "Boshlang’ich sinflarda 4-sinfda nechta so‘zli bayon tavsiya etiladi?", "70-90"],
    answer: 3,
  },
  {
    question: "20-30",
    options: ["50-60", "70-100", "Boshlang’ich sinflarda ijodiy qayta hikoyalashning nechta turi mavjud?", "4"],
    answer: 3,
  },
  {
    question: "3",
    options: ["5", "7", "Ona tili o‘qitish metodikasi qanday fan turkumiga kiradi?", "Pedagogik"],
    answer: 3,
  },
  {
    question: "Psixologiya",
    options: ["Aniq fanlar", "Ijtimoiy fanlar", "Boshlang‘ich sinflarda ona tili o‘qitish metodikasi fanining predmeti to‘g‘ri berilgan javobni belgilang?", "O‘quvchilarga o‘zbek tilini o‘rgatish yo‘llari va vositalari"],
    answer: 3,
  },
  {
    question: "O‘quvchilar nutqini rivojlantirish yo‘llari va vositalari",
    options: ["O‘quvchilarda o‘qish ko‘nikmalarini shakllantirish yo‘llari va vositalari", "O‘quvchilarga so‘z turkumlarini o‘rgatish metodlari", "“Metod” so‘zi qanday ma’noni anglatadi?", "Yunoncha “bilish va tadqiqod yo‘li”"],
    answer: 3,
  },
  {
    question: "Yunoncha “izlash va analiz qilish”",
    options: ["Inglizcha “bilish va tadqiqod yo‘li”", "Inglizcha “izlash va analiz qilish”", "Savod o‘rgatish metodikasining vazifasi nima?", "Elementar o‘qish va yozishga o‘rgatish"],
    answer: 3,
  },
  {
    question: "elementar o‘qish ko‘nikmalarini shakllantirish",
    options: ["Elementar yozish ko‘nikmalarini shakllantirish", "Elementar nutq ko‘nikmalarini rivojlantirish", "Oʻqish darslari oldiga qo'yiladigan didaktik vazifalar nechta?", "7 ta"],
    answer: 3,
  },
  {
    question: "8 ta",
    options: ["6 ta", "9 ta", "Ona till o‘qitish metodikasining tekshirish metodlari necha xil va ular qaysilar?", "2 xil: Nazariy tekshirish metodlari; Empirik metod (tajribaga asoslangan metod)"],
    answer: 3,
  },
  {
    question: "3 xil: Nazariy tekshirish metodlari; Empirik metod (tajribaga asoslangan metod); Ogʻzaki metod",
    options: ["4 xil: Nazariy tekshirish metodlari; Empirik metod (tajribaga asoslangan metod); Ogʻzaki metod va Amaliy metod", "1xil: Nazariy tekshirish metodlari", "Izohli o'qishga XIX asrning 60-70-yillarida kim asos solgan?", "K. D. Ushinskiy"],
    answer: 3,
  },
  {
    question: "K. Qosimova",
    options: ["N.I.Kudryashov", "M. Abdurashidxonov", "...... ....... deganda badiiy asar matnini to‘g‘ri, tez, ongli va ifodali oʻqish tushuniladi. Nuqtalar oʻrnini toʻldiring.", "Oʻqish malakalari"],
    answer: 3,
  },
  {
    question: "Oʻqish talablari",
    options: ["Oʻqish turlari", "Oʻqish bosqichlari", "Yaxshi o‘qishning asosiy sifati hisoblanadigan oʻqish malakasi qaysi?", "Ongli oʻqish"],
    answer: 3,
  },
  {
    question: "Ifodali oʻqish",
    options: ["Tez oʻqish", "Toʻgʻri oʻqish", "....... intonatsiya - ohang yordamida asarning g‘oyasi va jozibasini toʻgʻri, aniq, yozuvchi niyatiga mos ravishda ifodalay bilishdir. Nuqtalar oʻrniga mos javobni belgilang.", "Ifodali oʻqish"],
    answer: 3,
  },
  {
    question: "Toʻgʻri oʻqish",
    options: ["Tez oʻqish", "Ongli oʻqish", "Boshlang‘ich sinf o‘quvchisi umumiy 250 ta so‘zni o‘qisa, shundan nechtasi yodiga qoladi?", "200 ta"],
    answer: 3,
  },
  {
    question: "100 ta",
    options: ["150 ta", "90 ta", "O'qish malakalarining sifatlariga nimalar kiradi?", "Toʻgʻri oʻqish, tez oʻqish, ongli oʻqish, ifodali oʻqish"],
    answer: 3,
  },
  {
    question: "Toʻgʻri oʻqish, tez oʻqish, ro‘llarga bo‘lib oʻqish, ifodali oʻqish",
    options: ["Toʻgʻri oʻqish, tez oʻqish, ongli oʻqish, yodlab oʻqish", "Toʻgʻri oʻqish, tez oʻqish, ongli oʻqish, rejalab oʻqish", "T.G.Yegorov o‘qish malakalarini shakllantirish jarayonini nechta bosqichga ajratgan?", "3"],
    answer: 3,
  },
  {
    question: "4",
    options: ["5", "2", "“To‘g‘ri o‘qish - bu materialning tovush tomonidan xatosiz va bir tekisda ravon nusxa ko'chirishdir” fikr muallifini toping?", "Yakovleva"],
    answer: 3,
  },
  {
    question: "Tomson",
    options: ["Ushenskiy", "Kamenskiy", "Alifbogacha tayyorgarlik davri qancha vaqt davom etadi?", "2 hafta"],
    answer: 3,
  },
  {
    question: "3 hafta",
    options: ["1 hafta", "1 oy", "Boshlang‘ich sinflarda tekshiruv insho nechanchi sinfdan boshlab oʻtkaziladi?", "3-sinf"],
    answer: 3,
  },
  {
    question: "2-sinf",
    options: ["4-sinf", "1-sinf", "Rasm asosidagi inshoning nechta turi mavjud?", "3"],
    answer: 3,
  },
  {
    question: "2",
    options: ["4", "5", "Insho soʻzining maʼnosi nima?", "Yaratish, bino qilish, boshlash"],
    answer: 3,
  },
  {
    question: "Yaratish, bino qilish, yakunlash",
    options: ["Yaratish, bino qilish, davom ettirish", "Yaratish, bino qilish, xulosalash", "Bogʻlanishli nutq nima?", "Tugallangan va oʻzaro bogʻlangan maʼnoli qismlarga boʻlinadigan nutq"],
    answer: 3,
  },
  {
    question: "Tugallangan va oʻzaro bogʻlangan maʼnoli qismlarga boʻlinmaydigan nutq",
    options: ["Tugallanmagan va oʻzaro bogʻlangan maʼnoli qismlarga boʻlinadigan nutq", "Tugallangan va oʻzaro bogʻlanmagan maʼnoli qismlarga boʻlinadigan nutq", "Sinonimlar bilan ishlash elementar tarzda nechanchi sinfdan boshlanadi?", "1-sinf"],
    answer: 3,
  },
  {
    question: "2-sinf",
    options: ["3-sinf", "4-sinf", "Lugʻat ustida ishlash metodikasi nechta yoʻnalishni qamrab oladi?", "4"],
    answer: 3,
  },
  {
    question: "3",
    options: ["5", "2", "Fikrni ifodalash usuliga koʻra nutq qanday shakllarda boʻladi?", "Ogʻzaki va yozma"],
    answer: 3,
  },
  {
    question: "Ichki va tashqi",
    options: ["Ichki va yozma", "Tashqi va ogʻzaki", "Bilim berishga yoʻnaltirilgan diktantlar qanday diktantlar hisoblanadi?", "Taʼlimiy"],
    answer: 3,
  },
  {
    question: "Tekshiruv",
    options: ["Taʼkidiy", "Ijodiy", "Oʻquvchilarning bilim, koʻnikma va malakalarini nazorat qilishga qaratilgan diktantlar qanday diktantlar hisoblanadi?", "Tekshiruv"],
    answer: 3,
  },
  {
    question: "Taʼlimiy",
    options: ["Taʼkidiy", "Ijodiy", "Oʻquvchilarning qobiliyatiga qarab 2 xil usulda oʻtkaziladigan diktantlar qanday diktantlar hisoblanadi?", "Izohli"],
    answer: 3,
  },
  {
    question: "Tekshiruv",
    options: ["Taʼkidiy", "Ijodiy", "Imlo qoidalarini mustahkamlashga xizmat qiladigan diktantlar qanday diktantlar hisoblanadi?", "Erkin"],
    answer: 3,
  },
  {
    question: "Taʼlimiy",
    options: ["Ijodiy", "Taʼkidiy", "Bu diktantda oʻquvchilar qoidalarga oid soʻzlarning tagiga chizadilar. Fikr qaysi diktant turiga qaratilganligini belgilang.", "Izohli"],
    answer: 3,
  },
  {
    question: "Taʼlimiy",
    options: ["Ijodiy", "Taʼkidiy", "... eshitib idrok qilingan soʻz, gap, matnni yozishdir. Fikrni toʻldiring.", "Diktant"],
    answer: 3,
  },
  {
    question: "Insho",
    options: ["Bayon", "Koʻchirib yozish", "... koʻrib idrok qilingan soʻz, gap va matnni yozma shaklda ifodalashdir. Fikrni toʻldiring.", "Koʻchirib yozish"],
    answer: 3,
  },
  {
    question: "Diktant",
    options: ["Insho", "Bayon", "Sintaksisga oid bilimlarni amaliy oʻrganish qaysi davrdan boshlanadi?", "Savod oʻrgatish davri"],
    answer: 3,
  },
  {
    question: "Analitik davr",
    options: ["Sintetik davr", "Avtomatlashgan oʻqish davri", "Feʼl ustida ishlashga tayyorgarlik qaysi davrdan boshlanadi?", "Savod oʻrgatish davri"],
    answer: 3,
  },
  {
    question: "Analitik davr",
    options: ["Sintetik davr", "Avtomatlashgan oʻqish davri", "Boshlangʻich taʼlimda son soʻz turkumi necha yoʻnalishda oʻrganiladi?", "3"],
    answer: 3,
  },
  {
    question: "4",
    options: ["2", "5", "Sifat nechanchi sinfda soʻz sifatida oʻrganiladi?", "3-sinf"],
    answer: 3,
  },
  {
    question: "4-sinf",
    options: ["1-sinf", "2-sinf", "Otlarining birlik va koʻplikda qoʻllanilishi nechanchi sinfda oʻrganiladi?", "3-sinf"],
    answer: 3,
  },
  {
    question: "4-sinf",
    options: ["1-sinf", "2-sinf", "Boshlangʻich sinflarda qaysi soʻz turkumi oʻrganilmaydi?", "Ravish"],
    answer: 3,
  },
  {
    question: "Ot",
    options: ["Sifat", "Son", "Soʻz turkumlarining morfologik va sintaktik xususiyatlari haqidagi bilim nechanchi sinfda chuqurlashtirib oʻrgatiladi?", "4-sinf"],
    answer: 3,
  },
  {
    question: "1-sinf",
    options: ["3-sinf", "2-sinf", "“Soʻz turkumi” tushunchasi nechanchi sinfda shakllantiriladi?", "3-sinf"],
    answer: 3,
  },
  {
    question: "4-sinf",
    options: ["1-sinf", "2-sinf", "Soʻzning tarkibi ustida ishlash jarayoni nechanchi sinflarga toʻgʻri keladi?", "3-4-sinf"],
    answer: 3,
  },
  {
    question: "2-3-sinf",
    options: ["1-2-sinf", "1-4-sinf", "Boshlangʻich sinflarda soʻz tarkibi necha bosqichda oʻrganiladi?", "4 bosqich"],
    answer: 3,
  },
  {
    question: "3 bosqich",
    options: ["2 bosqich", "5 bosqich", "Soʻzning eng kichik, boʻlinmaydigan maʼnoli qismi ... . Fikrni toʻldiring.", "Morfema"],
    answer: 3,
  },
  {
    question: "Oʻzak morfema",
    options: ["Affiksal morfema", "Soʻz yasovchi morfema", "Grammatik mashqlar necha guruhga boʻlinadi?", "2"],
    answer: 3,
  },
  {
    question: "3",
    options: ["4", "6", "Grammatik mashqlarning guruhlari toʻgʻri berilgan qatorni toping.", "Morfologik, sintaktik"],
    answer: 3,
  },
  {
    question: "Leksik, morfologik",
    options: ["Leksik, sintaktik", "Grammatik, leksik", "Nechanchi sinflarda soʻz birikmasini ajratishga ahamiyat beriladi?", "3-4-sinf"],
    answer: 3,
  },
  {
    question: "2-3- sinf",
    options: ["1-4- sinf", "1-2-sinf", "Boshlangʻich sinflarda tilga oid tushunchalarni shakllantirish jarayoni necha bosqichga boʻlinadi?", "4"],
    answer: 3,
  },
  {
    question: "3",
    options: ["5", "2", "Soʻzni boʻgʻinlarga toʻgʻri va tez boʻlish koʻnikmasini hosil qilish qaysi bosqichning muhim mashqlari qatoriga kiradi?", "1-sinf"],
    answer: 3,
  },
  {
    question: "2-sinf",
    options: ["3-sinf", "4-sinf", "Oʻzbek grafikasining yetakchi tamoyilini belgilang.", "Boʻgʻin tamoyili"],
    answer: 3,
  },
  {
    question: "Oʻqish tamoyili",
    options: ["Yozish tamoyili", "Analiz tamoyili", "Qaysi metodda oʻquvchi tayyor qoida-taʼrif bilan tanishadi va uning mohiyatini til dalillari asosida ochadi?", "Deduksiya metodi"],
    answer: 3,
  },
  {
    question: "Induksiya metodi",
    options: ["Analiz-sintez metodi", "Analiz metodi", "Qaysi metodda oʻquvchilar oʻqituvchi tavsiya etgan til dalillarini kuzatadi, tahlil qiladi va shu asosda xulosa va taʼriflar keltirib chiqaradi?", "Induksiya metodi"],
    answer: 3,
  },
  {
    question: "Analiz-sintez metodi",
    options: ["Deduksiya metodi", "Analiz metodi", "Savod oʻrgatish darslariga rus-tuzem maktablari va tatar oʻqituvchilarining faoliyati orqali kirib kelgan metodni belgilang.", "Analiz - sintez metodi"],
    answer: 3,
  },
  {
    question: "Deduksiya metodi",
    options: ["Induksiya metodi", "Analiz metodi", "Muammoli oʻqitish metodiga kim asos solgan?", "Dyun"],
    answer: 3,
  },
  {
    question: "Ushiniskiy",
    options: ["K. Qosimova", "Tomson", "Darsga qoʻyiladigan umumiy talablar nechta?", "5"],
    answer: 3,
  },
  {
    question: "4",
    options: ["6", "3", "Darsning umumiy tasnifi toʻgʻri berilgan javobni belgilang", "Maktabda dars oʻquv-tarbiya jarayonini tashkil qilishning asosiy shakli hisoblanadi."],
    answer: 3,
  },
  {
    question: "Maktabda dars tarbiya jarayonini tashkil qilishning asosiy shakli hisoblanadi",
    options: ["Maktabda dars oʻquv jarayonini tashkil qilishning asosiy shakli hisoblanadi.", "Maktabda dars oʻquv-tarbiya jarayonini tashkil qilishning qoʻshimcha shakli hisoblanadi.", "Sinfdan tashqari oʻqish darslarida yangi kitoblar tavsiya etishdan oldin oʻquvchilarning qaysi imkoniyatlari hisobga olinadi?", "Oʻqigan kitoblari"],
    answer: 3,
  },
  {
    question: "Qiziqadigan mavzulari",
    options: ["Oʻquvchilarning faolligi", "Nutqiy imkoniyatlari", "Mustaqil oʻqish malakasini shakllantirish necha bosqichga boʻlinadi?", "3"],
    answer: 3,
  },
  {
    question: "4",
    options: ["2", "5", "Mustaqil oʻqish malakasini shakllantirishning asosiy bosqichi nechanchi sinflarga toʻgʻri keladi?", "2-4-sinflar"],
    answer: 3,
  },
  {
    question: "1-2-sinflar",
    options: ["3-4-sinflar", "1-3-sinflar", "Maktablarda nechanchi yildan boshlab maxsus STOʻ darslar tashkil etilgan?", "1959"],
    answer: 3,
  },
  {
    question: "1960",
    options: ["1958", "1969", "Savod oʻrgatish jarayonida STOʻ qanday tashkil qilinadi?", "Haftadagi oxirgi alifbe darsining 17-20 daqiqasi ajratiladi"],
    answer: 3,
  },
  {
    question: "Haftadagi birinchi alifbe darsining 17-20 daqiqasi ajratiladi",
    options: ["Haftadagi ikkinchi alifbe darsining 17-20 daqiqasi ajratiladi", "Haftadagi alifbe darsining 45 daqiqasi ajratiladi", "Nechanchi sinflarda “Xalq oʻgʻzaki ijodi” boʻlimi tarkibida “Maqollar” mavzusi alohida oʻrganiladi?", "3-4-sinflar"],
    answer: 3,
  },
  {
    question: "1-2-sinflar",
    options: ["2-3-sinflar", "1-3-sinflar", "Sheʼr janridagi asarlarni yodlashni zerikarli mashgʻulotga aylantiruvchi omilni belgilang.", "Sheʼriy ohangni his qilmaslik, matndagi soʻzlarning maʼnosini toʻla tushunib yetmaslik"],
    answer: 3,
  },
  {
    question: "Sheʼriy ohangni his qilmaslik, matndagi soʻzlarning maʼnosini qisman tushunib yetmaslik",
    options: ["Sheʼriy ohangni his qilmaslik, matndagi soʻzlarning tarjimasini toʻla tushunib yetmaslik", "Sheʼriy jarangdorlikni his qilmaslik, matndagi soʻzlarning maʼnosini toʻla tushunib yetmaslik", "Grafik malaka hosil qilish qaysi koʻnikmani oʻrgatish jarayonida amalga oshiriladi?", "Yozuvga oʻrgatish"],
    answer: 3,
  },
  {
    question: "Oʻqishga oʻrgatish",
    options: ["Boʻgʻin koʻchirishga oʻrgatish", "Yodlashga oʻrgatish", "Grafik malaka ... . Fikrni toʻldiring.", "Qoʻl harakatlar malakasidir"],
    answer: 3,
  },
  {
    question: "Nutq malakasidir",
    options: ["Morfologik malakasidir", "Sintaktik malakasidir", "Ogʻzaki va yozma insho ustida ishlash necha bosqichga boʻlinadi?", "3"],
    answer: 3,
  },
  {
    question: "4",
    options: ["2", "6", "Insho yozish jarayonida yoʻl qoʻyiladigan mantiqiy xatolar necha xil boʻladi?", "2"],
    answer: 3,
  },
  {
    question: "4",
    options: ["3", "5", "Nechanchi sinfda ot ustida ishlashning asosiy vazifasi fikr bayon qilishda otning kelishik shakllaridan ongli foydalanish va kelishik qoʻshimchalarini toʻgʻri yozishga oʻrgatish hisoblanadi?", "4-sinf"],
    answer: 3,
  },
  {
    question: "2-sinf",
    options: ["3-sinf", "1-sinf", "Boshlangʻich sinf ona tili darslarida grammatika va orfografiyani bir-biriga bogʻliq holda oʻrganilishini koʻrsatadigan omilni belgilang.", "Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, sifat, son, feʼl va kishilik olmoshlari mavzulari ichiga kiritilganligi"],
    answer: 3,
  },
  {
    question: "Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, sifat, son, va kishilik olmoshlari mavzulari ichiga kiritilganligi",
    options: ["Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, sifat, son, feʼl va mavzulari ichiga kiritilganligi", "Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, son, feʼl va kishilik olmoshlari mavzulari ichiga kiritilganligi", "Boshlangʻich sinflarda gap ustida ishlashni shartli ravishda 5 yoʻnalishga boʻlgan metodistni belgilang", "T. G. Ramzayeva"],
    answer: 3,
  },
  {
    question: "K. Qosimova",
    options: ["T.G. Yegorov", "N. I. Kudriyashev", "“Ustodi avval” kitobining muallifi kim?", "Saidrasul Saidazizov"],
    answer: 3,
  },
  {
    question: "Abdulla Avloniy",
    options: ["Rohatoy Safarova", "Karima Qosimova", "Analitik-sintetik tovush metodi tashkiliy tomondan necha davrga boʻlinadi?", "2"],
    answer: 3,
  },
  {
    question: "4",
    options: ["3", "5", "Analitik-sintetik tovush metodi psixolingvistik nuqtai nazaridan necha xil mashgʻulotga eʼtibor qaratadi?", "3"],
    answer: 3,
  },
  {
    question: "5",
    options: ["4", "2", "Analitik-sintetik tovush metodining shakllanish va tashkil topish jarayonining nechta tamoyili mavjud?", "3"],
    answer: 3,
  },
  {
    question: "2",
    options: ["7", "5", "Tayyorlov davrida bolalarning nutqiy tayyorgarligini oʻrganish uchun ulardagi necha turdagi koʻnikmalarini aniqlash tavsiya etiladi?", "6"],
    answer: 3,
  },
  {
    question: "5",
    options: ["4", "3", "Ovozli oʻqishning qanday usullari mavjud?", "Yakka, joʻr va rollarga boʻlib oʻqish"],
    answer: 3,
  },
  {
    question: "Yakka va joʻr boʻlib oʻqish",
    options: ["Joʻr va rollarga boʻlib oʻqish", "Yakka va rollarga boʻlib oʻqish", "Boshlangʻich sinf oʻqituvchilarida fikr qaysi jarayonda shakllantiriladi?", "Nutq jarayonida"],
    answer: 3,
  },
  {
    question: "Tafakkur jarayonida",
    options: ["Yozuv jarayonida", "STOʻ da", "Kichik yoshdagi oʻquvchilar adabiy qahramonga necha xil munosabatda boʻladilar?", "2"],
    answer: 3,
  },
  {
    question: "4",
    options: ["3", "5", "Izohli o‘qishga kim asos solgan?", "Ushiniskiy"],
    answer: 3,
  },
  {
    question: "Komeniskiy",
    options: ["Yegorov", "K. Qosimova", "Izohli oʻqish nima?", "Ongli, tushunib, oʻylab oʻqish"],
    answer: 3,
  },
  {
    question: "Ongli, tushunib, tez oʻqish",
    options: ["Ongli, tushunib, shivirlab oʻqish", "Ongli, tushunib, ichda oʻqish", "Izohli oʻqish samarali boʻlishi uchun qaysi tamoyillarga amal qilinishini kerak?", "Oʻqishni hayot bilan bogʻliq holda, taassurotlarga asoslanib va koʻrgazmali tashkil qilish"],
    answer: 3,
  },
  {
    question: "Oʻqishni hayot bilan bogʻliq holda, taassurotlarga asoslanib va anʼanaviy tashkil qilish",
    options: ["Oʻqishni hayot bilan bogʻliq boʻlmagan holda, taassurotlarga asoslanib va koʻrgazmali tashkil qilish", "Oʻqishni hayot bilan bogʻliq holda, taassurotlarga asoslanmagan va koʻrgazmali tashkil qilish", "N.I.Kudryashev ijodiy o‘qish metodi tarkibiga necha turdagi ish usullarini kiritgan?", "4"],
    answer: 3,
  },
  {
    question: "3",
    options: ["2", "7", "Boshlang‘ich ta’limda mantiqiy va adabiy o‘qish mukammal o‘zlashtirilgandan so‘ng, o‘quvchilar o‘qishning qaysi ko‘nikmasini o‘zlashtirishga o‘tadilar?", "Ifodali o‘qish"],
    answer: 3,
  },
  {
    question: "Tez o‘qish",
    options: ["Ongli o‘qish", "Yodlash", "She’riy asarlarni ifodali o‘qishda eng muhim omillarni belgilang.", "Ohang va intonatsiya"],
    answer: 3,
  },
  {
    question: "Ritm va nutq",
    options: ["Takrorlash va yod olish", "Qismlarga bo‘lib o‘qish", "Punktuatsiya qaysi qoidalarga asoslanadi?", "Semantik,sintaktik, intonatsion"],
    answer: 3,
  },
  {
    question: "Sintaktik, grammatik,semantik",
    options: ["Semantik, intonatsion, grammatik", "Leksik, grammatik,semantik", "Savod oʻrgatish darslariga rus-tuzem maktablari va tatar oʻquvchilarining faoliyati orqali kirib kelgan metod qaysi?", "Analiz-sintez"],
    answer: 3,
  },
  {
    question: "Induksiya",
    options: ["Deduksiya", "Savol-javob", "Boshlangʻich sinflarda qoidasi berilmaydigan murakkab tushuncha nima ?", "Boʻgʻin"],
    answer: 3,
  },
  {
    question: "Tovush",
    options: ["Harf", "Chiziqcha", "Soʻz tarkibi necha bosqichda oʻrganiladi?", "4"],
    answer: 3,
  },
  {
    question: "5",
    options: ["6", "3", "Soʻz tarkibi ustida ishlash nechanchi sinflarda?", "3-4- sinflar"],
    answer: 3,
  },
  {
    question: "1-2 - sinflar",
    options: ["1-4-sinflar", "2-3- sinflar", "Otlarning birlik va koʻplikda qoʻllanishi qaysi usulidan foydalanib tushuntiriladi?", "Taqqoslash"],
    answer: 3,
  },
  {
    question: "Solishtirish",
    options: ["Aniqlashtirish", "Farqlash", "Boshlangʻich taʼlimda olmoshning qaysi turi o‘rganiladi?", "Kishilik"],
    answer: 3,
  },
  {
    question: "Koʻrsatish",
    options: ["Belgilash", "Boʻlishsizlik", "Oʻquvchilarga gap haqida elementar tushunchalar nechanchi sinfdan boshlab beriladi?", "1-sinf"],
    answer: 3,
  },
  {
    question: "2-sinf",
    options: ["Savod oʻrgatish davri", "1-sinf 2- yarim yillik", "Diktantlar maqsadiga koʻra necha xil bo‘ladi?", "2"],
    answer: 3,
  },
  {
    question: "5",
    options: ["3", "8", "Oʻquvchi uchun maktabda muvaffaqiyatli taʼlim olish quroli nimada?", "Nutq"],
    answer: 3,
  },
  {
    question: "Til",
    options: ["Darslik", "Grammatika", "Oʻqilgan asarni qisqartirib hikoya qilishga nechanchi sinfdan boshlab oʻrgatiladi?", "2-sinf"],
    answer: 3,
  },
  {
    question: "3-sinf",
    options: ["Savod oʻrgatish davri", "4-sinf", "Oʻqish darslarida qaysi metod turi keng qoʻllaniladi?", "Reproduktiv"],
    answer: 3,
  },
  {
    question: "Izlanish",
    options: ["Deduksiya", "Suhbat", "Ogʻzaki qayta hikoylab, soʻzlab berish asar bilan tanishtirishning nechanchi bosqichi hisoblanadi ?", "3- bosqich"],
    answer: 3,
  },
  {
    question: "1-bosqich",
    options: ["2- bosqich", "Tayyorgarlikdan davridan keyin", "Xalq ogʻzaki shakllaridan eng qadimiy shakli?", "Maqol"],
    answer: 3,
  },
];

module.exports = questions;
