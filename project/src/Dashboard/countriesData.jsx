const countriesData = [
  {
    country: "Pakistan",
    timezone: "Asia/Karachi",
    cities: [
       "Maloot", "Dab Sandoha", "Malki", "Mangloora", "Bharing (A.K)", "Khaliq Nagar", "Ahla", "Gherara", "Kangra",
  "Watala", "Patni", "Sokasan", "Kadhala", "Saryala Chappar", "Barnala", "Thub", "Mora Sadha", "Barsali", "Bhimber",
  "Randian", "Jandi Chountra", "Dhal Khumba", "Daoora", "Baghsar", "Sammani", "Dana", "Darhal Gaggan", "Bindi",
  "Bangla Sadabad", "Khanda", "Mirpur City P.O", "Chitter Pari (Ak)", "Chowki", "Mangla Dam", "Haripur",
  "Potha Bungish", "Mirpur Agency Npo", "Khurmanabad", "Chandrali", "Kharak", "Kandore", "Khaliqabad", "Samlotha",
  "Siakh", "Khadimabad (A.K.)", "Afzal Pur", "Batli", "Bheli", "Janglian Kotla", "Chechian (Ak)", "Poona",
  "Sanwal Sharif", "Chhattroh", "Jatli (Ak)", "Sohang", "Banni", "Ali Beg", "Kalri", "Baroh", "Sukh Chainpur",
  "Mirpur Gpo", "Dhamawa", "Barjah", "Panjeri", "Fakrot", "Jhailla", "Rahian", "Gora Nakka", "Gurha Kunjal",
  "Sanyah", "Kalyal Bainsi", "Jatti Dheri", "Mawa", "Akal Garh", "Kanel", "Sehar", "Boha Dhangri (Ak)", "Panwam",
  "Potha Bainsi", "Asif Abad", "Perahi", "Chak Sawari", "Khan Abad", "Rajdhani", "Dadyal Khurd", "Palak (A.K.)",
  "Pind Kalan", "Chhanni Kuntal", "Toneen", "Thathi", "Khadora Kalan", "Balloh", "Chowk Sahiban", "Haveli Begal",
  "Doliah Jattan", "Onah", "Raipur", "Jarahi", "Sandai", "Sanwala Piran", "Ghaneer", "Holar", "Baran Bhatta",
  "Sanot", "Chhochh", "Hajiabad", "K.D. Khan", "Thara", "Barigurha", "New Afzalpur", "Baroian", "Ratta",
  "Darruni Bathroi", "Sorakhi", "Potha", "Sochani", "Sehnsa", "Kaljoor", "Tarala", "Durlian Gujran", "Kritot",
  "Ainti", "Pateri", "Gulpur (Ak)", "Kajlani", "Nar", "Khawas", "Pilat Pian", "Samror", "Seher Mandi", "Doongh",
  "Sarhota", "Roli", "Danna", "Kotli (A.K.)", "Aghar", "Qamrooti", "Kurti", "Chowki Tinda", "Sarsawa", "Sawar",
  "Chhani", "Tatta Pani", "Siah Sharif", "Gunni Malni", "Goi", "Anhoi Sarhota", "Odeh Sharif", "Panjera", "Datoot",
  "Narali", "Fatehpur Thakiala", "Dhanwan", "Karela Majhan", "Chowki Mong", "Bihal", "Khui Ratta (A.K.)", "Jandrot",
  "Andarla Kothera", "Dabsi", "Bal Brahmana", "Ghian Gujran", "Manjwal Sharif", "Bharot Gala", "Dhanna", "Dargoti",
  "Khor Rachhala", "Ghaura", "Seri", "Khankah Kothera", "Kala Dab", "Juna", "Azad Pattan A.K.", "Charhoi",
  "Jhenjal Hill", "Bong Colony", "Sehr Hajnal Kot", "Namb", "Palandri", "Mandhether", "Barohi", "Phalian", "Sawa",
  "Betran", "Gohr Bazar", "Kuliah Bazar", "Biliannar", "Dhar Dharachb", "Barian", "Jhanda Cagla", "Manoota",
  "Mungriot", "Panthal", "Sehr Bosata", "Tarar Khel", "Nalian", "Sehr Hafizabad", "Dhar Dharachn", "Habib Abad",
  "Pakhonar", "Qillan", "Tangi Gala", "Jandali",
  "Baluch", "Baithak Bazar", "Chamba Gali", "Garala", "Barriot", "Hajeera", "Hamruta", "Natha Gala", "Narrian",
  "Anhari", "Rahimabad", "Char Biar", "Darbar Sharif Narian", "Gala Kaniyata", "Gran Dhamikan", "Kot Gala Kawali",
  "Akramabad", "Rakkar", "Maindla", "Bessari", "Aakhorban", "Kathira", "Narian", "Tanda", "Tatrinote", "Darikot",
  "Ghambir", "Sarrari", "Thandi Kassi", "Devi Gali", "Thai", "Darra Sher Khan", "Karichroon", "Kakuta", "Mandhole",
  "Sehra", "Palangi", "Abbas Pur", "Chirikot", "Aliabad", "Gogdar", "Mandher", "Suli", "Kalali", "Kahoota(A.K)",
  "Behdi", "Tangeraam", "Tangari", "Degwar Terwan", "Khurshid Abad", "Bassian", "Kangran", "Dothan", "Khaigala",
  "Kohkot", "Ban Baikh Bazar", "Androte", "Alisojal", "Chotta Gala", "Muslinabad", "Jewar", "Nur",
  "Gali Bazar Jandali", "Mong", "Pattan Sher Khan", "Bossa Gala", "Banjoosa", "Islampura", "Rehera", "Thorar",
  "Bhalgran Surdari", "Lunjgran", "Rawalakot Gpo", "Chappri Bazar", "Tian", "Dhamni", "Mohri Farman Shah", "Tarar",
  "Hussain Kot", "Singola", "Kharik", "Drake", "Chitra Topi", "Paniola", "Jandala", "Thalla", "Jandathi Bazar",
  "Sanghar Bazar", "Khud Bazar", "Musta Nara", "Hurnamaira", "Bengion", "Chak Dhamni", "Upper Sudhan", "Pachiot",
  "Bana Kha", "Chattar No.1", "Bagh Gpo", "Datoot", "Salian Maldayalan", "Paddar Gulsher Khan", "Arja Apo",
  "Dhondhar", "Harighel", "Sudhan Gali", "Sambalri Gala", "Behari", "Kharl Panayali", "Banni Minhasan", "Kotala",
  "Chattar No.2", "Meiman Pura", "Naryola", "Barikot", "Birpani", "Kharal Abbasian", "Dhulli", "Jaglari", "Thub",
  "Sangir Bathara", "Mallote", "Bees Bagla", "Reera Bazar", "Raikot", "Dhirkot", "Kanyati", "Hans Chowki", "Makhyala",
  "Paddor Master Khan", "Jhala Bazar", "Jolie Cheer", "Ghani Abad", "Chamyati", "Rangla Apo", "Sohawa Sharif",
  "Kohala", "Seri Bandi", "Chamankot", "Donga Kahutter", "Isakhumari", "Chirala", "Dana Kachilli", "Ambore",
  "Sikandar Abad", "Muzaffarabad Gpo", "Kundi", "Rajpothi", "Bhan", "Cherh", "Kottarala", "Masina Kalan",
  "Langarpura", "Rara", "Pattan Khurd", "Saran", "Majhorte", "Nambal", "Tarrachh Bazar", "Dhanni Bore", "Khunbandi",
  "Soi Bazar", "Garahi Dupatta", "Jessoa Bazar", "Chirkpura", "Pattan Kalan", "Pakgali", "Shujahabad", "Mong Bajri",
  "Salolbandi", "Nagri Mujahidabad", "Qulian Bazar", "Majoohan", "Phulair Bazar", "Koomi Kot", "Kakarwara", "Leepa",
  "Jhand Gran", "Azizabad", "Chikar", "Dachore Miran", "Noon Bagla", "Sulmia", "Pajja Sharif", "Mushtamba",
  "Rahim Kot", "Reshian", "Lamnia", "Chenari", "Hattian Bala", "Jandali Janoobi", "Phagwan Dopatta", "Mera Khurd",
  "Chattian", "Maira Saru", "Sharian", "Saidpur", "Pattika", "Gujarbandi", "Rajpain", "Chokothi", "Devlian", "Kahuri",
  "Battal", "Saryan", "Bat Dara", "Kunkian", "Behari", "Athmaqam", "Dudnial", "Bhalgran", "Kel", "Machira", "Jura Bazar",
  "Dosute", "Kutton", "Kundal Shah", "Samagial", "Chilas (Lsg)", "Sharda", "Gunner Form", "Sargan", "Thore", "Lawat",
  "Dawarian", "Phulwaih", "Neelam", "Bunji", "Harcho", "Lower Doyan", "Astore", "Gudai", "Dashkin", "Jaglot Tangir",
  "Tharisling", "Minimarg", "Rampur", "Gultari (Seasonal)", "Mir Malik", "Rattu", "Pakora", "Nomal", "Jutal",
  "Gilgit Gpo", "Chilam", "Bubar", "Darela Bala", "Gurikot", "Ghulapur", "Peena", "Singal", "Jagir Basin", "Minawar",
  "Khangrol", "Karnah", "Gumari", "Shyrote", "Jaglote Sai", "Jutial","Sher Qilla", "Sassi", "Ashkomen", "Khalti", "Immit", "Naltar", "Chhashi", "Sumal", "Phander", "Gupis", "Yasin", "Qurqulti", "Pingal", "Chatore Khand", "Gulddas", "Gahkooch", "Harf", "Burkulti", "Sindhi", "Sumayar", "Mina Pin", "Thole", "Sikandarabad", "Aliabad", "Askurdos", "Nasirabad", "Teru", "Hussainabad", "Hoper", "Ghulmit", "Mayun", "Nagar", "Phikar", "Budlos", "Murtizabad", "Chhalat", "Chaprote", "Ahmad Abad", "Sust", "Sarrat", "Altit", "Karimabad", "Chundah", "Skardu Hsg", "Skardu Airport", "Sirmik", "Nar", "Hussainabad", "Misgar", "Kirmin", "Gole", "Kuwardu", "Kachoora", "Qumrah", "Strangdongmo", "Sundus", "Basho", "Thowar", "Tormik", "Stack", "Churka", "Shigar", "Wazirpur", "Dasu", "Gulabpur", "Tisser", "Alchori", "Yunu", "Chatrooni", "Manthoka", "Kharmang", "Mayurdu", "Pari", "Katisho", "Kamango", "Murkun", "Mehdiabad", "Baghicha", "Toltibroq", "Ghowari", "Bilargo", "Tarkati", "Tolti", "Olding", "Fransat", "Yogo", "Gone", "Moral", "Doghani", "Kuru", "Kiris", "Ghursay", "Machloo", "Thaley", "Hasanabad", "Pharawa", "Pion", "Surmon", "Khaplu(Lsg)", "Dumsum", "Seeno", "Barah Bala", "Siksa", "Thagus", "Brep", "Koach", "Birzoz", "Barg", "Shust", "Broghab", "Dizk", "Lasht", "Pawar", "Zapao", "Meragram", "Mastuj", "Harichin", "Chunch", "Marting", "Chappari", "Kargeen", "Gosht", "Oveer (Charun)", "Khubbala", "Sarlaspur", "Awi", "Baleem", "Parkosap", "Ramon", "Astaro", "Sano Ghore", "Zand Garam", "Booni", "Booni Gool", "Verkop", "Mazgul", "Trich Payan", "Sahrt", "Kosht", "Nishku", "Zait", "Surwhoth", "Murdar", "Shut Khar", "Ujnu", "Rech", "Warkku", "Shah Gram", "Rain", "Mehr", "Muzgule", "Khot", "Rogh", "Baram Oveer", "Dronga", "Kaghuzi", "Chitral", "Murdan", "Garam Chashma", "Kari", "Kuju", "Bagushit", "Golean", "Mori", "Paira Baig", "Birzin", "Reshun", "Para Beg", "Shangosh Lotoveer", "Overbala", "Loan", "Mogh", "Kesu", "Gobor", "Barenis", "Faiz Abad", "Sangor", "Arkari", "Chamar Ron", "Denin", "Bakerabad", "Ayun", "Kalashfi", "Khasgram", "Jagor", "Karimabad", "Pareet", "Kalas", "Madak Lasht", "Mada Shel", "Taar", "Bamborat", "Shughur", "Mori Lasht", "Mustajaban Deh", "Drosh", "Jing Reet", "Saweer", "Birga Nisar", "Ursoon", "Azardam", "Broz", "Nagar", "Ashrait", "Sair Door", "Bela", "Charun", "Kalkot", "Patrak", "Mirkhani", "Parwak", "Beyar", "Dir", "Arandu", "Thall", "Mara Gram", "Qualandi", "Biar Darangal", "Sawni", "Darora", "Jan Batti", "Chukyatan", "Barawal Bandi Edso", "Usheri Dara", "Shiringal Edso", "Gandegar", "Patan", "Sera", "Almas", "Jagam", "Barikot", "Sharingal", "Ganori", "Tarpatar", "Wari", "Bibyour", "Sahibabad Edso", "Gamseer", "Jelar", "College", "Danwaa", "Haya Serai", "Seer", "Akhagram", "Shekolai", "Munjai", "Toormang", "Doryal", "Hajiabad", "Khall", "Jogabanj", "Shin Khyari", "Koto", "Timergara", "Latbook Dara", "Rabat", "Sado", "Kandar Bala", "Sher Khane", "Sangolai", "Akakher", "Malakand Dara", "Rehanpur", "Maidan Bandi", "Dara Manial", "Khungi", "Odi Gram", "Bashigram", "Zaimdara", "Lal Qilla", "Gumbat Banda", "Manda Banda", "Munda", "Takor", "Gardai", "Khazana", "Dara Manyali", "Seri Payan", "Turkhomalan Gai", "Nawa Gai", "Inayat Killi", "Bandagai", "Khar Bajaur", "Seri Bala", "Samar Bagh", "Miskinai", "Raghagan", "Mayar Jandol", "Bagh Dushkhel", "Barikab", "Shul Kandi", "Tangi Payeen", "Shuntala", "Loy Sum", "Kambat", "Ziarat", "Ouch", "Shamshi Khan", "Kalam", "Koti Gram", "Tazagram", "Aspanr", "Shewa", "Kithyari", "Bahrain", "Adam Dheri", "Khanpur", "Chakdara", "Usho", "Utror", "Chail", "Madyan", "Shin", "Chamgarhi", "Mian Adam", "Qandil", "Matta", "Shanguatai", "Kalakot", "Fatehpur", "Rahatkot", "Biha", "Labat", "Barthana", "Roringar", "Nalkot", "Chupriyal", "Gat", "Baidara", "Sakhra", "Gurra", "Barsherpalam", "Bara Drush Khela", "Koz Shower", "Shower", "Nokhara", "Sijban", "Kabal", "Devlai", "Sersenai", "Dardyal", "Shah Dheri", "Aligrama", "Kalakelley", "Shalhand", "Caluch", "Tootano Bandi", "Karora", "Alpurai", "Banr", "Chouga", "Shikolai", "Kana", "Dheri", "Ganshal", "Saluch", "Kotkay", "Belay Baba", "Bilkani", "Martoong", "Charbagh", "Gulibagh", "Kokarai", "Damorat", "Ahengro Dheri", "Chagum", "Chamtali", "Jambeel", "Puran", "Chkisar", "Kuzpao", "Lilonai", "Khawaza Khela", "Farhatabad", "Mingora", "Aman Kot", "Nawan Kellay", "Damorai", "Kotanai", "Dherai Baba", "Aloch", "Saidu Sharif G.P.O.", "Kanju", "Hazara", "Ningolai", "Bilkani", "Koza Bandi", "Ganshal", "Kana", "Mang Lore", "Faiz Abad", "Puran", "Islampur", "Chagum", "Goli Gram", "Martung", "Chouga", "Shikolai", "Belogram", "Punjigram", "Karora", "Manyar", "Rahim Abad", "Bara Bandi", "Barikot", "Odi Gram", "Chakisar", "Tindodog", "Kota", "Parrai", "Tariq Abad", "Qamber", "Zara Khela", "Aboha", "Garhi", "Ghalegi", "Guratai", "Dokada", "Torwarsak", "Pir Baba", "Nagrai", "Bam Pokha", "Ghazi Khani", "Kinger Gali", "Shall Band", "Daggar", "Sultan Was", "Topi", "Sawaraj", "Battara", "Budal", "Ellai", "Baj Kata", "Kalpani", "Dewana Baba", "Bagra", "Angha Pur", "Kurgokand", "Sura", "Tarinon", "Nagri", "Nawagai", "Kanrohi", "Sazine", "Koga", "Dullan Wala", "Shang", "Ranolia", "Dassu", "Seo", "Besham", "Shakan Abad", "Jalkot", "Batera", "Sholgara", "Jijal", "Pattan", "Nogram", "Pashto", "Gantar", "Rupkani", "Bojrai", "Ashar Ban", "Nili Shang", "Shalkani", "Mulagaram", "Sikanderabad", "Dir", "Dumargarh", "Kasai", "Wasamabad", "Dasht", "Kohistan", "Torkhow", "Kalash", "Balambat", "Dargai", "Buner", "Timergara", "Kabal", "Mingora", "Swat", "Shahpur", "Barikot", "Chakdara", "Dir Lower", "Upper Dir", "Chitral", "Mansehra", "Abbottabad", "Haripur", "Nowshera", "Peshawar", "Mardan", "Charsadda", "Kohat", "Dera Ismail Khan", "Bannu", "Lakki Marwat", "Tank", "Dera Ghazi Khan", "Muzaffargarh", "Layyah", "Rajanpur", "Bahawalpur", "Bahawalnagar", "Okara", "Sahiwal", "Pakpattan", "Sargodha", "Khushab", "Bhawalnagar", "Chakwal", "Attock", "Rawalpindi", "Jhelum", "Gujrat", "Gujranwala", "Sialkot", "Narowal", "Faisalabad", "Toba Tek Singh", "Jhang", "Chiniot", "Sargodha", "Mianwali", "Bhakkar", "Dera Ghazi Khan",
   "Multan", "Khanewal", "Vehari", "Bahawalpur", "Rahim Yar Khan", "Layllah", "Muzaffargarh", "Rajhanpur", "Khokhriala", "Mohri Maira", "Bagnotar", "Chham Rajput", "Kukmar", "Tharyati", "Kadora Maira", "Bara Maira", "Bagh", "Dhamtaur", "Bandi Maira", "Kukmang", "Talkandi", "Malsa", "Namli Maira", "Phulkot", "Nagri Bala", "Kutla", "Biran Gali", "Tarhat", "Tajwal", "Nakrah", "Jootmang", "Dunga Gali", "Kassala", "Tatila", "Sammunder Katha", "Maklol Pain", "Nagri Tarly", "Nathia Gali", "Malach", "Kala Bagh (Hazara)", "Bagan", "Ayubia", "Lora", "Chhangla Gali (Seasonal)", "Rahi", "Kaira Gali", "Pallak", "Chanali", "Seer", "Ghambir", "Tarala Bagla", "Mari Sharqi", "Phalla", "Summa", "Riyala", "Khoyan", "Darwaza", "Birote", "Rupar", "Malkot", "Abbasian", "Khan Kalan", "Termuthian", "Banda Sahib Khan", "Mulya", "Garhi Phul Garan", "Dabran", "Nalla", "Khan Khurd", "Kiala", "Havelian", "Bakote", "Aliabad", "Jabri", "Sangal", "Langra", "Batolni", "Mujahid", "Dakhan Paisar", "Hajia Gali", "Bodla", "Faqir Mohd", "Takiya Sheikhan", "Langrial", "Bandi Attia Khan", "Muslimabad", "Jhangra", "Pak Ordinance Factory Havelian", "Kokal Barsin", "Rajoya", "Dheri Kehal", "Goher Abad", "Chehr", "Ammunition Depot Havelian", "Chamba", "Dewal", "Nagritutial", "Ghora Baz Gran", "Nowshera", "Nara", "Dakhan", "Maira Bala", "Ghoran", "Barkot", "Chinjah", "Sajji Kot", "Satura", "Halli", "Bheri Luban Bandi", "Baldher", "Kohmal", "Bagra", "Garhi Serian", "Dewan Farooq", "Kailag", "Rehana", "Sarai Saleh", "Moonan", "Kholian Bala", "Gandhian", "Govt.Poly Tech.Instt.", "Nurdi", "Haripur City Nd", "Bandi Munim", "Dhinda", "Gumawan", "Kaag", "Mang", "Haripur G.P.O.", "Suraj Gali", "Swabi Maira", "Chhajian", "Dobandi Makhan Wali", "Bhatt", "Kohala Paeen", "Alloli", "Darwesh", "Goraki", "Pind Kamal Khan", "Khoinara", "Haripur Telephone Factory", "Mirpur", "Haripur Central Jail", "Khanpur (Hazara)", "Khan Pur Dam Colony", "Garam Thoon", "Kot Najibullah", "Julian", "Babootri", "Najaf Pur", "Kahal Bala", "Bandi Seran", "Dartian", "Bhera", "Chhoi", "Farooqia", "Baghpur Dheri", "New Pind Khan Khel", "Dingi", "Hattar", "Usman Khatar Edso", "Sarai Gadai", "Bhoi Ghar", "Pindi Mehri", "Kangra Township", "Teer", "Mankarai", "Nartopa", "Baram Gali", "Panian", "Pharhala", "Bandi Mian Pirdad", "Dharam Pani", "Pind Hasham Khan", "Bhera", "Sarai Niamat Khan", "Mohra Mamdooh", "Pherari", "Jhata Usman Khattar", "Nurpur Paswal", "Jarral", "Bayan Ahmed Ali Khan", "Chamhad", "Karlan Serian", "Sehki Bala", "Bir", "Kassaki Kalan", "Dalari", "Kakotri", "Kachhi", "Chantri", "Chanda", "Bai Noora", "Karipilian", "Hall Judal", "Hassan Bai", "Badhora", "Indra Doga", "Hall Kalu", "Khuliala", "Kund Kalu Khan"
  , "Badin", "Matli", "Talhar", "Tando Bago", "Golarchi",
"Thatta", "Sujawal", "Mirpur Sakro", "Jati", "Shah Bunder",
"Hyderabad", "Latifabad", "Qasimabad", "Tando Jam",
"Jamshoro", "Kotri", "Sehwan", "Manjhand",
"Dadu", "Mehar", "Khairpur Nathan Shah", "Johi",
"Karachi", "Korangi", "Malir", "Gulshan-e-Iqbal", "Orangi Town", "Lyari", "Clifton", "Saddar", "Nazimabad", "Gulberg",
"Mirpur Khas", "Digri", "Jhuddo", "Kot Ghulam Muhammad", "Hussain Bux Mari",
"Umerkot", "Samaro", "Kunri", "Pithoro",
"Tharparkar", "Mithi", "Islamkot", "Nagarparkar", "Chachro",
"Sanghar", "Tando Adam", "Shahdadpur", "Jam Nawaz Ali", "Sinjhoro",
"Shaheed Benazirabad", "Nawabshah", "Qazi Ahmed", "Sakrand", "Daur",
"Naushahro Feroze", "Mehrabpur", "Bhiria", "Kandiaro", "Moro",
"Khairpur", "Gambat", "Kot Diji", "Sobhodero", "Faiz Ganj", "Kingri",
"Ghotki", "Mirpur Mathelo", "Ubauro", "Daharki",
"Sukkur", "Rohri", "Saleh Pat", "Pano Aqil",
"Shikarpur", "Garhi Yasin", "Khanpur", "Lakhi Ghulam Shah",
"Jacobabad", "Thul", "Gharhi Khairo",
"Kashmore", "Kandhkot", "Tangwani",
"Tando Allahyar", "Jhando Mari", "Chambar",
"Tando Muhammad Khan", "Bulri Shah Karim", "Shaikh Bhirkio", "Moolan",

    ]
  },
  {
    country: "Bangladesh",
    timezone: "Asia/Dhaka",
    cities: [
      "Dhaka", "Chittagong", "Khulna", "Rajshahi", "Sylhet", "Barisal", "Rangpur", "Comilla", "Mymensingh", "Jessore"
    ]
  },
  {
    country: "Nepal",
    timezone: "Asia/Kathmandu",
    cities: [
      "Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Birgunj", "Dharan", "Bharatpur", "Janakpur"
    ]
  },
  {
    country: "Indonesia",
    timezone: "Asia/Jakarta",
    cities: [
      "Jakarta", "Surabaya", "Bandung", "Medan", "Bekasi", "Tangerang", "Depok", "Semarang", "Palembang", "Makassar"
    ]
  },
  {
    country: "China",
    timezone: "Asia/Shanghai",
    cities: [
      "Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Wuhan", "Xi'an", "Hangzhou", "Nanjing", "Tianjin"
    ]
  },
  {
    country: "Saudi Arabia",
    timezone: "Asia/Riyadh",
    cities: [
      "Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar", "Tabuk", "Buraidah", "Najran", "Abha"
    ]
  },
  {
    country: "Turkey",
    timezone: "Europe/Istanbul",
    cities: [
      "Istanbul", "Ankara", "Izmir", "Bursa", "Adana", "Gaziantep", "Konya", "Antalya", "Kayseri", "Mersin"
    ]
  },
  {
    country: "South Africa",
    timezone: "Africa/Johannesburg",
    cities: [
      "Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth", "Bloemfontein", "East London"
    ]
  },
  {
    country: "Brazil",
    timezone: "America/Sao_Paulo",
    cities: [
      "São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza", "Belo Horizonte", "Curitiba", "Manaus"
    ]
  }
];

export default countriesData;
