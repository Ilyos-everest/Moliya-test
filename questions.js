const questions = [
  {
    question: 'Qaysi to`plam A va B to`plamlar uchun universal hisoblanadi?',
    options: ['AUB', 'B\\A', 'A∩B', 'A\\B'],
    answer: 0,
  },
  {
    question: 'Qaysi to`plam A={0,1,2,3,4,5} B={3,4,5,6,7} uchun universal hisoblanadi?',
    options: ['{0,1,2,3}', '{Ø}', '{0,1,2,3,4,5,6,7}', '{0,1,2,…,6}'],
    answer: 2,
  },
  {
    question: 'Qaysi to`plam X={1,2,3,4,5,6,7} to`plamining to`plam ostisi hisoblanadi?',
    options: ['{1,2,3}', '{0,1,2,3}', '{6,8,9,10}', '{5,6,7,8}'],
    answer: 0,
  },
  {
    question: 'Agar A=(-2;3) va B=[-4;1] bo’lsa A∩B ni toping.',
    options: ['( -2;1 )', '(-2;1]', '[-4;3]', '[-4;3)'],
    answer: 1,
  },
  {
    question: '(A∩B) U (A∆B) nimaga teng?',
    options: ['A∆B', 'A\\B', 'A∩B', 'AUB'],
    answer: 3,
  },
  {
    question: 'Agar A∩B= Ø bo`lsa (AUB)\\B nimaga teng?',
    options: ['B', 'A\\B', 'B\\A', 'A'],
    answer: 3,
  },
  {
    question: 'Agar A={1;5;6;8;10}, B={-5;3;4;5;8;9;10} bo`lsa A∩B nimaga teng?',
    options: ['{1;-5;5;8}', '{5;6;10;9}', '{3;4;9}', '{5,8,10}'],
    answer: 3,
  },
  {
    question: 'Z\\N ayirmasi nimaga teng?',
    options: ['(-∞;0)', '{0;-1;-2;…}', '{-1;-2;…}', 'To`g`ri javob yo`q'],
    answer: 1,
  },
  {
    question: 'Qaysi to`plamning o`zida qolgan barcha to`plamlar mujassam?',
    options: ['С', 'N', 'Q', 'R'],
    answer: 0,
  },
  {
    question: 'Qaysi to`plam qolgan barcha to`plamlarning to`plam ostisi hisoblanadi?',
    options: ['N', 'Z', 'R', 'Q'],
    answer: 0,
  },
  {
    question: 'Amallarning qaysi biri to`plam ustidagi amal hisoblanmaydi?',
    options: ['kon`yunksiya', 'Birlashma', 'Simmetrik ayirma', 'Kesishma'],
    answer: 0,
  },
  {
    question: 'O`zida mujassam bo`lgan qaysi elementlar ikki to`plamning simmetrik ayirmasi deyiladi?',
    options: ['A to`plam lekin B to`plamning elementlariga ega emas', 'Bir vaqtda A to`plam va B to`plam', 'A\\B ayirmasi yoki B\\A ayirmasi', 'B to`plam lekin A to`plamning elementlariga ega emas'],
    answer: 2,
  },
  {
    question: 'O`zida mujassam bo`lgan qaysi elementlar to`plami B\\A to`plamining ikki ayirmasi deyiladi?',
    options: ['B to`plam lekin A to`plamning elementlariga ega emas', 'A to`plam yoki B to`plam', 'A to`plam lekin B to`plamning elementlariga ega emas', 'Bir vaqtda A to`plam va B to`plam'],
    answer: 0,
  },
  {
    question: 'O`zida mujassam bo`lgan qaysi elementlar to`plami A\\B to`plaminig ikki ayirmasi deyiladi?',
    options: ['B to`plam lekin A to`plamning elementlariga ega emas', 'Birvaqtda A to`plam va B to`plam', 'A to`plam yoki B to`plam', 'A to`plam lekin B to`plamning elementlariga ega emas'],
    answer: 3,
  },
  {
    question: 'O`zida mujassam bo`lgan qaysi elementlar to`plami ikki to`plamning kesishmasi deyiladi?',
    options: ['Bir vaqtda A to`plam va B to`plam', 'A to`plam yoki B to`plam', 'A to`plam lekin B to`plamning elementlariga ega emas', 'B to`plam lekin A to`plamning elementlariga ega emas'],
    answer: 0,
  },
  {
    question: 'O`zida mujassam bo`lgan qaysi elementlar to`plami ikki to`plamning birlashmasi deyiladi?',
    options: ['Birvaqtda A to`plam va B to`plam', 'A to`plam lekin B to`plamning elementlariga ega emas', 'B to`plam lekin A to`plamning elementlariga ega emas', 'A to`plam yoki B to`plam'],
    answer: 3,
  },
  {
    question: 'Qachon A to`plamdan B to`plamgacha bo`lgan to`ldirish amali mumkin bo`ladi?',
    options: ['A\\B=Ø', 'B\\A= Ø', 'A∩B= Ø', 'A⊂B'],
    answer: 2,
  },
  {
    question: 'Klassifikatsiya to`plami bu…',
    options: ['To`plam ostini belgilash', 'To`plamlarni sinflarga bo`lish', 'Universal to`plamni topish', 'To`plamlarni sinflarga birlashtirish'],
    answer: 1,
  },
  {
    question: 'Ikki to`plam berildi. A=(4;5], B=[2;3). A\\B ni toping.',
    options: ['(2;4)', '(4;5)', '[2;3)', '(4;5]'],
    answer: 3,
  },
  {
    question: 'Ikki to`plam berildi A=[-2;-1], B=(0;2). A∩B ni toping.',
    options: ['[-2;-1]', '(0;1]', 'Ø', '(0;2)'],
    answer: 2,
  },
  {
    question: 'To’plamlarning dekart ko’paytmasi deb nimaga aytiladi?',
    options: ['Berilgan to`plamlarning hech bo’lmaganda bittasiga tegishli bo’lgan elementlaridan tuzilgan to`plam', 'Berilgan to`plamlar umumiy elementga ega bo`lsa', 'Birinchi elementi A to`plamdan, ikkinchi elementi B to`plamdan olingan (a,b) ko’rinishidagi barcha tartiblangan juftliklar to`plamga', 'Ikki to`plam elementlari orasidagi bir manoli moslik bor bo`lsa'],
    answer: 2,
  },
  {
    question: 'To`plamlarni sinflarga ajralishiga nechta shart bajarilishi kerak?',
    options: ['3', '4', '2', '5'],
    answer: 2,
  },
  {
    question: 'Ах(ВС)=?',
    options: ['Ах(В∩С)=(AхВ )x(АхС ).', 'Ах(В С)=(AхВ )∩(АхС ).', 'Ах(В∩С)=(AхВ )∩(АхС ).', 'Ах(ВС)=(AхВ )(АхС ).'],
    answer: 3,
  },
  {
    question: 'Ах(В∩С)=?',
    options: ['Ах(В∩С)=(AхВ )∩(АхС ).', 'Ах(ВС)=(AхВ )∩(АхС ).', 'Ах(В∩С)=(AхВ )*(АхС ).', 'Ах(ВС)=(AхВ )(АхС ).'],
    answer: 0,
  },
  {
    question: '{1, 3, 5} to’plamining barcha qism to’plamini ko’rsating.',
    options: ['{3,5,1}', '{3}, {5}, {1}, {3,5,1}', '{}, {3}, {5}, {1}, {3,5}, {3,1}, {5,1}, {3,5,1}', '{3}, {5}, {1}, {3,5}, {3,1}, {5,1}, {3,5,1}'],
    answer: 2,
  },
  {
    question: 'Teng to’plamlarni ko’rsating.',
    options: ['va', 'va', 'va', 'va'],
    answer: 0,
  },
  {
    question: 'To`plamlar qachon teng bo`ladi?',
    options: ['A to`plami B to`plamining qism to`plami bo`lsa', 'A va B to`plamlari cheksiz bo`lsa', 'A to`plami B ning qism to`plami va B to`plami A ning qism to`plami bo`lsa', 'A va B to`plamlari cheksiz bo`lsa'],
    answer: 2,
  },
  {
    question: 'Qism to`plam deb nimaga aytiladi?',
    options: ['Agar A to`plamning ayirim elementlari B to`plamda elementi bo`lsa', 'A va B to`plamlarining umumiy elementlari bor bo`lsa', 'Agar A to`plamning barcha elementlari B to`plamga tegishli bo`lsa', 'A va B to`plamlari teng bo`lsa'],
    answer: 2,
  },
  {
    question: 'A={1,2,3,4,5,6} to`plamlarining qism to`plamini toping.',
    options: ['B={0,1,2}', 'B={5,6,7}', 'B={2,4,6,8}', 'B={1,3,5}'],
    answer: 3,
  },
  {
    question: 'Cheksiz to`plamlar qanday usulda beriladi?',
    options: ['xohlagan xossalarini ko’rsatish orqali', 'Xarakteristik xossalarini ko’rsatish orqali', 'Eyler-Venn diagrammalari bilan', 'Elementlarini sanab ko’rsatish yo’li bilan'],
    answer: 1,
  },
  {
    question: 'Bo’sh to`plam deb qanday to`plamga aytamiz?',
    options: ['Cheksiz to`plam', 'Chekli to`plam', 'Hech bir elementga ega bo’lmagan to`plam', 'Natural sonlar to`plami'],
    answer: 2,
  },
  {
    question: 'Chekli to`plamlarning dekart ko’paytmasi elementlarining sonini topishga imkoniyat beradigan qoida ...',
    options: ['ko’paytma qoidasi deb ataladi.', 'taqqoslash qoidasi deb ataladi.', 'qo’shish qoidasi deb ataladi', 'bo’lish qoidasi deb ataladi.'],
    answer: 0,
  },
  {
    question: 'To`plamlar qanday harflar bilan belgilanadi?',
    options: ['Lotin alifbosining kichik harflari bilan', 'Arab alifbosining bosh harflari bilan', 'Lotin alifbosining bosh harflari bilan', 'Grek alifbosining bosh harflari bilan'],
    answer: 2,
  },
  {
    question: 'To`plam elementlari qanday harflar bilan belgilanadi?',
    options: ['Lotin alifbosining bosh harflari bilan', 'Arab alifbosining kichik harflari bilan', 'Lotin alifbosining kichik harflari bilan', 'Grek alifbosining kichik harflari bilan'],
    answer: 2,
  },
  {
    question: 'Quyidan chegaralangan to`plamni aniqlang?',
    options: ['R', 'Z', 'Q', 'N'],
    answer: 3,
  },
  {
    question: ', to`plamlari qanday munosabatda?',
    options: ['Qarama-qarshi to’plamlar', 'Bo’sh to’plamlar', 'Qism to’plamlar', 'Teng to’plamlar'],
    answer: 3,
  },
  {
    question: 'Butun sonlar to`plamini aniqlang',
    options: ['{…, -2, -1, 0, 1, 2,…}', '{1,2,3,…}', '{p/n; p-butun son, n-natural son}', 'R'],
    answer: 0,
  },
  {
    question: 'To`plamlar berilish usullari nechta?',
    options: ['3', '5', '4', '2'],
    answer: 3,
  },
  {
    question: 'N - natural sonlar to’plami, Z - butun sonlar to’plami, Q - ratsional sonlar to’plami, R - haqiqiy sonlar to’plami bo’lsa, shulardan qaysi biri universal to’plam vazifasini o’taydi?',
    options: ['Q', 'N', 'Z', 'R'],
    answer: 3,
  },
  {
    question: 'P = {16 ning natural bo’luvchilari } va Q = { 24 ning natural bo’luvchilari} bo’lsa, P∩Q ni toping.',
    options: ['{ 1,2,4,8}', '{ 3,8,16}', '{ 2,3,6 }', '{ 3,4,6}'],
    answer: 0,
  },
  {
    question: '24 ning karralilari to’g’ri yozilgan javobni ko’rsating.',
    options: ['{1,2,4,6,8,12}', '{2,4,8,12 }', '{ 1,2 4,6,8}', '{24,48,72,96,… }'],
    answer: 3,
  },
  {
    question: 'Quyidagilardan qaysi biri mulohaza bo’ladi?',
    options: ['Qor yog’dimi?', 'Ertaga soat nechada kelasan?', 'Sening bo’ying necha santimetr?', 'Men bugun 5 baho oldim.'],
    answer: 3,
  },
  {
    question: 'Ishchining oyligi 20%, keyin 30% oshirildi. Oylik 2 yil davomida necha foizga ortgan?',
    options: ['10', '60', '56', '50'],
    answer: 3,
  },
  {
    question: '144 sonining natural bo’luvchilari sonini toping.',
    options: ['18', '8', '15', '24'],
    answer: 2,
  },
  {
    question: 'U={ 1,2,3,4,5,6,7} va A={2,4,5,6} bo’lsa, A to’plamning to’ldiruvchisini toping.',
    options: ['{7, 3}', '{7, 3, 5}', '(1, 7)', '{1, 3, 7}'],
    answer: 3,
  },
  {
    question: 'Agar A={2,3,7, 8, 13} va B={2,3, 4, 5, 8, 18} bo’lsa, AUB =?',
    options: ['{2, 5, 8, 13}', '{2, 3, 5, 7, 8, 18,}', '{2, 3, 8}', '{2, 3, 4, 5, 7, 8, 13, 18}'],
    answer: 3,
  },
  {
    question: '1 dan 60 gacha bo’lgan sonlar orasda 2 ham, 7 ga ham bo’linmaydiganlari nechta?',
    options: ['26', '24', '30', '29'],
    answer: 0,
  },
  {
    question: 'Masalani yeching: 8000000 so’m yiliga 6% stavkasida 2 yilga olingan bo’lsa, foiz to’lovini toping.',
    options: ['9600', '960000', '960', '96'],
    answer: 1,
  },
  {
    question: '30 ta turistdan 20 tasi ingliz tilini bilishadi, 15 tasi fransuz tilini bilishadi. Shu turistlarning nechtasi ikkala tilni ham bilishadi?',
    options: ['10', '5', '15', '20'],
    answer: 1,
  },
  {
    question: 'Teng yonli uchburchakning burchaklari 3:4:3 nisbatda bo’lsa, uning uchining bissektrisasi va yon tomoni orasidagi buchakni toping.',
    options: ['36', '54', '72', '48'],
    answer: 0,
  },
  {
    question: 'Aylanish jismlari to’g’ri ko’rsatilgan javobni ko’rsating.',
    options: ['shar, silindr, konus', 'konus, silindr, kub', 'silindr, piramida, shar', 'Shar, kub, piramida'],
    answer: 0,
  },
  {
    question: 'A={a,b,c} to’plam nechta qism to’plamga ega?',
    options: ['4', '6', '3', '8'],
    answer: 3,
  },
  {
    question: 'Ayrim mulohazalarda o’zgaruvchilar qatnashib, shu o’zgaruvchilar orniga aniq qiymatlarni qo’ysak, mulohaza hosil bo’ladi. Bunday mulohaza ……deyiladi.',
    options: ['Kvantor', 'Sofizm', 'implikatsiya', 'Predikat'],
    answer: 3,
  },
  {
    question: 'P={32 ning natural bo’luvchilari } va Q={48 ning natural bo’luvchilari} bo’lsa, P va Q ni kesishmasini toping',
    options: ['{ 2,3,6 }', '{ 1,2,4,8,16}', '{ 3,4,6}', '{ 3,8,16}'],
    answer: 1,
  },
  {
    question: '48 ning karralilari to’g’ri yozilgan javobni ko’rsating',
    options: ['{2, 4, 8, 12 }', '{1, 2, 4, 6, 8, 12}', '{1, 2, 4, 6, 8}', '{ 48, 96, 144, 192,… }'],
    answer: 3,
  },
  {
    question: 'Quyidagilardan qaysi biri mulohaza bo’ladi?',
    options: ['Ertaga soat nechada kelasan?', 'Bugun havo issiq bo’ldi.', 'Sening yoshing nechada?', 'Qor yog’dimi?'],
    answer: 1,
  },
  {
    question: 'Ishchining oyligi 15% keyin 30% oshirildi. Oylik 2 yil davomida necha foizga ortgan?',
    options: ['49,5%', '35 %', '60,2%', '49,1 %'],
    answer: 0,
  },
  {
    question: '192 sonining natural bo’luvchilari sonini toping.',
    options: ['18', '28', '24', '14'],
    answer: 3,
  },
  {
    question: 'U={ 1,2 ,3,4,5,6,7,9,23} va A={3,4,5,6,7} bo’lsa, A ning U gacha to’ldiruvchisini toping.',
    options: ['{1, 3, 23}', '(1, 9, 23)', '{ 1, 3, 7}', '{1, 2, 9, 23}'],
    answer: 3,
  },
  {
    question: 'Agar A={2,3,7,8,13,15} va B={2,3, 4,5, 8, 13,23,25} bo’lsa, Aning Bgacha to’ldiruvchisini toping.',
    options: ['{2, 3, 7, 8}', '{2, 3, 5, 8, 13}', '{2, 3, 8, 13}', '{2, 3, 7, 8}'],
    answer: 2,
  },
  {
    question: '1 dan 80 gacha bo’lgan sonlar orasda 2ga ham, 7 ga ham bo’linmaydigan sonlar nechta?',
    options: ['34', '46', '32', '24'],
    answer: 3,
  },
  {
    question: 'Masalani yeching 6000000 so’m yiliga 8% stavkasida 2 yilga olingan bo’lsa, foiz to’lovini toping.',
    options: ['9600', '96', '960000', '960'],
    answer: 2,
  },
  {
    question: '45 ta turistdan 25 tasi ingliz tilini biladi, 28 tasi fransuz tilini bilishadi. Bu turistlar boshqa tilni bilishmasa, shu turistlarning nechtasi ikkala tilni ham bilishadi?',
    options: ['60', '15', '53', '8'],
    answer: 3,
  },
  {
    question: 'Ko’pyoqlar to’g’ri ko’rsatilgan javobni ko’rsating.',
    options: ['shar, kub, piramida', 'Konus, silindr, kub', 'Silindr, piramida, shar', 'Piramida, kub, prizma, parallelepiped'],
    answer: 3,
  },
  {
    question: 'Ayrim mulohazalarda o’zgaruvchilar qatnashib, shu o’zgaruvchilar o’rniga aniq qiymatlarni qo’ysak, mulohaza hosil bo’ladi. Bunday mulohaza ……deyiladi.',
    options: ['Sofizm', 'Implikatsiya', 'Kvantor', 'Predikat'],
    answer: 3,
  },
  {
    question: 'Detal 1:5 masshtabdagi chizmada 2,1 sm uzunlikka ega. Shu detal 1:3,5 masshtabdagi chizmada qancha (sm) uzunlikka ega bo‘ladi?',
    options: ['2', '3', '3,1', '3\\5'],
    answer: 1,
  },
  {
    question: 'Natural sonlar uchun quyida keltirilgan mulohazalardan qaysi biri noto‘g‘ri?',
    options: ['Agar ikki qo‘shiluvchidan biri 11 ga bo‘linib, ikkinchisi 11 ga bo‘linmasa, ularning yig‘indisi 11 ga bo‘linmaydi.', 'Berilgan sonlar bo‘linadigan sonlarning eng kattasi ularning eng katta umumiy bo‘luvchisi bo‘ladi.', '3 ga bo‘lingan son 6 ga ham bo‘linadi.', 'Bir vaqtda 3 va 5 ga bo‘linadigan son 15 ga bo‘linadi.'],
    answer: 2,
  },
  {
    question: 'Agar kamayuvchini 30 ta va ayriluvchini 12 ta kamaytirilsa, ayirma qanday o‘zgaradi?',
    options: ['24 ta ortadi', '12 ta ortadi', '18 ta kamayadi', '12 ta kamayadi'],
    answer: 2,
  },
  {
    question: 'Agar 0 < k < m < n bo‘lsa, | n − m |−| n + k |−| m − k | ni soddalashtiring.',
    options: ['− 2m', '2k− 2n', '− 2n', '2m− 2k'],
    answer: 0,
  },
  {
    question: 'Soddalashtiring: a(b+c-bc)-b(c+a-ac)-c(b-a).',
    options: ['2ac-2bc', '2bc', '2abc', '2ac'],
    answer: 0,
  },
  {
    question: 'Berildi ikki to`plam A=[-2;-1], B(0;2). A∩B ni toping.',
    options: ['(0;2)', 'Ø', '[-2;-1]', '(0;1]'],
    answer: 1,
  },
  {
    question: 'Berildi ikki to`plam A=(4;5], B[2;3). A\\B ni toping.',
    options: ['(4;5)', '[2;3)', '(2;4)', '(4;5]'],
    answer: 3,
  },
  {
    question: 'Berildi ikki to`plam A=[-2; 3,5] B(-2,5; 0). AUB ni toping.',
    options: ['[-3;5; 0)', '[-3;5; -2;5]', '(-3; 0)', '(-2,5; 3,5]'],
    answer: 3,
  },
  {
    question: 'Soddalashtiring: a(b+c-bc)-b(c+a-ac)-c(b-a)',
    options: ['2bc', '2ac', '2ac-2bc', '2abc'],
    answer: 2,
  },
  {
    question: 'Moslikning grafi deb nimaga aytiladi?',
    options: ['Strelkadan iborat chizma', 'Nuqtalardan iborat chizma', 'Moslikning grafigi', 'Uchlari va strelkalari bilan belgilangan berilgan moslikni tasvirlovchi nuqtalardan iborat chizma'],
    answer: 1,
  },
  {
    question: 'Agar A={2;5;7;9}, B={2;4;7} bo`lsa quyidagilarning qaysi to`g`ri?',
    options: ['A\\B={5}', 'A\\B={9}', 'To`g`ri javob yo`q', 'A\\B={1;2;3}'],
    answer: 2,
  },
  {
    question: 'Agar A – barcha juft sonlar to`plami A ={a/a=2n, n ϵ N}, B – barcha toq sonlar to`plami B={b/b=2n-1, n ϵ N} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['AUB=Q', 'AUB=R', 'AUB=Z', 'AUB=N'],
    answer: 3,
  },
  {
    question: 'Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B={5}', 'A\\B={1;2;3}', 'A\\B={9}', 'To`g`ri javob yo`q'],
    answer: 3,
  },
  {
    question: 'Agar A ={1;2}, B={1;2;3} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B={1;3}', 'A\\B{1;2;4}', 'A\\B={1;2;3}', 'A\\B= Ø'],
    answer: 3,
  },
  {
    question: 'Agar A ={1;2;5}, B={3;4} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B= {3;4}', 'A\\B={1;2}', 'A\\B={1;5}', 'A\\B={1;2;5}'],
    answer: 3,
  },
  {
    question: 'Agar A ={1;2;3,} B={3;4;5;6} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B={1;2}', 'A\\B={1;2;3}', 'A\\B={2}', 'A\\B={3;4}'],
    answer: 0,
  },
  {
    question: 'Agar A ={1;2;3;4}, B={1;2} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B={1;2}', 'A\\B={3}', 'A\\B={3;4}', 'A\\B={2}'],
    answer: 2,
  },
  {
    question: 'Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B= {5}', 'A\\B= {2}', 'A\\B={5;9}', 'A\\B= {Ø}'],
    answer: 2,
  },
  {
    question: 'Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['AUB={5;9}', 'AUB={2;7;4}', 'AUB={2;5;7;9}', 'AUB={2;4;5;7;9}'],
    answer: 3,
  },
  {
    question: 'Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A∩B={2;7}', 'A∩B={2;7;4}', 'A∩B={2;4;5;7;9}', 'A∩B={5;9}'],
    answer: 0,
  },
  {
    question: 'Agar A ={2;5;7;9}, B={2;4;7} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['AUB={2;3;4;5;7;9}', 'AUB={2;7;4}', 'AUB={2;5;7;9}', 'A\\B ={5;9}'],
    answer: 3,
  },
  {
    question: 'Agar A ={1,2,3,5}, B={1,5} bo`lsa to’g`ri tenglikni aniqlang.',
    options: ['A\\B={1,5}', 'A\\B={1.2}', 'A\\B={2,3}', 'A\\B={3,5}'],
    answer: 2,
  },
  {
    question: 'Agar A⊂B va B⊂A bo`lsa to’g`ri munosabatni aniqlang.',
    options: ['A≠B', 'A>B', 'A<B', 'A=B'],
    answer: 3,
  },
  {
    question: 'Predikat deb nimaga aytiladi?',
    options: ['Ikkita sodda mulohazalardan tuzilgan muloza', 'O`zgaruvchi qatnashgan va o`zgaruvchi o`rniga qiymatlar qo`yilgandagina rost yoki yolg`on mulohazaga aylanadigan darak gap', 'Rost bo`lganda yolg`on yolg`on bo`lganda rost bo`luvchi mulohaza', 'O`zgaruvch qatnashgan va o`zgaruvchi o`rniga qiymat qo`yib bo`lmaydigan rost yoki yolg`on mulohazaga aytiladigan darak gap'],
    answer: 1,
  },
  {
    question: 'Mulohaza deb nimaga aytiladi?',
    options: ['Rost yoki yolg`onligini aniqlash mumkin bo`lmagan darak gap', 'Rost yoki yolg`onligi bir qiymatli aniqlanadigan so`roq gap', 'Rost yoki yolg`onligi bir qiymatli aniqlanadigan xis xayajon gap', 'Rost yoki yolg`onligi bir qiymatli aniqlanadigan darak gap'],
    answer: 3,
  },
  {
    question: 'Mulohazalar inkori bu',
    options: ['Sodda A va B mulohazalardan tuzilgan (agar A bo`lsa B bo`ladi ) ko`rinishidagi mulohaza', 'Ikkita sodda A, B mulohazalardan tuzilgan (A yoki B) mulohaza', 'Ikkita sodda A, B mulohazalardan tuzilgan (A va B) mulohaza', 'Rost bo`lganda yolg`on, yolg`on bo`lganda rost bo`luvchi mulohaza'],
    answer: 3,
  },
  {
    question: 'Mulohazalar konyunksiyasi bu-',
    options: ['Ikkita sodda A va B mulohazalardan tuzilgan (A va B) mulohaza', 'Ikkita sodda A va B mulohazalardan tuzilgan (A yoki B) mulohaza', 'Rost bo`lganda yolg`on, yolg`on bo`lganda rost bo`luvchi mulohaza', 'Sodda A va B mulohazalardan tuzilgan (agar A bo`lsa B bo`ladi ) ko`rinishidagi mulohaza'],
    answer: 0,
  },
  {
    question: 'Ikkita sodda A, B mulohazalardan tuzilgan “A yoki B” mulohaza qaysi?',
    options: ['Konyunksiya', 'Implekatsiya', 'Dizyunksiya', 'Predikat'],
    answer: 2,
  },
  {
    question: 'Sodda A va B mulohazalardan tuzilgan (agar A bo`lsa B bo`ladi ) ko`rinishidagi mulohaza qaysi',
    options: ['Predikat', 'Konyunksiya', 'Dizyunksiya', 'Implekatsiya'],
    answer: 3,
  },
  {
    question: 'Mototsiklchi va velosipedchi bir tomonga qarab harakat qilishmoqda. Velosipedchining tezligi 12 km/soat, mototsiklchiniki 30 km/soat va ular orasidagi masofa 72 km bo‘lsa, necha soatdan keyin mototsiklchi velosipedchini quvib yetadi?',
    options: ['3', '3,5', '4', '2,5'],
    answer: 2,
  },
  {
    question: 'Sement va qumdan iborat 30 kg qorishmaning 60% ini sement tashkil etadi. Qorishmaning 40% i sementdan iborat bo‘lishi uchun qorishmaga qancha qum qo‘shish kerak?',
    options: ['15', '10', '18', '12'],
    answer: 0,
  },
  {
    question: 'Bir ishchi buyurtmani 6 soatda, boshqasi esa 10 soatda bajaradi (tugatadi). Ular birgalikda 3 soat ishlaganlaridan keyin ishning qancha qismi bajarilmay qolgan bo‘ladi?',
    options: ['1/4', '1/5', '1/3', '2/5'],
    answer: 1,
  },
  {
    question: '9; 10; 15 va 27 sonlaridan nechta o‘zaro tub sonlar jufti hosil qilish mumkin?',
    options: ['4', '6', '3', '2'],
    answer: 3,
  },
  {
    question: '842 sonining o‘ng tomoniga qanday raqam yozilsa, hosil bo‘lgan son 36 ga qoldiqsiz bo‘linadi?',
    options: ['2', '4', '8', '6'],
    answer: 1,
  },
  {
    question: '1 soat 160 minut 5 sekund necha sekunddan iborat?',
    options: ['14 205', '106005', '12205', '13205'],
    answer: 3,
  },
  {
    question: '245, 350, 475, 525 va 625 sonlar berilgan. Shu sonlardan 15 ga qoldiqsiz bo‘linadiganlarining yig‘indisini toping.',
    options: ['525', '875', '870', '1000'],
    answer: 0,
  },
  {
    question: '90 va 300 sonlarining eng kichik umumiy karralisini toping.',
    options: ['900', '80', '18', '10'],
    answer: 0,
  },
  {
    question: '(3p – 3) ∈ N son 1; 2; 3; 6; 9; 18 va 21 ga qoldiqsiz bo‘linadi. p ning eng kichik natural qiymatini toping.',
    options: ['43', '42', '41', '7'],
    answer: 0,
  },
  {
    question: '36455472363 ni 2, 4, 5, 9, 10 va 25 ga bo‘lganda hosil bo‘lgan qoldiqlar yig‘indisini toping.',
    options: ['16', '15', '14', '26'],
    answer: 3,
  },
  {
    question: 'Agar kamayuvchi 36 ta va ayriluvchi 24 ta kamaytirilsa, ayirma qanday o`zgaradi?',
    options: ['12 ta kamayadi', '6 ta ortadi', '12 ta ortadi', 'o`zgarmaydi.'],
    answer: 0,
  },
  {
    question: 'Otasi 40, o`g`li 16 yoshda. Necha yildan keyin otasi o`g`lidan 2 marta katta bo`ladi?',
    options: ['6', '8', '5', '7'],
    answer: 1,
  },
  {
    question: 'Hisoblang: 1 – 2 + 3 – 4 + 5 – 6 + … + 99 – 100',
    options: ['50', '– 50', '5050', '– 5050'],
    answer: 1,
  },
  {
    question: 'Ombordagi ozuqa 4 ta qo`yga 12 kunga yetadi. Shu ozuqa 3 ta qo`yga necha kunga yetadi?',
    options: ['16 kunga', '9 kunga', '18 kunga', '10 kunga'],
    answer: 0,
  },
  {
    question: 'Quyidagi sonlar ichidan eng kichigini ko`rsating: -7; -8,5; -0,008; 0.',
    options: ['-8,5', '-7', '0', '– 0,008'],
    answer: 0,
  },
  {
    question: '-7,5 va 7.5 sonlari orasidagi butun sonlar ko`paytmasini toping ?',
    options: ['678,5', '-567,5', '0', '786,5'],
    answer: 2,
  },
  {
    question: 'Soat 4:30 da soat va minut millari orasidagi burchak necha gradusni tashkil qiladi?',
    options: ['45', '150', '60', '30'],
    answer: 2,
  },
  {
    question: 'Bir qarzdor avval qarzining 1/3 qismini, keyinroq qolgan qismining 1/2 qismini to`ladi. Qarzdor yana 300 so’m to’lab qarzidan to’lab qutildi. Uning qarzi necha so’m bo’lgan?',
    options: ['1200', '900', '1000', '800'],
    answer: 1,
  },
  {
    question: '4-7+8-11+12-15+…+96-99 yig’indini hisoblang.',
    options: ['-72', '-80', '-6', '-75'],
    answer: 0,
  },
  {
    question: 'Ikki sex 690 ta kir yuvish mashinasi ishlab chiqarishi kerak. Birinchi sex ishlab chiqargan mahsulotning 1/4 qismi, ikkinchi sex ishlab chiqargan mahsulotning 50% iga teng. Birinchi sex qancha mahsulot ishlab chiqargan?',
    options: ['240', '180', '460', '540'],
    answer: 2,
  },
  {
    question: 'x ning y ga nisbati 9:7 kabi, y ning z ga nisbati 14:15 kabi. z ning necha foizini x tashkil etadi?',
    options: ['180', '60', '120', '140'],
    answer: 3,
  },
  {
    question: 'To ‘rtta sonning yig‘indisi 161 ga teng. Ulardan dastlabki uchtasi 4, 5 va 8 sonlariga to‘g‘ri proporsional ikkinchi va to‘rtinchi sonlar esa 6 va 5 sonlariga teskari proporsional. Uchinchi sonni toping.',
    options: ['48', '56', '72', '64'],
    answer: 1,
  },
  {
    question: 'Sinfdagi qizlar sonining o‘g‘il bolalar soniga nisbati 5/7 bo‘lsa, sinfdagi jami o‘quvchilar soni quyidagilarning qaysi biriga teng bo‘lishi mumkin?',
    options: ['32', '36', '30', '34'],
    answer: 1,
  },
  {
    question: 'Agar x < z < y bo‘lsa, | x − y |−| z − y |−| z − x | ni soddalashtiring.',
    options: ['2y −2z', '2z− 2y', '2y− 2x', '0'],
    answer: 3,
  },
  {
    question: '12 va 312 sonlarning umumiy bo‘luvchilari nechta?',
    options: ['2', '6', '4', '3'],
    answer: 1,
  },
  {
    question: '18 va 8 sonlari eng kichik umumiy karralisining natural bo‘luvchilari nechta?',
    options: ['7', '9', '8', '12'],
    answer: 2,
  },
  {
    question: '25 − (2c − 1)2 ni ko‘paytuvchilarga ajrating.',
    options: ['(4 + 2c)(6 − 2c)', '(4 − 2c)(6 + 2c)', '(2c − 4)(2c − 6)', '(4 − 2c)(6 − 2c)'],
    answer: 0,
  },
  {
    question: '16 − (2c − 1)2 ni ko‘paytuvchilarga ajrating.',
    options: ['(2c − 4)(2c − 6)', '(4 − 2c)(6 − 2c)', '(4 − 2c)(6 + 2c)', '(3 + 2c)(5 − 2c)'],
    answer: 3,
  },
  {
    question: 'Agar a − b = 1 va (a2 – b2 )(a − b) = 9 bo‘lsa, a2 + b2 ning qiymatini toping.',
    options: ['20', '41', '39', '21'],
    answer: 1,
  },
  {
    question: '2x + 4y = 5 funksiyaning graﬁgi koordinata tekisligining qaysi choragida yotadi?',
    options: ['IV; II', 'IV; I; II', 'I; II', 'IV'],
    answer: 1,
  },
  {
    question: 'Bir xil elementlardan tashkil topgan to‘plamlar nima deyiladi?',
    options: ['Chekli to`plam', 'Juft to`plam', 'Teng to‘plamlar', 'Murakkab to`plam'],
    answer: 2,
  },
  {
    question: 'Kombinatorika masalalarida nima o`rganiladi?',
    options: ['O`rinlashtirish', 'O`rin almashtirish', 'Guruhlash', 'Barcha javoblar to`g`ri'],
    answer: 3,
  },
  {
    question: 'To`plamlarning berilish usullari nechta?',
    options: ['4', '3', '5', '2'],
    answer: 3,
  },
  {
    question: 'To`plamlar elementlar soniga ko`ra necha xil bo`ladi?',
    options: ['4', '2', '3', '5'],
    answer: 1,
  },
  {
    question: 'Barcha natural sonlar to‘plamiga teng quvvatli to‘plamlar nima deyiladi?',
    options: ['teng to‘plamlar', 'sanoqli to‘plam', 'murakkab to`plam', 'juft to`plam'],
    answer: 1,
  },
  {
    question: 'Hamma tomonlari teng bo’lgan pallellogram…',
    options: ['Trapetsiya deyiladi', 'Uchburchak deyiladi', 'To’rtburchak deyiladi', 'Romb deyiladi'],
    answer: 3,
  },
  {
    question: 'Nomanfiy butun sonlar to’plamini necha xil usulda qurish mumkin.',
    options: ['3', '1', '4', '2'],
    answer: 0,
  },
  {
    question: '1 tonna necha kilogramm?',
    options: ['1000kg', '100kg', '10kg', '10000kg'],
    answer: 0,
  },
  {
    question: 'Qaysi yig‘indi 9 ga bo‘linadi?',
    options: ['19058+ 9092', '19009+11178', '111009 + 909', '3303+9180'],
    answer: 3,
  },
  {
    question: '12 ga qanday sonlar bo‘linadi?',
    options: ['Bir vaqtda 3 ga va 4 ga bo‘linadigan sonlar', '4 ga bo‘linadigan sonlar', '3 ga bo‘linadigan sonlar', 'Oxiri nol bilan tugagan sonlar.'],
    answer: 0,
  },
  {
    question: '20 sonini bo‘luvchilari nechta?',
    options: ['6', '3', '4', '2'],
    answer: 0,
  },
  {
    question: '9 va 27 sonlarini umumiy bo‘luvchilarini toping.',
    options: ['1,3,27', '1,9', '1,3,9', '1,3'],
    answer: 2,
  },
  {
    question: 'A(3) nuqtadan 7 birlik uzoqlikdagi nuqtalar…',
    options: ['A(-10), A(-5)', 'A(12), A(6)', 'A(10), A(-4)', 'A(11), A(5)'],
    answer: 2,
  },
  {
    question: '45 sonini bo‘luvchilari nechta?',
    options: ['6', '3', '2', '4'],
    answer: 0,
  },
  {
    question: 'Pozitsion bo‘lmagan sanoq sistemasini aniqlang.',
    options: ['Rim sanoq sistemasi', 'To’rtlik sanoq sistemasi', 'Oltmishlik sanoq sistemasi', 'Beshlik sanoq sistemasi'],
    answer: 0,
  },
  {
    question: 'Qaysi ko‘paytma 9 ga bo‘linadi?',
    options: ['6119 314', '3121 901', '4220 815', '111009 909'],
    answer: 3,
  },
  {
    question: '18 soniga qanday sonlar bo‘linadi?',
    options: ['9 ga bo‘linadigan sonlar', '3 ga bo‘linadigan sonlar', 'Bir vaqtda 2 va 9 ga bo‘linadigan sonlar', '2 ga bo‘linadigan sonlar'],
    answer: 2,
  },
  {
    question: '8 va 24 sonlarining umumiy bo‘luvchilarini yozing.',
    options: ['3,4,6;', '1,2,6 ;', '1,2,4,8;', '1,2,3 ;'],
    answer: 2,
  },
  {
    question: '40 talabadan 35 tasi matematika imtihonini, 37 tasi rus tili imtihonini topshira oldi. 2-talaba ikkala fandan «2» oldi. Nechta qarzdor talaba bor?',
    options: ['4', '7', '5', '6'],
    answer: 3,
  },
  {
    question: 'Algoritm tushunchasini matematika faniga kirib kelishi qaysi alloma nomi bilan bog’liq?',
    options: ['Mirzo Ulug’bek', 'Beruniy', 'Al-Xorazmiy', 'At-Termiziy'],
    answer: 2,
  },
  {
    question: 'Al-Xorazmiy nechanchi asrda Ma’mun al-Rashid saroyida xizmat qiladi?',
    options: ['IX asr boshida', 'VIII asr oxirida', 'VIII asr boshida', 'IX asr oxirida'],
    answer: 0,
  },
  {
    question: 'Al-Xorazmiy Ma’mun al-Rashid buyrug’iga ko’ra qaysi millatning matematikasi bilan tanishadi?',
    options: ['Rus', 'Nemis', 'Ingliz', 'Hind'],
    answer: 3,
  },
  {
    question: 'Al-Xorazmiyning “Al kitob al-muxtasar ibn hisob al-jabr va al-muqobala” asari necha bo’limdan iborat?',
    options: ['5', '6', '4', '3'],
    answer: 3,
  },
  {
    question: 'Al-Xorazmiyning “Al kitob al-muxtasar ibn hisob al-jabr va al-muqobala” asarining nechanchi bo’limi geometriyaga bag’ishlangan?',
    options: ['5', '2', '4', '3'],
    answer: 1,
  },
  {
    question: 'Al-Xorazmiyning o’z asarlarida 3 xil miqdorlar bilan amal bajaradi, ya’ni bular qaysilar?',
    options: ['Modul, kvadrat, juft son', 'Ildiz, kvadrat, oddiy son', 'Kasr, kub, oddiy son', 'Ildiz, kvadrat, murakkab son'],
    answer: 1,
  },
  {
    question: 'N natural sonlar to’plamiga nol va manfiy sonlar qo’shilgan kengaytmasi qanday sonlar to’plamini hosil qiladi?',
    options: ['Sanoq son', 'Butun son', 'Natural son', 'Ratsional son'],
    answer: 1,
  },
  {
    question: 'Biror fan sohasini va uning biror qismini tashkil etuvchi asosiy g’oyalar.…deyiladi.',
    options: ['Teorema', 'Ta`rif', 'Isbot', 'Nazariya'],
    answer: 3,
  },
  {
    question: 'Sonlarni o`qish va arifmetik amallarni bajarish uchun qulay ko`rinishda yozish usuli … deyiladi.',
    options: ['Sanoq sistemalar', 'Matematik sistema', 'Algebraik sistema', 'Geometrik sistema'],
    answer: 2,
  },
  {
    question: 'Raqamlar, ularning munosabatlari va xossalarini o`rganuvchi matematika bo’limi.',
    options: ['Trigonometriya', 'Geometriya', 'Streonometriya', 'Arifmetika'],
    answer: 3,
  },
  {
    question: 'Ayirish amali natijasi yoki ikki son orasidagi farq … deyiladi.',
    options: ['Ko`paytma', 'Ayirma', 'Yig`indi', 'Bo`linma'],
    answer: 1,
  },
  {
    question: 'Berilgan to`plamga tegishli bo`lmagan elementlar oilasi… deyiladi.',
    options: ['To’ldiruvchi to’plam', 'Chekli to`plam', 'Qism to`plam', 'Bo`sh to`plam'],
    answer: 0,
  },
  {
    question: 'Ko’rgazmali ko’rsatish uchun qism to’plamlari orasidagi munosabatlarni geometrik chizmalar orqali aks ettirish… deyiladi.',
    options: ['Aksiomatik qurish', 'Dekart doiralari', 'Dirixli prinsipi', 'Eyler doiralari'],
    answer: 3,
  },
  {
    question: 'Boshqa sondan ayrilinuvchi son.…deyiladi.',
    options: ['Ayriluvchi', 'Ayirma', 'Qism to`plam', 'Ayiruvchi'],
    answer: 0,
  },
  {
    question: 'Obyekt va ularning munosabatlarini rasmiy ravishda aniqlovchi matematik struktura.…deyiladi.',
    options: ['Tanlash', 'Munosabat', 'Induksiya', 'Teorema'],
    answer: 1,
  },
  {
    question: 'Ma’lum bir qonuniylikni ifodalovchi ibora…deyiladi.',
    options: ['Aksioma', 'Qoida', 'Neytrallik', 'Ta`rif', 'Teorema'],
    answer: 1,
  },
  {
    question: 'Ma’lum tartibda satr, katak va ustunlarga, grafalarga joylashtirib berilgan ma’lumotlar…deyiladi.',
    options: ['Jadval', 'Satr', 'Ro’yhat', 'Katak'],
    answer: 0,
  },
  {
    question: 'Bo’lish amalining natijasi.…deyiladi.',
    options: ['Bo’linma', 'Ko’paytma', 'Bo’linuvchi', 'Bo’luvchi'],
    answer: 0,
  },
  {
    question: 'Barcha to’plamlar uchun umumiy mazmunga ega bo’lgan miqdor (to’plam elementlarining soni)… deyiladi.',
    options: ['Element', 'Munosabat', 'Jadval', 'Quvvat'],
    answer: 3,
  },
  {
    question: 'Ko’paytirishga teskari bo’lgan arifmetik amal… deyiladi.',
    options: ['Ko’paytirish', 'Bo’lish', 'Ayirish', 'Qo’shish'],
    answer: 1,
  },
  {
    question: 'Bo’lish amalining birinchi komponenti … deyiladi.',
    options: ['Bo’luvchi', 'Bo’linma', 'Natija', 'Bo’linuvchi'],
    answer: 3,
  },
  {
    question: 'Bo’lish amalining ikkinchi komponenti … deyiladi.',
    options: ['Bo’luvchi', 'Natija', 'Bo’linma', 'Bo’linuvchi'],
    answer: 0,
  },
  {
    question: 'Bo’luv amalida ortib qolgan son … deyiladi.',
    options: ['Bo’luvchi', 'Qoldiq', 'Bo’linuvchi', 'Bo’linma'],
    answer: 1,
  },
  {
    question: 'Qoldiqli bo’lish natijasi … deyiladi.',
    options: ['Qo’shish', 'To’liqsiz bo’linma', 'To’liq bo’linma', 'Bo’linma'],
    answer: 1,
  },
  {
    question: 'Bir sonni ikkinchi songa ko’paytirilganda hosil bo’ladigan arifmetik amal … deyiladi.',
    options: ['Qo’shish', 'Ko’paytirish', 'Ayirish', 'Bo’linma'],
    answer: 1,
  },
  {
    question: 'Qaysi belgini fanga chex olimi Ya. Vidman 1489 yilda fanga kiritgan?',
    options: ['Bo’lish', 'Qo’shish', 'Ko’paytirish', 'Ayirish'],
    answer: 1,
  },
  {
    question: '…olib tashlash ma’nosida ishlatiladigan matematik belgi. Fanga nemis matematigi Iogann Vidman tomonidan 1489-yilda kiritilgan.',
    options: ['Qo’shish', 'Ayirish', 'Ko’paytirish', 'Bo’lish'],
    answer: 1,
  },
  {
    question: 'Teng natural qismga ajratish mumkin bo`lgan natural son. Nima deb ataladi?',
    options: ['Toq son', 'Tub son', 'Murakkab son', 'Juft son'],
    answer: 3,
  },
  {
    question: 'Qayerda sonlarni yozishning o’nli sistemasi va nol tushunchasi yaratildi?',
    options: ['Xorazm', 'Yunoniston', 'Qadimgi Hindiston', 'Gretsiya'],
    answer: 2,
  },
  {
    question: '«Natural son» atamasini birinchi bo’lib kim qo’lladi.',
    options: ['Drixli', 'Al-xorazmiy', 'Eyler', 'Boetsiy'],
    answer: 3,
  },
  {
    question: 'Agar A va B to’plamlar orasida o’zaro bir qiymatli moslik o’rnatish mumkin bo’lsa, bu to’plamlar … deyiladi.',
    options: ['Bo’sh to’plam', 'Ekvivalent', 'Chekli to’plam', 'Teng quvvatli'],
    answer: 3,
  },
  {
    question: '… deb, bo‘sh bo’lmagan chekli teng quvvatli to’plamlar sinfining umumiy xossasiga aytiladi.',
    options: ['Natural son', 'Tub son', 'Butun son', 'Nomanfiy son'],
    answer: 0,
  },
  {
    question: '17827516 quyidagi sonlardan qaysi biriga qoldiqsiz bo’linadi',
    options: ['3', '9', '5', '4'],
    answer: 3,
  },
  {
    question: 'Dastlabki 100 ta natural sonlarni yozganda, 7 raqami necha marta takrorlanadi?',
    options: ['19', '10', '20', '18'],
    answer: 2,
  },
  {
    question: 'Biror topshiriqni usta 20 kunda, shogird 30 kunda bajaradi. Ular birgalikda ishlasa, bu topshiriqni necha kunda bajarishadi?',
    options: ['15', '12', '10', '14'],
    answer: 1,
  },
  {
    question: '16 xonali 5555..5555 sonini 9 ga bo’lganda necha qoldiq qoladi?',
    options: ['3', '5', '8', '4'],
    answer: 2,
  },
  {
    question: 'Har biri 8 kishidan iborat 5ta terimchilar guruhi 3 gektar maydondagi hosilni 2 soatda tersa, har biri 15 kishidan iborat 4 ta guruh 27 gektar maydondagi hosilni necha soatda teradi?',
    options: ['18', '12', '13', '15'],
    answer: 1,
  },
  {
    question: 'Ikkita kombayn bilan daladagi hosilni 12 kunda yig’ib olish mumkin. Agar hosilni bitta kombaynda yig’ib olinsa, u holda birinchi kombayn ikkinchisiga qaraganda 10 kun ortiq ishlagan bo’lar edi. Bu hosilni birinchi kombayn necha kundan yig’ib oladi?',
    options: ['20', '40', '30', '35'],
    answer: 2,
  },
  {
    question: '12 ga karrali 3 xonali sonlar nechta?',
    options: ['74', '67', '83', '75'],
    answer: 3,
  },
  {
    question: 'Teng yonli uchburchakning asosi 18 ga, yuzi 108 ga teng. Shu uchburchakning yon tomonini toping.',
    options: ['12,5', '21', '16', '15'],
    answer: 3,
  },
  {
    question: 'Otamning yoshi 31 da bo’lganda men 8 yashar edim. Xozir esa otam mendan 2 baravar katta. Men necha yoshdaman?',
    options: ['13', '18', '29', '23'],
    answer: 3,
  },
  {
    question: '1 dan 71 gacha bo’lgan toq sonlar yig’indisi qanday raqam bilan tugaydi?',
    options: ['5', '0', '6', '4'],
    answer: 2,
  },
  {
    question: 'Ikki sonning yig’indisi 11,5 ga teng. Ulardan biri ikkinchisidan 4 marta katta bo’lsa, shu sonlarning kattasini toping.',
    options: ['9,6', '8,4', '10,2', '9,2'],
    answer: 3,
  },
  {
    question: '-5,2 bilan 10,4 orasida nechta butun son bor?',
    options: ['12', '16', '10', '15'],
    answer: 1,
  },
  {
    question: 'Men bir son o’yladim. Uni ikkilantirdim va 16 ni qo’shib 40 hosil qildim. Men o’ylagan sonni toping.',
    options: ['15', '18', '12', '14'],
    answer: 2,
  },
  {
    question: 'Uyning tomida bir necha kabutar qo’nib turibdi. Tomga yana 12 ta kabutar qo’nib, 15 tasi uchib ketgandan keyin tomda 20 ta kabutar qoldi. Dastlab tomda nechta kabutar bo’lgan?',
    options: ['28', '18', '20', '23'],
    answer: 3,
  },
  {
    question: 'Hisoblang:',
    options: ['75', '40', '60', '65'],
    answer: 3,
  },
  {
    question: 'Uzunligi 80 ga teng bo`lgan kesmani 3:13 nisbatda bo’ling?',
    options: ['15; 65', '20; 60', '16; 64', '18; 52'],
    answer: 0,
  },
  {
    question: 'Avtomashina shoxko’chada 150 km va toshko’chada 50 km yurdi, bunda uning toshko’chadagi tezligi shoxko’chadagi tezligidan 20 km/soat ga kichik bo’ldi. Agar shoxko’chadagi va toshko’chadagi harakatlanish vaqtlari ayni bir xil bo’lsa, avtomashina shoxko’chada qanday tezlik bilan harakatlangan?',
    options: ['32 km/soat', '45 km/soat', '30 km/soat', '25 km/soat'],
    answer: 2,
  },
  {
    question: 'Uzunligi 90 ga teng bo`lgan kesmani 5:13 nisbatda bo’ling?',
    options: ['25; 65', '20; 60', '18; 52', '16; 64'],
    answer: 0,
  },
  {
    question: 'Gap bo‘laklari ega+to‘ldiruvchi+ hol+ kesim tartibida joylashgan gapni aniqlang.',
    options: ['Po‘latjon bugun hammadan oldin uyg‘ondi.', 'Yormat Yo‘lchi bilan yonma-yon ketayotgan edi.', 'O‘quvchilar dam olishga dala shiyponiga kelishdi', 'Olma ko‘chatlarini yaxshi parvarish qildik.'],
    answer: 1,
  },
  {
    question: 'Javoblarning qaysi birida vazifadosh zidlov bog‘lovchisi gaplarni emas, gap bo‘laklarini bog‘lashga xizmat qilgan?',
    options: ['Ona ba’zan farzandi boshida parvona bo‘lardi, ba’zan beshikka bosh qo‘yganicha uxlab qolardi', 'Mol-u davlatingiz bilan emas, balki ilm-u hunaringiz bilan faxrlaning.', 'Aql va farosat quyoshga o‘xshaydi, beparvolik tufayli tushish mumkin bo‘lgan dog‘larga o‘rin qoldirmaydi.', 'Hammasini tinglardim, ammo o‘xshashini topmasdim aslo.'],
    answer: 1,
  },
  {
    question: 'Qaysi kelishik qo‘shimchasi shaxs, narsa va o‘rin-joy otlariga qo‘shilganda ular gapda to‘ldiruvchi vazifasida keladi? 1. tushum 2. jo‘nalish 3. o‘rin-payt 4. chiqish',
    options: ['1', '1,2,4', '1,3,4', '1,2,3,4'],
    answer: 0,
  },
  {
    question: 'Javoblarning qaysi birida vazifadosh bog‘lovchi zidlik munosabatidagi egalarni bog‘lagan?',
    options: ['Yorning o‘zi emas, balki guli keldi.', 'U turmushdan, o‘tgan umridan rozi, lekin ana shu roziligini tushuntirib berolmas edi.', 'Kozimbek bilan Manzuraxon perronda kezishar edi.', 'Jo‘shadi buloqning kumush yoshlari, ham mungli, ham shirin jildirashlari.'],
    answer: 0,
  },
  {
    question: 'Qayg‘u bilan shodlik yonma-yon bo‘lishini unutmang. Ostiga chizilgan so‘z yordamchi so‘z turkumining qaysi turiga mansub?',
    options: ['sof bog‘lovchi', 'sof ko‘makchi', 'vazifadosh ko‘makchi', 'vazifadosh bog‘lovchi'],
    answer: 3,
  },
  {
    question: 'ega+hol+kesim qolipidagi gapni belgilang.',
    options: ['Inson go‘zalligi bilan emas, balki mehnati bilan kamol topadi.', 'Ko‘p o‘tinni ozgina o‘t kuydiradi.', 'Haqiqiy do‘stlarning sadoqati boshga ish tushganda bilinadi.', 'So‘zni dilingda pishitguncha, tilga olm'],
    answer: 2,
  },
  {
    question: 'Qaysi gapda nutq taqozosi bilan faqat to‘ldiruvchi qatnashmagan to‘liqsiz gap berilgan?',
    options: ['Sen avval shartimga roziligingni ayt! – Roziman', 'Sizning bunday yo‘qolganingizni Mahmud akangiz ham bilmasmidilar? – Hech kim bilmagan.', 'Qaytganlaringdan keyin sheriklaringni ko‘rdilaringmi? – Ko‘rdik', 'Kimga bo‘ysunish kerakligini aytishmadimi? – Aytishdi.'],
    answer: 3,
  },
  {
    question: 'Qaysi gapda bir necha kesimlik ma’nolarini ifodalovchi bitta kesimlik shakliga ega bo‘lgan kesim berilgan?',
    options: ['Bugun mendek bir g‘arib dilni, qishloqdagi oddiy bir oila farzandini butun dunyoga tanitding.', 'Sen bilan qanchalik baxtiyor ekanligimni so‘z bilan ta’riflashga ojizman.', '“Lolazor” romanini o‘qib chiqdim', 'Saxovatsiz boy yog‘insiz bulutga, ilmiga amal qilmagan olim ustiga kitob ortilgan eshakka o‘xshaydi'],
    answer: 1,
  },
  {
    question: 'Javoblarning qaysi birida dona son aniqlovchi vazifasida kelgan?',
    options: ['Bitta qovun kamida o‘n so‘m turadi.', 'Hamma yerim o‘ttiz yetti gektar.', 'Poyezddan tushgan 3-4 yo‘lovchi tarqalib, bekatda Yigitalining yolg‘iz o‘zi qoldi.', 'Bulbulning maqomlari, kuylari to‘qqiz yuz to‘qson to‘qqiz emish.'],
    answer: 0,
  },
  {
    question: 'Osmon hadsiz, ufqlar, qirlar, jimirlaydi zarrin yog‘dud Osmon kabi tiniq tuyg‘ular mavj uradi bu yosh ko‘nglimd Gapda inversiya hodisasi qaysi bo‘laklarda yuz bergan?',
    options: ['aniqlovchi, to‘ldiruvchi, hol', 'to‘ldiruvchi, kesim', 'faqat to‘ldiruvchi', 'hol, aniqlovchi, ega'],
    answer: 2,
  },
  {
    question: 'Qaysi gapda nutq taqozosi bilan payt holi va to‘ldiruvchi qatnashmagan to‘liqsiz gap berilgan?',
    options: ['Sen avval shartimga roziligingni ayt! – Roziman', 'Qaytganlaringdan keyin sheriklaringni ko‘rdilaringmi? – Ko‘rdik', 'Sizning bunday yo‘qolganingizni Mahmud akangiz ham bilmasmidilar? – Hech kim bilmagan.', 'Kimga bo‘ysunish kerakligini aytishmadimi? – Aytishdi.'],
    answer: 1,
  },
  {
    question: 'Qaysi javobda kesimlik ma’nolari nol shakl orqali ifodalangan ot kesim berilgan?',
    options: ['Uyimizdan yaxshilar qadami sira uzilmas edi.', 'Bog‘imizning gavjum bo‘lishi bejiz emas edi.', 'Mirzacho‘lda ham cho‘lni bo‘stonga aylantirayotgan odamlar juda ko‘p.', 'Toshkentga tushib, bir mashinada o‘tin-ko‘mir olib chiq.'],
    answer: 2,
  },
  {
    question: 'Javoblarning qaysi birida yasama so‘zlar hol va kesim vazifasida kelgan?',
    options: ['Yashash uchun foydali mehnat qilish kerakligini anglab yetish insoniylikning birinchi shartidir.', 'Birgalashib ovqatlansang– lazzatlanasan? Birgalashib ishlasang – xursand bo‘lasan.', 'Baxt kulgi bor uyga kiradi', 'Aqlli xalqqa intilsa, nodon o‘z qarindosh-urug‘lariga intiladi.'],
    answer: 1,
  },
  {
    question: 'Qaysi qatordagi turg‘un birikmalar so‘z birikmasi bo‘la oladi?',
    options: ['boshiga yetmoq, yaxshi ko‘rmoq, bo‘yniga ilmoq', 'ko‘nglidan o‘tkazmoq, barmog‘ini tishlamoq, ichi qora', 'ketiga tushmoq, oq ko‘ngil, po‘stagini qoqmoq', 'qo‘li ochiq, bo‘yniga qo‘ymoq, dili xira'],
    answer: 0,
  },
  {
    question: 'Ravish holi kesimga qaysi yo‘l bilan birikadi?',
    options: ['boshqaruv, moslashuv', 'moslashuv, boshqaruv, bitishuv', 'boshqaruv, bitishuv', 'moslashuv, bitishuv'],
    answer: 2,
  },
  {
    question: 'Qaysi javobdagi birlik qo‘shma so‘z hisoblanmaydi?',
    options: ['isyon ko‘tardi', 'kasbini sharafladi', 'mazax qildi', 'javob qaytardi'],
    answer: 1,
  },
  {
    question: 'Qaysi qatorda hokim so‘zi sifat bilan ifodalangan so‘z birikmalari berilgan? 1) sevimli qo‘shiq 2) hayoti achinarli 3) otdan baland 4) ukamdek ishchan 5) gul chiroyli 6) gulning chiroyi.',
    options: ['2, 3, 4, 5', '2, 3, 4, 5, 6', '3,4', '2, 3, 4'],
    answer: 2,
  },
  {
    question: 'Qaysi gap tarkibida ot + sifat tarzidagi boshqaruvli birikma mavjud?',
    options: ['Berilgan barcha gaplarda.', 'Alifdek tik qomati asir qildi.', 'Mehmon otangdan ulug‘.', 'Inson tarixni yaratuvchi eng oliy xilqatdir.'],
    answer: 2,
  },
  {
    question: '1) dardli nigoh 2) dardli xo‘rsinish 3) kumush kabi tola 4) kumush kabi tovlanmoq 5) chiroyli kiyim 6) chiroyli kiyingan. Berilgan birikmalarning qaysilari holli birikma sanaladi?',
    options: ['2, 3, 4, 6', '2, 4, 6', 'faqat 3 va 4', '3, 4, 6'],
    answer: 1,
  },
  {
    question: '1. gul tergani kelganmiz 2. o‘qish uchun kelganmiz 3. dam olishga kelganmiz 4. ataylab kelganmiz. Berilgan sintaktik birliklarning qaysi birida tobe so‘z maqsad ma\'nosini ifodalaydi?',
    options: ['barchasida maqsad ma\'nosi ifodalangan.', '2, 3', '1, 3, 4', '1, 4'],
    answer: 0,
  },
  {
    question: 'So‘z birikmasida hokim bo‘lak belgi bildiruvchi so‘zlar bilan ifodalanib, qiyoslashga asos vazifasini bajarsa, qiyoslanuvchi so‘z qaysi kelishik shakli orqali bog‘lanadi?',
    options: ['qaratqich, tushum, jo‘nalish, chiqish, o‘rin-payt kelishigi', 'qaratqich kelishigi', 'chiqish kelishigi', 'tushum va jo‘nalish kelishigi'],
    answer: 2,
  },
  {
    question: 'Sintaksisda teng aloqa atamasi qanday izohlanadi?',
    options: ['gapda bir xil so‘roqqa javob bo‘lib, bir xil sintaktik vazifani bajarib, teng bog‘lovchi yoki sanash ohangi bilan bog‘langan so‘zlar o‘rtasidagi sintaktik munosabat', 'so‘z birikmasida sintaktik jihatdan boshqa so‘zga tobe bo‘lmagan munosabat', 'teng huquqli gap bo‘laklari, qo‘shma gapning qismlari orasidagi sintaktik munosabat', 'faqat qo‘shma gaplarning teng huquqli qismlari orasidagi sintaktik munosabat'],
    answer: 0,
  },
  {
    question: 'Biri ikkinchisiga tobe bo‘lgan bo‘laklar o‘zaro grammatik shakllar yordamisiz bog‘lansa, qanday aloqa sanaladi?',
    options: ['moslashuvli aloqa', 'teng aloqa', 'boshqaruvli aloqa', 'bitishuvli aloqa'],
    answer: 3,
  },
  {
    question: 'Har qanday til o‘zining so‘zlari, iboralari va qo‘shimchalaridagi imkoniyatlarini qaysi bo‘limda to‘liq namoyon qiladi?',
    options: ['morfologiyada', 'sintaksisda', 'leksikologiyada, morfologiyada, sintaksisda', 'leksikologiyada'],
    answer: 1,
  },
  {
    question: 'Quyidagi birliklardan qaysilari ham erkin, ham turg‘un birikma (ibor sanaladi?',
    options: ['boshiga yetmoq, yaxshi ko‘rmoq, qulog‘iga quymoq, o‘z yog‘iga qovurilmoq', 'boshini ko‘tarmoq, ko‘ngliga keltirmoq, qo‘l ko‘tarmoq, to‘nini teskari kiymoq', 'ko‘zini yog‘ bosgan, ko‘nglidan o‘tkazmoq, qo‘lini siltamoq, tosh otmoq', 'bo‘yniga qo‘ymoq, kapalagi uchmoq, jonidan o‘tmoq, ko‘zini tikmoq'],
    answer: 0,
  },
  {
    question: 'Qaysi qatorda berilgan so‘z birikmalarini gapga aylantirish mumkin?',
    options: ['qattiq sovuq, shirin qovun, chiroyli gul', 'samarali ishlamoq, ko‘chat o‘tqazish, barqaror tinchlik', 'berilgan topshiriq, o‘qishli asar, g‘azal yodlamoq', 'qiziqarli mashg‘ulot, oydin kecha, maqola o‘qimoq'],
    answer: 0,
  },
  {
    question: 'Gap bo‘laklari haqida berilgan qaysi fikr noto‘g‘ri?',
    options: ['Aniqlovchi ega, ot-kesim, to‘ldiruvchi va holga bog‘lanadi.', 'Bog‘lamasiz va bog‘lamali ot-kesimlar mustaqil kesimdir.', 'Istak gaplar kesimi shart maylida bo‘lsa nomustaqil kesimdir.', 'To‘ldiruvchilar boshqa gap bo‘laklari kabi birikmali holda ham qo‘llanadi.'],
    answer: 2,
  },
  {
    question: '«Unsiya»da, Navoiy xonasida, uning har vaqtdagi yaqinlaridan tashqari, ash\'orlar, olimlar bor edi. Bu gapda ajratilgan bo‘lakning qaysi turi mavjud?',
    options: ['ajratilgan aniqlovchi', 'ajratilgan hol', 'ajratilgan to‘ldiruvchi', 'ajratilgan izohlovchi'],
    answer: 1,
  },
  {
    question: 'Hokim so‘z sifat bilan ifodalangan so‘z birikmalari qatorini toping.',
    options: ['hammadan katta, hayot uchun zarur, yurishga qulay', 'tiniq suv, qorday oq, ipakday mayin', 'tosh yo‘l,bepoyon paxtazor,juda yaxshi', 'G‘ofurning xursandligi, o‘zbekcha nutq, do‘st ishonchi'],
    answer: 0,
  },
  {
    question: 'Hokim so‘z olmosh bilan ifodalangan so‘z birikmalari qatorini toping.',
    options: ['hammadan go‘zal, g‘oyat qiziqarli, o‘z ukang', 'har bir vazifa, o‘z uying, kimning kitobi', 'gullarning barchasi, qizlarning har biri, bolalarning o‘zi', 'bu hayot, qanday go‘zal, mening o‘zim'],
    answer: 2,
  },
  {
    question: 'Qaysi gapda so‘zlarning teng bog‘lanishi mavjud?',
    options: ['Ularga choyni achchiq-achchiq damlanglar.', 'Birga-birga o‘ynab o‘sgan mehribonlarga salom!', 'Vatan mung‘aygan tandirli, pastakkina tomli kulbangdan boshlanadi.', 'Kecha kechqurun Salim biznikiga keldi.'],
    answer: 2,
  },
  {
    question: 'Qaysi birikmalarda tobe so‘z sifat bilan ifodalangan?',
    options: ['qiziqarli suhbat, beqiyos o‘lka, katta qishloq', 'ishonchli so‘z, oq kabutar, qizargan olma', 'hovlining o‘rtasi, qushning qanoti, do‘stimning maktubi', 'do‘stona munosabat, g‘oyat qiziqarli, o‘zbekcha nutq'],
    answer: 0,
  },
  {
    question: 'Qismlaridan biri yasama so‘z ifodalangan so‘z birikmalari qatorini toping.',
    options: ['tosh yo‘l, bepoyon paxtazor, juda yaxshi', 'hammadan katta, hayot uchun zarur, yurishga qulay', 'G‘ofurning xursandligi, o‘zbekcha nutq, do‘st ishonchi', 'tiniq suv, qorday oq, ipakday mayin'],
    answer: 2,
  },
  {
    question: 'ot+olmosh tipidagi so‘z birikmalari qatorini toping.',
    options: ['hammadan go‘zal, g‘oyat qiziqarli, o‘z ukang', 'har bir vazifa, o‘z uying, kimning kitobi', 'gullarning barchasi, qizlarning har biri, bolalarning o‘zi', 'bu hayot, qanday go‘zal, mening o‘zim'],
    answer: 2,
  },
  {
    question: 'Qaysi gapda boshqaruv va bitishuv aloqasi mavjud?',
    options: ['Yillar mana shu xilda osoyishta o‘tar edi.', 'Biz rostgo‘ylik va halollikni hamisha ulug‘laymiz.', 'Umidsizlik uyin buzsang, umidingga yetarsan.', 'O‘zingni er bilsang, o‘zgani sher bil.'],
    answer: 1,
  },
  {
    question: 'Qaysi gapda ravishlarning takror qo‘llanishi bitishuvli so‘z birkmasini hosil qilgan?',
    options: ['Ularga choyni achchiq-achchiq damlanglar.', 'Kecha kechqurun Salim biznikiga keldi.', 'Birga-birga o‘ynab o‘sgan mehribonlarga salom!', 'Vatan mung‘aygan tandirli, pastakkina tomli kulbangdan boshlanadi.'],
    answer: 2,
  },
  {
    question: 'Qaysi qatordagi turg‘un birikmalar boshqaruvli so‘z birikmasi bo‘la oladi?',
    options: ['ko‘nglidan o‘tkazmoq, barmog‘ini tishlamoq', 'oq ko‘ngil, po‘stagini qoqmoq', 'boshiga yetmoq, bo‘yniga ilmoq', 'qo‘li ochiq, dili xira'],
    answer: 2,
  },
  {
    question: 'Biri ikkinchisiga tobe bo‘lgan bo‘laklar o‘zaro grammatik shakllar yordamida bog‘lansa, qanday aloqa sanaladi?',
    options: ['moslashuvli, boshqaruvli aloqa', 'boshqaruvli aloqa', 'bitishuvli aloqa', 'moslashuvli aloqa'],
    answer: 0,
  },
  {
    question: 'Qaysi bog‘lovchilar bilan bog‘langan qo‘shma gap qismlarida ifodalangan voqea-hodisalarning faqat bittasi yuzaga chiqishi ta\'kidlanishi mumkin?',
    options: ['ayiruv bog‘lovchilari yordamida bog‘langan qo‘shma gaplarda', 'zidlov bog‘lovchilari yordamida bog‘langan qo‘shma gaplarda', 'ergashtiruvchi bog‘lovchilar yordamida bog‘langan qo‘shma gaplarda', 'bo‘lsa, esa so‘zlari yordamida bog‘langan qo‘shma gaplarda'],
    answer: 0,
  },
  {
    question: 'Bog‘lovchi vositalardan qaysi biri qo‘shma gap qismlarini bog‘lash bilan birga, ular orasida qiyoslash munosabati mavjudligini ifodalaydi?',
    options: ['ayiruv bog‘lovchilar', 'nisbiy so‘zlar', 'biriktiruvchi bog‘lovchilar', 'bo‘lsa, esa so‘zlari'],
    answer: 3,
  },
  {
    question: 'Qismlari bog‘lovchi vazifasidagi bo‘lsa so‘zi yordamida bog‘langan qo‘shma gapni aniqlang.',
    options: ['barcha javoblar to‘g‘ri', 'Kitob bir bog‘ bo‘lsa, yozuvlar uning gullaridir.', 'Aql eskirmas kiyim, bilim bo‘lsa tuganmas buloqdir.', 'Ilm bir daraxt bo‘lsa, odob uning mevasidir.'],
    answer: 2,
  },
  {
    question: 'Bog‘langan qo‘shma gap berilgan qatorni toping.',
    options: ['Kim birovlarga yaxshilik qilsa, uning obro‘yi baland bo‘ladi.', 'Daryo shovillab oqar, uning muzdek shamoli menga zavq bag‘ishlardi.', 'Shamol qay tarafga essa, maysa ham o‘sha tomonga egiladi.', 'Yaxshilik qilmoqlik ulug‘ fazilatdir, uning qadriga yetmaslik esa illatdir.'],
    answer: 3,
  },
  {
    question: 'Ayiruv bog‘lovchilari yordamida bog‘langan qo‘shma gap berilgan qatorni toping. 1.Ba\'zan qurbaqalarning qurillashi quloqqa chalinib, kishiga rohat beradi. 2.Kurashda goh unisi, goh bunisi yutadi. 3.Dasturxon ustida dam o‘zbek kuylari, dam hind qo‘shiqlari ijro qilinardi. 4.Mahsulot aynigan yoki agrotexnika qoidalari buzilgan.',
    options: ['faqat 4', '1,2,3,4', '3va4', '1 va 3'],
    answer: 0,
  },
  {
    question: 'Qaysi qatorda bog‘langan qo‘shma gap berilgan?',
    options: ['Dono aybni o‘zidan axtaradi, ahmoq bo‘lsa do‘stini ayblaydi.', 'So‘zning yumshog‘i g‘azabni so‘ndiradi, So‘zning qattig‘i odamni o‘ldiradi.', 'G‘ayratlining yuragi qaynar, G‘ayratsizning yuragi o‘ynar.', 'Berilgan barcha gaplar bog‘lovchisiz qo‘shma gap hisoblanadi.'],
    answer: 0,
  },
  {
    question: 'Bog‘langan qo‘shma gap berilgan qatorni toping.',
    options: ['Aql - eskirmas kiyim, bilim bo‘lsa tuganmas buloqdir.', 'Dugonalar ish bilan band bo‘lishdi, suhbat negadir qovushmadi.', 'Vali yana ertasiga saharlab uyg‘onganda, G‘ulomjon hujrasida yo‘q edi.', 'Manzuraning yuziga dam issiq, dam oqshom shabadasi uriladi.'],
    answer: 0,
  },
  {
    question: 'Bog‘langan qo‘shma gapning payt, sabab-natija munosabati ifodalangan qismlarini qaysi bog‘lovchilar bog‘lab keladi?',
    options: ['ayiruv bog‘lovchisi', 'biriktiruv bog‘lovchisi', 'inkor bog‘lovchisi', 'zidlov bog‘lovchisi'],
    answer: 1,
  },
  {
    question: 'Bog‘langan qo‘shma gap qismlari zidlov bog‘lovchisi yordamida bog‘lansa, ular orasida qanday belgi ishlatiladi?',
    options: ['vergul', 'hech qanday belgi ishlatilmaydi', 'ikki nuqta', 'tire'],
    answer: 0,
  },
  {
    question: 'Bog‘langan qo‘shma gapni toping.',
    options: ['Kim ichkilikdan madad istasa, o‘sha go‘r atrofida bo‘ladi.', 'Mashrab shuni yaxshi biladiki o‘rtog‘i uni aldamaydi.', 'Yo yеrning kuchi yo‘q, yo yorug‘i yaxshi emas.', 'Bu uyda na Ashirdan, na Soatdan - hеch kimdan darak yo‘q'],
    answer: 2,
  },
  {
    question: 'Qaysi qatordagi gapda boshqa gap bo‘laklariga nisbatan ma’nosi bo‘ttirilgan, alohida ta’kidlangan va gapdagi eng ahamiyatli, yangi axborot tashuvchi qismga aylangan bo‘lak berilgan?',
    options: ['Bu o‘zbek yigiti- tanti, mehribon.', 'O‘qish bilmasang, uqib ol, qizim, Qulog‘inga taqib ol, qizim', 'Darhaqiqat , tepa ustidan darhol qaralsa, hali ham odamzod qo‘li bilan qurilgan kanalning izlari ko‘rinadi', 'Rangi o‘chgan, Umri kechgan kuz guli, Bir yo‘li pasroq egil'],
    answer: 0,
  },
  {
    question: 'Qaysi qatorda qo‘shma gapning ikkinchi qismida keladigan sof teng bog‘lovchilar qo‘llangan?',
    options: ['ammo, lekin, biroq', 'ammo, lekin, biroq, va, hamda', 'balki, negaki, chunki', 'ammo, lekin, biroq, balki'],
    answer: 0,
  },
  {
    question: 'Qaysi javobda qo‘shma gapning ikkinchi qismida qo‘llanuvchi bog‘lovchilar berilgan?',
    options: ['chunki, negaki, goh…goh, balki, mabodo', 'ammo, lekin, agar, chunki, negaki', 'chunki, negaki, balki, ammo, lekin, biroq, ya’ni', 'toki, shuning, bilan, hamda, basharti'],
    answer: 2,
  },
  {
    question: 'Qo‘shma qismlarini bog‘lashda ishtirok etmaydigan yuklamalarni toping.',
    options: ['–ki', '–u(yu)', 'ham', '–da'],
    answer: 2,
  },
  {
    question: 'Bog‘langan qo‘shma gaplarni bog‘lashda quyidagi vositalardan qaysi biri ishtirok etmaydi?',
    options: ['bo‘lsa, esa', '–u(yu), -da yuklamalari', 'teng bog‘lovchi', 'ko‘makchili qurilma'],
    answer: 3,
  },
  {
    question: 'Ergashgan qo‘shma gaplarni bog‘lashda quyidagi yuklamalardan qaysi biri ishtirok etadi?',
    options: ['–ki', 'hammasi', '–u(yu)', '–da'],
    answer: 0,
  },
  {
    question: 'Badanning quvvati – ovqat, aqlnig kaliti – hikmat. Ushbu gapda qaysi vosita qo‘shma gap qismlarini bog‘lagan?',
    options: ['bog‘lovchi vazifasidagi vosita', 'ergashtiruvchi bog‘lovchi', 'teng bog‘lovchi', 'ohang'],
    answer: 3,
  },
  {
    question: 'Sabab-natija munosabatiga ega bo‘lgan bog‘langan qo‘shma gapni toping?',
    options: ['Gulchehra piq etib kuldi-da, egilib tugunni oldi.', 'Mashhur qora qashqa ayg‘irning chilvirini xirmondagi bolalarga tutqazdi-da, dabdurusdan chollar bilan gaplashib turgan Komilaga yuzlandi.', 'U har uch qadamida bir to‘xtab, nafasini rostlay-rostlay tepaga zo‘rg‘a yetdi, qopni ag‘dardi-yu, muvozanatni saqlay olmay o‘tirib oldi.', 'Inobat qizishib ketib pisandaga o‘tganini endi payqadi va uyalib yerga qaradi.'],
    answer: 2,
  },
  {
    question: 'Payt munosabatiga ega bo‘lgan qo‘shma gapni toping.',
    options: ['Ro‘paradagi g‘orning bag‘ridan qora tutun ko‘tarildi va u yerdan yo‘tal tovushi eshitildi.', 'To‘satdan eshik sharaqlab ochildi va ostonada Ertoyev paydo bo‘ldi.', 'hammasida payt munosabat.', 'Anor so‘zlar va Zaynab qalbi tol baargiday dir-dir qaltirar.'],
    answer: 1,
  },
  {
    question: 'Zidlov bog‘lovchisi qo‘shma gaplarni bog‘lamagan qatorni toping.',
    options: ['Yo‘lning ikki chetidagi g‘alla tovlanardi, ammo ular o‘tgan yillardagi kabi baland emas edi.', 'Gul to‘g‘risida yozganini ko‘rganim yo‘q, lekin paxta haqida ko‘p yozadi.', 'Dilimizda orzu balandroq edi, lekin ko‘klam biroz noqulay keldi.', 'Xonaga semiz, ammo chaqqongina oshpaz ayol kirib keldi.'],
    answer: 3,
  },
  {
    question: 'Galma-gal ro‘y berayotgan qo‘shma voqea-hodisalarni bildirgn qo‘shma gapni toping.',
    options: ['Yo siz keling, yo men boray.', 'Mashinaning nuqsoni bo‘lsa, tuzatiladi yo yana yaxshirog‘i yasaladi.', 'Ba’zan hech narsani eshitgim kelmay qoladi, qizim.', 'Dam jahlim chiqadi, dam kulgim qistaydi'],
    answer: 3,
  },
  {
    question: 'Qaysi vositalar qo‘shma gap qismlarini bog‘lash bilan birga ular o‘rtasida qiyoslash va zidlash munosabatini yuzaga chiqaradi?',
    options: ['bo‘lsa, esa so‘zlari', 'ayiruv bog‘lovchilari', 'biriktiruv bog‘lovchisi', 'zidlov bog‘lovchisi'],
    answer: 0,
  },
  {
    question: 'Qaysi gapda qiyoslash ma’nosi ifodalangan?',
    options: ['Jahl – dushman, aql esa do‘stdir.', 'Dono aybni o‘zidan axtaradi, ahmoq bo‘lsa do‘stini ayblaydi.', 'Aql ko‘pga ko‘pga yetkazadi, hunar bo‘lsa insonni ko‘kka ko‘taradi.', 'Yaxshilik qilmoqlik ulug‘ fazilatdir, buning qadriga yetmaslik esa illatdir.'],
    answer: 2,
  },
  {
    question: 'Qaysi gapda zidlash ma’nosi mavjud?',
    options: ['Oy tunda kerak, aql esa kunda kerak.', 'Aql – eskirmas kiyim, bilim esa tuganmas buloqdir.', 'Rostgo‘ylik odamni kamolotga yetkazadi, yolg‘onchilik esa uni halokatga olib boradi.', 'Tovus o‘zining chiroyli patlarini ehtiyot qiladi, vijdonli odam esa o‘zining sharaf-u shonini asraydi.'],
    answer: 2,
  },
  {
    question: 'Qo‘shma gap berilgan qatorni aniqlang.',
    options: ['Bir kuni sarkarda ovdan qaytayotib, Bahromni o‘z oromgohiga taklif qiladi.', 'Har bir inson fikr yuritish imkoniyatiga ega.', 'Haqiqatan, bu kelajakda dadil intilayotgan qalbning o‘z hayotidan mamnunligi, xolos.', 'Bahrom kanizaga ko‘z tashlaydi, ammo uning hayratlanmasligi Bahromni qattiq darg‘azab etadi.'],
    answer: 3,
  },
  {
    question: 'Shu payt boshimiz ustida chaqmoq yarq etdi va momaqaldiroq gumburladi. Ushbu qo‘shma gap qismlari qanday munosabatni ifodalaydi?',
    options: ['birinchi gap mazmunini ikkinchi gap orqali izohlamoqda', 'zidlik munosabatini', 'sabab-natija munosabatini', 'payt munosabatini'],
    answer: 2,
  },
  {
    question: 'Qaysi qatorda bog‘langan qo‘shma gap berilgan?',
    options: ['So‘zning yumshog‘i g‘azabni so‘ndiradi, So‘zning qattig‘i odamni o‘ldiradi.', 'Berilgan barcha gaplar bog‘lovchisiz qo‘shma sanaladi.', 'Dono aybni o‘zidan axtaradi, ahmoq bo‘lsa do‘stini ayblaydi.', 'G‘ayratlining yuragi qaynar, g‘ayratsizning yuragi qaynar'],
    answer: 2,
  },
  {
    question: 'Qismlari o‘rtasida qiyoslash va zidlash munosabati bo‘lgan qo‘shma gap qaysi javobda keltirilgan?',
    options: ['To‘g‘ri so‘z tosh yoradi, egri so‘z bosh yoradi.', 'Aql ko‘pga yetkazadi, hunar bo‘lsa insonni ko‘okka ko‘taradi.', 'Oy tunda kerak, aql esa kunda kerak.', 'Agar qiz bo‘lsang, otingni KImsanoy qo‘yaman, agar o‘g‘il bolsang, Kimsanboy qo‘yaman.'],
    answer: 0,
  },
  {
    question: 'Teng bog‘lovchi qaysi gapda qo‘shma gaplarni bog‘lamagan?',
    options: ['Oy goh eshik tirqishidan mo‘ralar, goh bulutlar orasida g‘oyib bo‘lardi.', 'U chiroqni o‘chirib sandal chetiga yotdi-yu, ko‘nglidagi g‘ulg‘ula kuchayib ketaverdi.', 'U rostini gapirib bergani uchun onasi urishmadi, balki yolg‘on gapirish odobli bolaning ishi emasligini aytdi.', 'Sobir nafaqat o‘qishda, balki sportda ham eng faol o‘quvchi.'],
    answer: 3,
  },
  {
    question: 'Bog‘langan qo‘shma gaplarning qaysi birida ikkala kesim ham yasama?',
    options: ['Bulbul gulzorn izlaydi, bo‘yog‘li esa doim xarobani ko‘zlaydi.', 'Yomon ot o‘z egasini ghohga qulatadi, yaxshi ot esa o‘z sohibini halokatdan qutqaradi.', 'Sabrning boshi achchiq, oxiri esa shirindir.', 'Ahmoqning yuragi og‘zida, aqllining tili esa yuragida bo‘ladi.'],
    answer: 0,
  },
  {
    question: 'Sabab-natija munosabatli gap qaysi qatorda berilgan?',
    options: ['Mashina to‘xtadi-da, undan bir kishi tushdi.', 'Ro‘paradagi g‘orning bag‘ridan qora tutun ko‘tarildi va u yerdan yo‘tal tovushi eshitildi.', 'To‘satdan eshik sharaqlab ochildi va ostonada Ertoyev paydo bo‘ldi.', 'Kechqurun otam keldi va unga butun voqeani aytib berdim.'],
    answer: 2,
  },
  {
    question: 'Qaysi bog‘ovchilar bilan bog‘langan qo‘shma gaplar ketma-ket yuz bergan voqeani bildiradi?',
    options: ['inkor', 'biriktiruv', 'ayiruv', 'zidlov'],
    answer: 2,
  },
  {
    question: 'Inkor bog‘lovchisi qaysi javobda sodda kesimli gaplarni bog‘lagan?',
    options: ['Bu burgut ham ko‘r, ham qari. Na ucha oladi, na ko‘ra oladi.', 'Sel na odamni ayadi, na dov-daraxtni tinch qo‘ydi.', 'Na bironta odamning sharpasi ko‘rindi, na shitirlagan tovush eshitildi.', 'Na unga, Begimqulga kulib boqadi, na o‘zi o‘ynab-kuladi.'],
    answer: 2,
  },
  {
    question: 'Kim odamlarga yaxshilik qilsa, yaxshi inson deyishadi. Ushbu gap?',
    options: ['to‘ldiruvchi ergash gapli qo‘shma gap', 'hol ergash gapli qo‘shma gap', 'kesim ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap'],
    answer: 0,
  },
  {
    question: 'Barcha maqtanchoqlarning birdan-bir qismati shuki, ular ertami, kechmi pand yeyishadi. Ushbu gapda ergash gap bosh gap tarkibidagi olmosh bilan ifodalangan qaysi gap bo‘lagini izohlab kelgan?',
    options: ['aniqlovchini', 'egani', 'kesimni', 'to‘ldiruvchini'],
    answer: 2,
  },
  {
    question: 'Nisbiy so‘z yordamida birikkan to‘ldiruvchi ergash gapli qo‘shma gap berilgan qatorni aniqlang.',
    options: ['Kimning ko‘ngli tog‘ bo‘lsa, uning yo‘li ham to‘g‘ri bo‘ladi.', 'Shuni bilingki, hech bir yangilik bexosiyat bo‘lmaydi.', 'Unga kim yaxshi gapirsa, o‘sha yaxshi odam bo‘lib ko‘rinardi.', 'Kim odamlarga yaxshilik qilsa, yaxshi inson deyishadi.'],
    answer: 3,
  },
  {
    question: 'Ergashgan qo‘shma gaplarning qaysi turida shart mayli qo‘shimchasi gaplarni bog‘lovchi vosita sifatida ishtirok etishi mumkin? 1) kesim ergash gapli qo‘shma gap; 2) ega ergash gapli qo‘shma gap; 3) to‘ldiruvchi ergash gapli qo‘shma gap; 4) aniqovchi ergash gapli qo‘shma gap; 5) hol ergash gapli qo‘shma gap',
    options: ['1,3,4,5', '2, 3, 4, 5', '1, 2, 3, 4, 5', '3, 4, 5'],
    answer: 2,
  },
  {
    question: 'Ergashgan qo‘shma gaplarning qaysi turida ergash gapning kesimi shart mayli shaklidagi fe\'llar bilan ifodalanadi ?',
    options: ['nisbiy so‘zli ergashgan qo‘shma gaplarda', 'ko‘makchili qurilmalar yordamida ergashgan qo‘shma gaplarda', 'ko‘rsatish olmoshili ergashgan qo‘shma gaplarda', 'deb so‘zi yordamida ergashgan qo‘shma gaplarda'],
    answer: 0,
  },
  {
    question: 'Qaysi bog‘lovchilar ergash gap boshida keladi?',
    options: ['maqsad bog‘lovchisi', '-ki yuklamasideb so‘zi', 'shart bog‘lovchilari', 'ko‘makchili qurilmalar'],
    answer: 2,
  },
  {
    question: 'Qaysi ergashtiruvchi bog‘lovchilar yordamida bog‘langan ergashgan qo‘shma gaplarda ergash gaplar bosh gapdan oldin keladi?',
    options: ['go‘yoki, xuddi', 'basharti, mabodo', 'chunki, negaki', 'toki'],
    answer: 1,
  },
  {
    question: 'Qaysi ergashtiruvchi bog‘lovchilar yordamida bog‘langan ergashgan qo‘shma gaplarda ergash gaplar bosh gapdan so‘ng keladi? 1)sabab ergashtiruvchi bog‘lovchilari bilan bog‘langanda; 2)maqsad ergashtiruvchi bog‘lovchilari bilan bog‘langanda; 3)shart ergashtiruvchi bog‘lovchilari bilan bog‘langanda; 4)qiyoslash-chog‘ishtiruv ergashtiruvchi bog‘lovchilari bilan bog‘langanda.',
    options: ['1, 2, 4', '2, 3', '1, 2, 3, 4', '3, 4'],
    answer: 0,
  },
  {
    question: 'Qaysi ergashtiruvchi bog‘lovchilar yordamida bog‘langan ergashgan qo‘shma gaplarda ergash gaplar bosh gapdan so‘ng keladi?',
    options: ['toki', 'basharti', 'mabodo', 'agarda'],
    answer: 0,
  },
  {
    question: '1.Aql qancha oz bo‘lsa, shuhratparastlik shuncha kuchayadi. 2. Kimda aql oz bo‘lsa, unda shuhratparastlik shuncha kuchayadi. Berilgan ergashgan qo‘shma gaplar qaysi turga mansub?',
    options: ['1 - miqdor-daraja, 2 - miqdor-daraja ergash gapli qo‘shma gap', '1 - miqdor-daraja, 2 -to‘ldiruvchi ergash gapli qo‘shma gaplar', '1 - miqdor-daraja, 2 -aniqlovchi ergash gapli qo‘shma gap', '1, 2 - miqdor-daraja ergash gapli qo‘shma gaplar'],
    answer: 1,
  },
  {
    question: 'Vijdonni asrangiz har nedan ortiq, Bobolardan qolgan noyob bu tortiq, Toki avlodlarga yetolsin omon. (A.Oripov) Ushbu ergash gapning qanday ma\'no ifodalayotganini aniqlang.',
    options: ['maqsad ma\'nosi', 'qiyoslash-chog‘ishtiruv ma\'nosi', 'sabab ma\'nosi', 'shart ma\'nosi'],
    answer: 0,
  },
  {
    question: 'Hosilimiz mo‘l bo‘lsa, uyimiz donga to‘lsa, turmish bo‘lar farovon. Berilgan gapdagi birinchi va ikkinchi gaplar qanday gaplar hisoblanadi?',
    options: ['hol ergash gap', 'to‘ldiruvchi ergash gap', 'aniqlovchi ergash gap', 'bosh gap'],
    answer: 0,
  },
  {
    question: 'Qaysi vosita yordamida bosh gapga bog‘langan ergash gapning kesimi III shaxs buyruq mayli shaklidagi fe\'llar bilan ifodalanadi?',
    options: ['deb so‘zi yordamida ergashgan qo‘shma gaplarda', 'shart mayli vositasida ergashgan qo‘shma gaplarda', 'nisbiy so‘zli ergashgan qo‘shma gaplarda', 'ko‘makchili qurilmalar yordamida ergashgan qo‘shma gaplarda'],
    answer: 0,
  },
  {
    question: 'Bilingki, jim turib salomat bo‘lish gapirib malomatga qolishdan afzal. Ushbu gapning turini aniqlang.',
    options: ['kesim ergash gapli qo‘shma gap', 'to‘ldiruvchi ergash gapli qo‘shma gap', 'kirish so‘zli sodda gap', 'ega ergash gapli qo‘shma gap'],
    answer: 1,
  },
  {
    question: 'Ergash gapli qo‘shma gaplarning qaysi turida ergash gap bosh gapdan oldin yoki keyin kelishi mumkin? 1) kesim ergash gap; 2) ega ergash gap;3) to‘ldiruvchi ergash gap; 4) aniqlovchi ergash gap',
    options: ['2, 3, 4', '1, 2', '1, 2, 3, 4', '3, 4'],
    answer: 2,
  },
  {
    question: 'Dutor chalib o‘tirsam, tori uzilib ketdi. Ushbu qo‘shma gapning turini aniqlang.',
    options: ['to‘ldiruvchi ergash gapli qo‘shma gap', 'kesim ergash gapli qo‘shma gap', 'hol ergash gapli qo‘shma gap', 'aniqlovchi ergash gapli qo‘shma gap'],
    answer: 2,
  },
  {
    question: 'Dutor chalib o‘tirsam, tori uzilib ketdi. Ushbu gap hol ergash gapning qaysi turiga mansub?',
    options: ['payt ergash gap', 'sabab ergash gap', 'o‘rin ergash gap', 'maqsad ergash gap'],
    answer: 0,
  },
  {
    question: 'Ergash gapning qaysi turi bosh gapga ko‘makchili qurilmalar vositasida bog‘lanadi?',
    options: ['maqsad ergash gap', 'miqdor-daraja ergash gap', 'to‘ldiruvchi ergash gap', 'sabab ergash gap'],
    answer: 3,
  },
  {
    question: 'Ergash gapni bosh gapga bog‘lash uchun xizmat qiladigan quyidagi vositalarning qaysilari bosh gap boshida keladi?',
    options: ['go‘yo, bamisoli', 'shuning uchun, shu bois', 'chunki, negaki', '-ki, toki'],
    answer: 1,
  },
  {
    question: 'Quyidagi vositalarning qaysi biri bilan bog‘langanda qo‘shma gap «ergash gap bosh gap» shaklida bo‘ladi? 1) chunki; 2) shuning uchun; 3) negaki; 4) deb; 5) mabodo; 6) –ki',
    options: ['4, 6', '4, 5, 6', '2, 4, 5', '1, 2, 3'],
    answer: 2,
  },
  {
    question: 'Quyidagi vositalarning qaysi biri bilan bog‘langanda qo‘shma gap «bosh gap + ergash gap» shaklida bo‘ladi? 1) maqsad bog‘lovchilari; 2) sabab bog‘lovchilari; 3) ko‘makchili qurilmalar; 4) deb yordamchi so‘zi; 5) nisbiy so‘zlar; 6) -ki yuklamasi',
    options: ['faqat 6', '1,2,3,4', '3, 4, 5', '1, 2, 6'],
    answer: 3,
  },
  {
    question: 'Ergashtiruvchi bog‘lovchili ergashgan qo‘shma gap qaysi qatorda berilmagan?',
    options: ['Mabodo boshingga qilich kelsa ham, to‘g‘ri gapir.', 'Vijdonni asrangiz har nedan ortiq, Bobolardan qolgan noyob bu tortiq Toki avlodlarga yetolsin omon.', 'Misralarda so‘zlar gavhar kabi yonadi, go‘yo yangi ranglar, yangi jilvalar bilan porlaydi.', 'Siz Hindistonda neniki ko‘rgan bo‘lsangiz, shularning hammasini jam etib bir kitob yozmoq darkor.'],
    answer: 3,
  },
  {
    question: 'Ko‘makchili qurilmalar yordamida ergashgan qo‘shma gap qaysi javobda berilgan?',
    options: ['Shu mo‘jaz uyimda yonsin deb chiroq, Ne aziz zotlarga yondashdim gohi.', 'Odobli odam tabibga o‘xshaydi, chunki u bilan suhbatlashish ko‘ngildagi g‘amni quvadi.', 'Ishonchim komilki, qasd qilganlar, albatta past bo‘ladi.', 'Ilmsiz inson - mevasiz daraxt, shuning uchun har vaqt ilm olish ilinjida bo‘l.'],
    answer: 3,
  },
  {
    question: 'Qaysi vositalar bilan bog‘langanda ergash gap bosh gapda ifodalangan mazmunning maqsadi yoki sababini bildiradi?',
    options: ['toki maqsad bog‘lovchisi yordamida', 'shuning uchun, shu sababli ko‘makchili qurilmalar yordamida', 'deb bog‘lovchi vazifasidagi so‘z yordamida', 'chunki, negaki sabab bog‘lovchilari yordamida'],
    answer: 1,
  },
  {
    question: 'Qaysi vosita bilan bog‘langanda ergash gap bosh gap tarkibidagi ko‘rsatish olmoshi ma\'nosini izohlab keladi?',
    options: ['deb bog‘lovchi vazifasidagi so‘z yordamida', '-sa shart mayli qo‘shimchasi yordamida', 'shu bois ko‘makchili qurilma yordamida', '-ki yuklamasi yordamida'],
    answer: 3,
  },
  {
    question: 'Nisbiy so‘zli ergashgan qo‘shma gap qaysi qatorda berilgan?',
    options: ['Shuni angladimki, inson qobiliyati cheksiz ekan.', 'Kimning ko‘ngli ochiq bo‘lsa, uning el o‘rtasidagi martabasi ulug‘ bo‘ladi.', 'Berilgan gaplarning barchasi nisbiy so‘zli ergashgan qo‘shma gap sanaladi.', 'Shunday odamlar borki, ular bilan gaplashib bahra olasan.'],
    answer: 1,
  },
  {
    question: 'Qaysi javobda ergashgan qo‘shma gaplarning sodda gap bilan ma\'nodoshligi to‘g‘ri berilgan?',
    options: ['Shuni bilingki, kengga keng dunyo, torga tor dunyo. - Dunyo kengga keng, torga tordir.', 'Shuni sezdimki, oila a\'zolari bir-biri bilan juda ittifoq ekan. - Oila a\'zolarining bir-biri bilan juda ittifoq ekanligini sezdim.', 'Barcha gaplarda ergashgan qo‘shma gaplarning sodda gap bilan ma\'nodoshligi to‘g‘ri berilgan.', 'Shunga xursandmizki, bolalar o‘z yo‘lini topib ketishdi. - Bolalarning o‘z yo‘lini topib ketishgani yaxshi bo‘ldi.'],
    answer: 1,
  },
  {
    question: 'Masalaning mohiyati shu ekanki, bosh vrach qabulxonasiga kichkina telefonogramma tushibdi. Berilgan qo‘shma gapning turini aniqlang.',
    options: ['hol ergash gapli qo‘shma gap', 'kesim ergash gapli qo‘shma gap', 'to‘ldiruvchi ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap'],
    answer: 1,
  },
  {
    question: 'Buning natijasi shu bo‘ldiki, To‘laganning qanshariga musht tushdi. Ushbu gap ergash gapli qo‘shma gapning qaysi turiga mansub?',
    options: ['kesim ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap', 'aniqlovchi ergash gapli qo‘shma gap', 'natija (hol) ergash gapli qo‘shma gap'],
    answer: 0,
  },
  {
    question: 'Kim birovga yaxshilik qilsa, . . .Ushbu ergash gapga bosh gapni qo‘shish orqali ergash gapli qo‘shma gapning qaysi turini hosil qilish mumkin? 1) ega ergash gapli qo‘shma gap; 2) aniqlovchi ergash gapli qo‘shma gap; 3) to‘ldiruvchi ergash gapli qo‘shma gap',
    options: ['faqat 1', '2, 3', '1, 2', '1, 2, 3'],
    answer: 3,
  },
  {
    question: 'Nisbiy so‘zlar yordamida bog‘langan hol ergash gapli qo‘shma gap berilgan javobni toping.',
    options: ['Har kim o‘z og‘zining qorovuli bo‘lsa, uning nafasi hech qachon bo‘g‘ilmaydi.', 'Odamlar ishdan qolmasin deb, marosimni soat 5 ga tayin qilganmiz.', 'Soy qanchalik tez oqsa, u shunchalik sayoz bo‘ladi.', 'berilgan gaplarning barchasi'],
    answer: 2,
  },
  {
    question: 'Nima ro‘zg‘orga kerak bo‘lsa, dadam o‘shani bozordan keltiraverar edi. Ushbu gapda ergash gap bosh gap tarkibidagi qaysi bo‘lakning ma’nosini izohlagan?',
    options: ['aniqlovchi', 'to‘ldiruvchi', 'hol', 'ega'],
    answer: 1,
  },
  {
    question: 'Qaysi javobda faqat hol ergash gapli qo‘shma gaplar berilgan?',
    options: ['Qayerda ahillik bo‘lsa, o‘sha yerda qut-baraka bo‘ladi. Qalbingiz nimani buyursa, siz menga shuni buyuring.', 'Boshingga tashvish tushmasa, qaytib kelmasding. Oyna opa xatni oxirigacha o‘qiy olmadi, chunki hovlining eshigini kimdir taqillata boshladi.', 'Yodingizda saqlangki, birovga yolg‘on gapirish eng katta gunohdir. Kechqurun osh suzsak, bir nasiba kam.', 'Hali Onaxonning bilmaganlari shu qadar ko‘p ediki, so‘rab oxiriga yetolmasday ko‘rindi. Anvarga shunisi qiziq tuyuldiki, bu yerda hamma daraxtlar bir chiziq ustida saf turganday ko‘rinardi.'],
    answer: 1,
  },
  {
    question: 'Bu suvni ichgandan so‘ng kim yolg‘on gapirsa, qulog‘i o‘sib ketarmish.Ushbu qo‘shma gap turi qaysi qatorda to‘g‘ri izohlangan?',
    options: ['aniqlovchi ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap', 'payt ergash gapli qo‘shma gap', 'hol ergash gapli qo‘shma gap'],
    answer: 0,
  },
  {
    question: 'Ega ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1.Kim ko‘p o‘qisa, dunyoqarashi keng bo‘ladi. 2. Kim alam chekmaydi umrida bir bor, U meni anglamas, anglamas aslo.3.Kimki bo‘lsa dilozor, undan el-u yurt bezor. 4. Kimki qasd etsa anga, kiysin pushaymondin kafan.',
    options: ['2,4', 'faqat 2', '1, 2, 3, 4', '1, 2, 4'],
    answer: 0,
  },
  {
    question: 'O‘rin ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1. Katta arava qaysi yo‘ldan yursa, kichik arava ham xuddi shu yo‘ldan yuradi. 2. Qayerda ish to‘g‘ri yo‘lga qo‘yilgan bo‘lsa, o‘sha yerda rivojlanish bo‘ladi. 3. Qayerda ahillik bo‘lsa, o‘sha yerda qut-baraka bo‘ladi. 4. Ahillik bor yerda temir suvga cho‘kmaydi.',
    options: ['1,2,3,4', '2, 3, 4', '2, 3', '1, 2, 3'],
    answer: 2,
  },
  {
    question: 'Kesim ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1. Buning natijasi shu bo‘ldiki, To‘laganning qanshariga musht tushdi. 2. Donolarning o‘giti shundayki, so‘zning lazzati gapirishda emas, balki eshitishdadir.3.Qizig‘i shundaki, shu ko‘rinishiga ovozi muloyim edi. 4.Umidim uldurkim, so‘zim martabasi avjdan quyi inmagay.',
    options: ['3, 4', '1, 3, 4', '1, 2, 3', '1,2,3,4'],
    answer: 3,
  },
  {
    question: 'Aniqlovchi ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1. Saxiylikni odat qilgan bo‘lsa kim, Qo‘lidan davlati ketmasin uning. 2.Bu suvni ichgandan so‘ng kim yolg‘on gapirsa, qulog‘i o‘sib ketarmish. 3. Haqiqat shunday jonki, pardoz uning husnini buzadi. 4. Vaziyat shundayki, hamma og‘irlik bizga tushgan.',
    options: ['1,2,3,4', '2, 3, 4', '1, 3, 4', '1, 2, 3'],
    answer: 3,
  },
  {
    question: '-sa shart mayli qo‘shimchasi yordamida bosh gapga bog‘langan ergash gapli qo‘shma gaplar qaysi javobda to‘g‘ri ko‘rsatilgan? 1. O‘simlikni qancha parvarish qilsang, shuncha mo‘l hosil olasan. 2. Oqsoqol qayerda bo‘lsa, o‘sha joyda ish bir tartibda boradi. 3. Boshingga tashvish tushmasa, qaytib kelmasding. 4. Kechqurun osh suzsak, bir nasiba kam.',
    options: ['1, 2, 3', '1va2', '3va4', '1,2,3,4'],
    answer: 2,
  },
  {
    question: 'Saxiylikni odat qilgan bo‘lsa kim, Qo‘lidan davlati ketmasin uning. Ushbu qo‘shma gap qismlarini bog‘lash uchun xizmat qilayotgan vositani ko‘rsating.',
    options: ['grammatik vositalarsiz, ohang yordamida', '-sa shart mayli qo‘shimchasi yordamida', 'nisbiy so‘zlar yordamida', 'bog‘lovchi vazifasidagi bo‘lsa so‘zi yordamida'],
    answer: 2,
  },
  {
    question: 'Qaysi qatordagi ergashgan qo‘shma gap tarkibida bosh gap ergash gapdan oldin qo‘llangan?',
    options: ['Qo‘rqoq keta turib maqtansa, jasur qaytib kelib maqtanadi.', 'Kamtar bo‘l, chunki kamtarlik insonni kamolotga boshlaydi.', 'Olim bo‘lsang, olam seniki.', 'Men bilgan yovuz kishilar u yerda bor, shuning uchun men bormayman.'],
    answer: 1,
  },
  {
    question: 'Ergashtiruvchi bog‘lovchili ergashgan qo‘shma gap berilgan qatorni toping.',
    options: ['Misralarda so‘zlar gavhar kabi yonadi, go‘yo yangi ranglar, yangi jilvalar bilan porlaydi.', 'Shamol qay tarafga essa, maysalar ham o‘sha tomonga egiladi.', 'Shunday yaxshi odatlarimiz borki, ularga hurmat bilan qarash lozim.', 'Kimda aql oz bo‘lsa, undagi shuhratparastlik shunchalar kuchayar.'],
    answer: 0,
  },
  {
    question: 'Maqsad bog‘lovchisi qo‘llangan ergashgan qo‘shma gapni toping.',
    options: ['Odamlar yaxshi yashasin deb, mahallamizni obod qildik.', 'Ona yerimizni asrang, toki bu meros avlodlarga sog‘-omon yeta olsin.', 'Ular mening aytganimni qilishadi, chunki men oilamizning kenjatoyiman.', 'Hosil mo‘l bo‘lishi uchun, bahordan ter to‘kdik.'],
    answer: 1,
  },
  {
    question: 'Ergash gap bosh gapga deb so‘zi yordamida birikkanda qanday qo‘shma gap hosil bo‘ladi?',
    options: ['barcha javoblar to‘g‘ri', 'to‘ldiruvchi ergash gapli qo‘shma gap', 'sabab ergash gapli qo‘shma gap', 'maqsad ergash gapli qo‘shma gap'],
    answer: 0,
  },
  {
    question: 'Ko‘rsatish olmoshili ergashgan qo‘shma gap berilgan qatorni toping.',
    options: ['Odamlarga qanchalik yaxshilik qilsang, el seni shunchalik e\'zozlaydi.', 'Kim harakat qilsa, u baraka topadi.', 'Shuni doimo yodingda tutki, biz hammamiz seni yaxshi ko‘ramiz.', 'Nima ro‘zg‘orga kerak bo‘lsa, dadam o‘shani bozordan keltiraverar edi.'],
    answer: 2,
  },
  {
    question: 'Qaysi qatorda ergashgan qo‘shma gapning sodda gap bilan ma\'nodoshligi noto‘g‘ri berilgan?',
    options: ['Saxiylikni odat qilgan bo‘lsa, qo‘lidan davlati ketmasin uning. - Saxiylikni odat qilgan odamning qo‘lidan davlati ketmasin.', 'Shuni bilingki, kengga keng dunyo, torga tor dunyo. - Dunyoning kengga keng, torga torligini bilib oling.', 'Kimki mustaqil fikr yuritmasa, uni boshqalar oson egib oladi. - Mustaqil fikrlamagan odamning egilishi oson bo‘ladi.', 'Shunday oilalar borki, tarbiyaga e\'tibor berishmaydi. - Tarbiyaga e\'tibor bermaydigan oilalar bor.'],
    answer: 2,
  },
  {
    question: 'Qizig‘i shundaki, shu ko‘rinishiga ovozi muloyim edi. Ushbu gap ...',
    options: ['ega ergash gapli qo‘shma gap', 'to‘ldiruvchi ergash gapli qo‘shma gap', 'kesim ergash gapli qo‘shma gap', 'kiritma gapli sodda gap'],
    answer: 2,
  },
  {
    question: 'Nisbiy so‘z yordamida birikkan ega ergash gapli qo‘shma gapni toping.',
    options: ['Kimki ilm urug‘ini sepsa, u ulug‘lik mevasini teradi.', 'Bu savollardan ma\'lum bo‘ldiki, aybnoma uydirma emas.', 'Shunisi qiziqki, uyquda ham miya o‘z faoliyatini to‘xtatmaydi.', 'Eng yaxshi yo‘l shuki, yaxshi do‘st yor-diyordan ayrilishni ixtiyor etmaydi.'],
    answer: 0,
  },
  {
    question: 'Kim nisbiy so‘zi qaysi ergashgan qo‘shma gap tarkibida qo‘llanishi mumkin?',
    options: ['barcha javoblar to‘g‘ri', 'aniqlovchi ergash gapli qo‘shma gap', 'to‘ldiruvchi ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap'],
    answer: 0,
  },
  {
    question: 'Odam borki, odamlarning naqshidir.(A.Navoiy) Ushbu gap qo‘shma gapning qaysi turiga kiradi?',
    options: ['kesim ergash gapli qo‘shma gap', 'aniqlovchi ergash gapli qo‘shma gap', 'shart ergash gapli qo‘shma gap', 'o‘xshatish ergash gapli qo‘shma gap'],
    answer: 1,
  },
  {
    question: 'Aniqlovchi ergash gapli qo‘shma gap berilgan qatorni aniqlang. 1.Kimning quroli bilim bo‘lsa, uni porloq kelajak kutadi. 2.Kimning ko‘ngli to‘g‘ri bo‘lsa, yo‘li ham to‘g‘ri bo‘ladi. 3. Hayot shundayki, uning sinovlaridan hamma ham muvaffaqiyatli o‘tolmaydi. 4.Sevgi shunday navbahorki, u tikandan gul qilur.',
    options: ['2, 3, 4', '1, 2, 3, 4', '1, 2', '2, 4'],
    answer: 3,
  },
  {
    question: 'Berilgan gaplarning qaysi biri havola bo‘lakli qo‘shma gap sanaladi? 1.Shunday odamlar borki, odamlarning naqshidir. 2.Toleim shulki, Vatanda bir guliston tanladim. 3.Kimning himmati baland bo‘lsa, uning qadr-qimmati ham baland bo‘ladi. 4.Har kimki hayotga xo‘mrayib boqsa, hayot ham unga zarda bilan boqadi.',
    options: ['1, 2, 3, 4', '1, 2, 3', '3 va 4', '1 va 2'],
    answer: 0,
  },
  {
    question: 'Kishi dardiga kim hamdard emasdir, Kishi nazdida ul mard emasdir. Ushbu gap. . .',
    options: ['shart ergash gapli qo‘shma gap.', 'ega ergash gapli qo‘shma gap.', 'natija ergash gapli qo‘shma gap.', 'bog‘lovchisiz qo‘shma gap.'],
    answer: 1,
  },
  {
    question: 'Umidim uldurkim, so‘zim martabasi avjdin quyi inmagay. Navoiy qalamiga mansub ushbu satrlar qo‘shma gapning qaysi turi sanaladi?',
    options: ['to‘ldiruvchi ergash gapli qo‘shma gap', 'kesim ergash gapli qo‘shma gap', 'aniqlovchi ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap'],
    answer: 1,
  },
  {
    question: 'Kimki bir tovoq osh-chun qul ersa, kerakdir yuziga qozon qarosi. Ushbu gap qo‘shma gapning qaysi turi sanaladi?',
    options: ['hol ergash gapli qo‘shma gap', 'ega ergash gapli qo‘shma gap', 'to‘ldiruvchi ergash gapli qo‘shma gap', 'aniqlovchi ergash gapli qo‘shma gap'],
    answer: 3,
  },
  {
    question: 'Birovning aynan keltirilgan gapi qanday nomlanadi?',
    options: ['muallif gapi', 'o‘zlashtirma gap', 'ko‘chirma gap', 'qo‘shma gap'],
    answer: 2,
  },
  {
    question: 'So‘zlovchining gapi qanday nomlanadi?',
    options: ['o‘shma gap', 'muallif gapi', 'o‘zlashtirma gap', 'ko‘chirma gap'],
    answer: 1,
  },
  {
    question: 'O‘zgalarning hech o‘zgarishsiz nutqqa olib kirilgan gapi qanday nomlanadi?',
    options: ['o‘zlashtirma gap', 'qo‘shma gap', 'ko‘chirma gap', 'muallif gapi'],
    answer: 2,
  },
  {
    question: 'O‘zgalarning mazmuni saqlanib, shakli o‘zgartirilgan gapi qanday nomlanadi?',
    options: ['ko‘chirma gap', 'muallif gapi', 'o‘zlashtirma gap', 'qo‘shma gap'],
    answer: 2,
  },
  {
    question: 'Ko‘chirma gap darak gap bo‘lsa, nuqta qayerga qo‘yiladi?',
    options: ['tinish belgisi qo‘yilmaydi', 'qo‘shtirnoqdan so‘ng', 'qo‘shtirnoq ichi va qo‘shtirnoqdan so‘ng', 'qo‘shtirnoq ichiga'],
    answer: 1,
  },
  {
    question: 'Ko‘chirma gap qanday gap bo‘lsa, tinish belgisi qo‘shtirnoq ichiga yoziladi?',
    options: ['3. darak gap', '2. undov gap', '1 va 2', '1. so‘roq gap'],
    answer: 2,
  },
  {
    question: 'Ko‘chirma gap darak gap bo‘lsa, muallif gapi ko‘chirma gapning orasida kelsa, muallif gapidan keyin qanday tinish belgisi ishlatiladi?',
    options: ['hech qanday tinish belgisi qo‘yilmaydi', 'vergul yoki nuqta', 'vergul', 'nuqta'],
    answer: 2,
  },
  {
    question: 'Darak gap shaklidagi ko‘chirma gap kesimi o‘zlashtirma gapga aylantirilganda qanday gap bo‘lagi bo‘lib keladi?',
    options: ['kesim', 'qaratuvchi aniqlovchi', 'ega', 'tushum kelishigidagi harakat nomi yoki sifatdosh bilan ifodalangan to‘ldiruvchi'],
    answer: 3,
  },
  {
    question: 'Darak gap shaklidagi ko‘chirma gap egasi o‘zlashtirma gapga aylantirilganda qanday gap bo‘lagi bo‘lib keladi?',
    options: ['ega', 'tushum kelishigidagi harakat nomi yoki sifatdosh bilan ifodalangan to‘ldiruvchi', 'kesim', 'qaratuvchi aniqlovchi'],
    answer: 3,
  },
  {
    question: 'Ko‘chirma gapli qo‘shma gaplarda qaysi gap bo‘lagi o‘zlashtirma gapning egasi bo‘lib gap boshida keladi?',
    options: ['ko‘chirma gapning kesimi', 'muallif gapining kesimi', 'ko‘chirma gapning egasi', 'muallif gapining egasi'],
    answer: 3,
  },
  {
    question: 'Qanday shakldagi gaplar ko‘chirma gapga aylantirilsa, ifoda maqsadiga ko‘ra o‘z shaklini o‘zgartiradi?',
    options: ['darak gaplar', 'so‘roq gaplar', 'so‘roq va buyruq gaplar', 'buyruq gaplar'],
    answer: 2,
  },
  {
    question: 'Ko‘chirma gap tarkibidagi qaysi bo‘laklar tushirib qoldiriladi?',
    options: ['undovlar', 'undov va kiritmalar', 'undalmalar', 'kiritmalar'],
    answer: 1,
  },
  {
    question: 'Undalmalar o‘zlashtirma gapning qaysi bo‘lagiga aylantiriladi?',
    options: ['jo‘nalish kelishigidagi to‘ldiruvchiga', 'chiqish kelishigidagi to‘ldiruvchiga', 'tushum kelishigini olgan to‘ldiruvchiga', 'ko‘makchili to‘ldiruvchiga'],
    answer: 1,
  },
  {
    question: 'Ko‘chirma gap o‘zlashtirma gapga aylantirilganda yuzaga keladigan shakliy o‘zgarishlar qaysi javobda noto‘g‘ri izohlangan?',
    options: ['muallif gapining egasi o‘zlashtirma gapning egasiga aylanadi', 'ko‘chirma gapning egasi qaratqich aniqlovchiga aylantiriladi', 'undalma chiqish kelishigidagi to‘ldiruvchiga aylantiriladi', 'ko‘chirma gapning kesimi o‘zlashtirma gapning kesimi bo‘lib keladi'],
    answer: 3,
  },
  {
    question: 'Ko‘chirma gaplarni o‘zlashtirma gapga aylantirishda ko‘chirma gap tarkibidagi undalma qay shaklda bo‘ladi?',
    options: ['undalma tushirib qoldiriladi', 'chiqish kelishigidagi to‘ldiruvchiga aylantiriladi', 'qaratuvchi aniqlovchiga aylantiriladi', 'tushum kelishigidagi sifatdosh yoki harakat nomi bilan ifodalangan to‘ldiruvchiga aylantiriladi'],
    answer: 1,
  },
  {
    question: '“Qizim, umring uzoq bo‘lsin”, - dedi yo‘lovchi. Qaysi qatorda mazkur ko‘chirma gapli qo‘shma gap o‘zlashtirma gapga to‘g‘ri aylantirilgan?',
    options: ['Yo‘lovchi: «Umring uzoq bo‘lsin, qizim», - dedi', 'Yo‘lovchi qizga umri uzoq bo‘lishini aytdi', 'Yo‘lovchi qizqa umrining uzoq ekanini uqtirdi', 'Yo‘lovchi qiziga umri uzoq bo‘lishini tiladi'],
    answer: 3,
  },
  {
    question: 'Ko‘chirma gapli qo‘shma gaplar o‘zlashtirma gapga aylantirilganda ko‘chirma gap tarkibidagi undov so‘zlar qanday bo‘lakka aylanadi?',
    options: ['undov so‘zlar tushirib qoldiriladi', 'chiqish kelishigidagi to‘ldiruvchiga', 'tushum kelishigidagi to‘ldiruvchiga', 'o‘zlashtirma gapning egasiga'],
    answer: 0,
  },
  {
    question: 'Darak gap shaklidagi ko‘chirma gaplar o‘zlashtirma gapga aylantirilganda darak gap egasi qanday shaklda bo‘ladi?',
    options: ['o‘zlashtirma gap egasi bo‘lib gap boshida keladi', 'ega tushirib qoldiriladi', 'qaratuvchi aniqlovchiga aylantiriladi', 'sifatdosh yoki harakat nomi bilan ifodalangan to‘ldiruvchiga aylantiriladi'],
    answer: 2,
  },
  {
    question: 'Berilgan ko‘chirma gapli qo‘shma gaplarning qaysi birida ko‘chirma gap qismi bog‘langan qo‘shma gapga teng?',
    options: ['Sofdil vazirlardan biri: «Ey pod- shohi olam, har kim g‘azabini ichiga yutsa, u gunohkorning gunohidan o‘ta- di», - debdi', 'Shunda podshoh jahl bilan debdi: «Sen aytgan rost gapdan ko‘ra uning yolg‘oni menga ko‘proq ma’qul tushdi, chunki uning yolg‘oni xayrixohlik yu- zasidan aytilgan edi»', 'Ro‘paradagi tog‘ning qora bag‘ri- dan tutun ko‘tarildi va u yerdan yo‘tal tovushi eshitildi', 'Ikkinchi vazir: «Bu asir podshohni haqorat qildi va sha’niga yomon gaplar aytdi», - debdi'],
    answer: 3,
  },
  {
    question: 'Berilgan ko‘chirma gapli qo‘shma gaplarning qaysi birida ko‘chirma gap qismi sabab ergash gapli qo‘shma gapga teng?',
    options: ['Shunda podshoh jahl bilan debdi: «Sen aytgan rost gapdan ko‘ra uning yolg‘oni menga ko‘proq ma’qul tushdi, chunki uning yolg‘oni xayrixohlik yu- zasidan aytilgan edi»', 'Soliqni bermangiz demayman, chunki sizning itoatingiz menga bunday rohatlar bergay', 'Ikkinchi vazir: «Bu asir podshohni haqorat qildi va sha\'niga yomon gaplar aytdi», - debdi', 'Sofdil vazirlardan biri: «Ey pod- shohi olam, har kim g‘azabini ichiga yutsa, u gunohkorning gunohidan o‘ta- di», — debdi'],
    answer: 0,
  },
  {
    question: 'Xalqimiz deydi Sabr tagi sariq oltin',
    options: ['ikki nuqta, qo‘shtrinoq, tire, qo‘shtirnoq', 'ikki nuqta, qo‘shtirnoq, tire, qo‘shtirnoq, nuqta', 'ikki nuqta, qo‘shtirnoq, qo‘shtirnoq, nuqta', 'ikki nuqta, qo‘shtirnoq, tire, nuqta, qo‘shtirnoq'],
    answer: 1,
  },
  {
    question: 'Agar ko‘chirma gap o‘zlashtirma gapga aylantirilsa, ko‘chirma gapdagi qaysi sintaktik birlik to‘ldiruvchi vazifasini bajaradi?',
    options: ['undalma', 'ega', 'to‘ldiruvchi', 'aniqlovchi'],
    answer: 0,
  },
  {
    question: 'Ko‘chirma gap o‘zlashtirma gapga aylantirilganda ko‘chirma gap tarkibidagi qaysi bo‘laklik ekanlik kabi shakllarni olib, o‘z vazifasini o‘zgartiradi?',
    options: ['aniqlovclii', 'to‘ldiruvchi', 'kesim', 'ega'],
    answer: 2,
  },
  {
    question: 'Qaysi qatorda ko‘chirma gapi aniqlovchi ergash gapli qo‘shma gap bo‘lgan ko‘chirma gapli qo‘shma gap berilgan?',
    options: ['Yurtboshimiz dedi: «Shuni unutmangki, vatanning istiqboli sizning qo‘lingizda».', 'Xalqimiz deydi: «Kimki bo‘lsa dilozor, undan el-yurt bezor».', 'Javob berdilar: «Ul shunday olovki, o‘z yoquvchisini kuydiradi».', '«Odami ersang, demagil odami, Oni kim yo‘q xalq g‘amidin g‘ami», - deydi A.Navoiy.'],
    answer: 2,
  },
  {
    question: 'Qaysi qatordagi ko‘chirma gapli qo‘shma gapning ko‘chirma gap qismi ega ergash gapli ergashgan qo‘shma gapdan iborat?',
    options: ['Donolar deydi: «Bilingki, jim turib salomat bo‘lish, gapirib malomatga qolishdan afzal».', 'Odil sud dedi: «Bu savollardan ma’lum bo‘ldiki, aybnoma uydirma emas».', 'Suqrot aytadi: «Takabburlik va zulm - ulug‘likning ofati, muloyimlik va tavoze esa insonning ziynatidir».', 'Sofdil vazirlardan biri: “Ey podshohi olam, har kim g‘azabini ichiga yutsa, u gunohkorning gunohidan o‘tadi” debdi.'],
    answer: 2,
  },
  {
    question: 'Nabijon ham lomni azot ko‘tardi-da, chorbog‘ sari yura ketdi. Ush gap haqida berilgan noto‘g‘ri hukmni toping.',
    options: ['bitta yasama so‘z qatnashgan', 'ergashgan qo‘shma gap', 'yordamchi so‘z turkumlarining barcha turi qatnashgan', 'bog‘langabn qo‘shma gap'],
    answer: 1,
  },
  {
    question: 'Menga ruchkangizni berib tursangiz, – deb iltimos qildi singil akasidan. Ko‘chirma gap tarkibidagi ochiq bo‘g‘inlar sonini aniqlang.',
    options: ['5 ta', '7 ta', '10 ta', '8 ta'],
    answer: 0,
  },
  {
    question: 'Qaysi bandda paronimlarni qo‘llash bilan bog‘liq xatolikka yo‘l qo‘yilgan?',
    options: ['Tushda ko‘rsang, “Ganch” debdilar ilonni', 'Hushda ko‘rsang, “Yanch” debdilar ilonni', 'Rahmon aytur: “O‘ldir, sindir, ol jonin”', 'Shayton aytur: “Qo‘rib yotar o‘ljani”'],
    answer: 0,
  },
  {
    question: 'Holvani hokim yer, kaltakni yetim. Ushbu gapda o‘zaro zidlik munosabatiga kirishgan so‘zlar qaysi gap bo‘lagi vazifasida kelgan?',
    options: ['faqat to‘ldiruvchi', 'to‘ldiruvchi, ega', 'faqat ega', 'antonym so‘zlar qatnashmagan'],
    answer: 1,
  },
  {
    question: 'Qaysi qatorda imloviy xatoga yo‘l qo‘yilgan? 1. Atrof jim-jit. 2. Mana, qorbobo tashrif buyurmoqda. 3. Mehmonlar kelishayapti. 4. Orzuyim amalga oshdi.',
    options: ['3, 4', 'Faqat 3', '1, 2, 3, 4', '1, 2'],
    answer: 2,
  },
  {
    question: 'Orzum shul o‘chmasin yongan chirog‘ing. Mazkur bog‘lovchisiz qo‘shma gap qismlari o‘rtasida qanday tinish belgisi ishlatiladi, nima uchun?',
    options: ['ikki nuqta; izohlash munosabati ifodalangani uchun', 'vergul; voqea-hodisa ketma-ket ro‘y bergani uchun', 'nuqtali vergul; mazmunan uzoq bo‘lgani uchun', 'tire; sababini ifodalagani uchun'],
    answer: 0,
  },
  {
    question: 'Ruboiyni ichida // o‘qidi yuzini tabassum qopladi. Ushbu bog‘lovchisiz qo‘shma gap qismlari orasiga qanday tinish belgisi qo‘yiladi?',
    options: ['nuqtali vergul', 'ikki nuqta', 'tire', 'vergul'],
    answer: 3,
  },
  {
    question: 'Ko‘plik shakli hurmat ma\'nosini ifodalaganda, ko‘plik va egalik qo‘shimchasi qanday o‘rinlashadi?',
    options: ['hurmat ma\'nosini ifodalagan ko‘plik shakli hamma vaqt egalik qo‘shimchasidan keyin keladi', 'ko‘plik qo‘shimchasi hurmat ma\'nosini ifodalaganda, egalik qo‘shimchasining qo‘llanish-qo‘llanmasligi ahamiyatga ega emas', 'hurmat ma\'nosini ifodalagan ko‘plik shakli hamma vaqt egalik qo‘shimchasidan oldin keladi', 'ko‘plik qo‘shimchasi hurmat ma\'nosini ifodalaganda, qaysi shaxsdagi egalik qo‘shimchasi bilan qo‘llanishiga ko‘ra undan oldin yoki keyin kelishi mumkin'],
    answer: 3,
  },
  {
    question: 'Qaysi gapda ikki nuqta ishlatiladi?',
    options: ['Ter to‘kildi dur yetishtirildi.', 'Bildi ota foydasizdir qiynamoq.', 'Novcha teraklar ustida oyning kumush parchasi suzadi shamol novda nihollarni tebratadi.', 'Ertalabki shafaq olovday tovlanmaydi u och qizg‘ish tusda yoyiladi.'],
    answer: 1,
  },
  {
    question: 'Qaysi uslubda soddalik, ta’sirchanlik, tushunarlilik, adabiy til me’yorlariga qat’iy amal qilinadi?',
    options: ['badiiy', 'so‘zlashuv', 'ilmiy', 'publitsistik'],
    answer: 0,
  },
  {
    question: 'O‘qituvchi dars mashg‘ulotida qanday uslubdan foydalanadi?',
    options: ['Ilmiy.', 'Badiiy', 'Rasmiy', 'So‘zlashuv.'],
    answer: 0,
  },
  {
    question: 'Qaysi uslub bir jihati bilan boshqa uslublardan farq qiladi?',
    options: ['So‘zlashuv uslub', 'Ilmiy uslub', 'Publitsistik uslub', 'Badiiy uslub'],
    answer: 1,
  },
  {
    question: 'Muloqot vaziyati va sharoitiga muvofiq qaysi uslublar nutqning yozma shakliga mansub?',
    options: ['Badiiy', 'Ilmiy', 'Publitsistik', 'Barcha javoblar'],
    answer: 3,
  },
  {
    question: 'Kinoya , piching, qochimlarga boy nutq uslubi qaysi ?',
    options: ['3. badiiy', '1. og‘zaki va yozma', '2. so‘zlashuv', '2,3 javoblar'],
    answer: 2,
  },
  {
    question: 'Kafolat muddati, davo, ariza, buyruq , ish qog‘ozlari kabi tushunchalar asosan qaysi uslubda qo‘llaniladi ?',
    options: ['so‘lashuv va rasmiy', 'ilmiy', 'rasmiy', 'publistiktik'],
    answer: 2,
  },
  {
    question: 'Badiiy uslubga xos so‘zlar qaysi qatorda to‘g‘ri berilgan ?',
    options: ['hikoya, ruboiy , she’r , kelin', 'obi hayot , kamalak , falokat', 'dil, fano, homush, sarmast', 'samo, turna qator , koz’ binafsha'],
    answer: 2,
  },
  {
    question: 'Lochin yirtqich qushlar turkumining lochinsimonlar oilasiga mansub qush. Bu qanday uslubdagi gap?',
    options: ['Ilmiy', 'So`zlashuv', 'Publistik', 'Badiiy'],
    answer: 0,
  },
  {
    question: 'Ilmiy ma`ruzlar qanday shaklda o`qiladi?',
    options: ['Adabiy', 'Yozma', 'Me`yoriy', 'Og`zaki'],
    answer: 1,
  },
  {
    question: 'Badiiy uslubga xos so‘zni toping.',
    options: ['Xo‘rak', 'Ne’mat', 'Ovqat', 'Taom'],
    answer: 1,
  },
  {
    question: 'Nutqni to‘g‘ri va ta’sirli tuzishda qaysi uslub yetakchilik qiladi?',
    options: ['So‘zlashuv', 'Rasmiy', 'Badiiy', 'Publitsistik'],
    answer: 2,
  },
  {
    question: 'Inson o’zining hayotiy kuchini mehnat qilish jarayonida ko’rsatmasa, mehnatni quvonch va baxt manbayi deb bilmasa, yayrab-yayrab ishlamasa, bu mehnat unga yoqimsiz bo’ladi. Ushbu gapdagi tobe so’z vazifasini bajara olgan yasama so’zlar sonini aniqlang.',
    options: ['4ta', '5ta', '3ta', '6ta'],
    answer: 2,
  },
  {
    question: 'Har ikkala qismi ham yasama, ham tovush o’zgarishiga uchragan so’zlarning o’zaro tobe aloqaga kirishishi qaysi gapda uchraydi?',
    options: ['Shuni bilki, yalqovlik muhtojlik eshigidir.', 'Is’hoq birdaniga kecha bo’lib o’tgan voqeani esladi', 'Yaxshi kitob muallifning odamzod uchun atalgan tortig’idir', 'Vaqt o’tgan sari odam yaxshilik, ezgulik kabi umr ishariga tashna bo’lib yashaydi.'],
    answer: 2,
  },
  {
    question: 'Onalar o’g’illari, erlarining bo’yniga osilib yig’lashar, otalar unsiz faryod qilishar, bolalar onalarining pinjiga tiqilib dodlashar edi. Berilgan gapda faqat hokim so’z nisbat qo’shimchasi bilan shakllangan so’z birikmalari nechta?',
    options: ['5ta', '2ta', '3ta', '4ta'],
    answer: 2,
  },
  {
    question: 'Fe’ldan yasalgan ot yasama fe’lga tobelangan gapni belgilang',
    options: ['Hoshimjon tashlandiq uydan sehrli qalpoqcha topib oladi', 'Inshodagi xatoliklar nisbati o’zgarishi umumiy ko’rsatkichga ta’sir qilmaydi.', 'Kitob haqida o’qituvchimizning aytganlari hamon qulog’im ostida jaranglab turadi.', 'Yolg’iz suyanchig’imsan g’amlarim olib, barcha shodligini menga baxsh etgan.'],
    answer: 1,
  },
  {
    question: 'Mustaqillik farzandlari O’zbekiston nomini dunyoga tanitmoqda, uning shuhratini olam uzra yoymoqda. Berilgan gapda otning fe’lga tobelanishi necha o’rinda kuzarilgan?',
    options: ['4ta', '2ta', '3ta', '5ta'],
    answer: 3,
  },
  {
    question: 'Akademiya nima?',
    options: ['Shaxsga tabiat va jamiyat taraqqiyoti to‘g‘risidagi bilimlarni berish, uning aqliy (bilish) qobiliyati, tafakkuri va dunyoqarashini shakllantirishga yo‘naltirilgan pedagogik jarayon', 'Kadrlar tayyorlash va bilimlarning keng sohalari bo‘yicha oliy va oliy o‘quv yurtidan keyingi ta’lim dasturlarini amalga oshirishga imkon beruvchi, yuridik maqomga ega ta’lim muassasasi.', 'O‘zlashtirilgan bilimlarni amaliyotda qo‘llash ko‘nikmalarini shakllantiruvchi usul.', 'Me’yordan, umumiy qonuniyatlardan chetlanish, noto‘g‘ri rivojlanish.'],
    answer: 1,
  },
  {
    question: 'Axloqiy ong nima?',
    options: ['Shaxsga axloqiy me’yorlar va xulq-atvor qoidalari to‘g‘risidagi nazariy bilimlarni berish asosida hosil qilinuvchi ong shakli.', 'shaxsga tabiat va jamiyat taraqqiyoti to‘g‘risidagi bilimlarni berish, uning aqliy (bilish) qobiliyati, tafakkuri va dunyoqarashini shakllantirishga yo‘naltirilgan pedagogik jarayon', 'Ijtimoiy munosabatlar hamda shaxs xatti-harakatini tartibga soluvchi, muayyan jamiyat tomonidan tan olingan va rioya qilinishi zarur bo‘lgan xulq-atvor qoidalari, mezonlari yig‘indisi.', 'O‘zga millat va elatlarning haq-huquqlari, erki, urf-odatlari, an’analari, turmush tarzi, tili hamda vijdon erkinligini hurmat qilish, ularning manfaatlariga ziyon yetkazmaslikni ifoda etuvchi shaxsga xos ma’naviy-axloqiy fazilat.'],
    answer: 0,
  },
  {
    question: 'Anomaliya soʻzi qaysi tildan olingan?',
    options: ['inglizcha', 'arabcha', 'lotincha', 'yunoncha'],
    answer: 3,
  },
  {
    question: 'Shaxsning ongida tushunchalar, sxemalar, ma’lum obrazlar ko‘rinishida aks etuvchi borliq haqidagi tizimlashtirilgan ilmiy ma’lumotlar majmui nima?',
    options: ['din', 'baho', 'dars', 'bilim'],
    answer: 3,
  },
  {
    question: 'Dars nima ?',
    options: ['Bilim (ma’lumot,axborot)larni so‘z yordamida (og‘zaki) yetkazib berish, ifoda etish.', 'O‘quv jarayonining samaradorligini aniqlash, baholash va tahlil qilish', 'Bevosita o‘qituvchi rahbarligida muayyan o‘quvchilar guruhi bilan olib boriladigan ta’lim jarayonining asosiy shakli', 'Muayyan fan bo‘yicha ta’lim maqsadi, o‘quv dasturi va didaktik talablarga muvofiq belgilangan ilmiy bilimlar to‘g‘risidagi ma’lumotlarni beruvchi manba.'],
    answer: 2,
  },
  {
    question: 'Bilish, ilmiy bilimlarning shakllanishi, xususiyatlari, qonuniyatlari, uslublari, ilmiy tafakkur shakllari, shuningdek, insonga xos bo‘lgan borliqni anglash qobiliyati haqidagi nazariya, ta’limot qaysi?',
    options: ['Baynalmilal', 'Gnoseologiya', 'Didaktika', 'Verbal'],
    answer: 1,
  },
  {
    question: 'Didaktika soʻzi qaysi tildan olingan?',
    options: ['yunoncha', 'lotincha', 'inglizcha', 'arabcha'],
    answer: 0,
  },
  {
    question: 'Dunyoqarash nima?',
    options: ['o‘quv jarayonining samaradorligini aniqlash, baholash va tahlil qilish.', 'tabiat, jamiyat, tafakkur hamda shaxs faoliyati mazmunining rivojlanib borishini belgilab beruvchi dialektik qarashlar va e’tiqodlar tizimi.', 'o\'rganilayotgan obyekt, hodisa va jarayonlarni modellashtirish asosida o‘quvchining bilishga bo‘lgan qiziqish.', 'bevosita o‘qituvchi rahbarligida muayyan o‘quvchilar guruhi bilan olib boriladigan ta’lim jarayonining asosiy shakli.'],
    answer: 1,
  },
  {
    question: 'Jamoa a’zolari tomonidan birdek qo‘llab quvvatlanuvchi barqarorlashgan odat deb nimaga aytiladi?',
    options: ['jamoa rasmiy tuzilmasi', 'jamoaning norasmiy tuzilmasi', 'jamoa anʼanalari', 'jamoa qoidalari'],
    answer: 2,
  },
  {
    question: 'Aniq maqsadga yo\'naltirilgan anglash jarayoni qaysi?',
    options: ['sezgi', 'idrok', 'tafakkur', 'ong'],
    answer: 1,
  },
  {
    question: 'Axloq soʻzi qaysi tildan olingan?',
    options: ['inglizcha', 'arabcha', 'lotincha', 'yunoncha'],
    answer: 1,
  },
  {
    question: 'Baynalminallik nima?',
    options: ['O‘zga millat va elatlarning haq-huquqlari, erki, urf-odatlari, an’analari, turmush tarzi, tili hamda vijdon erkinligini hurmat qilish, ularning manfaatlariga ziyon yetkazmaslikni ifoda etuvchi shaxsga xos ma’naviy-axloqiy fazilat.', 'Bevosita o‘qituvchi rahbarligida muayyan o‘quvchilar guruhi bilan olib boriladigan ta’lim jarayonining asosiy shakli.', 'Mutaxassisliklar yoʻnalishi bo\'yicha fundamental va amaliy bilim beradigan, ta’lim olish muddati kamida to‘rt yil davom etadigan tayanch oliy ta’lim.', 'Muayyan fan bo‘yicha ta’lim maqsadi, o‘quv dasturi va didaktik talablarga muvofiq belgilangan ilmiy bilimlar to‘g‘risidagi ma’lumotlarni beruvchi manba.'],
    answer: 0,
  },
  {
    question: 'Yunoncha “oʻrgatuvchi” degan maʼnoni anglatadigan atama qaysi?',
    options: ['didaktika', 'dars', 'verbal', 'axloq'],
    answer: 0,
  },
  {
    question: 'Pedagogikada ta’limning xususiy qonuniyatlari nechta?',
    options: ['5 ta', '4 ta', '6 ta', '2 ta'],
    answer: 0,
  },
  {
    question: 'Ta’lim jarayonida o‘quvchilar tomonidan o‘quv dasturida belgilangan muayyan mavzularni o‘zlashtirilish bo‘yicha bilim, ko‘nikma va malakalari darajasini aniqlash, baholash shakli qaysi?',
    options: ['takrorlash', 'yakuniy nazorat', 'joriy nazorat', 'oraliq nazorat'],
    answer: 2,
  },
  {
    question: 'Adaptatsiya soʻzi qaysi tildan olingan?',
    options: ['lotincha', 'arabcha', 'yunoncha', 'inglizcha'],
    answer: 0,
  },
  {
    question: 'Ijtimoiylashuv nima?',
    options: ['oʻquvchilarda ma’naviy axloqiy sifatlar, eʼtiqod hamda dunyoqarashni shakllantirish maqsadida ularning ongi, his-tuyg‘usi va irodasiga ta’sir ko‘rsatish usullari', 'anomal bolaning psixofiziologik imkoniyatlariga tayangan holda uning ijtimoiy munosabatlar jarayonida ishtirok etishi uchun zarur sharoit yaratish, ijtimoiy faoliyat va mehnatga jalb etish.', 'ijtimoiy munosabatlar jarayonida faol ishtirok etishi asosida shaxsning hayot va ishlab chiqarish jarayoniga moslashuvi', 'anomal bolalar individual yoki guruhli xulqlarining ijtimoiy qadriyatlar va xulq atvor qoidalari tizimiga mos kelishi.'],
    answer: 2,
  },
  {
    question: 'Tarbiyalanuvchiga hissiy-og‘zaki ta’sir etish usuli qaysi?',
    options: ['tanbeh berish', 'baholash', 'izohlash', 'jazolash'],
    answer: 2,
  },
  {
    question: 'Yosh xususiyatlari nima?',
    options: ['inson aqliy faoliyatining yuksak shakli sanalib, ijtimoiy voqea-hodisalar, jarayonlarga nisbatan ilmiy yondashuv', 'muayyan bir yosh davriga xos boʻlgan anatomik, fiziologik (jismoniy) va psixologik xususiyatlar', 'turli ko‘rinishdagi jamoa faoliyatini yo‘lga qo‘yishning tashkiliy jihatlari.', 'xatti-harakatlarini shartli refleks yordamidagina tashkil eta oluvchi biologik mavjudot'],
    answer: 1,
  },
  {
    question: 'Kategoriya nima?',
    options: ['kadrlar tayyorlash tizimining bosh subyekti va obyekti, ta’lim sohasidagi xizmatlarning iste’molchisi va ularni amalga oshirish.', 'fanning mohiyatini ochib beruvchi eng muhim, asosiy tushuncha', 'yaxlit ta’lim jarayonini qamrab oluvchi hamda murakkab psixofiziologik va ijtimoiy-pedagogik chora tadbirlarning amalga oshirilishini nazarda tutuvchi pedagogik tizim', 'shaxsning anomal rivojlanishi xususiyatlariga ko‘ra umumiy pedagogik ta’sir ko‘rsatish chora tadbirlari tizimi.'],
    answer: 1,
  },
  {
    question: 'Nima ijtimoiy munosabatlar jarayonida pedagogik g‘oyalarning tutgan o‘rni va roli, shaxsni kasbiy va ijtimoiy faoliyatga yo‘naltirish muammolarini o‘rganadi?',
    options: ['ijtimoiy adaptatsiya', 'ijtimoiy pedagogika', 'ijtimoiy reabilitatsiya', 'ijtimoiy-iqtisodiyot'],
    answer: 1,
  },
  {
    question: 'Individuallik nima?',
    options: ['jamoaviy birlik hissi', 'shaxsning o‘ziga xos xususiyatlari.', 'oila birlik hissi', 'oʻzgalarga tegishli his tuygʻular yigʻindisi'],
    answer: 1,
  },
  {
    question: 'Korreksiya qaysi tildan olingan?',
    options: ['lotincha', 'inglizcha', 'arabcha', 'yunoncha'],
    answer: 0,
  },
  {
    question: 'Ma’lum usullar yordamida tashkil etilgan bilimlarni o‘rganish jarayoni o‘quvchilar tomonidan o‘quv faoliyati usullarini egallab olishga yo‘naltirilgan faoliyat qaysi?',
    options: ['soʻzlab berish', 'yodlash', 'oʻqish', 'tinglash'],
    answer: 2,
  },
  {
    question: 'Savol va javob shaklidagi dialogik ta’lim metodi qaysi?',
    options: ['oʻyin', 'savol javob', 'test', 'suhbat'],
    answer: 3,
  },
  {
    question: '"Paradigma" soʻzining maʼnosi nima?',
    options: ['misol, namuna', 'ragʻbat', 'qarshilik, zidlik', 'suhbat, dialog'],
    answer: 0,
  },
  {
    question: 'Estetika soʻzi qaysi tildan olingan?',
    options: ['yunoncha', 'lotincha', 'fransuzcha', 'inglizcha'],
    answer: 0,
  },
  {
    question: 'Kadrlar tayyorlash tizimining bosh subyekti va obyekti nima?',
    options: ['diplom', 'ustoz', 'jamiyat', 'shaxs'],
    answer: 3,
  },
  {
    question: '“O‘qituvchi matonatli sof vijdonli, rostgo‘y, bolani tarbiyalash yo‘llarini, axloq qoidalarini yaxshi biladigan odam bo‘lmog‘i lozim. Muallim o‘quvchining butun ichki va tashqi dunyosini o‘rganib,uning aql qatlamlariga kirolmog‘i lozim” ushbu fikr kimga tegishli?',
    options: ['Beruniy', 'Abdulla Avloniy', 'Abu Ali ibn Sino', 'Qoshgʻariy'],
    answer: 2,
  },
  {
    question: 'Goʻdaklik davri qaysi davrlarni oʻz ichiga oladi?',
    options: ['3 yoshdan 5 yoshgacha', '1 yoshdan 3 yoshgacha', 'tugʻilgandan to 1 yoshgacha boʻlgan davrni', '2 yoshdan 4 yoshgacha'],
    answer: 2,
  },
  {
    question: 'Dunyoqarash negizida aks etuvchi ijtimoiy-falsafiy, huquqiy, ma’naviy-axloqiy, estetik-iqtisodiy, hamda ekologik bilimlaming takomillashgan ko‘rinishi muayyan g‘oyaga cheksiz ishonch deb nimaga aytiladi?',
    options: ['eʼtiqod', 'sigʻinish', 'butkul vos kechish', 'izohlash'],
    answer: 0,
  },
  {
    question: 'Konsepsiya soʻzi qaysi tildan olingan?',
    options: ['yunon tilidan', 'fransuz tilidan', 'lotin tilidan', 'arab tilidan'],
    answer: 2,
  },
  {
    question: 'Kishilarning nikoh yoki qon-qarindoshlik rishtalari, umumiy turmush tarzi, axloqiy mas’uliyat hamda o‘zaro yordamga asoslanuvchi kichik guruhi nima deb ataladi?',
    options: ['doʻstlik', 'dushmanlik', 'aka-singillik', 'oila'],
    answer: 3,
  },
  {
    question: 'Madaniyat soʻzi qaysi soʻzdan olingan!',
    options: ['olygos', 'logo', 'estozio', 'cultura'],
    answer: 3,
  },
  {
    question: 'Malakali raqobatbardosh kadrlar tayyorlashning asosi nima?',
    options: ['uzluksiz taʼlim', 'jamiyat', 'bilim', 'musobaqa'],
    answer: 0,
  },
  {
    question: '“O‘qituvchi o‘z or-nomusini qadrlashi, adolatli bo‘lmog‘i lozim. Ana shundagina u insonlikning yuksak darajasiga ega bo‘ladi va baxt cho‘qqisiga erishadi” ushbu fikr kimga tegishli?',
    options: ['Qoshgʻariy', 'Al Farobiy', 'Jomiy', 'ibn Sino'],
    answer: 1,
  },
  {
    question: 'Eng yengil jazo chorasi qaysi?',
    options: ['uyaltirish', 'hayfsan berish', 'ogohlantirish', 'tanbeh berish'],
    answer: 2,
  },
  {
    question: 'Dunyoqarash turlari nechta?',
    options: ['2 ta', '5 ta', '6 ta', '3 ta'],
    answer: 3,
  },
  {
    question: 'Mifologik soʻzi qaysi tildan olingan?',
    options: ['fransuzcha', 'inglizcha', 'yunoncha', 'arabcha'],
    answer: 2,
  },
  {
    question: 'Tamoyil soʻzi qaysi tildan olingan?',
    options: ['arab tilidan', 'grek tilidan', 'lotin tilidan', 'yunon tilidan'],
    answer: 0,
  },
  {
    question: 'Og‘zaki bayon qila turib, rasmlar, chizmalar, jadvallar, doskadagi yozuvlarga diqqatni tortish - bu qaysi metod?',
    options: ['Illustratsiya metodi', 'test metodi', 'Demonstratsiya metodi', 'savol-javob metodi'],
    answer: 0,
  },
  {
    question: 'Mafkura soʻzi qaysi tildan olingan?',
    options: ['arabcha', 'fransuzcha', 'yunoncha', 'lotincha'],
    answer: 0,
  },
  {
    question: '“Agar shogird nodonlikka erishsa ham unga (muallimga) qulluq qilsa arziydi” ushbu fikr kimga tegishli?',
    options: ['Farobiy', 'Beruniy', 'Jomiy', 'A.Navoiy'],
    answer: 3,
  },
  {
    question: 'O‘quvchi shaxsini va uning vaqtinchalik ruhiy holatlarini juda yaxshi tushuna bilish bilan bogʻliq boʻlgan psixologik kuzatuvchanlik - bu qaysi qobilyat?',
    options: ['nutq qobilyati', 'bilish qobiliyati', 'kuzatuvchanlik qobilyati', 'tashkilotchilik qobilyati'],
    answer: 2,
  },
  {
    question: '... - foydalanishga qulay shaklda yaratilgan muayyan fanni yoki ta’lim yo‘nalishini o‘zlashtirish uchun zarur bo‘lgan, isbot talab qilmaydigan ma’lumotlar, ilmiy ko‘rsatkich va oʻlchamlar, turli belgi va raqamlardan, ilmiy, ijtimoiy-siyosiy, amaliy, iqtisodiy, madaniy va boshqa sohalardagi qisqa ma’lumotlardan tashkil topgan nashr.',
    options: ['darslik', 'izohli lugʻat', 'maʼlumotlar toʻplami', 'lugʻat'],
    answer: 2,
  },
  {
    question: '... - yangi mavzu tushuntirilgandan keyin o‘tkaziladi, so‘ngra yangi mavzuga oid intelektual va amaliy topshiriqlar bajariladi.',
    options: ['yakuniy suhbat', 'mustahkamlash suhbati', 'kirish suhbati', 'takrorlash suhbati'],
    answer: 1,
  },
  {
    question: 'Inoapparat, LETI kabi texnik vositalar asosida, shuningdek, televizor ko‘rsatuvlaridan, videotasvirlardan foydalanib, turli tasvirlarni namoyish qiladi - bu qaysi metod?',
    options: ['savol-javob metodi', 'Demonstratsiya metodi', 'Illustratsiya metodi', 'koʻrgazmalilik metodi'],
    answer: 1,
  },
  {
    question: 'Neologiya soʻzi qaysi tildan olingan?',
    options: ['lotincha', 'arabcha', 'yunoncha', 'fransuzcha'],
    answer: 2,
  },
  {
    question: 'Praksologiya soʻzining maʼnosi?',
    options: ['tarix haqidagi taʼlimot', 'yangilik haqidagi taʼlimot', 'isbotlanmaydigan taʼlimot', 'amalyotga qoʻllash haqidagi taʼlimot'],
    answer: 3,
  },
  {
    question: 'Fransiya pedagoglari sinf o‘quvchilarini nechta tabaqaga ajratib o‘qitishni afzal ko‘radilar?',
    options: ['2 ta', 'tabaqaga ajratishni yoqlashmaydi', '3 ta', '4 ta'],
    answer: 2,
  },
  {
    question: '... - matematika va gumanitar fanlar yo‘nalishidagi o‘quvchilar.',
    options: ['yarim gomogenlar', 'svitserlar', 'gomogenlar', 'gegeron'],
    answer: 2,
  },
  {
    question: 'Nutq yordamida,shuningdek, imo-ishora vositasida o‘z fikr va tuyg‘ularini aniq va ravshan ifodalash qobiliyati - bu qaysi qobilyat?',
    options: ['tushuntirish qobiliyati', 'kuzatuvchanlik qobilyati', 'tashkilotchilik qobiliyati', 'nutq qobilyati'],
    answer: 3,
  },
  {
    question: '«Ishonch bilan gapir, ana shunda so‘z ham, tinglovchilarni mahliyo qilish ham o‘z-o‘zidan kelaveradi» ushbu fikr kimga tegishli?',
    options: ['Mokarenka', 'Pushkin', 'A. Oripov', 'Gyote'],
    answer: 3,
  },
  {
    question: '... - so‘zlarning mazmunini izohlaydigan, har bir so‘zning grammatik, etimologik va stilistik tavsifi berilgan, ularni qo‘llashga oid misollar va boshqa ma’lumotlar keltirilgan, qo‘shimcha adabiyot sifatida foydalaniladigan nashr.',
    options: ['darslik', 'maʼlumotlar toʻplami', 'izohli lugʻat', 'leksiyalar toʻplami'],
    answer: 2,
  },
  {
    question: '... - ikki yoki undan ortiq mavzu bo‘yicha o‘tkaziladi. Takrorlash yoʻli bilan malakalar takomillashtiriladi. Umumlashtiruvchi suhbat katta boʻlim o‘tilgandan so‘ng, o‘quv boshida, oxirida tashkil etiladi.',
    options: ['mustahkamlash suhbati', 'takrorlash suhbati', 'kirish suhbati', 'yakuniy suhbat'],
    answer: 1,
  },
  {
    question: 'Aksiologiya soʻzi qaysi tildan olingan?',
    options: ['inglizcha', 'yunoncha', 'lotincha', 'arabcha'],
    answer: 1,
  },
  {
    question: 'Yarim gomogenlar kim?',
    options: ['matematika va gumanitar fanlar yo‘nalishidagi o‘quvchilar.', 'inoapparat, LETI kabi texnik vositalar asosida oʻqidiganlar', 'past oʻzlashtiruvchi oʻquvchilar', 'tabiiy fanlarni o‘zlashtirayotgan o‘quvchilar'],
    answer: 3,
  },
  {
    question: 'Yaponiya taʼlim tizimi qanday?',
    options: ['11 yillik ixtiyoriy taʼlim', '9 yillik majburiy taʼlim', '12 yillik majburiy taʼlim', '11 yillik majburiy taʼlim'],
    answer: 1,
  },
  {
    question: 'Pedagoglar bilan o‘quvchilar o‘rtasidagi do‘stona munosabatlarni rivojlantirishga asoslanadi va umumiy ishda ularni hamkorligini amalga oshirish vositasi nima?',
    options: ['buyruq', 'iltimos', 'ishonch', 'tushuntirish'],
    answer: 2,
  },
  {
    question: '... -egallangan bilim, ko’nikma va malakalarni kundalik va kasbiy faoliyatda qo’llay olish qobiliyati.',
    options: ['rivojlanish', 'deformatsiya', 'kompetensiya', 'koʻnikma'],
    answer: 2,
  },
  {
    question: '... - hayotiy ta’sir etish va oqibatlarning barcha miqdoriy imkoniyatlari natijasida kelib chiqadigan aql kuchi va fikrlashning rivojlanish jarayonini tushunish mumkin.',
    options: ['dunyoqarashni kengayishi', 'shakllanish', 'fikrlash', 'aqliy rivojlanish'],
    answer: 3,
  },
  {
    question: 'Birinchidan o‘quvchilar jamoasini uyushtirish, jipslashtirish,muhim vazifalarni hal etishga ruhlantirishni, ikkinchidan o‘z ishini uyushtirishni nazarda tutadi - bu qaysi qobilyat?',
    options: ['bilish qobiliyati', 'kuzatuvchanlik qobilyati', 'nutq qobilyati', 'tashkilotchilik qobiliyati'],
    answer: 3,
  },
  {
    question: '... - o‘qituvchilar (professor-o‘qituvchilar) va bilim oluvchilar uchun mo‘ljallangan boʻlib, unda bir darsning maqsadi, dars o‘tish vositalari va ulardan foydlanish usullari, darsning mazmuni, amaliy mashg‘ulotlar, qo‘shimcha topshiriqlar va boshqalar haqida tavsiyalar bayon qilinadigan, ta’lim muassasalarining ilmiy (pedagogik) kengashi tavsiyasi asosida chop etiladigan nashr.',
    options: ['darslik', 'metodik qoʻllanma', 'leksiyalar toʻplami', 'sharh'],
    answer: 1,
  },
  {
    question: '...- yangi mavzuni o‘rganishdan oldin o‘tkaziladi. Nazorat suhbati bilimlarni sinab ko‘rish maqsadida tashkil etiladi.',
    options: ['mustahkamlash suhbati', 'kirish suhbati', 'takrorlash suhbati', 'yakuniy suhbat'],
    answer: 1,
  },
  {
    question: 'Aksiologiya soʻzining maʼnosi?',
    options: ['amalyotga qoʻllash haqidagi taʼlimot', 'tarix haqidagi taʼlimot', 'yangilik haqidagi taʼlimot', 'qadryatlar haqidagi taʼlimot'],
    answer: 3,
  },
  {
    question: 'Bolalarni muayyan xatti-harakatlarga rag‘batlantirishning yashirin shakli nima?',
    options: ['buyruq', 'shaʼma', 'iltimos', 'tana'],
    answer: 1,
  },
  {
    question: '... - shaxsning fiziologik va intellektual o‘sishida namoyon bo‘ladigan miqdor va sifat o‘zgarishlar mohiyatini ifoda etuvchi murakkab jarayon.',
    options: ['malaka', 'kompensatsiya', 'shakllantirish', 'rivojlanish'],
    answer: 3,
  },
  {
    question: '... – o‘quvchilarda insoniyat tomonidan yaratilgan moddiy va ma’naviy madaniyat asoslari haqidagi tasavvurni shakllantirish, ularda madaniy xulq-atvor xislatlarini tarkib toptirish uchun xizmat qiladi.',
    options: ['Fiziologiya', 'Falasafa', 'Madaniyatshunoslik', 'Dinshunoslik'],
    answer: 2,
  },
  {
    question: 'Metodika - bu ...',
    options: ['pedagogikaning umumnazariy masalalari, qonuniyatlari va tamoyillari hamda tasniflashga oid masalalarni o‘rganadi.', 'jismoniy yoki ruhiy rivojlanishida nuqsoni bo‘lgan bolalarni tarbiyalash va o‘qitish bilan bog‘liq muammolarni o‘rganadi', 'xususiy fanlarni o‘qitish mazmuni, qonuniyatlari, tashkiliy shart-sharoitlarini tadqiq etadi.', 'ta’lim muassasalarining faoliyatini tashkil etish, boshqarish, nazorat qilish hamda istiqbollarini belgilash masalalarini o‘rganadi'],
    answer: 2,
  },
  {
    question: 'Pedagogik kuzatish jarayonida ega bo‘lingan ma’lumotlarni boyitish, mavjud holatga to‘g‘ri baho berish, muammoning yechimini topishga imkon beruvchi pedagogik shart-sharoitlarni yaratish, tajriba-sinov ishlari subyektlari imkoniyatlarini muammo yechimiga jalb etishga yordam beradigan metod qaysi?',
    options: ['suhbat metodi', 'savol javob metodi', 'test metodi', 'hikoya metodi'],
    answer: 0,
  },
  {
    question: 'Fenomenologik paradigma qanday?',
    options: ['bilimga yoʻnaltirilgan paradigma', 'insonparvarlik paradigmasi', 'qadriyatga yoʻnaltirilgan paradigma', 'xulq atvorga doir paradigma'],
    answer: 2,
  },
  {
    question: 'Gegeronlar kim?',
    options: ['tabiiy fanlarni o‘zlashtirayotgan o‘quvchilar', 'past oʻzlashtiruvchi oʻquvchilar', 'barcha fanlami har xil saviyada o‘zlashtirayotgan o‘quvchilar.', 'matematika va gumanitar fanlar yo‘nalishidagi o‘quvchilar.'],
    answer: 2,
  },
  {
    question: 'Fanning mohiyatini ochib beruvchi eng muhim, asosiy tushuncha deb nimaga aytiladi?',
    options: ['maʼlumot', 'lugʻat', 'izoh', 'kategoriya'],
    answer: 3,
  },
  {
    question: '... - bu aqliy faoliyatning ham rivojlanish davri sanaladi. Ular o’z fikrlarini mustaqil ifodalashga harakat qilib,shaxslik xislatlarini namoyish eta boshlaydilar.',
    options: ['ilk bolalik', 'katta yosh', 'oʻspirinlik', 'yoshlik'],
    answer: 2,
  },
  {
    question: 'Pedagogik jarayon qonuniyatlari asosida uni samarali tashkil qilishga nisbatan muayyan qo’yiladigan muhim talablar nima deb ataladi?',
    options: ['struktura', 'tamoyillar', 'qonuniyatlar', 'shart-sharoitlar'],
    answer: 1,
  },
  {
    question: '... - aniq vaqt doirasida ilmiy jamoatchilikka muammolarni aniqlash va ularni hal etish modeli sifatida taqdim etiladigan barcha ilmiy yutuqlarga tegishli tadqiqot vazifalarini hal etish namunasi sifatida qabul qilingan nazariya.',
    options: ['vosita', 'natija', 'paradigma', 'kompetensiya'],
    answer: 2,
  },
  {
    question: 'Taʼlimning nechta keng tarqalgan paradigmasi mavjud?',
    options: ['2 ta', '4 ta', '1 ta', '5 ta'],
    answer: 1,
  },
  {
    question: 'Anʼanaviy paradigma qanday?',
    options: ['qadriyatga yoʻnaltirilgan paradigma', 'xulq atvorga doir paradigma', 'bilimga yoʻnaltirilgan paradigma', 'insonparvarlik paradigmasi'],
    answer: 2,
  },
  {
    question: 'Qachon oʻquvchiga 5 baho qoʻyiladi?',
    options: ['o‘quvchi o‘rganilgan mavzuni o‘zlashtirgan, lekin mustaqil tushuntirib berishda o‘qituvchining aniqlashtiruvchi savollariga ehtiyoj sezsa', 'o‘quvchi dasturdagi materialni to‘liq o‘zlashtirib olgan bo‘lsa', 'og‘zaki javob berishda jiddiy xatolarga yo‘l qo‘ymasdan, o‘qituvchining qo‘shimcha savollari bilan xatolarini to‘g‘rilay olsa', 'o‘quvchi o‘rganilgan mavzuning mohiyatini bilsa'],
    answer: 1,
  },
  {
    question: 'Qachon oʻquvchiga 3 baho qoʻyiladi?',
    options: ['o‘quvchi o‘rganilgan mavzu haqida tushunchaga ega, biroq mavzuni o‘zlashtirmagan', 'savollarning mantiqiy tuzilishini o‘zgartirib berganda, javob berishga qiynalsa', 'o‘quvchi dasturdagi materialni to‘liq o‘zlashtirib olgan bo‘lsa', 'og‘zaki javob berishda jiddiy xatolarga yo‘l qo‘ymasdan, o‘qituvchining qo‘shimcha savollari bilan xatolarini to‘g‘rilay olsa'],
    answer: 0,
  },
  {
    question: 'Anketa soʻzi qaysi tildan olingan?',
    options: ['lotincha', 'yunoncha', 'fransuzcha', 'inglizcha'],
    answer: 2,
  },
  {
    question: '“Ushbu metod yordamida pedagogik kuzatish va suhbat jarayonida to‘plangan dalillar boyitiladi” ushbu fikr qaysi metodga tegishli?',
    options: ['suhbat metodi', 'savol javob metodi', 'anketa metodi', 'test metodi'],
    answer: 2,
  },
  {
    question: 'Bizning sayyoramizdagi eng qadimiy ta’limiy paradigmalardan biri qaysi?',
    options: ['Ezoterik paradigma', 'texnokratik paradigma', 'fenomenologik paradigma', 'anʼanaviy paradigma'],
    answer: 3,
  },
  {
    question: 'Qachon oʻquvchiga 4 baho qoʻyiladi?',
    options: ['yozma ishda qo‘pol xatolarga yoʻl qoʻysa', 'egallangan bilimlarni amaliyotda qo‘llay olsa', 'savollarning mantiqiy tuzulishini o‘zgartirib berganda, javob berishga qiynalsa', 'oʻquvchi oʻrganilgan mavzuni oʻzlashtirgan, lekin mustaqil tushuntirib berishda oʻqituvchining aniqlashtiruvchi savollariga ehtiyoj sezsa'],
    answer: 3,
  },
  {
    question: 'Oʻquvchi oʻrganilgan mavzuni bayon qilishda, yozma ishlarda xatolarga yoʻl qoʻymasdan, ma’lumotlarni tushuntirib bera olsa nechchi baho qoʻyiladi?',
    options: ['4 baho', '2 baho', '3 baho', '5 baho'],
    answer: 3,
  },
  {
    question: 'Oʻquvchining yozma ishda xatolari bor boʻlsa nechchi baho qoʻyiladi?',
    options: ['3 baho', '2 baho', '5 baho', '4 baho'],
    answer: 0,
  },
  {
    question: 'Tarbiyaning maqsadi nima?',
    options: ['Foydasi tegadigan shaxs shakllantirish', 'Koʻnikma hosil qilish', 'hаr tоmоnlаmа bаrkаmоl shахsni shаkllаntirish', 'bolani rivojlantirish'],
    answer: 2,
  },
  {
    question: '.... - mavjud fazilatlari, xatti-harakati, xulq atvorini tahlil qilish asosida oʻz shaxsiga baho berishga yoʻnaltirilgan faoliyat usuli.',
    options: ['oʻz-oʻzini boshqarish', 'oʻz- oʻzini tahlil qilish', 'oʻz-oʻzini anglash', 'oʻz-oʻzini baholash usuli'],
    answer: 3,
  },
  {
    question: 'Oʻquvchining ma’lum xatti-harakatlariga jamoa yoki uning tarbiya uchun mas’ul boʻlgan subyektla(ota-onalar, vasiylar, jamoatchilik vakillari va boshqalar) oldida baho berish. Bu qaysi metod?',
    options: ['tanbeh berish', 'hayfsan berish', 'uyaltirish', 'ragʻbatlantirish'],
    answer: 2,
  },
  {
    question: 'Pedagogika soʻzining manosi?',
    options: ['bola yetaklayman', 'barcha javoblar toʻgʻri', 'bola tarbiyalovchi', 'oʻqituvchi'],
    answer: 0,
  },
  {
    question: 'Pedagogika qaysi soʻzdan olingan?',
    options: ['forscha', 'arabcha', 'lotincha', 'yunoncha'],
    answer: 3,
  },
  {
    question: 'Pedagogikaning muhim tarkibiy qismlaridan biri bo‘lib, tarbiya jarayonining mazmuni, tarbiya turlari, shakl, metod, vosita va usullari, uni tashkil etish masalalarini oʻrganish bu…',
    options: ['Tarbiya vazifasi', 'Tarbiya nazariyasi', 'Pedagogik nazariya', 'Tarbiya metodi'],
    answer: 1,
  },
  {
    question: 'Maxsus tayyorlangan kishilar rahbarligida o‘tkaziladigan, o‘quvchilarni bilim, ko‘nikma va malakalar bilan qurollantiradigan, ularning bilish qobilyatlarini o‘stiradigan va dunyoqarashini tarkib toptiradigan jarayon bu …',
    options: ['tarbiya', 'dars', 'amaliyot', 'taʼlim'],
    answer: 3,
  },
  {
    question: 'Yosh avlodni ma’lum faoliyatiga tayyorlash uchun ma’lum maqsadga qaratilgan rejali va bir tizimda tasir etish jarayon bu …',
    options: ['Mashg‘ulot', 'Ta’lim', 'Tarbiya', 'Dars'],
    answer: 2,
  },
  {
    question: 'Ta’lim-tarbiya jarayonida olingan va tartibga solingan bilim, egallangan ko‘nikma va malakalar, hamda tarkib topgan dunyoqarashlar majmui …',
    options: ['Toʻgarak', 'Tarbiya', 'Maʼlumot', 'Talim'],
    answer: 2,
  },
  {
    question: 'Ta’lim-tarbiya jarayoni, mazmuni, qonuniyatlari, tamoyillari, shakl, metod va vositalari bu …',
    options: ['Pedagogika fanining predmeti', 'Tarbiya jarayoni', 'pedagogikaning maqsadi', 'Pedagogikaning vazifasi'],
    answer: 0,
  },
  {
    question: 'Pedagogika qaysi fanlar bilan aloqador: 1) psixologiya2)anatomiya3) fiziologiya',
    options: ['1,3', '2,3', '1,2', '1,2,3'],
    answer: 3,
  },
  {
    question: 'Pedagogikaning asosiy tushunchalari qaysilar: 1) o‘qitish 2) ma’lumot 3) inson kamoloti 4) inson shakllanishi',
    options: ['2,3,4', '1,2,3,4', '1,3,4', '3,4'],
    answer: 1,
  },
  {
    question: 'Oʻqituvchi va o‘quvchining birgalikdagi faoliyati va bu jarayonda bolalarning malumot olishi, o‘quv, ko‘nikma va malakasini egallashi, tarbiyalanib, rivojlanib borishi bu …',
    options: ['oʻqitish', 'Tarbiya', 'Inson kamoloti', 'Ma’lumot'],
    answer: 0,
  },
  {
    question: 'Insonning keng ma’noda ichki va tashqi omillar ta’sirida shakllanish jarayoni bu …',
    options: ['Oʻqitish', 'Insonning shakllanishi', 'Inson kamoloti', 'Tarbiya'],
    answer: 2,
  },
  {
    question: 'Insonning hayot yo‘li davomida rivojlanishining o‘ziga xos shakli bo‘lib, maxsus olib boriladigan tarbiyaviy ta’sir natijasi bu … .',
    options: ['Inson kamoloti', 'D ) Oʻqitish', 'Insonning shakllanishi', 'Tarbiya'],
    answer: 2,
  },
  {
    question: 'Zamonaviy sharoitda pedagogik yo‘nalishda tadqiqotlarni olib borishda asosan nechta metoddan foydalanilmoqda?',
    options: ['10 ta', '8 ta', '4 ta', '3 ta'],
    answer: 1,
  },
  {
    question: 'Bu metod pedagogik kuzatish jarayonida ega bo‘lingan ma’lumotlarni boyitish, mavjud holatga to‘g‘ri baho berish, muammoning yechimini topishga imkon beruvchi pedagogik shart-sharoitlarni yaratish, tajriba-sinov ishlari subyektlari imkoniyatlarini muammo yechimiga jalb etishga yordam beradi. Ushbu fikrlar qaysi metod haqida?',
    options: ['Test', 'Anketa', 'Suhbat', 'Kuzatish'],
    answer: 2,
  },
  {
    question: 'Uni qo‘llash jarayonida ta’lim muassasalarining o‘quv tarbiya ishlari jarayonini o‘rganish asosida tadqiq etilayotgan muammo holat aniqlanadi, tajriba avvali va yakunida qo‘lga kiritilgan ko‘rsatkichlar o‘rtasidagi farq to‘g‘risidagi ma’lumotga ega bo‘linadi. Ushbu fikrlar qaysi metod toʻgʻrisida?',
    options: ['test', 'Suhbat', 'Anketa', 'Kuzatish'],
    answer: 3,
  },
  {
    question: 'Faransuzcha tekshirish maʼnosini bildiruvchi metod bu …',
    options: ['Kuzatish', 'Suhbat', 'Test', 'Anketa'],
    answer: 3,
  },
  {
    question: 'Qaysi metod turida asosan yozma javob beriladi?',
    options: ['Test', 'Suhbat', 'Kuzatish', 'Anketa'],
    answer: 3,
  },
  {
    question: 'Respondent tomonidan tadqiq etilayotgan muammoning u yoki bu jihatini yorituvchi hodisaga nisbatan munosabat bildirilishini taminlaydi.Ushbu fikrlar qaysi metod haqida?',
    options: ['Test metodi', 'suhbat metodi', 'Anketa metodi', 'Intervyu metodi'],
    answer: 2,
  },
  {
    question: 'Ushbu metod respondentlar tomonidan muayyan fan sohasi yoki faoliyat (shu jumladan, kasbiy faoliyat) bo‘yicha o‘zlashtirilgan nazariy bilim va amaliy ko‘nikma, malakalar darajasini aniqlashga xizmat qiladi.Ushbu fikrlar qaysi metod haqida?',
    options: ['Test', 'Suhbat', 'Anketa', 'Kuzatish'],
    answer: 0,
  },
  {
    question: 'Tadqiqotni olib borish jarayonida ushbu metodni qo‘llashdan ko‘zlangan maqsad tanlangan muammoning falsafiy, psixologik hamda pedagogik yo‘nalishlarda o‘rganilganlik darajasini aniqlashdan iborat bo‘lib, tadqiqotchi ilgari surayotgan g‘oyaning nazariy jihatdan haqqoniyligini asoslashga xizmat qiladi.Ushbu fikrlar qaysi metod haqida?',
    options: ['Pedagogik tahlil metodi', 'Kuzatish', 'Anketa', 'Test'],
    answer: 0,
  },
  {
    question: 'Mazkur metod o‘quvchilarning muayyan yo‘nalishlardagi layoqati, qobiliyati, shuningdek, ma’lum fan sohalari bo‘yicha bilim, ko‘nikma va malakalari darajasini aniqlash maqsadida qo‘llaniladi. Ushbu fikrlar qaysi metod haqida?',
    options: ['Test', 'Bolalar ijodini oʻrganish metodi', 'Suhbat', 'Kuzatish'],
    answer: 1,
  },
  {
    question: 'Lotincha “ sinab koʻrish”, “tajriba qilish” maʼnolarini ifodalovchi metod bu …',
    options: ['Pedagogik tajriba metodi', 'Test metodi', 'Suhbat metodi', 'Bolalar ijodini oʻrganish metodi'],
    answer: 0,
  },
  {
    question: 'Bu metodidan muammo yechimini topish imkoniyatlarini o‘rganish, mavjud pedagogik sharoitlarning maqsadga erishishning kafolatlay olishi, ilgari surilayotgan tavsiyalarning amaliyotda o‘z inikosiga ega bo‘la olishi hamda samaradorligini aniqlash maqsadida foydalaniladi.Ushbu fikrlar qaysi metod haqida?',
    options: ['Suhbat', 'Anketa', 'Pedagogik tajriba', 'Test'],
    answer: 2,
  },
  {
    question: 'Ta’lim va tarbiya jarayonini yaxlitlikda o‘rganadigan fan sohasi. Pedagogika fani shaxsni rivojlantirishning ikki muhim jihati uni o‘qitish va tarbiyalashga asosiy e’tiborni qaratganligi bois didaktika (ta’lim nazariyasi) va tarbiya nazariyasi fanning muhim tarkibiy qismlari bu …',
    options: ['Ta’lim nazariyasi', 'Didaktika', 'Pedagogika', 'Ta’lim'],
    answer: 2,
  },
  {
    question: 'Ruhiy jihatdan taraqqiy etgan, o‘z xususiyati va sifatlari bilan boshqalardan farq qiladigan muayyan jamiyatning a\'zosi bu …',
    options: ['Shaxs', 'oila', 'Jamoa', 'Jamiyat'],
    answer: 0,
  },
  {
    question: 'Genlar, irsiy, anatomik, fiziologik, ruhiy tashkiliy jihatlar orqali o‘tadigan birliklar bu',
    options: ['Ruhiy omil', 'Biologik omil', 'Ijtimoiy omil', 'Irsiyat'],
    answer: 1,
  },
  {
    question: 'Narsa va hodisalarning mohiyati va mazmuniga aloqador materialning eslab qolinishi, esga tushirilishi va bog‘liq murakkab faoliyat turi',
    options: ['Pertseptiv faoliyat', 'Ijtimoiy omil', 'Imajitiv faoliyat', 'Mnemik faoliyat'],
    answer: 3,
  },
  {
    question: 'Bolalar faoliyatini oqilona, maqsadga muvofiq ravishda va har tomonlama tashkil qilish, ularni axloq mezonlari va xulq-atvor qoidalarini bajarishga odatlantirish bu …',
    options: ['Ragʻbatlantirish', 'Jazolash', 'Mashgʻulot', 'Mashq'],
    answer: 2,
  },
  {
    question: 'Tarbiyalanuvchining xatti-harakati va faoliyatiga salbiy baho berish bu …',
    options: ['Ragʻbatlantirish', 'Metod', 'Jazolash', 'Mashq'],
    answer: 2,
  },
  {
    question: 'Bevosita oʻqituvchi rahbarligida muayyan oʻquvchilar guruhi bilan olib boriladigan taʼlim jarayonining asosiy shakli bu …',
    options: ['Dars', 'Ta\'lim', 'Tarbiya', 'Mashq'],
    answer: 0,
  },
  {
    question: 'Oʻqituvchi va oʻquvchilar oʻrtasida tashkil etiluvchi hamda ilmiy bilimlarni oʻzlashtirishga yoʻnaltirilgan pedagogik jarayon bu …',
    options: ['Taʼlim mazmuni', 'Taʼlim jarayoni', 'Pedagogik jarayon', 'Dars'],
    answer: 1,
  },
  {
    question: 'Taʼlim muassasalarining faoliyatini yoʻlga qoʻyish, boshqarish, nazorat qilish hamda istiqbollarini belgilash bu …',
    options: ['Taʼlimni baholash', 'Ta\'lim mazmuni', 'Ta\'lim jarayoni', 'Ta\'lim maqsadi'],
    answer: 0,
  },
  {
    question: 'Har bir darsda o‘qituvchining o‘quvchining o‘quv va kognitiv faoliyatini muntazam ravishda kuzatishi bu …',
    options: ['Joriy nazorat', 'Oraliq', 'Yakuniy', 'Test'],
    answer: 0,
  },
  {
    question: 'Ingliz tilidan oʻzlashgan soʻz boʻlib, sifat tushunchasining baho, son xarakteristikasidir. Reyting – bu yig‘ma baholash yoki oldingisini hisobga oladigan baholash?',
    options: ['Baho', 'Reyting', 'Bal', 'Ragʻbatlantirish'],
    answer: 1,
  },
  {
    question: 'Yunoncha metodos “yoʻl” – maqsadga erishish yoʻli, harakat yoʻli bu ...',
    options: ['Test', 'Usul', 'Metod', 'Baho'],
    answer: 2,
  },
  {
    question: 'Shaxsning intellektual madaniyatini, kognitiv motivlarini, aqliy kuchini, tafakkurini, dunyoqarashini va intellektual erkinligini shakllantirish?',
    options: ['Iqtisodiy tarbiya', 'Aqliy tarbiya', 'Ekologik tarbiya', 'Jismoniy tarbiya'],
    answer: 1,
  },
  {
    question: 'Borliqdagi va san’atdagi goʻzallikni tushunish, ulardan zavqlanish va uni yaratishga intilishni tarkib toptirish?',
    options: ['Jismoniy tarbiya', 'Iqtisodiy tarbiya', 'Ekologik tarbiya', 'Nafosat tarbiyasi'],
    answer: 3,
  },
  {
    question: '.... - o‘quvchilarning intellektual qobiliyatlarini jadal o‘stirishni, ularning chuqur, tabaqalashtirilgan va kasb hunarga yo‘naltirilgan bilim olishlarini ta’minlaydi?',
    options: ['oʻrta taʼlim', 'akademik litseylar', 'magistiratura', 'oliy taʼlim'],
    answer: 1,
  },
  {
    question: '... – O‘zbekiston Respublikasi Davlat byudjeti mablag‘lari hisobidan moliyalashtiriladigan, ishlab chiqarishdan ajralgan holda mutaxassislikni chuqur o‘rganish va doktorlik dissertatsiyasini tayyorlash va himoya qilish maqsadida ular tomonidan ilmiy izlanishlar olib borish bo‘yicha fan doktori (DS ilmiy darajasi izlanuvchilari uchun OTM va ITMlarida tashkil etiladigan oliy malakali ilmiy va ilmiy-pedagog kadrlar ixtisosliklari bo‘yicha oliy o‘quv yurtidan keyingi ta’lim shakli.',
    options: ['Magistiratura', 'Doktorantura', 'Tayanch doktorantura', 'Mustaqil izlanuvchanlik'],
    answer: 1,
  },
  {
    question: '... - Oʻzbekiston Respublikasi Davlat byudjeti mablag‘lari hisobidan moliyalashtiriladigan, ishlab chiqarishdan ajralgan holda mutaxassislikni chuqur oʻrganish va doktorlik dissertatsiyasini tayyorlash va himoya qilish maqsadida ular tomonidan ilmiy izlanishlar olib borish bo‘yicha falsafa doktori (Ph ilmiy darajasi izlanuvchilari uchun OTM va ITMlarida tashkil etiladigan oliy malakali ilmiy va ilmiy-pedagog kadrlar ixtisosliklari bo‘yicha oliy o‘quv yurtidan keyingi ta’lim shakli.',
    options: ['Doktorantura', 'Mustaqil izlanuvchanlik', 'Tayanch doktorantura', 'Magistiratura'],
    answer: 2,
  },
  {
    question: '... - ishlab chiqarishdan ajralmagan holda doktorlik dissertatsiyasini tayyorlash va himoya qilish maqsadida mutaxassislikni chuqur oʻrganish va ular tomonidan ilmiy izlanishlar boʻyicha falsafa doktori (Ph yoki fan doktori (DS ilmiy darajalari izlanuvchilari uchun OTM va ITMlarda tashkil etiladigan oliy malakali ilmiy va ilmiy-pedagog kadrlar boʻyicha oliy oʻquv yurtidan keyingi ta’lim shakli.',
    options: ['Mustaqil izlanuvchanlik', 'Tayanch doktorantura', 'Doktorantura', 'Magistiratura'],
    answer: 0,
  },
  {
    question: 'Ta’lim muassasalarining faoliyatini yoʻlga qoʻyish,oʻquv binolarini qurish, ta’lim-tarbiya jarayonlarini tashkil etish va ularning moddiy-texnika va zamonaviy texnologiyalar bilan jihozlash kabi masalalarning iqtisodiy jihatlarini anglashga xizmat qiladigan fan qaysi?',
    options: ['fiziologiya', 'etika', 'sotsiologiya', 'iqtisod'],
    answer: 3,
  },
  {
    question: 'Ijtimoiy munosabatlar mazmuni, ularni tashkil etish shartlari xususida ma’lumotlarga ega boʻlish asosida ta’lim- tarbiya jarayoni ishtirokchilarining oʻzaro munosabatlarini samarali tashkil etish uchun imkoniyat yaratadigan fan qaysi?',
    options: ['etika', 'sotsiologiya', 'falsafa', 'fiziologiya'],
    answer: 1,
  },
  {
    question: 'Pedagogika fani taraqqiyoti, ta’lim-tarbiya jarayonlarining dinamik, dialektik xususiyatlarini inobatga olish, shuningdek, tarixiy tajribani yosh avlodga oʻrgatish uchun manba boʻlib xizmat qiladigan fan qaysi?',
    options: ['tarix', 'falsafa', 'gigiena', 'estetika'],
    answer: 0,
  },
  {
    question: 'Oʻquvchilarda insoniyat tomonidan yaratilgan moddiy va ma’naviy madaniyat asoslari haqidagi tasavvurni shakllantirish, ularda madaniy xulq-atvor xislatlarini tarkib toptirish uchun xizmat qiladigan fan qaysi?',
    options: ['madaniyatshunoslik', 'psixologiya', 'sotsiologiya', 'iqtisod'],
    answer: 0,
  },
  {
    question: 'Shaxs rivojlanishi jarayonining dialektik xususiyatlari, muayyan pedagogik gʻoya, qarash hamda ta’limotlarning falsafiy jihatlari kabi masalalarni tahlil etishga imkon beradigan fan qaysi?',
    options: ['estetika', 'sotsiologiya', 'falsafa', 'tarix'],
    answer: 2,
  },
  {
    question: 'Shaxs ma’naviyatini shakllantirish, unda eng oliy insoniy sifatlar, axloqiy ong va ma’naviy-axloqiy madaniyatni tarbiyalashda muhim oʻrin tutuvchi nazariy gʻoyalarni pedagogik jarayonga tatbiq etishda alohida oʻrin tutadigan fan qaysi?',
    options: ['sotsiologiya', 'gigiena', 'estetika', 'etika'],
    answer: 3,
  },
  {
    question: 'Muayyan harakat yoki faoliyatni bajarishning avtomatlashtirilgan shakli nima?',
    options: ['Malaka', 'Bilim', 'Ko‘nikma', 'Ma’lumot'],
    answer: 0,
  },
  {
    question: 'Ta’lim -tarbiya natijasida o‘zlashtirilgan va tizimlashtirilgan bilim, hosil qilingan ko‘nikma va malakalar hamda tarkib topgan dunyoqarash majmui nima?',
    options: ['Bilim', 'Ma’lumot', 'Malaka', 'Ko‘nikma'],
    answer: 1,
  },
  {
    question: 'Kar va gung tarbiyalanuvchilar ta’lim-tarbiyasi masalalari bilan shug‘ullanuvchi tarmoq qaysi?',
    options: ['Tiflopedagogika', 'Surdopedagogika', 'Defektologiya', 'Oligofrenopedagogika'],
    answer: 1,
  },
  {
    question: 'Ko‘zi ojizlar ta’lim-tarbiyasi bilan shug‘ullanadigan tarmoq qaysi?',
    options: ['Defektologiya', 'Oligofrenopedagogika', 'Surdopedagogika', 'Tiflopedagogika'],
    answer: 3,
  },
  {
    question: 'Aqli ojizlar ta’lim-tarbiyasi bilan shug‘ullanadigan tarmoq qaysi?',
    options: ['Surdo pedagogika', 'Tiflo pedagogika', 'Oligofreno pedagogika', 'Defektologiya'],
    answer: 2,
  },
  {
    question: 'Oʻquv-tarbiya jarayonida bolalarning fiziologik, anatomik xususiyatlarda dialektikani inobatga olinishi uchun boshlang‘ich asoslarni beruvchi fan qaysi?',
    options: ['Texnologiya', 'Gigiyena', 'Fiziologiya', 'Biologiya'],
    answer: 2,
  },
  {
    question: 'Oʻquvchilarning salomatligini muhofazalash, ularning jinsiy jihatdan to‘g‘ri shakllantirishda nazariy va amaliy g‘oyalari bilan yordam beradigan fan bu....?',
    options: ['Fiziologiya', 'Biologiya', 'Gigiyena', 'Texnologiya'],
    answer: 2,
  },
  {
    question: 'Muayyan, aniq maqsad hamda ijtimoiy-tarixiy tajriba asosida yosh avlodni har tomonlama o‘stirish, uning ongi, xulq-atvori va dunyoqarashini tarkib toptirish jarayoni?',
    options: ['Shaxs', 'Ta’lim', 'Tarbiya', 'Hayot jarayoni'],
    answer: 2,
  },
  {
    question: 'O‘quvchilarni nazariy bilim, amaliy ko‘nikma va malakalar bilan qurollantirish, ularning bilish qobiliyatlarini o‘stirish va dunyoqarashlarini shakllantirishga yo‘naltirilgan jarayon?',
    options: ['Bilim olish', 'Ma’lumot olish', 'Tarbiya olish', 'Ta’lim olish'],
    answer: 3,
  },
  {
    question: 'Shaxsda ma’naviy-axloqiy, ruhiy-intellektual, hissiy-irodaviy sifatlarni tarkib toptirish uchun zamin yaratadigan fan qaysi?',
    options: ['Tarix', 'Madaniyatshunoslik', 'Psixologiya', 'Etika'],
    answer: 2,
  },
  {
    question: 'Qanday qadriyat kishilar maʼnaviy faoliyati mahsuli , bilishning murakkab jarayoni natijasida vujudga kelgan bilim va malakalari samarasidir?',
    options: ['madaniyat', 'moddiy', 'milliy', 'ma’naviy'],
    answer: 3,
  },
  {
    question: 'Oqibat natijasida insonning ruhiy ehtiyojlari ,manfaatlari va faoliyat turlariga bogʻliq qadriyat bu –',
    options: ['madaniy', 'moddiy', 'ma’naviy', 'milliy'],
    answer: 2,
  },
  {
    question: 'Ma’lum bir shaxs yoki kishilar guruhida alohida ahamiyatga ega boʻlgan ma’naviyat turi bu -',
    options: ['madaniyat', 'moddiy', 'qadriyat', 'din'],
    answer: 2,
  },
  {
    question: 'Nima inson olgan bilimlarini hayotda qoʻllayotganda boshqalarni zavqlana olish holatiga aylanadi?',
    options: ['madaniyat', 'qadriyat', 'ma’naviyat', 'moddiy'],
    answer: 0,
  },
  {
    question: 'Shaxsning muayyan faoliyatni tashkil eta olish qobiliyati?',
    options: ['Bilim', 'Malaka', 'Ma’lumot', 'Ko‘nikma'],
    answer: 3,
  },
  {
    question: '... - ijtimoiy pedagogik muammo bo‘lib, inson ruhiy olamidagi, uning atrofidagi muhitning o‘zgarish hollari bilan bog‘liq.',
    options: ['konsepsiya', 'deviatsiya', 'kriminal', 'delinkven'],
    answer: 1,
  },
  {
    question: 'Inson organining faoliyat yurgizishiga yoki rivojlanishiga halaqit beradigan doimiy yoki vaqtinchalik kamchiliklar, shuningdek, har qanday yuqumli xastaliklar qanday nuqson hisoblanadi?',
    options: ['jismoniy nuqson', 'aqliy nuqson', 'ogʻir nuqson', 'ruhiy nuqson'],
    answer: 0,
  },
  {
    question: 'Insonning ruhiy rivojlanishidagi doimiy yoki vaqtinchalik kamchilik kiradi. Bularga nutq va miya faoliyatining, shuningdek, aqliy rivojlanishning buzilishlari qanday nuqson hisoblanadi?',
    options: ['ogʻir nuqson', 'ruhiy nuqson', 'murakkab nuqson', 'aqliy nuqson'],
    answer: 3,
  },
  {
    question: 'Belgilangan tartibda tasdiqlangan jismoniy va ruhiy kamchiliklarni oʻzida mujassam etadigan nuqson nima deyiladi?',
    options: ['ogʻir nuqson', 'jismoniy nuqson', 'murakkab nuqson', 'ruhiy nuqson'],
    answer: 2,
  },
  {
    question: 'Profilaktika soʻzini maʼnosini nima?',
    options: ['yordam berish', 'tekshirish', 'oldini olish', 'jinoyat'],
    answer: 2,
  },
  {
    question: '... - muomalaga layoqatsiz shaxslarning shaxsiy va mulkiy huquqlarini himoya qilish.',
    options: ['javobgarlik', 'himoya', 'homiylik', 'vasiylik'],
    answer: 3,
  },
  {
    question: '... - biror shaxsni himoya etish, tarafini olish, majburiyatni oz zimmasiga olish.',
    options: ['himoya', 'homiylik', 'javobgarlik', 'vasiylik'],
    answer: 1,
  },
  {
    question: 'Bola manfaatiga yoʻnalgan oila nima deb ataladi?',
    options: ['Monogom oila', 'kvaziavtanom', 'avtanom oila', 'Ijtimoiy himoyaga muhtoj oila'],
    answer: 2,
  },
  {
    question: '... - har bir bosqichda o‘z faoliyatini tahlil qilish, uning salbiy va ijobiy tomonlarini aniqlash, olingan natijalarni bola shaxsiyatiga ta’sirini o‘rganish.',
    options: ['Ijtimoiy pedagogik profilaktika', 'ijtimoiy pedagogik reabilitatsiya', 'Ijtimoiy pedagog refleksiyasi', 'Ijtimoiy pedagogik faoliyat texnalogiyasi'],
    answer: 2,
  },
  {
    question: '... - bolaning ijtimoiylashuvi va toʻla qonli rivojlanishi uchun psixologik, pedagogik sharoitlar yaratib beruvchi ijtimoiy pedagogik chora- tadbirlar tizimi.',
    options: ['Ijtimoiy pedagogik reabilitatsiya', 'Ijtimoiy pedagogik profilaktika', 'Ijtimoiy pedagog refleksiyasi', 'Ijtimoiy pedagogik yordam'],
    answer: 3,
  },
  {
    question: 'Maktab uchun ham, direktor uchun ham majburiy hisoblanadigan qarorlarni kim qabul qiladi?',
    options: ['direktor oʻrinbosari', 'maʼnaviyat ishlari rahbari', 'pedagogik kengash', 'direktor'],
    answer: 2,
  },
  {
    question: 'Pedagogik jamoa va o‘quvchilar bilan hamkorlikda fikrlashib ish olib borish boshqaruvning qaysi uslubga xos?',
    options: ['avtoritar uslub', 'demokratik uslub', 'liberal uslub', 'hamjihatlik uslubi'],
    answer: 1,
  },
  {
    question: 'Yakka hokimlik usulida barcha ishlami o‘zi hal etishga harakat qilishi “Men” ini yuqori qo‘yish boshqaruvning qaysi uslubga xos?',
    options: ['avtoritar uslub', 'demokratik uslub', 'hamjihatlik uslubi', 'liberal uslub'],
    answer: 0,
  },
  {
    question: 'Oʻz ishiga, vazifalariga e’tiborsizlik bilan qarash, mas’uliyatni sezmaslik boshqaruvning qaysi uslubiga xos?',
    options: ['hamjihatlik uslubi', 'demokratik', 'avtoritar uslub', 'liberal uslub'],
    answer: 3,
  },
  {
    question: '... - bu insonning keng ma’noda ichki va tashqi omillar ta’sirida shakllanish jarayonidir. Bu jarayonda tarbiyaning muhim ahamiyat kasb etishi tushuniladi.',
    options: ['insonni shakllanishi', 'insonni rivojlanishi', 'inson huquqlari', 'inson kamoloti'],
    answer: 0,
  },
  {
    question: 'Fikrlashning original usulining sinonimlar yani odatdagi, qabul qilingan chegaralarni buzish qobiliyati nima deyiladi?',
    options: ['tafakkur', 'salohiyat', 'ijod', 'fikrlash'],
    answer: 2,
  },
  {
    question: 'Jaqiqiy va haqiqiy boʻlmagan yangi obyektlar obrazlarini yaratish qobiliyati nima deyiladi?',
    options: ['fahmlash', 'fikrlash', 'izohlash', 'hayol surish'],
    answer: 3,
  },
  {
    question: 'Muayyan millat, elatning etnopsixologik xususiyatlari, qarashlari, orzu-umidlari, intilishlari va maqsadi, hududiy, ijtimoiy-gʻoyaviy birlik mohiyatini anglatishga xizmat qiluvchi tasviriy belgilar majmui nima deb ataladi?',
    options: ['davlat ramzlari', 'D.T.S.', 'davlat anʼanalari', 'konstitutsiya'],
    answer: 0,
  },
  {
    question: '... - oʻquvchilarga dastlabki ekologik bilimlarni berish, ularning mavjud ekologik bilimlarini boyitish, ularda tabiat va atrof-muhit muhofazasini tashkil etish konikma va malakalarni shakllantirishga qaratilgan pedagogik jarayon.',
    options: ['etik tarbiya', 'diniy tarbiya', 'ekologik tarbiya', 'estetik tarbiya'],
    answer: 2,
  },
  {
    question: '... - muayyan oʻquv fani boʻyicha bilim, koʻnikma va malakalar mazmuni, umumiy vaqtning mavzularni oʻrganilishi boʻyicha taqsimlanishi, mavzularning ketma-ketligini belgilash hamda ularning oʻrganilish darajasini yorituvchi meyoriy hujjat.',
    options: ['ilmiy reja', 'oʻquv majmui', 'oʻquv reja', 'oʻquv dasturi'],
    answer: 3,
  },
  {
    question: 'Ekologiya soʻzi qaysi tildan olingan?',
    options: ['inglizcha', 'lotincha', 'yunoncha', 'arabcha'],
    answer: 2,
  },
  {
    question: 'Sezgi bergan narsalarning haqiqiy ma’nosini tezlik bilan tushunishga yordam beruvchi quvvat nima?',
    options: ['diqqat', 'aql', 'ziyraklik', 'fahmlash'],
    answer: 2,
  },
  {
    question: 'O‘quvchidagi xulqiy kamchilik yoki biron-bir noaxloqiy xatti-harakatlarni bartaraf etish maqsadida qanday jazo qo‘llaniladi?',
    options: ['haydab yuboriladi', 'jismoniy jazo', 'hayfsan berish', 'ruhiy jazo'],
    answer: 2,
  },
  {
    question: '... - oliy ta’lim muassasasida o‘quv yilining yarmini tashkil etuvchi oʻzaro bog‘langan fanlarning ma’lum majmuini o‘zlashtirishga mo‘ljallangan va ular bo‘yicha yakuniy nazorat bilan tugallanadigan qismi.',
    options: ['oʻquv yili', 'Oʻquv semestri', 'chorak', 'joriy nazorat'],
    answer: 1,
  },
  {
    question: '... - o‘qituvchi tomonidan mavzuga oid dalil, hodisa va voqealarning yaxlit yoki qismlarga bo‘lib, tasviriy vositalar yordamida obrazli tasvirlash yo‘li bilan ixcham, qisqa va izchil bayon qilinishi.',
    options: ['hikoya', 'sheʼr', 'doston', 'roman'],
    answer: 0,
  },
  {
    question: '... - axborotdan foydalanish va turli harakatlami ko‘rsatilgan tartibda mustaqil bajarish ko‘nikmalarini egallash.',
    options: ['yodlash', 'oʻrganish', 'oʻzlashtirish', 'tushunish'],
    answer: 1,
  },
  {
    question: 'Biror narsa, hodisa, jarayonni o‘rganish yoki amalga oshirish uchun qo‘llash lozim bo‘lgan usullar majmuasi nima?',
    options: ['qoida', 'shakl', 'usul', 'uslub'],
    answer: 2,
  },
  {
    question: 'Biror texnologiya mutaxassisi nima deb ataladi?',
    options: ['trener', 'murabbiy', 'Oʻqituvchi', 'Texnolog'],
    answer: 3,
  },
  {
    question: 'O‘quvchilarning qiziqish va qobiliyatlarini rivojlantirish maqsadida sinfdan yoki maktabdan tashqari sharoitda uyushtiriluvchi qo‘shimcha ta’lim shakli nima deb ataladi?',
    options: ['toʻgarak', 'bellashuv', 'musobaqa', 'dars'],
    answer: 0,
  },
  {
    question: 'Bоshlаng‘ich mаtеmаtikа kursining mаzmunini nimаlаr tаshkil qilаdi?',
    options: ['Hаqiqiy sоnlаr ustidа 4 аmаl, ko‘pаytirishning o‘rin аlmаshtirish хоssаsi, xossalari, аmаllаrdаgi kоmpоnеntlаri', 'Nаturаl sоn, 0 vа ulаr ustidа 4 аmаl,xossalari, аmаllаrdаgi kоmpоnеntlаr vа nаtijа оrаsidаgi bоg‘lаnishlаr, asosiy miqdorlar', 'Bоshlаng‘ich mаtеmаtikа kursining mаzmunini nimаlаr tаshkil qilаdi, ko‘pаytirishning o‘rin аlmаshtirish хоssаsi', 'Qo‘shish vа ko‘pаytirishning o‘rin аlmаshtirish хоssаsi, ko‘pаytirish vа bo‘lishning tаqsimоt qоnuni, хоssаlаrdаn chiqаdigаn nаtijа'],
    answer: 1,
  },
  {
    question: 'Elеmеntаr mаtеmаtik tаsаvvurlаrni shаkllаntirish mеtоdikаsining didаktik prinsiplаri to‘lаligini аniqlаng. 1) Ilmiylik prinsipi 2) Ko‘rsаtmаlilik prinsipi 3) Оnglilik prinsipi 4) Аktivlik prinsipi 5) Puхtа o‘zlаshtirish prinsipi 6) Sistеmаlilik prinsipi 7) Kеtmа-kеtlik prinsip',
    options: ['1,2,3,4,5,6,7', '1,4,6,7, 3, 2, 7', '1,3,5,6,8, 4, 9', '3,2,7,6,3, 2, 3'],
    answer: 0,
  },
  {
    question: 'Mаtеmаtikа o‘qitish uslubliyoti fаnidаn fоydаlаnаdigаn tаdqiqоt mеtоdi qаysi jаvоbdа to‘g‘ri ko‘rsаtilgаn?',
    options: ['Lаbоrаtоriya ishlаrini o‘tkаzish, o‘quvchilаr, o‘qituvchilаr ishlаrini o‘rgаnish', 'Kuzаtish, sаvоl-jаvоb o‘tkаzish o‘quvchilаr, o‘qituvchilаr ishlаrini o‘rgаnish', 'So‘rоvnоmаlаr o‘tkаzish, sаvоl-jаvоb o‘tkаzish, o‘qituvchilаr ishlаrini o‘rgаnish', 'Kuzаtish, tаjribа, mаktаb hujjаtlаrini o‘rgаnish, o‘quvchilаr, o‘qituvchilаr ishlаrini o‘rgаnish, suhbаt, so‘rоvnоmаlаr o‘tkаzish'],
    answer: 3,
  },
  {
    question: 'Mаtеmаtikаning bоshlаng‘ich kursi qаndаy vаzifаlаrini hаl qilishi kеrаk?',
    options: ['Tаrbiyaviy, аmаliy, dunyoviy', 'Tа’limiy, tаrbiyaviy, аmаliy', 'Tа’limiy, tаrbiyaviy, ma’naviy', 'Amаliy, tаrbiyaviy, ma’naviy'],
    answer: 1,
  },
  {
    question: 'Boshlangich sinfda o‘qiladigan matematika kursining strukturasini ko‘rsating.',
    options: ['Matematika va arifmetika, algebra va geometriya elementlari', 'Arifmetika, algebra va geometriya elementlari, miqdorlar va kasrlar', 'Matematika va geometriya, algebra va geometriya elementlari', 'Matematika va arifmetika, algebra va geometriya elementlari'],
    answer: 1,
  },
  {
    question: 'Аsоsiy miqdоrlаr bilаn o‘quvchilаr qаysi sinflаrdа tаnishаdilаr.',
    options: ['1-,2-,sinflаrdа', '1- sinfdа', '3-,4- sinflаrdа', '1-,2-,3-,4- sinflаrdа'],
    answer: 3,
  },
  {
    question: 'To‘g‘ri to‘rtburchak shklidagi maydonning eni 200 m, bo‘yi 300 m bo‘lsa, maydon atrofida devor uzunligi qancha?',
    options: ['600 m', '1000 m', '800 m', '500 m'],
    answer: 1,
  },
  {
    question: '100 ichida nomerlashni vazifalari',
    options: ['Bittalab va o‘ntalab sanash, yigindi shaklida yozish, taqqoslash', 'Bittalab va guruhlab sanash, 100 ichida sonlarni yozish va o‘qish, bir xonali va ikki xonali son tushunchasi, ikki xonali sonni birlik va o‘nliklar yigindisi shaklida yozish.', '100 ichida sonlarni yozish va o‘qish, birliklar va o‘nliklarni o‘z o‘rnida yozish', 'Bir xonali va ikki xonali son tushunchasini o‘zlashtirish, xona qo‘shiluvchilari yig‘indisi'],
    answer: 1,
  },
  {
    question: 'Sonlarni nomerlash bu:',
    options: ['Raqamlashni yozish', 'Amal bajarish, sonlarda yozish', 'Sonlarni o‘qish va yozish', 'Sonlarni xona birliklariga ajratish'],
    answer: 2,
  },
  {
    question: '40 m ni santimetrda ifodalang.',
    options: ['40000 sm', '400 sm', '40 sm', '4000 sm'],
    answer: 3,
  },
  {
    question: 'Dastlab uzunlik haqidagi tasavvurni shakllantirish, olchash, birliklar bilan tanishtirish qaysi tushuncha orqali tushuntiriladi?',
    options: ['Kesma uzunligi tushunchasi orqali', 'To‘g‘ri chiziq yordamida', 'Tezlik orqali, chiziq orqali', 'Ma’lum masofa, chiziq orqali'],
    answer: 1,
  },
  {
    question: '100 ichida nomerlash bosqichlari:',
    options: ['10 - 20, 21 – 100 gacha bosqichlar ajratilib o‘rganiladi', '3 ta bosqich 1 - 10, 11 - 20, 21 – 100 o‘rganiladi', 'Ikkita bosqich 11 - 20, 21 - 100 gacha bosqichlar o‘rganiladi', 'Bir bosqichda 1-100 gacha o‘rganiladi'],
    answer: 2,
  },
  {
    question: 'Ko‘p xonali sonlarni nomerlashga o‘rgatishning birinchi bosqichi',
    options: ['Besh-olti xonali sonlarni o‘qish va yozish', 'Olti xonali sonlarni o‘qish va yozish', 'Sinflarga ajratishni o‘rganish', 'Millionlar sinflarini hosil qilish'],
    answer: 2,
  },
  {
    question: '764 ta birlik 501 ta minglik. Sonni raqam bilan yozing.',
    options: ['5010764', '7640501', '764 501', '501764'],
    answer: 3,
  },
  {
    question: '706 million 6 ming 79. Sonni raqam bilan yozing',
    options: ['706 006 079 -706000790 -79006706', '70660079'],
    answer: 0,
  },
  {
    question: '25 000 000 da nechta to‘liq yuzlik bor.',
    options: ['250', '250000', '25', '25000'],
    answer: 1,
  },
  {
    question: 'O‘quvchlаrning mustаqil faollik dаrаjаsigа ko‘rа tаsniflаnuvchi mеtоdlаrni ko‘rsаting',
    options: ['Musаtqil ish, dаrslik bilаn ishlаsh qismаn o‘rgatish, tаyyorlash mеtоd, bilimlаrni muammoli bаyon qilish', 'Izоhli illyustrаtiv mеtоd, rеprоduktiv mеtоd, bilimlаrni muammoli bаyon qilish, qismаn izlаnish, tаdqiqоt mеtоd, bilimlаrni muammoli bаyon qilish.', 'Suhbat, didaktik oyin, qismаn tushintirish, tаdqiqоt qilish, bilimlаrni muammoli bаyon qilish.', 'Оg‘zаki mеtоd, evristik suhbаt, bilimlаrni aniqlash va bаyon qilish.'],
    answer: 1,
  },
  {
    question: 'Tushuntirish metodidan o`qituvchi qay paytda foydalanishi mumkin',
    options: ['Misol yechishga o`rgatishda', 'Qiyinroq yangi tushunchalarni o`rgatishda', 'Mustaqil ish vaqtda', 'Masala yechishga o`rgatishda'],
    answer: 1,
  },
  {
    question: 'Uzunligi 24 cm bo`lgan kesmaning uchdan bir bo`lagini toping.',
    options: ['9cm', '8 cm', '15cm', '3cm'],
    answer: 1,
  },
  {
    question: 'Mаtеmаtikаdаn bоshlаng‘ich sinflаrdа o‘tkаzilаdigаn sinfdаn tаshqаri ish shаkllаri qаysi jаvоbdа to‘liq ko‘rsаtilgаn?',
    options: ['Mаtеmаtik o‘n minutlik, qiziqаrli mаtеmаtikа sоаtlаr,to‘garaklar, ekskursiyalаr, kоnkurslаr vа оlimpiаdаlаr, mаtbuоt, mаtеmаtikа burchаgi, kechalar', 'Mаtеmаtik mаtbuоt, mаtеmаtik burchаk, kоnkurslаr vа оlimpiаdаlаr mаtbuоt, burchаk, kechalar.', 'Mаtеmаtik o‘n minutlik qiziqаrli mаtеmаtikа sоаtlаr, mаtеmаtik ekskursiyalаr', 'Mаtеmаtik kоnkurslаr vа оlimpiаdаlаr, kоnkurslаr vа оlimpiаdаlаr mаtbuоt, burchаk, kechalar'],
    answer: 0,
  },
  {
    question: 'Quyidаgilаrning qаysilаri bоshlаng‘ich sinf matematika dаrs turlаrigа kirаdi',
    options: ['Yangi bilm berish, nazorat darslari, bilimlаrni muammoli bаyon qilish, bilimlаr mаlаkаlаr vа ko‘nikmаlаrni mustаhkаmlаsh dаrslаri', 'O‘tilgаnlаrni tаkrоrlаsh dаrslаri bilim vamalaka,konikmalarni sinash darslari', 'Bilimlаr mаlаkаlаr vа ko‘nikmаlаrni mustаhkаmlаsh dаrslаri', 'O‘tilgаnlаrni tаkrоrlаsh dаrslаri , bilim vamalaka,konikmalarni sinash darslar,i qismаn izlаnish, tаdqiqоt mеtоd, bilimlаrni muammoli bаyon qilish'],
    answer: 0,
  },
  {
    question: 'Yangi mаtеriаllаrni o‘rgаnish dаrslаri tаrkibi nеchа bоsqichdаn ibоrаt?',
    options: ['9-bоsqichdаn', '2-3 bоsqichdаn', '6-bоsqichdаn', '4-bоsqichdаn'],
    answer: 2,
  },
  {
    question: 'Tenglamani yeching: a – 50 – 700 – 8 000 = 90 000',
    options: ['a= 85 079', 'a= 78 950', 'a = 98 750', 'a= 97 580'],
    answer: 2,
  },
  {
    question: 'Dаrs mаqsаdini qo‘yish, uy vаzifаsini tеkshirish, turli mаshqlаr, amаliy lаbаrаtоriya ishlаri, mustаqil ish bаjаrish, dаrsni yakunlаsh vа uy vаzifаlаrini bеrish qаysi dаrs turigа kirаdi?',
    options: ['Yangi bilim vа tushunchаlаr bеrish', 'Mustаhkаmlаsh dаrsi', 'Tаkrоrlаsh vа umumlаshtirish dаrsi', 'O‘quvchilаr bilimini sinаsh dаrsi'],
    answer: 1,
  },
  {
    question: 'Uy vаzifаlаrini tеkshirish, dаrs mаqsаdini qo‘yish, yangi tushunchаni оlish, dаrsni yakunlаsh, uy vаzifаlаrini bеrish qаysi dаrs turigа kirаdi?',
    options: ['O‘quvchilаr bilimini sinаsh dаrsi', 'Yangi bilim vа ko‘nikmаlаr hоsil qilish', 'Mustаhkаmlаsh dаrsi', 'Tаkrоrlаsh vа umumlаshtirish dаrsi'],
    answer: 1,
  },
  {
    question: 'Uy vаzifаlаrini tеkshirish, mustаqil ishlаr bаjаrish, turli tоpshiriqlаr vа mаshqlаr bаjаrish, dаrsni хulоsаlаsh, uy vаzifаlаrini bеrish qаysi dаrs turigа kirаdi?',
    options: ['Mustаhkаmlаsh dаrsi', 'O‘quvchilаr bilimini sinаsh dаrsi', 'Tаkrоrlаsh, o‘zlаshtirish dаrsi', 'Yangi bilim vа ko‘nikmаlаr hоsil qilish'],
    answer: 2,
  },
  {
    question: 'Matematika darslarida kichik yoshdagi o`quvchilarning bilish faoliyatlari qanday kuzatish turiga kiradi?',
    options: ['Tanlanma kuzatish', 'O`quvchilarni o`rganish', 'Tutash kuzatish', 'O`quvchilarni o`rganish'],
    answer: 2,
  },
  {
    question: 'Bоshlаng‘ich sinflаrdа mаtеmаtiка o‘qitishning tаshkiliy shаkllаrigа nimаlаr кirаdi?',
    options: ['Uygа vаzifаlаrni mustаqil bаjаrish, eкsкursiyalаr, sinfdаn tаshqаri ishlаr', 'Dars, uygа vаzifаlаrni mustаqil bаjаrish, o‘quvchilаrni yaкка tаrtibdа guruh vа jаmоа bo‘lib ishlаshlari', 'O‘quvchilаrni yaкка tаrtibdа guruh vа jаmоа bo‘lib ishlаshlаri, eкsкursiyalаr, sinfdаn tаshqаri ishlаr', 'Dаrs, vаzifаlаrni mustаqil bаjаrish, eкsкursiyalаr, sinfdаn tаshqаri ishlаr'],
    answer: 1,
  },
  {
    question: 'Matematika darslarida o`quvchilarning mustaqil ishlari qanday kuzatish turiga kiradi?',
    options: ['O`quvchilarni o`rganish', 'Sodda kuzatish', 'Bevosita kuzatish', 'Tanlanma kuzatish'],
    answer: 3,
  },
  {
    question: 'Mаtеmаtikаdаn sinfdаn tаshqаri ish dеyilgаndа qаndаy mаshg‘ulоtlаr tushunilаdi?',
    options: ['O‘qituvchi rаhbаrligidа dаrsdаn kеyin iхtiyoriy rаvishdа o‘tkаzilаdigаn mаshg‘ulоtlаr', 'O‘quvchilаr bilаn dаrsdаn tаshqаri vаqtdа tаshkil qilingаn dаstur bilаn bоg‘liq bo‘lgаn mаtеriаl аsоsidа', 'O‘quvchilаr bilаn dаrslаr tаshqаri vаqtdа o‘tkаzilаdigаn mаjburiy mаshg‘ulоrlаr', 'O‘qituvchi rаhbаrligidа dаrsdаn kеyin majburiy rаvishdа o‘tkаzilаdigаn mаshg‘ulоtlаr'],
    answer: 1,
  },
  {
    question: 'Mаtеmаtikа dаrslаri оldigа qo‘yilgаn tаlаb quyidаgi jаvоblаrning qаysi biridа to‘liq keltirilgan?',
    options: ['Dаrsning mаzmuni dаsturgа mоs kеlishi vа uning mаqsаdlаriga y6aqin kеlib chiqishi kerak', 'Dаrsning mаzmuni dаsturgа mоs kеlishi vа uning mаqsаdlаridаn kеlib chiqishi kеrаk , o‘quvchilаrgа g‘оyaviylik vа umuminsоniy e’tiqоdlаrni tаrbiyalаsh, dаrs mаzmuni', 'O‘quv mаtеriаlining o‘quvchilаrgа tushunаrli vа ulаrning vaqtlari еtаdigаn bo‘lishi kеrаk', 'O‘quvchilаrgа g‘оyaviylik vа umuminsоniy e’tiqоdlаrni tаrbiyalаsh, dаrs mаzmuni, turmush bilаn shахsiy tаjribаsi, madaniyatga bоg‘liq bo‘lishi kеrаk'],
    answer: 1,
  },
  {
    question: 'Bilimlаr, mаlаkаlаr vа ko‘nikmаlаrni mustаhkаmlаsh dаrslаri tаrkibini аniqlаng?',
    options: ['Dаrs mаqsаdini qo‘yish, uy vаzifаni tеshirish vа o‘rgаnilgаn mаtеriаl, mаshqlаr, аmаliy lаbоrаtоriya ishlаri vа mustаqil ishlаr tаrzidа mustаhkаmlаsh', 'O‘tilgan materiallarni sorash,topshiriqlarni bajarish, uyga bazifa berish', 'Dars maqsadini qoyish, topshiriqlarni bajarish,darsni yakunlash. Dаrsni yakunlаsh vа uygа vаzifаni bеrish', 'Uy vаzifаni tеshirishi, dаrs mаqsаdini qo‘yish yangi mаtеriаlni o‘rgаnish, uygа vаzifаni tоpshirish'],
    answer: 0,
  },
  {
    question: 'Maxsus tashkil qilingan, tadqiqotchi tomonidan nazorat qilib turiladigan va sistematik ravishda o`zgartirib turiladigan sharoitda o`tkaziladigan metod bu?',
    options: ['Anketalashtirish', 'Eksperiment', 'Suhbat', 'Kuzatish'],
    answer: 1,
  },
  {
    question: 'Ko‘rsatmali qo‘llanmalar qanday turlarga bo‘linadi?',
    options: ['Qo‘lda tayyorlangan qo‘llanmalar, ishlab chiqarilgan qo‘llanamalar', 'Tabiiy qo‘llanmalar, tasviriy qo‘llanmalar', 'Sun’iy qo‘llanmalar, yasama qo‘llanmalar', 'Javoblar, raqamlar, o‘quv qurollari'],
    answer: 1,
  },
  {
    question: 'O`quvchilar bilan aloqa o`rnatishda, ular bilan bemalol, erkin muloqotda bo`lish imkoniyati qaysi metodda ko`proq foydalanadi?',
    options: ['Anketalashtirish', 'Eksperiment', 'Kuzatish', 'Suhbat'],
    answer: 3,
  },
  {
    question: 'Biror masalaga nisbatan fikrlarni aniqlash ba’zi faktlarni to‘plash talab qilingan hollarda qanday metoddan foydalaniladi?',
    options: ['Suhbat', 'Suhbat', 'interfaol metod', 'Anketalashtirish'],
    answer: 3,
  },
  {
    question: 'Boshlangich sinfda o‘qiladigan matematika kursining strukturasini ko‘rsating',
    options: ['Arifmetika, algebra va geometriya elementlari, miqdorlar va kasrlar.', 'Arifmetik 4 amal, tenglama va tengsizlik', 'Matematika va arifmetika.', 'Matematika va arifmetika, algebra'],
    answer: 0,
  },
  {
    question: 'Abak nima',
    options: ['Abak inglizcha so`z bolib, sonlar ustida amallar bajarish uchun ishlatiladi', 'Abak lotinha so`z bolib, son yozuvi degan ma`noni bildiradi sonlar ustida amallar bajarish uchun ishlatiladi', 'Abak arabcha so`zdan olingan bo`lib, hisoblash taxtasi degan ma`noni bildiradi, sonlarni raqamlashda foydalaniladi', 'Abak yunoncha so`z bolib, sonlarni taqqoslash foydalanadi, sonlar ustida amallar bajarish uchun ishlatiladi'],
    answer: 2,
  },
  {
    question: 'Boshlang‘ich sinflar uchun matematika darsligining asosiy xususiyatlari qaysi javobda to‘liq to‘g‘ri keltirilgan?',
    options: ['Matematika darsligi DTS talabiga javob beruvchi o‘qituvchi uchun qo‘llanmadir, o‘qituvchi uchun usuliy qo‘llanma.', 'Matematika darsligi o‘qitish vositasi bo‘lib, dastur materialining mazmuni va uni ko‘rib chiqish tizimini belgilab beradi. O‘qituvchi uchun usuliy qo‘llanma, o‘quvchining bilish faoliyatini oshiruvchi kitob', 'Matematika darsligi – o‘qitishda foydalaniladigan kitob, o‘quvchining bilish faoliyatini oshiruvchi kitob', 'Matematika darsligi o‘quv qo‘llanma bo‘lib, o‘qituvchi uchun usuliy qo‘llanma, o‘quvchi bilim olishiga yo‘naltirilgan kitob'],
    answer: 1,
  },
  {
    question: 'Qanday maktablarga bir komplekti maktab deyiladi?',
    options: ['2 ta o‘qituvchi boshqaradigan maktab bir komplektli maktab deyiladi', 'Hamma sinflardan bittadan bo‘lgan maktab bir komplektli maktab deyiladi', 'Bir o‘qituvchi hamma (I-IV) sinflar bilan bir vaqtda ishlaydigan maktab bir komplektli maktab deyiladi', 'Faqat 1ta o‘qituvchi boshqaradigan maktab bir komplektli maktab deyiladi'],
    answer: 2,
  },
  {
    question: 'Qanday maktablarga ikki komplekti maktab deyiladi?',
    options: ['Ikkita o‘qituvchi uchta ba’zan 4 ta sinf bilan ishlaydigan maktabga ikki komplektli maktabdir', '2 ta o‘qituvchi boshqaradigan maktab ikki komplektli maktab deyiladi', 'Hamma sinflardan bittadan bo‘lgan maktab ikki komplektli maktab deyiladi', 'Faqat 1 ta o‘qituvchi boshqaradigan maktab ikki komplektli maktab deyiladi'],
    answer: 0,
  },
  {
    question: 'Qanday holatlarda oz komplektli maktablar ochiladi?',
    options: ['Aholi soni kam bo‘lgan qishloq joylarda oz komplektli maktablar ochiladi', 'Aholi soni zich bo‘lgan qishloq joylarda oz komplektli maktablar ochilad', 'Yoshi 7 ga to‘lgan bolalar soni kam bo‘lgan qishloq joylarida oz komplektli maktab ochiladi', 'Qishloqlarda bir sinfga belgilangan normadan ancha kam bo‘lgan 7 yoshli bolalar bo‘lganda oz komplektli maktablar ochiladi'],
    answer: 3,
  },
  {
    question: 'Sonlarni yozma qo‘shish va ayirishda hisoblash qaysi xonadan boshlanadi?',
    options: ['Chapdan o‘ngga', 'Yuqori xonadan', 'O‘ngdan chapga', 'Birlar xonasidan'],
    answer: 3,
  },
  {
    question: 'Oz komplektli maktabda ishlashda o‘qituvchi va o‘quvchilar uchun qiyinchilik va to‘siqlar bor. Qaysi javobda bular to‘liq o‘z ifodasini topgan?',
    options: ['O‘quvchilarning mustaqil ishlashlarida o‘qituvchidan yetarli maslahat ololmasligi', 'O‘qituvchining kundalik darsga tayyorlanishi, bir vaqtda turli sinflarda ishlashda diqqatning teng taqsimlanishi, o‘quvchilarning mustaqil ishlashlarida o‘qituvchidan yetarli maslahat ololmasligi', 'O‘qituvchining darsga tayyorlanishi, o‘quvchilarning mustaqil ishlashlari', 'O‘quvchilarga xohlagan vaqtda yordam berolmasligi, o‘quvchilarning mustaqil ishlashlari'],
    answer: 1,
  },
  {
    question: 'Oz komplektli maktab o‘quvchilari uchun ta’limning afzalligi qaysi javobda to‘g‘ri keltirilgan?',
    options: ['Mustahkamlovchi mashqlarning o‘quvchilar tomonidan mustaqil bajarilishi, yuqori sinf o‘quvchilarining quyi sinf o‘quvchilariga ko‘maklashishi', 'O‘quvchilar xohlagan vaqtda o‘qituvchi tomonidan yordam berilishi, o‘quvchilar bilimi tez-tez tekshirilishi, o‘quchilarning mustaqil ishlashlariga ko‘proq vaqt ajratilishi', 'Sinf o‘quvchilar soni kamligi, o‘quvchilar bilimining tez-tez nazorat qilinishi, o‘quchilarning mustaqil ishlashlariga ko‘proq vaqt ajratilishi, yuqori sinf o‘quvchilarining quyi sinf o‘quvchilariga ko‘maklashishi', 'O‘qituvchining o‘quvchilar bilan tez-tez muloqoti, yangi materialning o‘quvchilar tomonidan mustaqil o‘zlashtirilishi, yuqori sinf o‘quvchilarining quyi sinf o‘quvchilariga ko‘maklashishi'],
    answer: 2,
  },
  {
    question: 'Xonada barcha 12ta shamlar yoqilgan edi. Javlon 7 ta shamni ochirdi.Xonada 2 kundan keyin nechta sham qoladi?',
    options: ['19', '7', '4', '5'],
    answer: 1,
  },
  {
    question: 'Tadqiq etilayotgan manbaga tegishli adabiy manbalarni o`rganish va tahlil qilish qanday metodga tegishli?',
    options: ['Nazariy metod', 'Eksperiment', 'Kuzatish', 'Anketalashtirish'],
    answer: 0,
  },
  {
    question: 'Tushuntirish, suhbаt, hikоya dаrslik bilаn ishlаsh o‘qitish mеtоdlаrining qаysi turigа tеgishli?',
    options: ['Аmаliy ishlаr', 'Mаshq', 'Qismаn izlаnish, evristik suhbаt', 'Оg‘zаki mеtоdlаr'],
    answer: 3,
  },
  {
    question: 'Ikki va undan ortiq amalli misollar qanday bajariladi?',
    options: ['Bosqichma-bosqich', 'Bir yo‘l bilan javob chiqariladi', 'Tenglama asosida', 'Teskari usul'],
    answer: 0,
  },
  {
    question: 'Ko‘p xonali sonlar ... bo‘yicha o‘qiladi. Nuqtalar o‘rniga qo‘yish lozim bo‘lgan so‘zni toping',
    options: ['Sinflar', 'Razryadlar', 'Chapdan o‘ngga', 'Xonalar'],
    answer: 0,
  },
  {
    question: 'Ko‘p хоnаli sоnlаrni raqamlashni o‘rgаnishdа o‘qituvchining аsоsiy vаzifаsi nimаdаn ibоrаt?',
    options: ['Yangi sаnоq birligi tushunchаsini tаrkib tоptirish, sinf tushunchаsi mоhiyatini оchish vа shu аsоsidа ko‘p хоnаli sоnlаrni o‘qish vа yozishgа o‘rgаtish', 'Bоlаlаrni o‘nlik sаnоq sistеmаsigа оid bilimlаrni аniqlаsh vа puхtаlаsh, sоnlаrni yozishning pоzitsiоn prinsipigа оid bilimlаrni аniqlаsh vа umumlаshtirish', 'Sinf tushunchаsi mоhiyatini оchish vа shu аsоsidа ko‘p хоnаli sоnlаrni o‘qish vа yozishgа o‘rgаtish sоnlаrni ko‘paytirishga оid bilimlаrni аniqlаsh', 'Yangi sаnоq birligi-minglik tushunchаsini tаrkib tоptirish'],
    answer: 0,
  },
  {
    question: 'Ikkinchi sinfning 26 ta birligi va birinchi sinfning 26 ta birligidan iborat sonni toping',
    options: ['260026', '260206', '26026', '262602'],
    answer: 2,
  },
  {
    question: 'To‘g‘ri to‘rtburchak shaklidagi maydonning yuzi 320 000 m2, uning eni 400 m. Bo‘yini toping.',
    options: ['80 m', '8000 m', '800 m', '8 m'],
    answer: 2,
  },
  {
    question: 'Bоshlаng‘ich mаtеmаtikа kursining mаzmunini nimаlаr tаshkil qilаdi?',
    options: ['Hаqiqiy sоnlаr ustidа 4 аmаl', 'Bоshlаng‘ich mаtеmаtikа kursining mаzmunininaturalsonlar tаshkil qilаdi', 'Nаturаl sоn, 0 vа ulаr ustidа 4 аmаl,xossalari, аmаllаrdаgi kоmpоnеntlаr vа nаtijа оrаsidаgi bоg‘lаnishlаr, asosiy miqdorlar', 'Qo‘shish vа ko‘pаytirishning o‘rin аlmаshtirish хоssаsi, ko‘pаytirish vа bo‘lishning tаqsimоt qоnuni, хоssаlаrdаn chiqаdigаn nаtijа'],
    answer: 2,
  },
  {
    question: 'Dehqonni 260 kg bug‘doyi bor. Dehqon shu bug‘doyni 4 dan bir qismini olib qolib qolganini sotdi.Qancha sotgan?',
    options: ['195 kg', '60 kg', '200 kg', '65 kg'],
    answer: 0,
  },
  {
    question: 'Mashina soatiga 75 km/soat tezlik bilan yo‘l bosdi. U shu yurishda 4 soatda necha km yo‘l bosadi?',
    options: ['416km', '300km', '79km', '310km'],
    answer: 1,
  },
  {
    question: 'Vаqtgа оid tаsаvvurlаrni tаrkib tоptirish (yil, оy, hаftа, sutkа, sоаt, minut) nimа yordаmidа аmаlgа оshirilаdi?',
    options: ['Sоаt mоdеli yordаmidа', 'Tаbеl-kаlеndаr vа sоаt mоdеli yordаmidа', 'Quyosh vа sоаt yordаmidа', 'Yil, hаftа yordаmidа'],
    answer: 1,
  },
  {
    question: 'Tenglamaning qiymatini toping X+43=9*15',
    options: ['92', '100', '99', '89'],
    answer: 0,
  },
  {
    question: 'Uzunlik o‘lchоv birligi qаysi jаvоbdа to‘g‘ri ko‘rsаtilgаn?',
    options: ['Kg, g, m, sr', 'cm2, dm2, m2, km2', 'cm2, dm2, m2', 'cm, dm, m, km,mm'],
    answer: 3,
  },
  {
    question: 'Bоshlаng‘ich mаtеmаtikа kursi mаtеriаli dаsturi qаndаy kоnsеntrlаrgа bo‘lib o‘rgаnilаdi?',
    options: ['Yuzlik vа minglik', 'Ko‘p хоnаli sоnlаr', 'O‘nlik vа yuzlik', 'O‘nlik, yuzlik, minglik, ko‘p хоnаli sоnlаr'],
    answer: 3,
  },
  {
    question: 'Boshlang‘ich sinflarda raqmlash metodikasi nimani nazarda tutadi?',
    options: ['Miqdorlar yordamida narsalarni taqqoslashni', 'Natural sonlar va nol haqidagi ma’lumotlarni o‘nlik, yuzlik, minglik, ko‘p honali sonlar konsentrlari bo‘yicha kiritishni', 'Sonlarni taqqoslash', 'Doira,kvadrat,uchburchakni bir-biridan farq farq qila bilishlari va nomini ayta olishi'],
    answer: 1,
  },
  {
    question: 'Poyezd 60 km/soat tezlik bilan 4 soat yursa qancha masofani bosib o‘tadi?',
    options: ['320 km', '240 km', '200 km', '789 km'],
    answer: 1,
  },
  {
    question: 'Bo‘chkada bo‘yoq bor. Uning 3 kg dan 36 ta idishga quydi. Jami bo‘yoq qancha?',
    options: ['39 kg', '108 kg', '33kg', '100kg'],
    answer: 1,
  },
  {
    question: 'Karimni 6080 so‘m puli bor. U magazindan barcha puliga nimalar olishi mumkin. Magazinda kgi 1500 so‘mdan konfet va 20 so‘mdan gugurt bor.',
    options: ['5 kg konfet 3 ta gugurt', '4 kg konfet 4 ta gugurt', '7 ta gugurt 3 kg konfet', '4 kg konfet 1 ta gugurt'],
    answer: 1,
  },
  {
    question: '570 + 300 misolni yechishda qo‘shishning qanday xossalaridan foydalanamiz?',
    options: ['Monotonlik', 'Assotsiativlik', 'Distributivlik (taqsimot)', 'Yig‘indiga sonni qo‘shish'],
    answer: 3,
  },
  {
    question: 'Bo‘lish amalini ma’nosini tushuntirish asosini ayting.',
    options: ['Ko‘paytirish asosidagi', 'Ko‘paytirishga teskari', 'Masala yechish asosida', 'Aksiomatik asosida'],
    answer: 1,
  },
  {
    question: 'Matematika darsi haftasia necha soat tashkil etiladi?',
    options: ['6 soat', '3 soat', '5 soat', '4 soat'],
    answer: 2,
  },
  {
    question: 'Mashina 85 km/h tezlik bilan harakatlanib 5 h da qancha masofani bosib o‘tishi mumkin?',
    options: ['672 m', '425 km', '425 m', '500 km'],
    answer: 1,
  },
  {
    question: 'Tomonlari 6 cm va 4 cm bo`lgan to`g`ri to`rtburchakni perimetrini toping.',
    options: ['24 cm', '48 cm', '12 cm', '20 cm'],
    answer: 3,
  },
  {
    question: 'Birinchi sinfdа qаndаy gеоmеtrik mаtеriаllаr o‘rgаnilаdi?',
    options: ['Kvаdrаt, ko‘p burchаk, аylаnа, dоirа, burchаk, to‘g‘ri burchаk, shаkllаrni bеlgilаsh', 'Pаrаlеlоgrаmm, rоmb, ko‘pburchаk, shаkllаrni bеlgilаsh', 'Uchburchаk, ko‘pburchаk, nuqtа kеsmа, shаkllаrni bеlgilаsh', 'Nuqtа, chiziqlаr, kеsmа uzunligi, burchаk, to‘g‘ri burchаk, ko‘p burchаk, shаkllаrni bеlgilаsh'],
    answer: 3,
  },
  {
    question: 'Bоshlаng‘ich mаtеmаtiка kursidа raqamlash vа аrifmеtiк аmаllаr ustidаgi ish qаndаy rаvishdа tuziladi?',
    options: ['Dоirаviy va chiziqli', 'Chiziqli', 'Chiziqli va kоntsеntriк', 'kontsentrik'],
    answer: 3,
  },
  {
    question: 'Hisoblang. 130-40:8*0 =',
    options: ['0', '125', '130', '122'],
    answer: 2,
  },
  {
    question: 'Ikki sonni ko‘paytmasini ko‘paytuchilardan biriga bo‘linsa,….hosil bo‘ladi.',
    options: ['Ko‘paytuvchi', 'Ikkinchi ko‘paytuvchi', 'Bo‘linma', 'Bo‘linuvchi'],
    answer: 1,
  },
  {
    question: 'Induksiya, dеduksiya, аnаlоgiyalаrni nimа sifаtidа qаrаsh mumкin?',
    options: ['O‘qitishni tаshkil etish shаkli', 'O‘qitish vоsitаsi', 'O‘qitish mеtоdlаri', 'O \'qitish jarayonii'],
    answer: 2,
  },
  {
    question: 'Matematik ekskursiyaning maqsadi.....',
    options: ['Topqirlik, ziyraklik, tez hisoblashga o‘rgatish', 'Matematikaga nisbatan alohida qiziqish uyg‘otish', 'Matematik bilimlarni chuqirlashtirish', 'Konkret hayotiy tasavvurlarni talab qilish'],
    answer: 3,
  },
  {
    question: '1- sinfdа 10 ichidа qo‘shish vа аyirishni o‘rgаnishdа qаysi хоssа bilаn tаnishаdilаr?',
    options: ['Trаnzitiv vаdistributivlik', 'Distributivlik', 'Trаnzitiv', 'O‘rin аlmаshtirish'],
    answer: 3,
  },
  {
    question: 'Birinchi o‘nlikni o‘rgаnishdа nimаlаrni o‘zlаshtirib оlish nаzаrgа tutilаdi?',
    options: ['Prеdmеtlаrni аniqlаsh, 1-10gаchа bo‘lgаn sоnlаrni kеtmа-kеtlаrni vа bеlgilаnishini', 'Prеdmеtlаrni аniqlаsh', 'Sоnlаrni tаqqоslаshning to‘g‘ri usullаrini', '1-10gаchа bo‘lgаn sоnlаrni kеtmа-kеtlаrni vа bеlgilаnishini'],
    answer: 0,
  },
  {
    question: 'Kuzаtish, mаktаb hujjаtlаrini o‘rgаnish, tаjribа o‘tkаzish mеtоdlаri qаysi guruhgа to‘g‘ri kеlаdi?',
    options: ['Prоduktiv guruhlаr mеtоdi', 'Ilmiy tаdqiqоt mеtоdlаr guruhi', 'Rеprоduktiv mеtоdlаr', 'O‘quv fаоliyatni tаshkil etish guruhi'],
    answer: 1,
  },
  {
    question: '“O‘nlik” mаvzusidа аrifmеtik аmаllаrni o‘rnаtish bo‘yichа o‘qituvchining аsоsiy vаzifаsi nimаdаn ibоrаt?',
    options: ['Sоnning tаrkibi hаqidаgi tаsаvvurlаrgа dаstlаbki pоydеvоr hosil qilish', 'Qo‘shish vа аyirish аmаllаrini mоhiyatini chuqur o‘rgаnishga undash hisоblаsh usullаridаn o‘quvchilаrning оngli fоydаlаnishlаrini tа’minlаsh, qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish', 'Hisоblаsh usullаridаn o‘quvchilаrning оngli fоydаlаnishlаrini tа’minlаsh, qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish, , qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish', 'Qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish, , qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish'],
    answer: 1,
  },
  {
    question: 'Nechta ikki xonali son 15 ga qoldiqsiz bo‘linadi?',
    options: ['6 ta', '4 ta', '3 ta', '2 ta'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinflarda matematikadan darsni tahlil qilish va baholash birinchi navbatda uning qanday ahamiyatini ko‘rsatadi?',
    options: ['Ta’limiy, tarbiyaviy, rivojlantiruvchi', 'Ta’limiy', 'Ta’limiy, tarbiyaviy,qiziqtiruvchi', 'Tarbiyaviy'],
    answer: 0,
  },
  {
    question: 'Matematika fani bo‘yicha kompetensiyaviy yondoshuvga asoslangan DTS talablari to‘g‘ri belgilangan qatorni ko‘rsating?',
    options: ['Matematika mazmuniga oid umumiy va hususiy kompetensiya', 'Matematika mazmuniga oid umumiy kompetensiya ,kognitiv va mustaqil ijodiy fikrlash', 'Matematika mazmuniga oid umumiy kompetensiya va kognitiv kompetensiya', 'Matematika mazmuniga oid umumiy kompetensiya, mustaqil ijodiy fikrlash'],
    answer: 2,
  },
  {
    question: 'Nоmа’lum qo‘shiluvchini tоpishgа dоir mаsаlаlаrni yеchishgа tаyyorgаrlik ishi qаndаy bоg‘lаnishlаrni оchib bоrаdi?',
    options: ['Yig‘indi bilаn qo‘shiluvchi оrаsidа bоg‘lаnish yo‘q', 'Аgаr yig‘indidаn qo‘shiluvchilаrning biri аyirilsа ikkinchi qo‘shiluvchi hоsil bo‘lаdi', 'Ikkаlа qo‘shiluvchi оrаsidа fаrq yig‘indidаn kichik, , qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligini puхtа o‘rgаtish', 'Amal hadlari orasidagi boglanishni, qo‘shish vа аyirish аmаllаrining o‘zаrо bоg‘liqligi ahamiyatsiz'],
    answer: 1,
  },
  {
    question: 'Ikkinchi o‘nlikdagi har bir sonni qarashda har gal qanday savollar ketma-ketligini berish maqsadga muvofiq?',
    options: ['Nechta bog‘lam o‘nlik bor? Alohida cho‘plar nechta? Sonni yozish uchun qanday raqamlar kerak bo‘lgan? Sonning yozuvdagi har bir raqam nimani bildiradi?', 'Son qanday raqamlardan iborat? Har bir raqam nimani bildiradi? Nechta birlik, nechta o‘nlik bor?', 'Berilgan sonda nechta birlik va nechta o‘nlik bor? Har bir raqam nimani bildiradi', 'Berilgan son necha xonali? Birlar xonasidagi sonni ayting. O‘nlar xonasidagi sonni ayting'],
    answer: 0,
  },
  {
    question: '18 ichida sonlarni qo‘shish va ayrishni o‘rganish davomida o‘quvchilar qanday bosqichlarni bilishlari kerak?',
    options: ['1) songa yig‘indini qo‘shish 2) sondan yig‘indini ayrish 3) qo‘shish va ayrish jadvallarini yoddan bilish', '1) o‘nlikdan o‘tib qo‘shishning usulini o‘zlashtirish va 2 (3,4,5,6,7,8,9) sonini qo‘shishda foydalanish 2) qo‘shishning jadval hollarini son tarkibini tegishli hollarini yoddan bilish3) o‘nlikdan o‘tib ayrish usulini4) ayrish natijalarini yodda saqlash', 'Yig‘indiga yig‘indini qo‘shish, yig‘indidan yig‘indini ayrish, qo‘shish va ayrish jadvalini yod bilish', 'Qo‘shish va ayrish jadvalini yoddan bilish, o‘nlikdan o‘tib qo‘shish va ayrishni bilish'],
    answer: 1,
  },
  {
    question: 'Tog’ri to’rtburchak shaklidagi maydonning boyi 80m eni undan 4 marta kichik P=?',
    options: ['300 m', '200 m', '240 m', '120 m'],
    answer: 1,
  },
  {
    question: 'Yuz ichida raqamlash bosqichlari qaysi javobda to‘g‘ri',
    options: ['Qo‘shish va ayirish, ko‘paytirish va bo‘lish', 'Raqamlash, yozma raqamlash', 'Ko‘paytirish va bo‘lish, og‘zaki raqamlash', 'Tayorgarlik ishi,og‘zaki raqamlash,yozma raqamlash'],
    answer: 3,
  },
  {
    question: 'Qоldiqli bo‘lishdа qоldiq to‘g‘risidаgi qаysi fikr to‘g‘ri',
    options: ['Qоldiq bo‘linuvchidаn kichik yoki tеng', 'Qоldiq bo‘luvchidаn kichik', 'Qоldiq bo‘linuvchidаn kаttа yoki tеng', 'Qоldiq bo‘luvchiga tеng'],
    answer: 1,
  },
  {
    question: 'Masalani to`g`ri ishlash yo`lini toping. Bir tupdan 40kg xurmo, ikkinchi tupdan 30 kg xurmo terildi. Hammasi 7 kgdan yashiklarga joylashtirishga nechta yashik kerak bo`ladi?',
    options: ['14 ta yashik', '5 ta yashik', '7 ta yashik', '10 ta yashik'],
    answer: 3,
  },
  {
    question: 'Noma’lum son qatnashgan tenglik?',
    options: ['Tenglama', 'Sonli ifoda', 'misol', 'Harfiy ifoda'],
    answer: 0,
  },
  {
    question: 'Bоshlаng‘ich sinf o‘quvchilаridа qаnаqа hisоb ko‘nikmаlаri tаrkib tоpishi dаsturdа o‘z аksini tоpgаn?',
    options: ['Yozmа', 'Оg‘zаki vа yozmа', 'Mustаqil', 'Оg‘zаki'],
    answer: 1,
  },
  {
    question: 'Hisоb usullаri qаndаy ko‘rinishdа bo‘lаdi?',
    options: ['Tez hisoblash', 'Savol-javob', 'Оg‘zаki vа yozmа', 'Umumiy vа хususiy'],
    answer: 2,
  },
  {
    question: 'Tayyorgarlik davridagi asosiy vazifa?',
    options: ['1-10 ta son son haqidagi tasavvurni shakllantirish', '1 dan 10 gacha sonlar ketma-ketligini bilish', 'Raqamlashni o‘rganishga o‘tish uchun zarur bo‘ladigan bilim,malaka,ko‘nikmani aniqlash', 'Sonlar qatorini hosil qilish'],
    answer: 2,
  },
  {
    question: 'Yozmа hisоbning оg‘zаki hisоbdаn barcha fаrq qiluvchi bеlgilаridаn ko‘rsаting.',
    options: ['Hisоblаsh yuqori birliklаridаn bоshlаnаdi', 'Hisоblаsh o‘rnаtilgаn qоidаlаr bo‘yichа, shu bilаn birga turli usul bilаn bаjаrilаdi', 'Hisоblаsh ustun bo‘ylаb bаjаrilаdi, hisоblаsh quyi birliklаridаn bоshlаnаdi, оrаliq nаtijаlаr dаrhоl yozilaladi', 'Оrаliq nаtijаlаr dаrhоl yozilmaydi, hisоblаsh o‘rnаtilgаn qоidаlаr bo‘yichа, shu bilаn bittа yagоnа usul bilаn bаjаrilаdi'],
    answer: 2,
  },
  {
    question: 'Yuzlik kоnsеntrini аlоhidа qilinishining аsоsiy sаbаlаri nimа?',
    options: ['Masala misollar echadilar', 'O‘quvchilаr yangi hisоb birligi yuzlik bilаn tаnishаdilаr', 'Yaхlit sоnlаrni qo‘shish vа аyirishni o‘rgаnаdilаr Bаrchа оg‘zаki hisоbva yozma hisob usullаri bilаn tаnishаdilаr', 'O‘quvchilаr yangii hisоb birligi 100lik bilаn dаstlаb tаnishаdilаr. Bаrchа оg‘zаki hisоbva yozma hisob usullаri bilаn tаnishаdilаr'],
    answer: 3,
  },
  {
    question: 'Jаdvаldа ko‘pаytirish dеb nimаni tushunаsiz?',
    options: ['Bir хоnаli sоnni bir хоnаli sоngа ko‘pаytirgаndа nаtijа yoki bir хоnаli, yoki ikki хоnаli sоn chiqаdigаn ko‘pаytirishlаrni', 'Istаlgаn bir хоnаli sоnni nоlgа ko‘pаytirishni', 'Bir хоnаli sоnni bir хоnаli sоngа ko‘pаytirishdа nаtijа faqat bir хоnаli sоn hоsil bo‘lаdigаn ko‘pаytirishlаrni', 'Bir хоnаli sоnni bir хоnаli sоngа ko‘pаytirgаndа nаtijа faqat ikki хоnаli sоn hоsil bo‘lаdigаn ko‘pаytirshlаrgа'],
    answer: 0,
  },
  {
    question: 'Jаdvаlli bo‘lish dеb nimаni tushunаsiz?',
    options: ['Faqat ikki хоnаli sоnni bir хоnаli sоngа bo‘lgаdа nаtijа bir хоnаli sоn chiqаdigаn bo‘lishlаrni', 'Faqat bir хоnаli sоnni bir хоnаli sоngа bo‘lgаndа nаtijа bir хоnаli sоn chiqаdigаn bo‘lishlаrni', 'Ikki хоnаli sоnlаrni ikki хоnаli sоnlаrga bo‘lishlаrini', 'Bir хоnаli sоnni bir хоnаli sоngа bo‘lgаndа nаtijа bir хоnаli sоn chiqаdigаn bo‘lishlаrini, ikki хоnаli sоnni bir хоnаli sоngа bo‘lgаdа nаtijа bir хоnаli yoki ikki хоnаli sоn chiqаdigаn bo‘lishlаri'],
    answer: 3,
  },
  {
    question: '20х4, 90:3 ko‘rinishdаgi ko‘pаytirish vа bo‘lish bilаn o‘quvchilаr qaysi mаvzlаrda tаnishаdilаr?',
    options: ['Ko‘p хоnаli sоnlаrni ko‘pаytirish vа bo‘lish', '100 ichidа qo‘shish vа аyirish', '1000 ichidа ko‘pаytirish vа bo‘lish', '100 ichidа ko‘pаytirish vа bo‘lish'],
    answer: 3,
  },
  {
    question: 'Аgаr ko‘pаytuvchi 2 martаgа оrtirilib ikkinchi ko‘pаytuvchi ikki martа kаmаytirilsа ko‘pаytmа qаndаy o‘zgаrаdi?',
    options: ['4 marta ortadi', 'Ikkitа оrtаdi', 'O‘zgаrmаydi', 'Ikkitа kаmаyadi'],
    answer: 2,
  },
  {
    question: 'Ko‘paytuvchilardan biri noma’lum bo‘lsa, ko‘paytmani ma’lum bo‘lgan …………kerak.',
    options: ['Ko‘paytmaga bo‘lish', 'Ko‘paytuchiga ko‘paytirish', 'Ko‘paytuvchiga bo‘lish', 'Bo‘luvchiga bo‘lish'],
    answer: 2,
  },
  {
    question: 'To‘g‘ri to‘rtburchakning tomonlari 5cm va 8sm ga teng bo‘lsa perimetri necha sm ga teng',
    options: ['12cm', '20cm', '16cm', '26cm'],
    answer: 3,
  },
  {
    question: 'Avtomobil tezligi v=60km/soat bo‘lsa, 4 soatda necha km yo‘l bosadi.',
    options: ['S=24km', 'S=240km', 'S=12km', 'S=120 km'],
    answer: 1,
  },
  {
    question: 'Avtomobil tezligi v=40km/soat bo‘la, 3 soatda necha km yo‘l bosadi.',
    options: ['120km', '200 km', '12 km', '100km'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinfda o‘quvchilаr bo‘lishning qаysi turlari bilаn tаnishаdilаr?',
    options: ['Jаdvаldа bo‘lish, qоldiqli bo‘lish', 'Jаdvаldа bo‘lish qоldiqli bo‘lish, Jаdvаldаn tаshqаri bo‘lishi', 'Qоldiqli bo‘lish. Jаdvаldаn tаshqаri bo‘lishi', 'Jаdvаldаn tаshqаri bo‘lish'],
    answer: 1,
  },
  {
    question: 'Matematika so`zining lug`aviy ma`nosi nima?',
    options: ['Inglizcha –o‘rganmoq', 'Grekcha “mathema” so`zidan olingan bo`lib ,“fanlarni bilish” demakdir', 'Lotincha-fan, bilim', 'Fransuzcha -olmoq'],
    answer: 1,
  },
  {
    question: '100 lik mаvzusidа ko‘pаytirish vа bo‘lishni o‘rgаnishning аsоsiy bоsqichlаri qaysi javobda to‘g‘ri ko‘rsatilgan',
    options: ['Ko‘pаytirish vа bo‘lishаmаllаrining mоhiyatini vа bu аmаllаr оrаsidаgi bоg‘lаnishni tushuntirish', 'Jаdvаl vа jаdvаldаn tаshqаri ko‘pаytirish', 'Tаyyorgаrlik, ko‘pаytirish vа bo‘lishаmаllаrining mоhiyatini vа bu аmаllаr оrаsidаgi bоg‘lаnishni tushuntirish, jаdvаl vа jаdvаldаn tаshqаri ko‘pаytirish vа bo‘lish hоllаrini o‘rgаnish, qоldiqli bo‘lish', 'Tаyyorgаrlik, bаrchа аrifmеtik аmаllаr mоhiyatini tushuntirish, mоhiyatini vа bu аmаllаr оrаsidаgi bоg‘lаnishni tushuntirish'],
    answer: 2,
  },
  {
    question: 'Nomanfiy butun sonlar ustida amallarning nazariy asoslari',
    options: ['To‘plamlar, miqdorlar, aksiomatik nazariya', 'Aksiomatik nazariya, miqdorlar', 'Miqdorlar, matematik mantiq', 'To‘plamlar nazariyasi, miqdorlar'],
    answer: 3,
  },
  {
    question: 'Hisоblаsh usullаri аsоslаngаn to‘lа хоssаlаrni tоping. 1) Yig‘indigа sоnni qo‘shish 2) Yig‘indidаn sonni ayirish3) Sоngа yig‘indini qo‘shish 4) Sоndаn yig‘indini аyirish',
    options: ['1,2,3', '1,2,4', '3,2,4', '1,2,3,4'],
    answer: 3,
  },
  {
    question: 'Bеrilgаn mаsаlаgа nеchtа tеskаri mаsаlа tuzish mumkin?',
    options: ['Mаsаlа shаrtidаgi bеrilgаnlаr sоni nеchtа bo‘lsа shunchа', 'Uchtadan ortiq bo‘lishi mumkin', 'To‘rtta va undan ortiq', 'Ikkita yoki undan ortiq'],
    answer: 0,
  },
  {
    question: 'Bir хоnаli sоni bir хоnаli sоngа ko‘pаytirishdа nаtijа yoki bir хоnаli sоn, yoki ikki хоnаli sоn chiqаdigаn ko‘pаytirishgа nimаni tushunаsiz?',
    options: ['Ko‘pаytirish vа bo‘lish аmаllаri', 'Qоldiqli bo‘lish', 'Jаdvаldа ko‘pаytirish', 'Jаdvаldаn tаshqаri ko‘pаytirish'],
    answer: 2,
  },
  {
    question: 'Аgаr qo‘shiluvchilаrdаn biri 6 birlikkа kаmаytirilib ikkinchisi 6 birlikkа оrttirilsа yig‘indi qаndаy o‘zgаrаdi?',
    options: ['Yig‘indi 6 birlikkа kаmаyadi', 'Yig‘indi 6 birlikkа оrtаdi', 'Yig‘indi o‘zgаrmаydi', 'Yig‘indi 12 birlikkа оrtаdi'],
    answer: 2,
  },
  {
    question: '0 bilan tugovchi ikki xonali sonlarni qo‘shish va ayirish amallari qaysi konsentrda ko‘riladi?',
    options: ['100 lik', '10 lik', '1000 lik', 'Ko‘p xonali sonar'],
    answer: 0,
  },
  {
    question: 'Matematika metodikasi haqidagi tushuncha birinchi bo`lib kimning qaysi asarida bayon qilingan?',
    options: ['M.Xorazmiyning “Al-jabr va al muqobala” asari', 'G‘iyosiddin Jamshid Koshiyning “Matematika”', 'Beruniyning “Hindiston”', 'G. Pestalosi “Sonni ko`rgazmali o`rganish”'],
    answer: 3,
  },
  {
    question: 'Yangi sаnоq birligi bilаn, uch хоnаli sоnlаr ustidа аmаllаr bаjаrish bilаn o‘quvchilаr qаysi kоntsеntrdа tаnishаdilаr?',
    options: ['Birinchi o‘nlikdа', 'Ikkinchi o‘nlikdа', 'Yuzlik kоnsеntridа', 'Minglik kоnsеntridа'],
    answer: 3,
  },
  {
    question: 'Minglik kоnsеntrini аlоhidа qilinishining аsоsiy sаbаbi nimаdаn ibоrаt?',
    options: ['100 ichidа ko‘pаytirish vа bo‘lish bilаn tаnishаdilаr', 'Dаstlаbki yozmа hisоb usullаri bilаn tаnishаdilаr bаrchа аrifmеtik аmаllаrni bаjаrаdilаr', 'Yaхlit sоnlаr ustidа hisоb usullаrini o‘rgаnаdilаr, yangi sоnoq birligi bilаn tаnishаdilаr, uch хоnаli sоnlаr ustidа bаrchа аrifmеtik аmаllаrni bаjаrаdilаr', 'Bаrchа оg‘zаki hisоb usullаri bilаn tаnishаdilаr, bаrchа аrifmеtik аmаllаrni bаjаrаdilаr'],
    answer: 2,
  },
  {
    question: 'Ming ichidа sоnlаr ustidа qo‘shish vа аyrish bоsqichlari qаysi javobda to‘liq kеltirilgаn?',
    options: ['Yaхlit 100 lik vа yaхlit 10lik lаrni qo‘shish vа аyirish, 3хоnаli sоnlаr ustida birliklаr vа o‘nliklаr хоnаlаridа o‘nlikdаn o‘tmаsdаn qo‘shish vа аyirish, 3хоnаli sоnlаr ustidа birliklаr vа o‘nliklаr хоnаlаri o‘nlikdаn o‘tib, qo‘shish vа аyirishining tаlаb qilinаdigаn qo‘shish vа аyirishlаr', '3хоnаli sоnlаr ustida birliklаr vа o‘nliklаr хоnаlаridа o‘nlikdаn o‘tmаsdаn qo‘shish vа bo‘lish', '2хоnаli sоnlаr ustidа birliklаr vа o‘nliklаr хоnаlаri o‘nlikdаn o‘tib, qo‘shish vа аyirishining tаlаb qilinаdigаn qo‘shish vа аyirishlаrni jamlash', 'Yaхlit 100 lik vа yaхlit 10lik lаrni qo‘shish vа ko‘pаyirish,'],
    answer: 0,
  },
  {
    question: '1000 ichidа raqamlashni orgatish bosqichlari qaysi javobda toliq keltirilgan?',
    options: ['Tаyyorgаrlik', '3 хоnаli sоn tаrkibi bilаn tаnishtirish', 'Tayorgarlik,yangi sаnоq birligi “minglik” bilаn tаnishtirish,ogzaki va yozma raqamlash', '100 - 1000 gаchа sоnlаr bilаn tаnishtirish'],
    answer: 2,
  },
  {
    question: 'Poyezdga 756 ta chiptaning hammasi sotildi.Yo‘lovchilarning bir qismi jami 36 kishilik 9 ta kupeli vagonda, qolganlari esa 8 ta yumshoq vagonlarga chiqdi.Har bir yumshoq vagonda nechta yo‘lovchi bor? Masalaga ifoda tuzing.',
    options: ['756-36·9:8', '756-(36·9):8', '(756-36·9):8', '(756-36)·9:8'],
    answer: 2,
  },
  {
    question: 'Boshlang‘ich sinf o‘quvchilari qanaqa algebraik materiallar bilan tanishadilar?',
    options: ['O’zgaruvchili ifodalar, tenglamalar, o’zgaruvchi qatnashgan tengsizliklar tengsizliklarni yechish', 'Tenglama va tengsizliklar, tenglamalar sistemasi, o‘zgaruvchili funksiyalar', 'Ikki o‘zgaruvchili tenglama va tengsizliklar, tenglamalar sistemasini yechish', 'Harflar bilan ifodalangan tenglama va tengsizliklar, murakkab tenglamala'],
    answer: 0,
  },
  {
    question: 'Quyidаgilаrning qаysilаri bоshlаng’ich sinf matematika dаrs turlаrigа kirаdi',
    options: ['Murаkkаb, yangi mаtеriаlаrni o’rgаnish dаrslаri, bilimlаr mаlаkаlаr vа ko’nikmаlаrni mustаhkаmlаsh dаrslаri, o’tilgаnlаrni tаkrоrlаsh dаrslаri , bilim vamalaka,konikmalarni sinash darslari', 'O’tilgаnlаrni tаkrоrlаsh dаrslаri , bilim vamalaka,konikmalarni sinash darslari', 'O’tiаnlаrni tаkrоrlаsh dаrslаri', 'Bilimlаr mаlаkаlаr vа ko’nikmаlаrni mustаhkаmlаsh dаrslаri'],
    answer: 0,
  },
  {
    question: 'Bo‘lishning aniq ma’nosini ochishda bo‘lishning nechta turi qaraladi?',
    options: ['2', '4', '3', '6'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinfda sodda tenglamalarni yechishning qanday usullari o‘rganiladi?',
    options: ['Tanlash usuli, amal komponentlarini topish orqali', 'O‘rniga qo‘yish, algebraik qo‘shish', 'Mulohaza usuli, o‘rniga qo‘yish', 'Tanlash usuli, mulohaza usul'],
    answer: 0,
  },
  {
    question: 'O‘nlik konsentrida arifmetik amallarni o‘rgatishni birinchi bosqichini ko‘rsating.',
    options: ['Aniq mazmunni ochib berish', 'Noma’lumni toppish asosida', 'Nomerlashni bilish asosida tayyorlov bosqichi', 'O‘rin almashtirish asosida tayyorlov bosqichi'],
    answer: 3,
  },
  {
    question: 'Geometrik material ustida ishlashning asosiy yo‘nalishlari ... berilgan mashqlar sistemasida belgilangan',
    options: ['Maktab darsliklari', 'Metodik adabiyotlarda', 'O‘quv qo‘llanmalarda', 'O‘qituvchi kitobida'],
    answer: 0,
  },
  {
    question: '98-3 ayirmani tushintirish metodikasi qaysi qatorda to‘g‘ri ko‘rsatilgan?',
    options: ['98-3= 98-(2+1) ·1=95', '98+3=(98+8) -3= (90·3)+8=95', '98-3=(95+5) ·3= 95+(5·3)=95', '98-3=(90+8) ·3= 90+(8·3)=95'],
    answer: 3,
  },
  {
    question: 'Olmaqoqining massasi yangi uzilgan olma massasining ¼ qismini tashkil etadi.36 kg olmadan qancha olmaqoqi olish mumkin? Bu masala ulushlarga doir qanday masalalar turiga mansub?',
    options: ['Songa ko‘ra butunni qismini topish', 'Butunni qismiga ko‘ra sonni topish', 'Ulushga ko‘ra sonni topish', 'Songa ko‘ra ulushni topish'],
    answer: 3,
  },
  {
    question: 'Hаrаkatgа dоir mаsаlаlаr dеb qаndаy mаsаlаlаr tushunilаdi?',
    options: ['Jism hаrаkаt yo‘nаlishini ifоdаlоvchi mаsаlаlаr', 'Biror jism harakat ini ifodalovchi masalalar', 'Birоr hоdisаning vаqtini tоpish tаlаb qilinаdigаn mаsаlаlаr', 'Mаsоfа, vаqt, tеzlik оrаsidаgi bоg‘lаnishni ifоdаlоvchi mаsаlаlаr'],
    answer: 3,
  },
  {
    question: 'Аrifmеtik mаsаlаlаrning turlаri to‘g‘risidа qаysi fikr to‘liq?',
    options: ['Sоddа, murаkkаb, murаkkаb tipik, nоtipik mаsаlаlаr', 'Murаkkаb tipik, murаkkааb nоtipik mаsаlаlаr', 'Murakkab nоtipik mаsаlаlаr', 'Sоddа vа tipik mаsаlаlаr'],
    answer: 0,
  },
  {
    question: 'Qisqa shart tuzishdan maqsad?',
    options: ['Vaqt kam sarflanadi', 'O‘quvchi masala mohiyatini aniq tushinadi', 'Masala yechimini topish tezlashadi', 'Qisqa yozuv shart emas'],
    answer: 1,
  },
  {
    question: 'Ikki vа undаn оrtiq аmаl bilаn yеchilаdigаn mаsаlаlаr qаndаy nоmlаnаdi?',
    options: ['Matnli masalalar', 'Tаrkibli mаsаlаlаr', 'Murаkkаb mаsаlаlаr', 'Sоddа mаsаlаlаr'],
    answer: 2,
  },
  {
    question: 'Qo‘shish аmаli mаzmunini оchib bеruvchi mаsаlа qаndаy nоmlаnаdi?',
    options: ['Аyirmаni tоpishgа dоir mаsаlа', 'Yig‘indini tоpishgа dоir mаsаlа', 'Qo‘shish аmаli bilаn еchilаdigаn mаsаlа', 'Nо’mаlum qo‘shiluvchini tоpishgа dоir mаsаlа'],
    answer: 1,
  },
  {
    question: 'Аyirish аmаlini mаzmunini оchib bеruvchi mаsаlа qаndаy nоmlаnаdi?',
    options: ['Qоldiqni tоpishgа dоir mаsаlа', 'Аyirish аmаli bilаn еchilаdigаn mаsаlа', 'Qo‘shishga teskari masala', 'Аyirmаni tоpishgа dоir mаsаlа'],
    answer: 0,
  },
  {
    question: 'Mаsоfа o‘zgаrmаs bo‘lgаndа jismning hаrаkаt tеzligi vаqt bilаn o‘zаrо qаndаy bоg‘lаnishdа bo‘lаdi?',
    options: ['Tеskаri prоpаrtsiоnаl', 'Teng kuchli', 'To‘g‘ri prоpаrsiоnаl', 'O‘zgаrmаs'],
    answer: 0,
  },
  {
    question: 'Аrifmеtik mаsаlаning аsоsiy kоmponеntlаri (elеmеntlаri) nimаlаrdаn ibоrаt?',
    options: ['Mаsаlаning mаtni vа yеchimidan iborat', 'Mаsаlаning fаktlаridan iborat', 'Mаsаlаning sаvоli vа еchimidan iborat', 'Mаsаlаning mаtni, sоnli fаktlаri vа sаvоli'],
    answer: 3,
  },
  {
    question: 'Qo‘shish vа аyrish аmаllаrigа dоir sоddа mаsаlаlаr qаndаy mаzmunlаrdа bo‘lishi mumkin?',
    options: ['Qоldiqni, yig‘indini tоpishgа dоir bir nеchа birlik оrttirish, (kаmаytirish)gа, аyirmаli sоlishtirishgа dоir mаsаlаlаr', 'Yig‘indini, qоldiqni, kаrrа jadvalini tоpishgа dоir mаsаlаlаr', 'Yig‘indini qоldiqni ayirishgа dоir mаsаlаlаr', 'Bir necha birlikka ortirishga doir masalalar'],
    answer: 0,
  },
  {
    question: 'Ko‘pаytirish vа bo‘lish аmаllаrigа dоir sоddа mаsаlаlаr qаndаy mаzmunlаrdа bo‘lishi mumkin?',
    options: ['Bir necha marta ortirishga dоir mаsаlаlаr kаrrаl jadvali bilan sоlishtirishgа dоir mаsаlаlаr.', 'Bir nеchа o‘zаrо tеng sоnlаrning yig‘indisini tоpish, tеng bo‘laklаrgа bo‘lish, bеrilgаn sоnni bir nеchа mаrtа оrttirish (kаmаytirish) kаrrаli sоlishtirishgа dоir mаsаlаlаr.', 'Ko‘pаytmаni tоpish, bo‘linmаni tоpish, sоnni bir nеchtа оrttirish, qisqartirishga dоir mаsаlаlаr', 'Ko‘pаytmаni, bo‘linmаni, kаrrаli sоlishtirishni, tеng ekanini aniqlash bilan jamlashgа dоir mаsаlаlаr'],
    answer: 1,
  },
  {
    question: 'Mаsаlа yеchimini tеkshirishi usullаri qaysi javobda toliq keltirilgan?',
    options: ['Bаjаrilgаn аmаllаrni taqqoslash, jamlash', 'Bаjаrilgаn аmаllаr nаtijаlаrini qo‘shish, ayirish usuli', 'O‘rnigа qo‘yib ko‘rish оrqаli, tеskаri mаsаlа tuzib uni еchish vа bеrilgаn mаsаlаni bоshqа usul bilаn yеchib ko‘rish', 'Аmаllаr o‘rnini аlmаshtirish va bоshqа usul bilаn yеchib ko‘rish'],
    answer: 2,
  },
  {
    question: 'Murаkkаb аrifmеtik mаsаlаlаrning qisqа shаrtini yozish usullаri qaysi javobda toliq keltirilgan?',
    options: ['Qisqа yozuv ko‘rinishidа ifоdаlаsh, rim rаqаmlаri ishtirоkidа yozish, grаfik shаklidа ,rаsmlаr оrqаli,jadval korinishida,diagrammada', 'Qisqа yozuv ko‘rinishidа, jаdvаl оrqаli, grаfik shаklidа vа diаgrаmmа ko‘rinishidа tаsvirlаsh', 'Rаsmlаr оrqаli tаsvirlаsh trаfik ko‘rinishidа tаsvirlаsh', 'Qisqа yozuv ko‘rinishidа ifоdаlаsh, rim rаqаmlаri ishtirоkidа yozish,'],
    answer: 0,
  },
  {
    question: 'Tipik аrifmеtik mаsаlа dеb qаndаy mаsаlаlаrgа аytilаdi?',
    options: ['Bа’zi muhim bеlgilаrgа egа bo‘lgаn murаkkаb аrifmеtik mаsаlаlаrgа аytilаdi', 'Mаvzu jihаtidаn bir хil bo‘lib, yеchish usullаri mavjud bo‘lmаgаn mаsаlаlаrgа aytilаdi', 'Yechish usullari bir xil bolgan masalalarga tipik arifmetik masala deyiladi', 'Tipik bo‘lmаgаn аrifmеtik mаsаlаlаr аnchа qiyin bo‘lgаn mаsаlаlаrgа аytilаdi'],
    answer: 0,
  },
  {
    question: 'Sоddа mаsаlаlаr o‘quvchilаrning mаtеmаtik munоsаbаtlаr bilаn tаnishtirishning muhim vоsitаlаridаn biri bo‘lib…',
    options: ['Yechilishi uchun bittа аmаl bаjаrilishini tаlаb qilinаdi', 'Qаtоr gеоmеtrik tushunchаlаr vа аlgеbrа tushunchаlаridan fоydаlаnilаdi', 'Аrifmеtik аmаllаrning mаzmunini оchib bеrishdа fоydаlаnilаdi.', 'Bitta va ikki аmаlli mаsalаlаr bajariladi va talab qilinadi'],
    answer: 0,
  },
  {
    question: 'Murаkkаb mаsаlаlаr:',
    options: ['Yechilishi uchun 2 tа va undаn оrtiq аmаllаrni bаjаrishni tаlаb qilаdi', 'Bittа аmаldа bаjаrilаdigаn mаsаlа', 'Bilimlаrni o‘zlаshtirishgа, mustаhkаmlаshgа хizmаt qilаdi', 'O‘z ichigа yashirin infоrmаsiyani оlаdi'],
    answer: 0,
  },
  {
    question: 'Yig‘indi vа qоldiqni tоpishgа dоir mаsаlаlаrni yеchishgа tаyyorgаrlik ishi nimаdаn ibоrаt?',
    options: ['Qo‘shiluvchilаr ayirmasini tоpishdаn', 'Yig‘indi vа qоldiqni ko‘paytirib, mа’nоsini аnglаshdаn.', 'To‘plаmlаr ustidа аmаllаr bаjаrish', 'Qo‘shiluvchilаr bilаn yig‘indi оrаsidа farqlashdаn'],
    answer: 2,
  },
  {
    question: 'Tеzlik o‘zgаrmаs bo‘lgаndа mаsоfа bilаn vаqt qаndаy bоg‘lаnishdа bo‘lаdi?',
    options: ['O‘zgаrmаs', 'To‘g‘ri prоpоrsiоnаl', 'Teng kuchli', 'Tеskаri prоpоrsiоnаl'],
    answer: 1,
  },
  {
    question: 'Qoldiqli bo‘lish qanday tekshiriladi?',
    options: ['Bo‘linma bo‘luvchiga ko‘paytirilib, qoldiq ayriladi.', 'Bo‘linma bilan qoldiq ko‘paytiriladi', 'Bo‘linma bo‘luvchiga ko‘paytirilib, qoldiq qo‘shiladi.', 'Bo‘linma va bo‘luvchi ayirmasiga qoldiq qo‘shiladi.'],
    answer: 2,
  },
  {
    question: 'Qanday paytda bo‘linma bo`linuvchiga teng bo‘ladi?',
    options: ['Agar bo‘luvchi va bo‘linma teng bo‘lsa', 'Agar bo‘linuvchi nolga teng bo‘lisa', 'Agar son 5 ga bo‘linsa', 'Agar bo`luvchi birga teng bo‘lsa'],
    answer: 3,
  },
  {
    question: '8+2=2+8=10 Misolni yechilishida qo‘shishning qaysi qonunidan foydalanilgan?',
    options: ['kommutativlik', 'o‘rin almashtirish', 'monotonlik', 'qisqaruvchanlik'],
    answer: 1,
  },
  {
    question: 'Qo‘shish va ayirish amallari aralash berilgan bo‘lsa, ularni qaysi tartibda bajarish kerak?',
    options: ['Birinchi ayirish bajariladi', 'O‘ndan chapga qarab', 'Chapdan o‘nga qarab', 'Birinchi qo‘shish bajariladi'],
    answer: 2,
  },
  {
    question: 'Taqqoslash metodi deganda siz nimani tushunasiz?',
    options: ['Noma’lumlardan ma’lum tomon izlash metodi', 'Butunlikdan bo‘laklarga tomon izlash metodi', 'Birlik fikrlashdan umumiy fikrlashlarga o‘tish', 'O‘rganilayotgan matematik ob’ektdagi narsalarning o‘xshash va farqli tomonlari aniqlovchi metod'],
    answer: 3,
  },
  {
    question: '18-3 ni tushuntirib bеring.',
    options: ['18-3 = (10+8)-3 = (10-3)+8 = 7+8 = 15', '18-3 = (10 +8)-3 = 10+(8-3) = 15', '18-3 = (15+5)-3 = 15+(5 -3) = 15', '18-3 = 18-(2+1) = (18-2)-1 = 46-1 = 15'],
    answer: 1,
  },
  {
    question: 'Paletka nima uchun xizmat qiladi?',
    options: ['Kvadratni o`lchash uchun', 'Kesmani o`lchash uchun', 'To`g`ri to`rtburchakni o`lchash uchun', 'Nostandart figuralarning yuzini o`lchash uchun'],
    answer: 3,
  },
  {
    question: 'Ko‘p xonali sonlar... bo‘yicha o‘qiladi. Nuqtalar o‘rniga qo‘yish lozim bo‘lgan so‘zni toping',
    options: ['chapdan o‘ngga', 'sinflar', 'xonalar', 'razryadlar'],
    answer: 1,
  },
  {
    question: 'Butunning bitta yoki bir nechta teng ulushlaridan tuzilgan son qanday son deyiladi?',
    options: ['Bir xil maxrajli son deyiladi', 'Bir xil suratli son deyiladi', 'Kasr son deyiladi', 'Ulush son deyiladi'],
    answer: 2,
  },
  {
    question: 'Qaysi bo‘limda matematika fanining maqsadi, mazmuni, metodoligiyasi, shakli, metodlari va vositalarining metodik tizimi pedagogik va psixologik qonunlar asosida ochib beriladi?',
    options: ['Matematika o‘qitish bo‘limida', 'Matematika o‘qitishning konkret metodikasi', 'Matematika o‘qitishning maxsus metodikasi', 'Matematika o‘qitishning umumiy metodikasi'],
    answer: 3,
  },
  {
    question: 'Matematik ekskursiyalarning maqsadi...',
    options: ['Aniq hayotiy tasavvurlar hosil qilish', 'Matematik bilimlami chuqurlashtirish', 'Matematikaga nisbatan alohida qiziqish uyg‘otish', 'Topqirlik, ziyraklik, tez hisoblashga o‘rgatish'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinfda qanday diagrammalar o‘rganiladi?',
    options: ['Hammasi to‘g‘ri', '5 xil doiraviy,ustunli ,to‘rtburchak, aylana', '4 xil doiraviy, chiziqli, ustunli, kvadrat', '2 xil ustunli ,doiraviy'],
    answer: 3,
  },
  {
    question: 'Kasrning maxraji nimani bildiradi?',
    options: ['Chiziq ostiga yozilgan son surati deyiladi', 'Chiziq ostiga yozilgan son kasrning maxraji deyilib, butun narsa nechaga teng bo‘lishini ifodalaydi.', 'Ikkalasi ham kasming maxraji hisoblanadi', 'Kasming ustiga yozilgan son kasrning maxraji deyiladi'],
    answer: 1,
  },
  {
    question: 'Yoyiq burchak bissiktrisasi uni nechta to‘g‘ri burchakka bo‘ladi?',
    options: ['4 taga', '2 taga', '3 taga', '5 taga'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflar matematika darslarining xususiyatlari.',
    options: ['Murakkabdan oddiyga borish', 'Xususiydan murakkabga borish', 'Xususiydan xususiyga borish', 'Oddiydan murakkabga borish'],
    answer: 3,
  },
  {
    question: 'Yuzi 210 cm2 bo‘lgan to‘g‘ri to‘rtburchakning bo‘yi va eni qanday bo‘lishi mumkin?',
    options: ['Bo‘yi 8 cm, eni 18 cm', 'Bo‘yi 15cm, eni 14 cm', 'Bo‘yi 20 cm, eni 20 cm', 'Bo‘yi 4 cm, eni 14 cm'],
    answer: 1,
  },
  {
    question: 'Matematik model -',
    options: ['Matematik timsollar, belgilar va hodisalar sinfning taxminiy namunasi bayoni', 'Shaxsning o‘qish va bilim saviyasi', 'O‘quv jarayonida hal qilinishi lozim bo‘ lgan vazifa', 'O‘quv materiallari yoki ta\'lim mazmunini keltirish'],
    answer: 0,
  },
  {
    question: 'Dono 480 so‘mga kitob sotib oldi. Bu pul undagi jami pulning oltidan ikki qismiga teng. Donoda nech so‘m bo‘lgan?',
    options: ['960 so‘m', '2880 so‘m', '160 so‘m', '1440 so‘m'],
    answer: 3,
  },
  {
    question: 'Kesmalarni uzunliklarini o‘lchashni o‘rgatishning dastlabki usulini ko‘rsating',
    options: ['Induksiya, deduksiya usuli', 'Qarich, chamalash usuli', 'Qadamlash orqali', 'Ustiga qo‘yish va qo‘yib borish usuli analiz, sintez usuli'],
    answer: 3,
  },
  {
    question: 'Muammoli masalani toping.',
    options: ['Olho‘rining massasi 5 kg. Anvar bu jami olho‘ri uchun 45 000 so‘m to‘ladi.Olho‘rining 1 kg necha so‘m turadi?', 'Sonning 1/5 qismi 20 ga teng.Sonni toping.', 'Qaysi sonning 35 ga bo‘linmasi 8 ga teng?', 'Abrorda opasiga nisbatan ikki barobar ko‘proq olma bor. Har ikalasida nechta olma bor?'],
    answer: 3,
  },
  {
    question: 'Kasr sonlar qanday o‘rgatiladi?',
    options: ['Miqdorlarning teng ulushlarini ko‘rsatish orqali', 'Kasrlar ustida amallar bajarish orqali', 'Natural sonlarni o‘rgatish orqali', 'O‘nli kasrlar bilan ishlash orqali'],
    answer: 0,
  },
  {
    question: 'Modellashtirish bu……..',
    options: ['individ yoki guruh faoliyatiga kuchli ta’sir ko‘rsatuvchi holat', 'matematik timsollar, belgilar va hodisalar sinfining taxminiy namunasi, bayoni', 'o‘quv jarayonida hal qilinishi lozim bo‘lgan masala, vazifa', 'o‘quv materiallari yoki ta’lim mazmunini yaxlit tizimga keltirish'],
    answer: 3,
  },
  {
    question: 'O‘qituvchi bilan birgalikda yo‘l qo‘yilgan xatoni topa olish , ularni tuzata olish qaysi kompetensiya elementi bo‘la oladi?',
    options: ['Komunikativ kompetensiya.', 'O‘zini o‘zi rivojlantirish kompetensiyasi;', 'Fanga oid kompetensiya;', 'Matematik savodxonlik kompetensiyasi'],
    answer: 1,
  },
  {
    question: 'Mashq deb nimaga aytiladi?',
    options: ['aniq jadval asosida ,aniq vaqt mobaynida o‘qituvchi rahbarligida o‘quvchilarning o‘zgarmas soni bilan tashkil etilgan o‘quv ishiga aytiladi.', 'aniq jadval asosida ,aniq vaqt mobaynida o‘qituvchi rahbarligida o‘quvchilarning o‘zgarmas soni bilan tashkil etilgan o‘quv ishiga aytiladi.', 'ba’zi predmetlarning o‘xshash belgilari bo‘yicha boshqa o‘xshash belgilari ham bor degan taxminiy xulosa chiqarish.', 'biror amalni , shu amalni o‘zlashtirish yoki mustahkamlash maqsadida rejali ravishda tashkil qilingan takroriy bajarishga aytiladi.'],
    answer: 3,
  },
  {
    question: 'Butunning qismi- bu',
    options: ['Ulush', 'Yarim', 'Kasr', 'Chorak'],
    answer: 0,
  },
  {
    question: 'Butunning to‘rtdan bir qismi – bu',
    options: ['Ulush', 'Nimchorak', 'Kasr', 'Chorak'],
    answer: 3,
  },
  {
    question: 'Matnli masalani algebraik usulda yechish bu:',
    options: ['Masalaga teskari masala tuzish va uni yechish', 'Masala mazmuniga ko‘ra mos ifoda tuzish yoki tenglama tuzishdir', 'Grafik usulda yechish va tekshirish', 'Masalani qisqa yozuvini yozish'],
    answer: 1,
  },
  {
    question: 'Masala yechishning qanday usullari mavjud?',
    options: ['Masalaning faqat shartini o‘zgartirib tuziladi', 'Masalaning faqat savolini o‘zgartirib tuziladi', 'arifmetik, algebrik, grafik', 'Masalani grafik usulda yechish va tekshirish'],
    answer: 2,
  },
  {
    question: 'Qanday ifodalar sonli ifodalar deyiladi?',
    options: ['barcha raqamlar', 'sonlar, amal ishoralari va qavslardan tashkil topgan yozuvlar', 'arifmetik amallar qatnashgan sonlar', 'sonlardan tashkil topgan yozuvlar'],
    answer: 1,
  },
  {
    question: 'Murakkab masalalar deganda nimani tushunasiz?',
    options: ['Yechilishi uchun bitta amal talab qilinadigan masala', 'Tenglama tuzib yechiladigan masala', 'Yechilishi uchun bir necha o‘zaro bog‘liq amallarni bajarishni talab qiladigan masala', 'Teskari masala tuzib, masala yechish'],
    answer: 2,
  },
  {
    question: 'Sonlarni og‘zaki qo‘shish va ayirishda hisoblash qaysi xonadan boshlanadi?',
    options: ['Chapdan o‘ngga', 'Birlar xonasidan', 'Yuqori xonadan', 'O‘ngdan chapga'],
    answer: 2,
  },
  {
    question: 'Aylananing radiusi 8 cm bo‘lsa,diametri qancha?',
    options: ['22', '10', '12', '16'],
    answer: 3,
  },
  {
    question: '2 yashikda 18 kg olxo‘ri bor. Ikkinchi yashikda birinchi yashikka qaraganda 2 marta ortiq olxo‘ri bor. Har bir yashikda necha kg olxo‘ri bor?',
    options: ['6 va 12', '4va 7', '5 va 6', '3 va 8'],
    answer: 0,
  },
  {
    question: 'Masalaning sharti qanday ko‘rinishlarda bo‘lishi mumkin?',
    options: ['Qisqa yozuv, chizma yoki sxema ko‘rinishida', 'Qisqa yozuv ko‘rinishida', 'Qisqa yozuv, chizma yoki sxema va jadval ko‘rinishida', 'Qisqa yozuv va jadval ko‘rinishida'],
    answer: 2,
  },
  {
    question: 'Bo‘lish amalining ma\'nosi qanday ochiladi?',
    options: ['Bir xil qo‘shiluvchilarni yig‘indisini topish orqali', 'Mazmuniga ko‘ra teng qismlarga bo‘lishga oid masalalar yechish orqali', 'Ko‘paytirish amali qatnashgan misol orqali', 'Bo‘linmani topish orqali'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflar o‘quvchilarning geometrik figuralar haqidagi dastlabki tasavvurlarni shakllantirish metodikasi birinchi bosqichda qanday vazifani o‘z ichiga oladi?',
    options: ['Bolalarda geometrik figuralar haqidagi umumiy tasavvurlarni aniqlash', 'Amaliy mashg‘ulotlar o‘tkazish', 'Figuralar yasashga oid maxsus tanlangan mashqlarni bajartirish', 'Geometrik tasavvurlarni shakllantirish'],
    answer: 0,
  },
  {
    question: 'Yoyiq burchakning uchidan o‘tkazilgan (bisektrissadan tashqari) ikkinchi nur yoyiq burchakni qanday burchaklarga bo‘ladi?',
    options: ['To‘g‘ri burchaklarga', 'To‘g‘ri chiziq', 'O‘tkir, o‘tmas burchak', 'Yoyiq burchaklarga'],
    answer: 2,
  },
  {
    question: 'Qanday burchaklar qo‘shni burchaklar deyiladi?',
    options: ['O‘tkir burchaklar', 'Bitta tomoni umumiy bo‘lgan burchaklarni', 'Hamma tomoni umumiy bo‘lgan burchaklar', 'ikkita tomoni umumiy burchaklar'],
    answer: 1,
  },
  {
    question: 'Kesmaning oxiri nima bilan belgilanadi?',
    options: ['Shtrix yoki nuqta bilan.', 'Shtrix bilan', 'Belgilanmaydi', 'Nuqta bilan'],
    answer: 0,
  },
  {
    question: 'Bitta nuqta orqali qancha to‘g‘ri chiziq va egri chiziq o‘tkazish mumkin?',
    options: ['Ikkita', 'Istalgancha', '4-5 ta', 'Bitta'],
    answer: 1,
  },
  {
    question: 'Ikki nuqtadan qancha to‘g‘ri chiziq o‘tkazish mumkin?',
    options: ['3-4 ta', '2 ta', 'Istalgancha', 'Bitta'],
    answer: 3,
  },
  {
    question: 'Qanday burchaklar o‘tkir burchaklar deyiladi?',
    options: ['ikkita tomoni umumiy burchaklar', 'hamma tomoni umumiy bo‘lgan burchaklar', 'O‘tkir burchaklar', '900 dan kichik bo‘lgan burchaklarni'],
    answer: 3,
  },
  {
    question: 'Matematik to‘garakning asosiy vazifasi qanday?',
    options: ['Matematikaga alohida qiziqish ko‘rsatgan o‘quvchilar bilan bajariladigan chuqurlashtirilgan mashg‘ulot.', 'Matematik ekskursiyalar qilish.', 'Devoriy gazetalar chiqarish', 'Matematikaga qiziqmaydigan o‘quvchilar bilan ishlash'],
    answer: 0,
  },
  {
    question: 'Ijtimoiy faol fuqarolik kompetentsiyasi ko‘rsatilgan qatorni belgilangan?',
    options: ['atrofdagilar bilan o‘zaro muloqot chog‘ida odob-ahloq qoidalariga rioya qila olish va guruhda ishlay olish', 'masala yechish orqali kundalik vaziyatlarga nisbatan o‘zining ijobiy estetik-emotsional munosabatini shakllantira olish.', 'aniq hisob-kitoblarga asoslangan holda shaxsiy rejalarni tuza olish', 'sodda kundalik hodisalarni matematik tilda ifodalash usullaridan foydalana olish.'],
    answer: 0,
  },
  {
    question: 'Hozirgi zamon matematikasi natural son tushunchasini asoslashda nimaga tayanadi?',
    options: ['Algebraik materiallarga', 'Barcha sonlar toplamiga', 'Butun sonlar toplamiga', 'To‘plamlar nazariyasiga'],
    answer: 3,
  },
  {
    question: 'Nuqtalar o‘rnidagi so‘zni toping: Raqam –………… shartli belgisidir.',
    options: ['Miqdorning', 'To‘plamning', 'Natural sonlarning', 'Sonning'],
    answer: 3,
  },
  {
    question: 'Bu yerda nechta raqam ishlatilgan? 1,2,3,4,5,6,7,8,9,10,11,1',
    options: ['10 ta', '15 ta', '9 ta', '12 ta'],
    answer: 0,
  },
  {
    question: 'Berilgan sonlarni va eng sodda kasrlarni o‘qiydi, yozadi, taqqoslay oladi, tartibga solib, turli ko‘rinishlarda tasvirlay oladi” bu A1 darajasi qaysi kompetensiyani o‘z ichiga oladi?',
    options: ['Komunikativ kompetensiya.', 'matematika mazmuniga oid umumiy kompetensi', 'Matematik savodxonlik kompetensiyasi', 'O‘zini o‘zi rivojlantirish kompetensiyasi;'],
    answer: 1,
  },
  {
    question: '… matematikadan tizimli sinfdan tashqari ishning eng ko‘p tarqalgan shakli.',
    options: ['matematik kecha', 'matematik to‘garak', 'ekskursiya', 'Viktororina'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflarda raqamlash metodikasi nimani nazarda tutadi?',
    options: ['natural sonlar va nol haqidagi ma’lumotlarni o‘nlik, yuzlik, minglik, ko‘p xonali sonlar konsentrlari bo‘yicha kiritishni', 'Sonlar ustida amallar bajarish ketma-ket;igi', 'Matematik masalalarni yechis, 1 dan 10 gacha sonlar ketma-ketligini to‘la o‘zlashtirish', 'Sonlarni o‘qishni va yozishni'],
    answer: 0,
  },
  {
    question: 'Xalq ogʻzaki ijodida ertak janrining bolalar tomonidan yaxshi qabul qilinib, qiziqib oʻqilishining sabablari qaysi javobda toʻgʻri koʻrsatilgan?',
    options: ['Hamma uchun tushunarli kichik janrlardan foydalanishi tufayli.', 'Hajmining qisqaligi hamda tilining oʻtkirligi, ma’nodorligi.', 'Tilining taʼsirchanligi, oʻtkirligi, ma’nodorligi, xalq tiliga yaqinligi.', 'Koʻplab tilga tarjima qilinganligi, taʼsirchanligi, ma’nodorligi.'],
    answer: 2,
  },
  {
    question: '“... ning oʻtkir, maroqli sujeti, voqea rivojidagi favqulodda ajoyib vaziyat bolalarni maftun qiladi, undagi mard, kuchli, topqir, dovyurak, chaqqon qahramonlar, ...ning gʻoyaviy yoʻnalishi, unda ezgulik kuchining - yaxshilikning doimo gʻalaba qilishi bolalarni oʻziga tortadi”. Nuqtalar oʻrniga mos soʻzni qoʻying',
    options: ['Masal', 'Ertak', 'Kichik janrlar', 'Doston'],
    answer: 1,
  },
  {
    question: '“... qatnashuvchilar koʻpincha rahmdil, sahiy, adolatli hamda ularning aksi yovuz, baxil, ochkoʻz kishilar timsoli boʻlgan”. Kerakli janrni belgilang.',
    options: ['Doston', 'Masal', 'Ertak', 'Kichik janrlar'],
    answer: 2,
  },
  {
    question: 'Ertakning pedagogik qiymati nimalardan iborat, javob to‘liq berilgan qatorni belgilang.',
    options: ['Oʻquvchilar unda toʻgʻrilik, halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni ezgulik roʻyobga chiqqanidan va yomonlik, yovuzlik mahkumlikka uchraganidan quvonadilar.', 'Oʻquvchilar unda halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni yaxshilik, ezgulik roʻyobga chiqqanidan va yomonlik, yovuzlik mahkumlikka uchraganidan quvonadilar.', 'Oʻquvchilar unda toʻgʻrilik, halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni yaxshilik, ezgulik roʻyobga chiqqanidan va yomonlik, yovuzlik mahkumlikka uchraganidan quvonadilar.', 'Oʻquvchilar unda toʻgʻrilik, halollik gʻalaba qilganidan, kambagʻal kishilar qiyinchilikdan qurilganidan, ya’ni yaxshilik, ezgulik roʻyobga chiqqanidan va yomonlik, mahkumlikka uchraganidan quvonadilar'],
    answer: 2,
  },
  {
    question: 'Ertak matni ustida ishlashda qanday ish turlaridan foydalaniladi?',
    options: ['Tanlab oʻqitish, savollarga javob berish, reja tuzish, qayta hikoyalash', 'Savollar tuzib javob berish, tanlab o‘qitish, qayta hikoyalash', 'Reja tuzish, qayta hikoyalash va uni davom ettirish', 'Ertak aytish, qahramonlarni grafik tasvirlash, reja tuzish'],
    answer: 0,
  },
  {
    question: 'Bu janrda hayvonlarning odatlari tahlil qilinadi, ammo ularni kishilar harakteriga taqqoslash tavsiya etilmaydi. Fikr qaysi janr haqida?',
    options: ['Masal', 'Hikoya', 'Ertak', 'Doston'],
    answer: 2,
  },
  {
    question: 'Kichik yoshdagi oʻquvchilar bu janrdagi hayvonlarning gapirmasligi, tulki va turna bir - birinikiga mexmonga bormasligini yaxshi biladilar, ammo uning dunyosini hayotiy hikoya kabi qabul qiladilar. Ushbu jumlalar qaysi janr uchun koʻproq mos tushadi?',
    options: ['Hikoya', 'Ertak', 'Doston', 'Masal'],
    answer: 1,
  },
  {
    question: 'Ertak ustida ishlashda bolalarda ertakni oʻqishdan tashqari yana qanday ko‘nikmalarga o‘rgatish zarur?',
    options: ['Aytib berishga o‘rgatish', 'Qahramonlarni almashtirishga o‘rgatish', 'Xulosa qilishga o‘rgatish', 'Ertakni davom ettirishga o‘rgatish'],
    answer: 0,
  },
  {
    question: 'Ertaklarda keltirilgan qaysi kichik janr ustida ishlash orqali ularda ilgari surilgan gʻoyalarni bolalar ongida yetkazish yod oldirish yoʻli bilan bogʻlanishli nutqini oʻstirish, nutqning taʼsirchanligini oshirish lozim.',
    options: ['Topishmoqlar', 'Maqollar', 'Matallar', 'Tez aytishlar'],
    answer: 1,
  },
  {
    question: 'Ertak matni bilan ishlashda unda qoʻllangan badiiy vositalar toʻliq berilgan qatorni aniqlang.',
    options: ['Jonlantirish, metafora, mubolagʻa', 'Jonlantirish, metafora', 'Ertaklarda faqatgina jonlantirishdan foydalaniladi', 'Jonlantirish, metafora, kinoya'],
    answer: 0,
  },
  {
    question: 'Ertakni oʻrganish darslarining qurilishi necha bosqichda olib boriladi?',
    options: ['3', '8', '5', '9'],
    answer: 3,
  },
  {
    question: 'Ertakni oʻrganish darslarining qurilish bosqichi yakunida qanday topshiriq beriladi?',
    options: ['Uyda ertakni oʻqib yoki aytib berishga tayyorlanish', 'Ertakni rejalar asosida qayta hikoyalash', 'Ertakni ro‘llarga bo‘lib aytish', 'Ertakka mos matn tuzish'],
    answer: 0,
  },
  {
    question: 'Uyda ertakni oʻqib yoki aytib berishga tayyorlanish ertakni oʻrganish darslarining qurilishining nechanchi bosqichi hisoblanadi?',
    options: ['3', '8', '9', '5'],
    answer: 2,
  },
  {
    question: 'Ertakni oʻrganish darslarining qurilishining dastlabki bosqichida qanday ish olib borish lozim.',
    options: ['Ertakni davom ettirish', 'Uyga vazifa berish', 'Qayta hikoyalash', 'Ertak bilan tanishtirish'],
    answer: 3,
  },
  {
    question: 'Ertak bilan tanishtirish bosqichi oʻz ichida nechta qismga boʻlinadi?',
    options: ['2', '5', '3', '4'],
    answer: 0,
  },
  {
    question: 'Ertakni aytib berishga tayyorlanish bosqichda qaysi oʻqish turidan foydalaniladi?',
    options: ['Shivirlab o‘qish', 'Ichda oʻqish', 'Istalgan turida o‘qish mumkin', 'Ovoz chiqarib o‘qish'],
    answer: 1,
  },
  {
    question: 'Umumlashtiruvchi suhbatda asosan nimalarga eʼtibor qaratish zarur.',
    options: ['Ertakni rejalashtirish', 'Ertakni umumlashtirish', 'Ertakni qahramonlarini qayta nomlash', 'Ertak gʻoyasini ochish'],
    answer: 3,
  },
  {
    question: 'Ertakni oʻrganish darslarining qurilishi bosqichidagi lugʻat ishi qaysi tartibda amalga oshiriladi?',
    options: ['Soʻzlar maʼnosini tushuntirish', 'Badiiy obrazlarni tahlil qilish', 'Soʻzlar maʼnosini almashtirish', 'Soʻzlar maʼnosini yod olish'],
    answer: 0,
  },
  {
    question: '“...da koʻpincha kishi hayotida boʻlgan bir epizodni tasvir etadi. Uning mazmuni ertakdagidan ortiqroq hayotiydir”. Nuqtalar oʻrniga mos soʻzni qoʻying.',
    options: ['Ertak', 'Doston', 'Hikoya', 'Roman'],
    answer: 2,
  },
  {
    question: 'Ohang jihatidan maʼlum bir tartibga solingan, his tuygʻu ifodasi sifatida vujudga kelgan hayajonli ritmik nutq nima?',
    options: ['She’r', 'Ertak', 'Hikoya', 'Masal'],
    answer: 0,
  },
  {
    question: 'Boshlangʻich sinflarda she’r tarzida yozilgan asarlar?',
    options: ['Ertak, roman', 'Hikoya, ertak', 'Sheʼriy asarlar, bayon', 'Hikoya, roman'],
    answer: 1,
  },
  {
    question: 'Sheʼrni oʻqish darslarida asosiy ish turi qanday?',
    options: ['Ifodali oʻqish', 'Mazmunli oʻqish', 'Ongli oʻqish', 'Tez o‘qish'],
    answer: 0,
  },
  {
    question: 'Sheʼriy hikoyani tahlil qilishda asosan qanday ish turlaridan foydalanish mumkin?',
    options: ['Hikoyani rejalashtirish', 'Hikoyani so‘zlab berish', 'Hikoya tahlili', 'Hikoyani umumlashtirish'],
    answer: 2,
  },
  {
    question: 'Turmush tajribalari zaminida tugʻilgan va sheʼriy shakldagi hikmatli soʻz?',
    options: ['Hikmatli so‘zlar', 'Maqol', 'Matal', 'She’r'],
    answer: 1,
  },
  {
    question: 'Xalq ogʻzaki ijodining eng qadimiy shakllaridan biri?',
    options: ['Maqol', 'She’r', 'Masal', 'Hikoya'],
    answer: 0,
  },
  {
    question: 'Maqol oʻrgatishning 1-bosqichi nechanchi sinfda amalga oshiriladi?',
    options: ['2-3-sinda', '3-4-sinda', '1-2-sinda', '1-4-sinda'],
    answer: 2,
  },
  {
    question: '3-4-sinflarda xalq ogʻzaki ijodi boʻlimi tarkibida qaysi mavzu alohida oʻrganiladi?',
    options: ['”Maqollar” mavzusi', '“Ertaklar” mavzusi', '“Topishmoq” mavzusi', '“Hikmatli soʻzlar” mavzusi'],
    answer: 0,
  },
  {
    question: 'O‘qishning uch turidan qaysi biri o‘qish jarayonida keng qo‘llaniladi?',
    options: ['Shivirlab o‘qish', 'Tez o‘qish', 'Ichda o‘qish', 'Ovoz chiqarib o‘qish'],
    answer: 3,
  },
  {
    question: 'Psixologik izlanishlar qaysi o‘qish turining o‘qilayotgan matnni tushunishga keng yordam berishini ko‘rsatadi?',
    options: ['Shivirlab o‘qish', 'Ichda o‘qish', 'Ovoz chiqarib o‘qish', 'Tez o‘qish'],
    answer: 2,
  },
  {
    question: 'Ovoz chiqarib o‘qishning afzalliklarini ko‘rsating?',
    options: ['O‘quvchilarning lug‘ati boyiydi va nutqi o‘sadi', 'O‘quvchilarda mustaqil ishlash ko‘nikmalari shakllanadi', 'O‘quvchilarda mexanik o‘qishga moyillik shakllanadi', 'O‘qituvchi har bir o‘quvchining ichda o‘qish darajasini aniqlaydi'],
    answer: 0,
  },
  {
    question: '1-2-sinflarda qaysi turdagi o‘qish usullari keng qo‘llaniladi?',
    options: ['Faqat ovozli o‘qish', 'Ovozli va shivirlab oqish', 'Faqat ichda o‘qish', 'Ichda va ovozli oqish'],
    answer: 1,
  },
  {
    question: '3-4-sinflarda o‘qish darslarida qaysi usul samaraliroq hisoblanadi?',
    options: ['Ongli o‘qish', 'Ichda o‘qish', 'Shivirlab o‘qish', 'Ovoz chiqarib o‘qish'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflarda badiiy asarni tahlil qilishda qanday mashqlar kamaytiriladi?',
    options: ['Ijodiy fikr bildirish mashqlari', 'To‘g‘ri, tez, ongli o‘qish mashqlari', 'Asar qismlari ustida ishlash mashqlari', 'Takroriy bayon qilish mashqlari'],
    answer: 3,
  },
  {
    question: 'O‘qish darslari o‘quvchilarda qaysi ko‘nikmalarni rivojlantirishga qaratilgan?',
    options: ['Mustaqil o‘qish va asarni tahlil qilish malakasini o‘stirish', 'Yoddan o‘qish va asarni tahlil qilish malakasini o‘stirish', 'Ichda o‘qish va asarni tahlil qilish malakasini o‘stirish', 'Masalni o‘qish va asarni tahlil qilish malakasini o‘stirish'],
    answer: 0,
  },
  {
    question: 'O‘quvchilarni matn bilan tanishtirish qaysi bosqichdan boshlanadi?',
    options: ['Qayta o‘qish bosqichi', 'Yod olish bosqichi', 'Tayyorgarlik bosqichi', 'Tahlil bosqichi'],
    answer: 2,
  },
  {
    question: 'STO’ darslari boshlang’ich sinflarda haftada nechi marta o’tkaziladi?',
    options: ['1-2sinflarda haftada 3 marta, 3-4sinflarda 3 haftada 1marta', '1-2-sinflarda haftada 1 marta, 3-4 sinflarda 2 haftada 1marta', '1-2sinflarda 2 haftada 1 marta, 3-4 sinflarda 2 haftada 1marta', '1-2sinflarda haftada 4 marta, 3-4sinflarda 1haftada 1marta'],
    answer: 1,
  },
  {
    question: 'STO’ darslarining muhim vazifalasini belgilang?',
    options: ['Hikoyaviy o‘qish malakalarini tarbiyalash', 'Adabiyotlar bilan tanishtirish', 'Maqol o‘qish malakalarini tarbiyalash', 'Mustaqil o‘qish malakalarini tarbiyalash'],
    answer: 3,
  },
  {
    question: 'Mustaqil o’qish malakasini shakllantirish necha qismga bo’linadi?',
    options: ['4', '5', '2', '3'],
    answer: 3,
  },
  {
    question: 'STO‘ga rahbarlik qilishning yordamchi shakllari to‘liq berilgan qatorni belgilang?',
    options: ['Kitobni targ‘ib qilish, yordam va kundalik tekshiruv, ommaviy ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish', 'Kitobni targ‘ib qilish, yordam va tekshiruv, ommaviy ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish', 'Yordam va kundalik tekshiruv, ommaviy ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish', 'Kitobni targ‘ib qilish, yordam va kundalik tekshiruv, individual ishlar, kutubxonaga yozilish, o‘qilgan asarlarni hisobga olish'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinflarda dostonning nechta turi o‘rganiladi?',
    options: ['1', '2', '4', '3'],
    answer: 1,
  },
  {
    question: 'Xotirani mustahkamlash, nutqni o‘stirish va o‘qish sur’atini oshirishga yordam beruvchi janrni belgilang?',
    options: ['Tez aytish', 'Matal', 'Topishmoq', 'Maqol'],
    answer: 0,
  },
  {
    question: 'Ichda o‘qish nechanchi sinfdan boshlanadi?',
    options: ['3-sinf', '2-sinf', '1-sinf', '4-sinf'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinflarda badiiy asar ustida ishlash bosqichlari to‘liq berilgan qatorni belgilang?',
    options: ['Birinchi sintez, sintez, analiz', 'Analiz, sintez, ikkinchi sintez', 'Sintez, analiz, tahlil - sintez', 'Birinchi sintez, analiz, ikkinchi sintez'],
    answer: 3,
  },
  {
    question: 'Boshlang‘ich sinflarda badiiy asar ustida ishlashning qaysi bosqichida shaxslarning umumiy xususiyatlarini umumlashtirish ishlari amalga oshiriladi?',
    options: ['Birinchi sintez', 'Analiz', 'Sintez', 'Ikkinchi sintez'],
    answer: 3,
  },
  {
    question: 'Boshlang‘ich sinflrada badiiy asar ustida ishlashning qaysi bosqichida tasviriy vositalar bilan tanishtirish ishlari amalga oshiriladi?',
    options: ['Birinchi sintez', 'Analiz', 'Sintez', 'Ikkinchi sintez'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinflarda asar bilan tanishtirishning asosiy vazifasi nimadan iborat?',
    options: ['Asarni yod olish', 'Asarni xulosalash', 'Asarga reja tuzish', 'Asar mazmuni bilan tanishtirish'],
    answer: 3,
  },
  {
    question: 'O‘quvchilarning ertakni qayta aytib berishga tayyorlanishida o‘qishning qaysi turidan foydalaniladi?',
    options: ['Shivirlab o‘qish', 'Ichda o‘qish', 'Ovoz chiqarib o‘qish', 'Tez o‘qish'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflarda bu janrdagi asarlarni o‘qitishdan asosiy maqsad bolalarga tabiat, kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat. Janrni belgilang.',
    options: ['Hikoya', 'Ilmiy – ommabop asarlar', 'Ertak', 'Doston'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflarda ilmiy – ommabop janrdagi asarlarni o‘qitishning asosiy maqsadi nima?',
    options: ['bolalarga tabiat, kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va ularni ongli o‘qish ko‘nikmalarini rivojlantirishdan iborat.', 'bolalarga tabiat, kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat.', 'bolalarga tabiat, kishilar ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat.', 'bolalarga kishilar mehnati va ijtimoiy hayot haqida muayyan bilim berish, bolalarni kitob bilan mustaqil ishlashga va undan aniq bilim olishga o‘rgatishdan iborat.'],
    answer: 1,
  },
  {
    question: '“Boshlang‘ich sinflarning o‘qish darslarida o‘quvchilar nutqining o‘sish darajasi… “ Fikrni to‘ldiring.',
    options: ['Asarni to‘liq o‘qish', 'To‘g‘ri uyushtirilgan qayta hikoyalash', 'Qisqartirib hikoyalash', 'mazmun yuzasidan savol tuzish'],
    answer: 1,
  },
  {
    question: 'Leksik-semantik birlik bu -.......',
    options: ['Matn', 'So‘z brikmasi', 'So‘z', 'Gap'],
    answer: 1,
  },
  {
    question: 'So‘z birikmasi gapdan qanday farqlanadi?',
    options: ['So‘z birikmasida faqat bir xil turdagi so‘zlar bo‘ladi, gapda esa turli turdagi so‘zlar ishtirok etadi.', 'So‘z birikmasi har doim birgina so‘zni tashkil etadi, gap esa ikki yoki undan ortiq so‘zdan iborat bo‘ladi.', 'So‘z birikmasida o‘zaro bog‘liq ikki yoki undan ortiq so‘z bo‘ladi, gap esa tugallangan fikrni ifodalaydi.', 'So‘z birikmasi mustaqil fikr bildiradi, gap esa fikrni ifodalay olmaydi.'],
    answer: 2,
  },
  {
    question: 'Gap ustida ishlashning asosiy vazifasi nima?',
    options: ['O‘quvchilarni fonetik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.', 'O‘quvchilarni morfologik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.', 'O‘quvchilarni leksik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.', 'O‘quvchilarni sintaktik jihatdan to‘g‘ri va aniq gap tuzib, tugallangan fikr bildirishga o‘rgatish.'],
    answer: 3,
  },
  {
    question: 'Boshlang‘ich sinflarda so‘z birikmasi ustida ishlash jarayonida necha turdagi mashqlardan foydalaniladi?',
    options: ['2 turdagi', '4 turdagi', '5 turdagi', '3 turdagi'],
    answer: 2,
  },
  {
    question: 'Analiz yoki sintezning ustunligiga nisbatan gap ustida ishlash mashqlari nechchiga bo‘linadi va qaysilar?',
    options: ['3 analitik, sintetik va grammatik', '2 analitik va sintetik', '1 grammatik', '4 analitik, sintetik, grammatik va fonetik'],
    answer: 1,
  },
  {
    question: 'O‘quvchilarning mustaqilligi va bilish jarayonining faollik darajasiga ko‘ra gap ustida ishlash mashqlari nechchiga bo‘linadi?',
    options: ['5', '4', '2', '3'],
    answer: 3,
  },
  {
    question: 'Konstruktiv mashqlarga qanday mashqlar kiradi?',
    options: ['Gap tuzish va uni qayta tuzishga qaratilgan mashqlar', 'Savollarga oddiy javob berish mashqlari', 'Yodlash va qayta so‘zlash mashqlari', 'Gapni sintaktik tahlil qilish mashqlari'],
    answer: 0,
  },
  {
    question: 'O‘quvchilar o‘zlari erkin ravishda gap tuzishlari qaysi mashq turiga kiradi?',
    options: ['Ijodiy mashqlar', 'Analitik mashqlar', 'Konstruktiv mashqlar', 'Namuna asosidagi mashqlar'],
    answer: 0,
  },
  {
    question: 'Bog‘lanishli nutq tarifi to‘g‘ri berilgan qatorni toping.',
    options: ['Stilistik va grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq', 'Grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq', 'Logik va grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq.', 'Fonetik va grammatik qoidalar asosida tuzilgan, mustaqil, tugallangan va o‘zaro bog‘langan ma’noli qismlarga bo‘linadigan nutq'],
    answer: 2,
  },
  {
    question: 'Bog‘lanishli matnning anchagina qiyin shakli bu -..........',
    options: ['Muhokama', 'Bayon qilish', 'Hikoya', 'Tasvirlash'],
    answer: 0,
  },
  {
    question: 'Namunaviy nutq necha xil usulda hikoya qilinadi ?',
    options: ['5 xil', '3 xil', '2 xil', '4 xil'],
    answer: 1,
  },
  {
    question: 'Og‘zaki va yozma insho ustida ishlashning nechinchi bosqichida material yeg‘ish ishlari amalga oshiriladi?',
    options: ['1-2-bosqichida', '1-bosqichida', '2-bosqichida', '3-bosqichida'],
    answer: 1,
  },
  {
    question: 'Nechanchi sinfdan boshlab maxsus tanlangan kichik matn asosida bayon yozishga oʻrgatiladi?',
    options: ['4-sinf', '3-sinf', '1-sinf', '2-sinf'],
    answer: 3,
  },
  {
    question: 'Tanlab qayta hikoyalashning nechta turi mavjud?',
    options: ['5 ta', '3 ta', '4 ta', '2 ta'],
    answer: 1,
  },
  {
    question: 'Boshlangʻich sinflarda ijodiy qayta hikoyalashning nechta turidan foydalaniladi?',
    options: ['6 ta', '5 ta', '4 ta', '3 ta'],
    answer: 2,
  },
  {
    question: ',,Insho” so‘zi qaysi tildan olingan?',
    options: ['Yunoncha', 'Arabcha', 'Grekcha', 'Forscha'],
    answer: 1,
  },
  {
    question: 'Rasm asosida inshoning nechta asosiy turi bor?',
    options: ['2', '1', '4', '3'],
    answer: 3,
  },
  {
    question: 'Og‘zaki va yozma insho ustida ishlashning nechinchi bosqichida reja tuzish ishlari amalga oshiriladi?',
    options: ['2-bosqichida', '1-bosqichida', '1-2-bosqichida', '3-bosqichida'],
    answer: 0,
  },
  {
    question: 'Og‘zaki va yozma insho ustida ishlash necha bosqichda bo‘ladi?',
    options: ['4-bosqichida', '3-bosqichida', '5-bosqichida', '2-bosqichida'],
    answer: 1,
  },
  {
    question: 'Og‘zaki va yozma insho ustida ishlashning nechinchi bosqichida xatolarni to‘g‘rilash ishlari amalga oshiriladi?',
    options: ['3-bosqichida', '2-bosqichida', '1-bosqichida', '1-2-bosqichida'],
    answer: 0,
  },
  {
    question: 'Sintaktik - uslubiy xatolarga qanday xatolar kiradi?',
    options: ['So‘zlarni gapda to‘g‘ri qo‘llash', 'Nutqda va talaffuzda xato qilish', 'So‘z shakli, so‘z yasovchi qoʻshimchalar', 'So‘z birikmasi va gap tuzish'],
    answer: 3,
  },
  {
    question: 'Insho yoki bayonni tahlil qilish darajasida xatolar ustida ishlash uchun necha daqiqa vaqt ajratiladi?',
    options: ['darsning ikkinchi qismi 20 -25 daqiqa', 'darsning ikkinchi qismi 40 -45 daqiqa', 'darsning ikkinchi qismi 25 -30 daqiqa', 'darsning ikkinchi qismi 5 -15 daqiqa'],
    answer: 0,
  },
  {
    question: 'O‘quvchilarni og‘zaki va yozma nutqini o‘stirishdagi muvaffaqiyat qaysi omillarga bog‘liq?',
    options: ['So‘zga e’tiborli bo‘lish, mutolaa qilish, ifodali nutq; nutqiy tajriba; o‘qituvchining til nazariyasi va grammatikaga, leksikologiya va stilistika elementlariga asoslanish ko‘nikmasi', 'So‘zga e’tiborli bo‘lish, ko‘p mutolaa qilish, ifodali nutq; nutqiy savodxonlik; o‘qituvchining til nazariyasi va grammatikaga, leksikologiya va stilistika elementlariga asoslanish ko‘nikmasi', 'So‘zga e’tiborli bo‘lish, ko‘p mutolaa qilish, ifodali nutq; nutqiy tajriba; o‘qituvchining til nazariyasi va grammatikaga, fonetika va stilistika elementlariga asoslanish ko‘nikmasi', 'So‘zga e’tiborli bo‘lish, ko‘p mutolaa qilish, ifodali nutq; nutqiy tajriba; o‘qituvchining til nazariyasi va grammatikaga, leksikologiya va stilistika elementlariga asoslanish ko‘nikmasi'],
    answer: 3,
  },
  {
    question: 'Mustaqillik darajasiga tayyorgarlik ko\'rish metodiga ko\'ra insho necha turga bo‘linadi?',
    options: ['4', '3', '5', '2'],
    answer: 3,
  },
  {
    question: '“Tushunchaning muhim belgilarini ajratish maqsadida til materiallarini tahlil qilish, leksik ma’nodan kelib chiqib mavhumlashtirish”. Bu tushuncha ustida ishlashning nechinchi bosqichi hisoblanadi?',
    options: ['3-bosqichi', '2-bosqichi', '1-bosqichi', '4-bosqichi'],
    answer: 2,
  },
  {
    question: 'Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirishning nechanchi bosqichida “yangi til materiali asosida o‘rganilayotgan tushunchani aniqlashtirish, mashlar ishlash, tushunchani ilgari o‘zlashtirilgan tushunchalar bilan bog‘liqligini aniqlash” borasida soʻz boradi?',
    options: ['3-bosqichi', '1-bosqichi', '4-bosqichi', '2-bosqichi'],
    answer: 2,
  },
  {
    question: 'Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirishning nechanchi bosqichida “tushunchaning belgilarini umumlashtirish, ular orasidagi bog‘lanishni aniqlash, atamani berish” borasida soʻz boradi?',
    options: ['2', '3', '1', '4'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirish jarayoni shartli ravishda necha bosqichga bo‘linadi?',
    options: ['3', '4', '1', '2'],
    answer: 0,
  },
  {
    question: 'Oʻquvchilar gapdagi soʻz birikmasini topadilar va soʻz birikmasi tarkibidagi soʻzlar oʻzaro soʻz oʻzgartiruvchi qoʻshimchalar (kelishik, shax-son qoʻshimchalari) yoki ohang yordamida bogʻlanganini tushunadilar, ya\'ni bogʻlanish grammatik vositalar bilan ifodalanishi koʻrsatadilar. Bu ishlar nechinchi sinfda amalga oshiriladi?',
    options: ['2-sinfda', '1-sinfda', '4-sinfda', '3-sinfda'],
    answer: 2,
  },
  {
    question: 'Boshlang‘ich sinfda tilga oid tushunchalarni shakllantirishning nechanchi bosqichida “tushuncha ta\'rifini ifodalashni tushunish, belgilar mohiyati va ular orasidagi bogʻlanishni aniqlash” borasida soʻz boradi?',
    options: ['4', '3', '2', '1'],
    answer: 1,
  },
  {
    question: 'Bosh kelishikdagi ot gapda qanday vazifani bajaradi?',
    options: ['Ega', 'Hech qanday vazifani bajarmaydi', 'Kesim', 'Ikkinchi darajali bo‘lak'],
    answer: 0,
  },
  {
    question: 'Morfologik tahlil nechinchi sinfdan boshlanadi?',
    options: ['4-sinf 2-choragidan', '2-sinfdan', '4-sinfdan', '3-sinfdan'],
    answer: 3,
  },
  {
    question: 'Besh jildlik ,,Oʻzbek tilining izohli lugʻati”da nechta soʻz va soʻz birikmasi berilgan?',
    options: ['60 000 dan ortiq', '80 000 dan ortiq', '50 000 ta', '75 000 ta'],
    answer: 1,
  },
  {
    question: 'Oʻzbek tilining izohli lugʻatida qaysi soʻzning 40 DAN ortiq asosiy va frazeologizm bilan bogʻlangan maʼnoda ishlatilishi berilgan?',
    options: ['Ko‘k', 'Quloq', 'Bosh', 'Ko‘z'],
    answer: 2,
  },
  {
    question: 'Maktablarda lugʻat ustida ishlash metodikasi nechta asosiy yoʻnalishni koʻzda tutadi?',
    options: ['5', '4', '3', '6'],
    answer: 1,
  },
  {
    question: 'Soʻzni kontekst asosida tushuntirish bu-....',
    options: ['Oʻquvchilarni izohdan mustaqil foydalanib , soʻz maʼnosini mustaqil tushunib olishga oʻrgatish', 'Izohli lug‘at bilan ishlash', 'Oʻquvchilar tushunmaydigan soʻz ularga tushunarli soʻzlar qoʻllangan gap yoki matn yordamida tushuntirilishi', 'Koʻchma maʼnoda ishlatiladigan soʻz va soʻz birikmalarini maqollar orqali tushuntirish'],
    answer: 2,
  },
  {
    question: 'Bir vaqtning oʻzida donni oʻradigan, yanchadigan, tozalaydigan qishloq xoʻjalik mashinasi. Yuqorida qaysi soʻzning izohi berib oʻtilgan?',
    options: ['Kombayn', 'Ekskavator', 'Traktor', 'Aerodrom'],
    answer: 0,
  },
  {
    question: 'Sinonimlar notoʻgʻri berilgan qatorni toping?',
    options: ['Hushyor, goʻzal, sohibjamol', 'Mamlakat, yurt, el, diyor', 'Katta, ulugʻ, buyuk, azim', 'Falak, samo, koʻk, osmon'],
    answer: 0,
  },
  {
    question: 'Sinonimlar bilan ishlash elementar tarzda nechanchi sinfdan boshlanadi?',
    options: ['2-sinf', '4-sinf', '1-sinf', '3-sinf'],
    answer: 2,
  },
  {
    question: ',,Oʻzbek tili sinonimlarining izohli lugʻati” da ,,Katta” soʻzining nechta sinonimi berilgan ?',
    options: ['12', '13', '11', '14'],
    answer: 1,
  },
  {
    question: 'Quyidagi soʻzlarga antonimlar tog‘ri berilgan qatorning toping 1)Do‘st 2)Achchiq 3 )qora a)shirin b)Dushman c) oq',
    options: ['1a, 2c, 3b', '1b , 2c. 3 a', '1c, 2a 3b', '1b ,2a, 3c'],
    answer: 3,
  },
  {
    question: 'Maktablarda nutq oʻstirishning muhim vazifasi qaysi javobda to‘liq ko‘rsatilgan?',
    options: ['Lugʻat ustida ishlash, jarayonni boshqarish, ajratish va asoslash', 'Lugʻat ustida ishlash jarayonni boshqarish', 'Oʻquvchilarning lugʻatini boyitish jarayonini boshqarish', 'Lugʻatlarning asosiy yoʻnalishlarini ajratish va asoslash'],
    answer: 0,
  },
  {
    question: 'Bayon uchun qanday matn tanladi?',
    options: ['Kichik hajmdagi, kompozitsiyasi murakkab, til tomonidan mos', 'Kichik hajmdagi, kompozitsiyasi sodda, til tomonidan mos', 'Katta hajmdagi, kompozitsiyasi sodda, til tomonidan mos', 'Kichik hajmdagi, murakkab kompozitsiyali, til tomonidan mos'],
    answer: 1,
  },
  {
    question: 'Boshlang’ich sinflarda bayon nechanchi sinfdan boshlanadi?',
    options: ['4', '3', '1', '2'],
    answer: 3,
  },
  {
    question: 'Boshlang’ich sinflarda 2-sinfda nechta so‘zli bayon tavsiya etiladi?',
    options: ['40-60', '30-40', '70-90', '20-30'],
    answer: 1,
  },
  {
    question: 'Boshlang’ich sinflarda 3-sinfda nechta so‘zli bayon tavsiya etiladi?',
    options: ['20-30', '70-90', '50-60', '40-60'],
    answer: 3,
  },
  {
    question: 'Boshlang’ich sinflarda 4-sinfda nechta so‘zli bayon tavsiya etiladi?',
    options: ['70-90', '20-30', '50-60', '70-100'],
    answer: 0,
  },
  {
    question: 'Boshlang’ich sinflarda ijodiy qayta hikoyalashning nechta turi mavjud?',
    options: ['4', '3', '5', '7'],
    answer: 0,
  },
  {
    question: 'Ona tili o‘qitish metodikasi qanday fan turkumiga kiradi?',
    options: ['Aniq fanlar', 'Pedagogik', 'Ijtimoiy fanlar', 'Psixologiya'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinflarda ona tili o‘qitish metodikasi fanining predmeti to‘g‘ri berilgan javobni belgilang?',
    options: ['O‘quvchilarga o‘zbek tilini o‘rgatish yo‘llari va vositalari', 'O‘quvchilarga so‘z turkumlarini o‘rgatish metodlari', 'O‘quvchilar nutqini rivojlantirish yo‘llari va vositalari', 'O‘quvchilarda o‘qish ko‘nikmalarini shakllantirish yo‘llari va vositalari'],
    answer: 0,
  },
  {
    question: '“Metod” so‘zi qanday ma’noni anglatadi?',
    options: ['Yunoncha “izlash va analiz qilish”', 'Inglizcha “izlash va analiz qilish”', 'Yunoncha “bilish va tadqiqod yo‘li”', 'Inglizcha “bilish va tadqiqod yo‘li”'],
    answer: 2,
  },
  {
    question: 'Savod o‘rgatish metodikasining vazifasi nima?',
    options: ['elementar o‘qish ko‘nikmalarini shakllantirish', 'Elementar o‘qish va yozishga o‘rgatish', 'Elementar nutq ko‘nikmalarini rivojlantirish', 'Elementar yozish ko‘nikmalarini shakllantirish'],
    answer: 1,
  },
  {
    question: 'Oʻqish darslari oldiga qo\'yiladigan didaktik vazifalar nechta?',
    options: ['9 ta', '8 ta', '6 ta', '7 ta'],
    answer: 3,
  },
  {
    question: 'Ona till o‘qitish metodikasining tekshirish metodlari necha xil va ular qaysilar?',
    options: ['3 xil: Nazariy tekshirish metodlari; Empirik metod (tajribaga asoslangan metod); Ogʻzaki metod', '1xil: Nazariy tekshirish metodlari', '2 xil: Nazariy tekshirish metodlari; Empirik metod (tajribaga asoslangan metod)', '4 xil: Nazariy tekshirish metodlari; Empirik metod (tajribaga asoslangan metod); Ogʻzaki metod va Amaliy metod'],
    answer: 2,
  },
  {
    question: 'Izohli o\'qishga XIX asrning 60-70-yillarida kim asos solgan?',
    options: ['K. D. Ushinskiy', 'K. Qosimova', 'M. Abdurashidxonov', 'N.I.Kudryashov'],
    answer: 0,
  },
  {
    question: '...... ....... deganda badiiy asar matnini to‘g‘ri, tez, ongli va ifodali oʻqish tushuniladi. Nuqtalar oʻrnini toʻldiring.',
    options: ['Oʻqish turlari', 'Oʻqish talablari', 'Oʻqish bosqichlari', 'Oʻqish malakalari'],
    answer: 3,
  },
  {
    question: 'Yaxshi o‘qishning asosiy sifati hisoblanadigan oʻqish malakasi qaysi?',
    options: ['Tez oʻqish', 'Toʻgʻri oʻqish', 'Ongli oʻqish', 'Ifodali oʻqish'],
    answer: 2,
  },
  {
    question: '....... intonatsiya - ohang yordamida asarning g‘oyasi va jozibasini toʻgʻri, aniq, yozuvchi niyatiga mos ravishda ifodalay bilishdir. Nuqtalar oʻrniga mos javobni belgilang.',
    options: ['Toʻgʻri oʻqish', 'Ifodali oʻqish', 'Ongli oʻqish', 'Tez oʻqish'],
    answer: 1,
  },
  {
    question: 'Boshlang‘ich sinf o‘quvchisi umumiy 250 ta so‘zni o‘qisa, shundan nechtasi yodiga qoladi?',
    options: ['150 ta', '100 ta', '90 ta', '200 ta'],
    answer: 3,
  },
  {
    question: 'O\'qish malakalarining sifatlariga nimalar kiradi?',
    options: ['Toʻgʻri oʻqish, tez oʻqish, ongli oʻqish, ifodali oʻqish', 'Toʻgʻri oʻqish, tez oʻqish, ro‘llarga bo‘lib oʻqish, ifodali oʻqish', 'Toʻgʻri oʻqish, tez oʻqish, ongli oʻqish, rejalab oʻqish', 'Toʻgʻri oʻqish, tez oʻqish, ongli oʻqish, yodlab oʻqish'],
    answer: 0,
  },
  {
    question: 'T.G.Yegorov o‘qish malakalarini shakllantirish jarayonini nechta bosqichga ajratgan?',
    options: ['5', '4', '2', '3'],
    answer: 3,
  },
  {
    question: '“To‘g‘ri o‘qish - bu materialning tovush tomonidan xatosiz va bir tekisda ravon nusxa ko\'chirishdir” fikr muallifini toping?',
    options: ['Yakovleva', 'Kamenskiy', 'Ushenskiy', 'Tomson'],
    answer: 0,
  },
  {
    question: 'Alifbogacha tayyorgarlik davri qancha vaqt davom etadi?',
    options: ['2 hafta', '3 hafta', '1 oy', '1 hafta'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich sinflarda tekshiruv insho nechanchi sinfdan boshlab oʻtkaziladi?',
    options: ['4-sinf', '3-sinf', '1-sinf', '2-sinf'],
    answer: 1,
  },
  {
    question: 'Rasm asosidagi inshoning nechta turi mavjud?',
    options: ['4', '5', '3', '2'],
    answer: 2,
  },
  {
    question: 'Insho soʻzining maʼnosi nima?',
    options: ['Yaratish, bino qilish, davom ettirish', 'Yaratish, bino qilish, xulosalash', 'Yaratish, bino qilish, yakunlash', 'Yaratish, bino qilish, boshlash'],
    answer: 3,
  },
  {
    question: 'Bogʻlanishli nutq nima?',
    options: ['Tugallangan va oʻzaro bogʻlangan maʼnoli qismlarga boʻlinadigan nutq', 'Tugallangan va oʻzaro bogʻlanmagan maʼnoli qismlarga boʻlinadigan nutq', 'Tugallangan va oʻzaro bogʻlangan maʼnoli qismlarga boʻlinmaydigan nutq', 'Tugallanmagan va oʻzaro bogʻlangan maʼnoli qismlarga boʻlinadigan nutq'],
    answer: 0,
  },
  {
    question: 'Lugʻat ustida ishlash metodikasi nechta yoʻnalishni qamrab oladi?',
    options: ['2', '5', '3', '4'],
    answer: 3,
  },
  {
    question: 'Fikrni ifodalash usuliga koʻra nutq qanday shakllarda boʻladi?',
    options: ['Tashqi va ogʻzaki', 'Ichki va tashqi', 'Ogʻzaki va yozma', 'Ichki va yozma'],
    answer: 2,
  },
  {
    question: 'Bilim berishga yoʻnaltirilgan diktantlar qanday diktantlar hisoblanadi?',
    options: ['Tekshiruv', 'Taʼkidiy', 'Ijodiy', 'Taʼlimiy'],
    answer: 3,
  },
  {
    question: 'Oʻquvchilarning bilim, koʻnikma va malakalarini nazorat qilishga qaratilgan diktantlar qanday diktantlar hisoblanadi?',
    options: ['Taʼkidiy', 'Taʼlimiy', 'Ijodiy', 'Tekshiruv'],
    answer: 3,
  },
  {
    question: 'Oʻquvchilarning qobiliyatiga qarab 2 xil usulda oʻtkaziladigan diktantlar qanday diktantlar hisoblanadi?',
    options: ['Ijodiy', 'Tekshiruv', 'Izohli', 'Taʼkidiy'],
    answer: 2,
  },
  {
    question: 'Imlo qoidalarini mustahkamlashga xizmat qiladigan diktantlar qanday diktantlar hisoblanadi?',
    options: ['Ijodiy', 'Taʼkidiy', 'Erkin', 'Taʼlimiy'],
    answer: 2,
  },
  {
    question: 'Bu diktantda oʻquvchilar qoidalarga oid soʻzlarning tagiga chizadilar. Fikr qaysi diktant turiga qaratilganligini belgilang.',
    options: ['Taʼlimiy', 'Taʼkidiy', 'Ijodiy', 'Izohli'],
    answer: 3,
  },
  {
    question: '... eshitib idrok qilingan soʻz, gap, matnni yozishdir. Fikrni toʻldiring.',
    options: ['Koʻchirib yozish', 'Bayon', 'Insho', 'Diktant'],
    answer: 3,
  },
  {
    question: '... koʻrib idrok qilingan soʻz, gap va matnni yozma shaklda ifodalashdir. Fikrni toʻldiring.',
    options: ['Diktant', 'Insho', 'Bayon', 'Koʻchirib yozish'],
    answer: 3,
  },
  {
    question: 'Sintaksisga oid bilimlarni amaliy oʻrganish qaysi davrdan boshlanadi?',
    options: ['Avtomatlashgan oʻqish davri', 'Analitik davr', 'Savod oʻrgatish davri', 'Sintetik davr'],
    answer: 2,
  },
  {
    question: 'Feʼl ustida ishlashga tayyorgarlik qaysi davrdan boshlanadi?',
    options: ['Sintetik davr', 'Analitik davr', 'Savod oʻrgatish davri', 'Avtomatlashgan oʻqish davri'],
    answer: 2,
  },
  {
    question: 'Boshlangʻich taʼlimda son soʻz turkumi necha yoʻnalishda oʻrganiladi?',
    options: ['5', '3', '4', '2'],
    answer: 1,
  },
  {
    question: 'Sifat nechanchi sinfda soʻz sifatida oʻrganiladi?',
    options: ['3-sinf', '4-sinf', '2-sinf', '1-sinf'],
    answer: 0,
  },
  {
    question: 'Otlarining birlik va koʻplikda qoʻllanilishi nechanchi sinfda oʻrganiladi?',
    options: ['3-sinf', '2-sinf', '4-sinf', '1-sinf'],
    answer: 0,
  },
  {
    question: 'Boshlangʻich sinflarda qaysi soʻz turkumi oʻrganilmaydi?',
    options: ['Son', 'Ravish', 'Sifat', 'Ot'],
    answer: 1,
  },
  {
    question: 'Soʻz turkumlarining morfologik va sintaktik xususiyatlari haqidagi bilim nechanchi sinfda chuqurlashtirib oʻrgatiladi?',
    options: ['3-sinf', '4-sinf', '1-sinf', '2-sinf'],
    answer: 1,
  },
  {
    question: '“Soʻz turkumi” tushunchasi nechanchi sinfda shakllantiriladi?',
    options: ['4-sinf', '2-sinf', '3-sinf', '1-sinf'],
    answer: 2,
  },
  {
    question: 'Soʻzning tarkibi ustida ishlash jarayoni nechanchi sinflarga toʻgʻri keladi?',
    options: ['2-3-sinf', '1-2-sinf', '1-4-sinf', '3-4-sinf'],
    answer: 3,
  },
  {
    question: 'Boshlangʻich sinflarda soʻz tarkibi necha bosqichda oʻrganiladi?',
    options: ['3 bosqich', '4 bosqich', '2 bosqich', '5 bosqich'],
    answer: 1,
  },
  {
    question: 'Soʻzning eng kichik, boʻlinmaydigan maʼnoli qismi ... . Fikrni toʻldiring.',
    options: ['Soʻz yasovchi morfema', 'Oʻzak morfema', 'Morfema', 'Affiksal morfema'],
    answer: 2,
  },
  {
    question: 'Grammatik mashqlar necha guruhga boʻlinadi?',
    options: ['3', '2', '6', '4'],
    answer: 1,
  },
  {
    question: 'Grammatik mashqlarning guruhlari toʻgʻri berilgan qatorni toping.',
    options: ['Morfologik, sintaktik', 'Grammatik, leksik', 'Leksik, morfologik', 'Leksik, sintaktik'],
    answer: 0,
  },
  {
    question: 'Nechanchi sinflarda soʻz birikmasini ajratishga ahamiyat beriladi?',
    options: ['2-3- sinf', '3-4-sinf', '1-4- sinf', '1-2-sinf'],
    answer: 1,
  },
  {
    question: 'Boshlangʻich sinflarda tilga oid tushunchalarni shakllantirish jarayoni necha bosqichga boʻlinadi?',
    options: ['5', '2', '3', '4'],
    answer: 3,
  },
  {
    question: 'Soʻzni boʻgʻinlarga toʻgʻri va tez boʻlish koʻnikmasini hosil qilish qaysi bosqichning muhim mashqlari qatoriga kiradi?',
    options: ['3-sinf', '1-sinf', '4-sinf', '2-sinf'],
    answer: 1,
  },
  {
    question: 'Oʻzbek grafikasining yetakchi tamoyilini belgilang.',
    options: ['Yozish tamoyili', 'Analiz tamoyili', 'Boʻgʻin tamoyili', 'Oʻqish tamoyili'],
    answer: 2,
  },
  {
    question: 'Qaysi metodda oʻquvchi tayyor qoida-taʼrif bilan tanishadi va uning mohiyatini til dalillari asosida ochadi?',
    options: ['Induksiya metodi', 'Analiz metodi', 'Analiz-sintez metodi', 'Deduksiya metodi'],
    answer: 3,
  },
  {
    question: 'Qaysi metodda oʻquvchilar oʻqituvchi tavsiya etgan til dalillarini kuzatadi, tahlil qiladi va shu asosda xulosa va taʼriflar keltirib chiqaradi?',
    options: ['Analiz metodi', 'Induksiya metodi', 'Deduksiya metodi', 'Analiz-sintez metodi'],
    answer: 1,
  },
  {
    question: 'Savod oʻrgatish darslariga rus-tuzem maktablari va tatar oʻqituvchilarining faoliyati orqali kirib kelgan metodni belgilang.',
    options: ['Deduksiya metodi', 'Induksiya metodi', 'Analiz - sintez metodi', 'Analiz metodi'],
    answer: 2,
  },
  {
    question: 'Muammoli oʻqitish metodiga kim asos solgan?',
    options: ['Tomson', 'K. Qosimova', 'Ushiniskiy', 'Dyun'],
    answer: 3,
  },
  {
    question: 'Darsga qoʻyiladigan umumiy talablar nechta?',
    options: ['4', '3', '5', '6'],
    answer: 2,
  },
  {
    question: 'Darsning umumiy tasnifi toʻgʻri berilgan javobni belgilang',
    options: ['Maktabda dars tarbiya jarayonini tashkil qilishning asosiy shakli hisoblanadi', 'Maktabda dars oʻquv-tarbiya jarayonini tashkil qilishning qoʻshimcha shakli hisoblanadi.', 'Maktabda dars oʻquv-tarbiya jarayonini tashkil qilishning asosiy shakli hisoblanadi.', 'Maktabda dars oʻquv jarayonini tashkil qilishning asosiy shakli hisoblanadi.'],
    answer: 2,
  },
  {
    question: 'Sinfdan tashqari oʻqish darslarida yangi kitoblar tavsiya etishdan oldin oʻquvchilarning qaysi imkoniyatlari hisobga olinadi?',
    options: ['Qiziqadigan mavzulari', 'Oʻquvchilarning faolligi', 'Nutqiy imkoniyatlari', 'Oʻqigan kitoblari'],
    answer: 3,
  },
  {
    question: 'Mustaqil oʻqish malakasini shakllantirish necha bosqichga boʻlinadi?',
    options: ['5', '3', '2', '4'],
    answer: 1,
  },
  {
    question: 'Mustaqil oʻqish malakasini shakllantirishning asosiy bosqichi nechanchi sinflarga toʻgʻri keladi?',
    options: ['1-2-sinflar', '2-4-sinflar', '3-4-sinflar', '1-3-sinflar'],
    answer: 1,
  },
  {
    question: 'Maktablarda nechanchi yildan boshlab maxsus STOʻ darslar tashkil etilgan?',
    options: ['1958', '1969', '1959', '1960'],
    answer: 2,
  },
  {
    question: 'Savod oʻrgatish jarayonida STOʻ qanday tashkil qilinadi?',
    options: ['Haftadagi oxirgi alifbe darsining 17-20 daqiqasi ajratiladi', 'Haftadagi birinchi alifbe darsining 17-20 daqiqasi ajratiladi', 'Haftadagi alifbe darsining 45 daqiqasi ajratiladi', 'Haftadagi ikkinchi alifbe darsining 17-20 daqiqasi ajratiladi'],
    answer: 0,
  },
  {
    question: 'Nechanchi sinflarda “Xalq oʻgʻzaki ijodi” boʻlimi tarkibida “Maqollar” mavzusi alohida oʻrganiladi?',
    options: ['2-3-sinflar', '3-4-sinflar', '1-2-sinflar', '1-3-sinflar'],
    answer: 1,
  },
  {
    question: 'Sheʼr janridagi asarlarni yodlashni zerikarli mashgʻulotga aylantiruvchi omilni belgilang.',
    options: ['Sheʼriy ohangni his qilmaslik, matndagi soʻzlarning maʼnosini qisman tushunib yetmaslik', 'Sheʼriy ohangni his qilmaslik, matndagi soʻzlarning tarjimasini toʻla tushunib yetmaslik', 'Sheʼriy ohangni his qilmaslik, matndagi soʻzlarning maʼnosini toʻla tushunib yetmaslik', 'Sheʼriy jarangdorlikni his qilmaslik, matndagi soʻzlarning maʼnosini toʻla tushunib yetmaslik'],
    answer: 2,
  },
  {
    question: 'Grafik malaka hosil qilish qaysi koʻnikmani oʻrgatish jarayonida amalga oshiriladi?',
    options: ['Boʻgʻin koʻchirishga oʻrgatish', 'Yozuvga oʻrgatish', 'Yodlashga oʻrgatish', 'Oʻqishga oʻrgatish'],
    answer: 1,
  },
  {
    question: 'Grafik malaka ... . Fikrni toʻldiring.',
    options: ['Nutq malakasidir', 'Morfologik malakasidir', 'Sintaktik malakasidir', 'Qoʻl harakatlar malakasidir'],
    answer: 3,
  },
  {
    question: 'Ogʻzaki va yozma insho ustida ishlash necha bosqichga boʻlinadi?',
    options: ['4', '3', '2', '6'],
    answer: 1,
  },
  {
    question: 'Insho yozish jarayonida yoʻl qoʻyiladigan mantiqiy xatolar necha xil boʻladi?',
    options: ['4', '5', '3', '2'],
    answer: 3,
  },
  {
    question: 'Nechanchi sinfda ot ustida ishlashning asosiy vazifasi fikr bayon qilishda otning kelishik shakllaridan ongli foydalanish va kelishik qoʻshimchalarini toʻgʻri yozishga oʻrgatish hisoblanadi?',
    options: ['3-sinf', '1-sinf', '2-sinf', '4-sinf'],
    answer: 3,
  },
  {
    question: 'Boshlangʻich sinf ona tili darslarida grammatika va orfografiyani bir-biriga bogʻliq holda oʻrganilishini koʻrsatadigan omilni belgilang.',
    options: ['Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, sifat, son, va kishilik olmoshlari mavzulari ichiga kiritilganligi', 'Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, son, feʼl va kishilik olmoshlari mavzulari ichiga kiritilganligi', 'Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, sifat, son, feʼl va mavzulari ichiga kiritilganligi', 'Shakl yasovchi qoʻshimchalarning yozilishi haqidagi qoidalar ot, sifat, son, feʼl va kishilik olmoshlari mavzulari ichiga kiritilganligi'],
    answer: 3,
  },
  {
    question: 'Boshlangʻich sinflarda gap ustida ishlashni shartli ravishda 5 yoʻnalishga boʻlgan metodistni belgilang',
    options: ['T. G. Ramzayeva', 'T.G. Yegorov', 'K. Qosimova', 'N. I. Kudriyashev'],
    answer: 0,
  },
  {
    question: '“Ustodi avval” kitobining muallifi kim?',
    options: ['Karima Qosimova', 'Rohatoy Safarova', 'Saidrasul Saidazizov', 'Abdulla Avloniy'],
    answer: 2,
  },
  {
    question: 'Analitik-sintetik tovush metodi tashkiliy tomondan necha davrga boʻlinadi?',
    options: ['2', '5', '4', '3'],
    answer: 0,
  },
  {
    question: 'Analitik-sintetik tovush metodi psixolingvistik nuqtai nazaridan necha xil mashgʻulotga eʼtibor qaratadi?',
    options: ['5', '4', '3', '2'],
    answer: 2,
  },
  {
    question: 'Analitik-sintetik tovush metodining shakllanish va tashkil topish jarayonining nechta tamoyili mavjud?',
    options: ['7', '2', '3', '5'],
    answer: 2,
  },
  {
    question: 'Tayyorlov davrida bolalarning nutqiy tayyorgarligini oʻrganish uchun ulardagi necha turdagi koʻnikmalarini aniqlash tavsiya etiladi?',
    options: ['3', '5', '4', '6'],
    answer: 3,
  },
  {
    question: 'Ovozli oʻqishning qanday usullari mavjud?',
    options: ['Yakka va joʻr boʻlib oʻqish', 'Yakka, joʻr va rollarga boʻlib oʻqish', 'Yakka va rollarga boʻlib oʻqish', 'Joʻr va rollarga boʻlib oʻqish'],
    answer: 1,
  },
  {
    question: 'Boshlangʻich sinf oʻqituvchilarida fikr qaysi jarayonda shakllantiriladi?',
    options: ['STOʻ da', 'Tafakkur jarayonida', 'Nutq jarayonida', 'Yozuv jarayonida'],
    answer: 2,
  },
  {
    question: 'Kichik yoshdagi oʻquvchilar adabiy qahramonga necha xil munosabatda boʻladilar?',
    options: ['5', '4', '2', '3'],
    answer: 2,
  },
  {
    question: 'Izohli o‘qishga kim asos solgan?',
    options: ['Komeniskiy', 'Yegorov', 'Ushiniskiy', 'K. Qosimova'],
    answer: 2,
  },
  {
    question: 'Izohli oʻqish nima?',
    options: ['Ongli, tushunib, tez oʻqish', 'Ongli, tushunib, ichda oʻqish', 'Ongli, tushunib, shivirlab oʻqish', 'Ongli, tushunib, oʻylab oʻqish'],
    answer: 3,
  },
  {
    question: 'Izohli oʻqish samarali boʻlishi uchun qaysi tamoyillarga amal qilinishini kerak?',
    options: ['Oʻqishni hayot bilan bogʻliq boʻlmagan holda, taassurotlarga asoslanib va koʻrgazmali tashkil qilish', 'Oʻqishni hayot bilan bogʻliq holda, taassurotlarga asoslanib va koʻrgazmali tashkil qilish', 'Oʻqishni hayot bilan bogʻliq holda, taassurotlarga asoslanmagan va koʻrgazmali tashkil qilish', 'Oʻqishni hayot bilan bogʻliq holda, taassurotlarga asoslanib va anʼanaviy tashkil qilish'],
    answer: 1,
  },
  {
    question: 'N.I.Kudryashev ijodiy o‘qish metodi tarkibiga necha turdagi ish usullarini kiritgan?',
    options: ['4', '7', '3', '2'],
    answer: 0,
  },
  {
    question: 'Boshlang‘ich ta’limda mantiqiy va adabiy o‘qish mukammal o‘zlashtirilgandan so‘ng, o‘quvchilar o‘qishning qaysi ko‘nikmasini o‘zlashtirishga o‘tadilar?',
    options: ['Yodlash', 'Ongli o‘qish', 'Tez o‘qish', 'Ifodali o‘qish'],
    answer: 3,
  },
  {
    question: 'She’riy asarlarni ifodali o‘qishda eng muhim omillarni belgilang.',
    options: ['Qismlarga bo‘lib o‘qish', 'Takrorlash va yod olish', 'Ritm va nutq', 'Ohang va intonatsiya'],
    answer: 3,
  },
  {
    question: 'Punktuatsiya qaysi qoidalarga asoslanadi?',
    options: ['Leksik, grammatik,semantik', 'Sintaktik, grammatik,semantik', 'Semantik, intonatsion, grammatik', 'Semantik,sintaktik, intonatsion'],
    answer: 3,
  },
  {
    question: 'Savod oʻrgatish darslariga rus-tuzem maktablari va tatar oʻquvchilarining faoliyati orqali kirib kelgan metod qaysi?',
    options: ['Induksiya', 'Deduksiya', 'Analiz-sintez', 'Savol-javob'],
    answer: 2,
  },
  {
    question: 'Boshlangʻich sinflarda qoidasi berilmaydigan murakkab tushuncha nima ?',
    options: ['Chiziqcha', 'Boʻgʻin', 'Tovush', 'Harf'],
    answer: 1,
  },
  {
    question: 'Soʻz tarkibi necha bosqichda oʻrganiladi?',
    options: ['3', '5', '6', '4'],
    answer: 3,
  },
  {
    question: 'Soʻz tarkibi ustida ishlash nechanchi sinflarda?',
    options: ['1-4-sinflar', '1-2 - sinflar', '3-4- sinflar', '2-3- sinflar'],
    answer: 2,
  },
  {
    question: 'Otlarning birlik va koʻplikda qoʻllanishi qaysi usulidan foydalanib tushuntiriladi?',
    options: ['Taqqoslash', 'Solishtirish', 'Farqlash', 'Aniqlashtirish'],
    answer: 0,
  },
  {
    question: 'Boshlangʻich taʼlimda olmoshning qaysi turi o‘rganiladi?',
    options: ['Kishilik', 'Boʻlishsizlik', 'Belgilash', 'Koʻrsatish'],
    answer: 0,
  },
  {
    question: 'Oʻquvchilarga gap haqida elementar tushunchalar nechanchi sinfdan boshlab beriladi?',
    options: ['1-sinf 2- yarim yillik', '1-sinf', '2-sinf', 'Savod oʻrgatish davri'],
    answer: 1,
  },
  {
    question: 'Diktantlar maqsadiga koʻra necha xil bo‘ladi?',
    options: ['3', '2', '5', '8'],
    answer: 1,
  },
  {
    question: 'Oʻquvchi uchun maktabda muvaffaqiyatli taʼlim olish quroli nimada?',
    options: ['Til', 'Nutq', 'Grammatika', 'Darslik'],
    answer: 1,
  },
  {
    question: 'Oʻqilgan asarni qisqartirib hikoya qilishga nechanchi sinfdan boshlab oʻrgatiladi?',
    options: ['4-sinf', 'Savod oʻrgatish davri', '3-sinf', '2-sinf'],
    answer: 3,
  },
  {
    question: 'Oʻqish darslarida qaysi metod turi keng qoʻllaniladi?',
    options: ['Izlanish', 'Deduksiya', 'Suhbat', 'Reproduktiv'],
    answer: 3,
  },
  {
    question: 'Ogʻzaki qayta hikoylab, soʻzlab berish asar bilan tanishtirishning nechanchi bosqichi hisoblanadi ?',
    options: ['2- bosqich', '1-bosqich', 'Tayyorgarlikdan davridan keyin', '3- bosqich'],
    answer: 3,
  },
  {
    question: 'Xalq ogʻzaki shakllaridan eng qadimiy shakli?',
    options: ['Latifa', 'Maqol', 'Ertak', 'Hikoya'],
    answer: 1,
  },
];

module.exports = questions;
