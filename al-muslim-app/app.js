/* As Salah App: times from the free Aladhan API (https://aladhan.com/prayer-times-api) */
(() => {
  'use strict';

  // [city, urdu name, lat, lng, optional timezone]
  const C = (id, en, ur, m, sch, tz, cities) => ({
    id, en, ur, m, s: sch,
    cities: cities.map(([n, u, lat, lng, z]) => ({ id: n, en: n, ur: u || n, lat, lng, tz: z || tz }))
  });
  const COUNTRIES = [
    C('PK', 'Pakistan', 'پاکستان', 1, 1, 'Asia/Karachi', [
      ['Islamabad','اسلام آباد',33.6844,73.0479], ['Faisalabad','فیصل آباد',31.4504,73.1350], ['Lahore','لاہور',31.5204,74.3587], ['Karachi','کراچی',24.8607,67.0011], ['Rawalpindi','راولپنڈی',33.5651,73.0169], ['Multan','ملتان',30.1575,71.5249],
      ['Peshawar','پشاور',34.0151,71.5249], ['Quetta','کوئٹہ',30.1798,66.9750], ['Sialkot','سیالکوٹ',32.4945,74.5229],
      ['Gujranwala','گوجرانوالہ',32.1877,74.1945], ['Hyderabad','حیدرآباد',25.3960,68.3578], ['Bahawalpur','بہاولپور',29.3956,71.6836],
      ['Sargodha','سرگودھا',32.0836,72.6711], ['Gilgit','گلگت',35.9208,74.3080], ['Skardu','سکردو',35.2971,75.6333]]),
    C('KS', 'Kashmir', 'کشمیر', 1, 1, 'Asia/Karachi', [
      ['Muzaffarabad','مظفرآباد',34.3700,73.4711], ['Mirpur','میرپور',33.1478,73.7519], ['Rawalakot','راولاکوٹ',33.8578,73.7604],
      ['Kotli','کوٹلی',33.5184,73.9020], ['Srinagar','سری نگر',34.0837,74.7973,'Asia/Kolkata'],
      ['Baramulla','بارہمولہ',34.2090,74.3420,'Asia/Kolkata'], ['Anantnag','اننت ناگ',33.7311,75.1487,'Asia/Kolkata'],
      ['Jammu','جموں',32.7266,74.8570,'Asia/Kolkata']]),
    C('IN', 'India', 'بھارت', 1, 1, 'Asia/Kolkata', [
      ['Delhi','دہلی',28.6139,77.2090], ['Mumbai','ممبئی',19.0760,72.8777], ['Hyderabad','حیدرآباد',17.3850,78.4867],
      ['Kolkata','کولکتہ',22.5726,88.3639], ['Lucknow','لکھنؤ',26.8467,80.9462], ['Bengaluru',null,12.9716,77.5946], ['Chennai',null,13.0827,80.2707]]),
    C('BD', 'Bangladesh', 'بنگلہ دیش', 1, 1, 'Asia/Dhaka', [
      ['Dhaka','ڈھاکہ',23.8103,90.4125], ['Chittagong',null,22.3569,91.7832], ['Sylhet',null,24.8949,91.8687], ['Rajshahi',null,24.3745,88.6042]]),
    C('AF', 'Afghanistan', 'افغانستان', 1, 1, 'Asia/Kabul', [
      ['Kabul','کابل',34.5553,69.2075], ['Kandahar','قندھار',31.6289,65.7372], ['Herat','ہرات',34.3529,62.2040], ['Mazar-i-Sharif',null,36.7090,67.1109]]),
    C('SA', 'Saudi Arabia', 'سعودی عرب', 4, 0, 'Asia/Riyadh', [
      ['Makkah','مکہ مکرمہ',21.3891,39.8579], ['Madinah','مدینہ منورہ',24.5247,39.5692], ['Riyadh','ریاض',24.7136,46.6753],
      ['Jeddah','جدہ',21.4858,39.1925], ['Dammam','دمام',26.4207,50.0888]]),
    C('AE', 'United Arab Emirates', 'متحدہ عرب امارات', 16, 0, 'Asia/Dubai', [
      ['Dubai','دبئی',25.2048,55.2708], ['Abu Dhabi','ابوظہبی',24.4539,54.3773], ['Sharjah','شارجہ',25.3463,55.4209]]),
    C('QA', 'Qatar', 'قطر', 10, 0, 'Asia/Qatar', [['Doha','دوحہ',25.2854,51.5310]]),
    C('KW', 'Kuwait', 'کویت', 9, 0, 'Asia/Kuwait', [['Kuwait City','کویت سٹی',29.3759,47.9774]]),
    C('OM', 'Oman', 'عمان', 8, 0, 'Asia/Muscat', [['Muscat','مسقط',23.5880,58.3829]]),
    C('EG', 'Egypt', 'مصر', 5, 0, 'Africa/Cairo', [
      ['Cairo','قاہرہ',30.0444,31.2357], ['Alexandria','اسکندریہ',31.2001,29.9187], ['Giza','جیزہ',30.0131,31.2089]]),
    C('TR', 'Turkey', 'ترکی', 13, 0, 'Europe/Istanbul', [
      ['Istanbul','استنبول',41.0082,28.9784], ['Ankara','انقرہ',39.9334,32.8597], ['Izmir',null,38.4237,27.1428]]),
    C('IR', 'Iran', 'ایران', 7, 0, 'Asia/Tehran', [
      ['Tehran','تہران',35.6892,51.3890], ['Mashhad','مشہد',36.2605,59.6168], ['Isfahan','اصفہان',32.6546,51.6680], ['Qom','قم',34.6399,50.8759]]),
    C('IQ', 'Iraq', 'عراق', 3, 0, 'Asia/Baghdad', [
      ['Baghdad','بغداد',33.3152,44.3661], ['Najaf','نجف',31.9960,44.3149], ['Karbala','کربلا',32.6160,44.0249], ['Basra','بصرہ',30.5085,47.7835]]),
    C('JO', 'Jordan', 'اردن', 23, 0, 'Asia/Amman', [['Amman','عمّان',31.9454,35.9284]]),
    C('MY', 'Malaysia', 'ملائیشیا', 17, 0, 'Asia/Kuala_Lumpur', [
      ['Kuala Lumpur','کوالالمپور',3.1390,101.6869], ['Penang',null,5.4164,100.3327], ['Johor Bahru',null,1.4927,103.7414]]),
    C('ID', 'Indonesia', 'انڈونیشیا', 20, 0, 'Asia/Jakarta', [
      ['Jakarta','جکارتہ',-6.2088,106.8456], ['Surabaya',null,-7.2575,112.7521], ['Bandung',null,-6.9175,107.6191], ['Makassar',null,-5.1477,119.4327,'Asia/Makassar']]),
    C('SG', 'Singapore', 'سنگاپور', 11, 0, 'Asia/Singapore', [['Singapore','سنگاپور',1.3521,103.8198]]),
    C('GB', 'United Kingdom', 'برطانیہ', 3, 0, 'Europe/London', [
      ['London','لندن',51.5072,-0.1276], ['Birmingham','برمنگھم',52.4862,-1.8904], ['Manchester','مانچسٹر',53.4808,-2.2426],
      ['Glasgow','گلاسگو',55.8642,-4.2518], ['Bradford',null,53.7960,-1.7594]]),
    C('US', 'United States', 'امریکہ', 2, 0, 'America/New_York', [
      ['New York','نیو یارک',40.7128,-74.0060], ['Chicago','شکاگو',41.8781,-87.6298,'America/Chicago'],
      ['Houston','ہیوسٹن',29.7604,-95.3698,'America/Chicago'], ['Dallas','ڈیلس',32.7767,-96.7970,'America/Chicago'],
      ['Los Angeles','لاس اینجلس',34.0522,-118.2437,'America/Los_Angeles']]),
    C('CA', 'Canada', 'کینیڈا', 2, 0, 'America/Toronto', [
      ['Toronto','ٹورنٹو',43.6532,-79.3832], ['Montreal',null,45.5019,-73.5674], ['Calgary',null,51.0447,-114.0719,'America/Edmonton'],
      ['Vancouver','وینکوور',49.2827,-123.1207,'America/Vancouver']]),
    C('AU', 'Australia', 'آسٹریلیا', 3, 0, 'Australia/Sydney', [
      ['Sydney','سڈنی',-33.8688,151.2093], ['Melbourne','میلبورن',-37.8136,144.9631,'Australia/Melbourne'],
      ['Brisbane',null,-27.4698,153.0251,'Australia/Brisbane'], ['Perth','پرتھ',-31.9505,115.8605,'Australia/Perth']]),
    C('DE', 'Germany', 'جرمنی', 3, 0, 'Europe/Berlin', [
      ['Berlin','برلن',52.5200,13.4050], ['Munich',null,48.1351,11.5820], ['Frankfurt',null,50.1109,8.6821], ['Cologne',null,50.9375,6.9603]]),
    C('FR', 'France', 'فرانس', 12, 0, 'Europe/Paris', [
      ['Paris','پیرس',48.8566,2.3522], ['Marseille',null,43.2965,5.3698], ['Lyon',null,45.7640,4.8357]]),
    C('ZA', 'South Africa', 'جنوبی افریقہ', 3, 0, 'Africa/Johannesburg', [
      ['Johannesburg',null,-26.2041,28.0473], ['Cape Town','کیپ ٹاؤن',-33.9249,18.4241], ['Durban',null,-29.8587,31.0218]]),
    C('NG', 'Nigeria', 'نائیجیریا', 3, 0, 'Africa/Lagos', [
      ['Lagos',null,6.5244,3.3792], ['Abuja',null,9.0765,7.3986], ['Kano',null,12.0022,8.5920]]),
    C('MA', 'Morocco', 'مراکش', 21, 0, 'Africa/Casablanca', [
      ['Casablanca',null,33.5731,-7.5898], ['Rabat',null,34.0209,-6.8416], ['Marrakesh',null,31.6295,-7.9811]]),
    C('AL','Albania','البانیہ',3,0,'Europe/Tirane',[['Tirana','ترانا',41.3275,19.8187]]),
    C('DZ','Algeria','الجزائر',19,0,'Africa/Algiers',[['Algiers','الجزائر',36.7538,3.0588],['Oran',null,35.6971,-0.6308]]),
    C('AZ','Azerbaijan','آذربائیجان',3,0,'Asia/Baku',[['Baku','باکو',40.4093,49.8671]]),
    C('BH','Bahrain','بحرین',8,0,'Asia/Bahrain',[['Manama','منامہ',26.2285,50.5860]]),
    C('BA','Bosnia and Herzegovina','بوسنیا و ہرزیگووینا',3,0,'Europe/Sarajevo',[['Sarajevo','سرائیوو',43.8563,18.4131]]),
    C('BN','Brunei','برونائی',17,0,'Asia/Brunei',[['Bandar Seri Begawan',null,4.9031,114.9398]]),
    C('BF','Burkina Faso','برکینا فاسو',3,0,'Africa/Ouagadougou',[['Ouagadougou',null,12.3714,-1.5197]]),
    C('TD','Chad','چاڈ',3,0,'Africa/Ndjamena',[["N'Djamena",null,12.1348,15.0557]]),
    C('DJ','Djibouti','جبوتی',3,0,'Africa/Djibouti',[['Djibouti',null,11.8251,42.5903]]),
    C('ET','Ethiopia','ایتھوپیا',3,0,'Africa/Addis_Ababa',[['Addis Ababa',null,9.0300,38.7400]]),
    C('GM','Gambia','گیمبیا',3,0,'Africa/Banjul',[['Banjul',null,13.4549,-16.5790]]),
    C('GN','Guinea','گنی',3,0,'Africa/Conakry',[['Conakry',null,9.6412,-13.5784]]),
    C('KZ','Kazakhstan','قازقستان',3,1,'Asia/Almaty',[['Astana',null,51.1694,71.4491],['Almaty',null,43.2220,76.8512]]),
    C('KE','Kenya','کینیا',3,0,'Africa/Nairobi',[['Nairobi','نیروبی',-1.2921,36.8219],['Mombasa',null,-4.0435,39.6682]]),
    C('KG','Kyrgyzstan','کرغزستان',3,1,'Asia/Bishkek',[['Bishkek',null,42.8746,74.5698]]),
    C('LB','Lebanon','لبنان',3,0,'Asia/Beirut',[['Beirut','بیروت',33.8938,35.5018]]),
    C('LY','Libya','لیبیا',3,0,'Africa/Tripoli',[['Tripoli','طرابلس',32.8872,13.1913]]),
    C('MV','Maldives','مالدیپ',3,0,'Indian/Maldives',[['Male','مالے',4.1755,73.5093]]),
    C('ML','Mali','مالی',3,0,'Africa/Bamako',[['Bamako',null,12.6392,-8.0029]]),
    C('MR','Mauritania','موریطانیہ',3,0,'Africa/Nouakchott',[['Nouakchott',null,18.0735,-15.9582]]),
    C('MM','Myanmar','میانمار',3,1,'Asia/Yangon',[['Yangon',null,16.8409,96.1735]]),
    C('NE','Niger','نائجر',3,0,'Africa/Niamey',[['Niamey',null,13.5116,2.1254]]),
    C('PS','Palestine','فلسطین',3,0,'Asia/Gaza',[['Al-Quds (Jerusalem)','القدس',31.7683,35.2137],['Gaza','غزہ',31.5017,34.4668],['Ramallah','رام اللہ',31.9038,35.2034],['Hebron','الخلیل',31.5326,35.0998],['Nablus','نابلس',32.2211,35.2544],['Rafah','رفح',31.2969,34.2435],['Khan Younis','خان یونس',31.3462,34.3063]]),
    C('SN','Senegal','سینیگال',3,0,'Africa/Dakar',[['Dakar','ڈاکار',14.7167,-17.4677]]),
    C('SL','Sierra Leone','سیرالیون',3,0,'Africa/Freetown',[['Freetown',null,8.4657,-13.2317]]),
    C('SO','Somalia','صومالیہ',3,0,'Africa/Mogadishu',[['Mogadishu','موغادیشو',2.0469,45.3182]]),
    C('LK','Sri Lanka','سری لنکا',1,0,'Asia/Colombo',[['Colombo','کولمبو',6.9271,79.8612]]),
    C('SD','Sudan','سوڈان',3,0,'Africa/Khartoum',[['Khartoum','خرطوم',15.5007,32.5599]]),
    C('SY','Syria','شام',3,0,'Asia/Damascus',[['Damascus','دمشق',33.5138,36.2765],['Aleppo','حلب',36.2021,37.1343]]),
    C('TJ','Tajikistan','تاجکستان',3,1,'Asia/Dushanbe',[['Dushanbe',null,38.5598,68.7870]]),
    C('TZ','Tanzania','تنزانیہ',3,0,'Africa/Dar_es_Salaam',[['Dar es Salaam',null,-6.7924,39.2083]]),
    C('TN','Tunisia','تیونس',18,0,'Africa/Tunis',[['Tunis','تیونس',36.8065,10.1815]]),
    C('TM','Turkmenistan','ترکمانستان',3,1,'Asia/Ashgabat',[['Ashgabat',null,37.9601,58.3261]]),
    C('UG','Uganda','یوگنڈا',3,0,'Africa/Kampala',[['Kampala','کمپالا',0.3476,32.5825]]),
    C('UZ','Uzbekistan','ازبکستان',3,1,'Asia/Tashkent',[['Tashkent','تاشقند',41.2995,69.2401],['Samarkand','سمرقند',39.6542,66.9597]]),
    C('YE','Yemen','یمن',3,0,'Asia/Aden',[['Sanaa','صنعاء',15.3694,44.1910],['Aden','عدن',12.7855,45.0187]]),
    C('NP','Nepal','نیپال',1,1,'Asia/Kathmandu',[['Kathmandu','کھٹمنڈو',27.7172,85.3240]]),
    C('PH','Philippines','فلپائن',3,0,'Asia/Manila',[['Manila','منیلا',14.5995,120.9842]]),
    C('TH','Thailand','تھائی لینڈ',3,0,'Asia/Bangkok',[['Bangkok','بینکاک',13.7563,100.5018]]),
    C('VN','Vietnam','ویتنام',3,0,'Asia/Ho_Chi_Minh',[['Hanoi',null,21.0285,105.8542],['Ho Chi Minh City',null,10.8231,106.6297]]),
    C('CN','China','چین',3,1,'Asia/Shanghai',[['Beijing','بیجنگ',39.9042,116.4074],['Shanghai','شنگھائی',31.2304,121.4737],['Urumqi',null,43.8256,87.6168,'Asia/Urumqi']]),
    C('HK','Hong Kong','ہانگ کانگ',3,0,'Asia/Hong_Kong',[['Hong Kong',null,22.3193,114.1694]]),
    C('JP','Japan','جاپان',3,0,'Asia/Tokyo',[['Tokyo','ٹوکیو',35.6762,139.6503]]),
    C('KR','South Korea','جنوبی کوریا',3,0,'Asia/Seoul',[['Seoul','سیول',37.5665,126.9780]]),
    C('RU','Russia','روس',14,1,'Europe/Moscow',[['Moscow','ماسکو',55.7558,37.6173],['Kazan',null,55.7887,49.1221],['Saint Petersburg',null,59.9311,30.3609]]),
    C('UA','Ukraine','یوکرین',3,0,'Europe/Kyiv',[['Kyiv',null,50.4501,30.5234]]),
    C('GE','Georgia','جارجیا',3,0,'Asia/Tbilisi',[['Tbilisi',null,41.7151,44.8271]]),
    C('ES','Spain','سپین',3,0,'Europe/Madrid',[['Madrid','میڈرڈ',40.4168,-3.7038],['Barcelona',null,41.3874,2.1686]]),
    C('PT','Portugal','پرتگال',3,0,'Europe/Lisbon',[['Lisbon',null,38.7223,-9.1393]]),
    C('IT','Italy','اٹلی',3,0,'Europe/Rome',[['Rome','روم',41.9028,12.4964],['Milan',null,45.4642,9.1900]]),
    C('NL','Netherlands','ہالینڈ',3,0,'Europe/Amsterdam',[['Amsterdam','ایمسٹرڈیم',52.3676,4.9041],['Rotterdam',null,51.9244,4.4777]]),
    C('BE','Belgium','بیلجیم',3,0,'Europe/Brussels',[['Brussels',null,50.8503,4.3517]]),
    C('SE','Sweden','سویڈن',3,0,'Europe/Stockholm',[['Stockholm','اسٹاک ہوم',59.3293,18.0686]]),
    C('NO','Norway','ناروے',3,0,'Europe/Oslo',[['Oslo','اوسلو',59.9139,10.7522]]),
    C('DK','Denmark','ڈنمارک',3,0,'Europe/Copenhagen',[['Copenhagen',null,55.6761,12.5683]]),
    C('FI','Finland','فن لینڈ',3,0,'Europe/Helsinki',[['Helsinki',null,60.1699,24.9384]]),
    C('CH','Switzerland','سوئٹزرلینڈ',3,0,'Europe/Zurich',[['Zurich',null,47.3769,8.5417]]),
    C('AT','Austria','آسٹریا',3,0,'Europe/Vienna',[['Vienna','ویانا',48.2082,16.3738]]),
    C('IE','Ireland','آئرلینڈ',3,0,'Europe/Dublin',[['Dublin','ڈبلن',53.3498,-6.2603]]),
    C('PL','Poland','پولینڈ',3,0,'Europe/Warsaw',[['Warsaw',null,52.2297,21.0122]]),
    C('CZ','Czechia','چیک جمہوریہ',3,0,'Europe/Prague',[['Prague',null,50.0755,14.4378]]),
    C('RO','Romania','رومانیہ',3,0,'Europe/Bucharest',[['Bucharest',null,44.4268,26.1025]]),
    C('BG','Bulgaria','بلغاریہ',3,0,'Europe/Sofia',[['Sofia',null,42.6977,23.3219]]),
    C('MK','North Macedonia','شمالی مقدونیہ',3,0,'Europe/Skopje',[['Skopje',null,41.9981,21.4254]]),
    C('GR','Greece','یونان',3,0,'Europe/Athens',[['Athens','ایتھنز',37.9838,23.7275]]),
    C('NZ','New Zealand','نیوزی لینڈ',3,0,'Pacific/Auckland',[['Auckland',null,-36.8485,174.7633],['Wellington',null,-41.2866,174.7756]]),
    C('FJ','Fiji','فجی',3,0,'Pacific/Fiji',[['Suva',null,-18.1416,178.4419]]),
    C('GH','Ghana','گھانا',3,0,'Africa/Accra',[['Accra','اکرا',5.6037,-0.1870]]),
    C('CI','Ivory Coast','آئیوری کوسٹ',3,0,'Africa/Abidjan',[['Abidjan',null,5.3600,-4.0083]]),
    C('CM','Cameroon','کیمرون',3,0,'Africa/Douala',[['Douala',null,4.0511,9.7679],['Yaounde',null,3.8480,11.5021]]),
    C('MU','Mauritius','ماریشس',3,0,'Indian/Mauritius',[['Port Louis',null,-20.1609,57.5012]]),
    C('BR','Brazil','برازیل',3,0,'America/Sao_Paulo',[['Sao Paulo',null,-23.5505,-46.6333],['Brasilia',null,-15.7939,-47.8828]]),
    C('AR','Argentina','ارجنٹائن',3,0,'America/Argentina/Buenos_Aires',[['Buenos Aires',null,-34.6037,-58.3816]]),
    C('MX','Mexico','میکسیکو',2,0,'America/Mexico_City',[['Mexico City','میکسیکو سٹی',19.4326,-99.1332]]),
    C('CO','Colombia','کولمبیا',3,0,'America/Bogota',[['Bogota',null,4.7110,-74.0721]]),
    C('CL','Chile','چلی',3,0,'America/Santiago',[['Santiago',null,-33.4489,-70.6693]]),
    C('PE','Peru','پیرو',3,0,'America/Lima',[['Lima',null,-12.0464,-77.0428]]),
    C('TT','Trinidad and Tobago','ٹرینیڈاڈ و ٹوباگو',2,0,'America/Port_of_Spain',[['Port of Spain',null,10.6549,-61.5019]]),
    C('GY','Guyana','گیانا',2,0,'America/Guyana',[['Georgetown',null,6.8013,-58.1551]]),
    C('SR','Suriname','سورینام',2,0,'America/Paramaribo',[['Paramaribo',null,5.8520,-55.2038]])
  ];

  // Aladhan calculation method ids
  const METHODS = {
    1:{en:'Karachi (Univ. of Islamic Sciences)', ur:'کراچی (جامعہ علوم اسلامیہ)'},
    3:{en:'Muslim World League', ur:'مسلم ورلڈ لیگ'},
    2:{en:'ISNA (North America)', ur:'ISNA (شمالی امریکہ)'},
    4:{en:'Umm al-Qura (Makkah)', ur:'ام القریٰ (مکہ)'},
    5:{en:'Egyptian General Authority', ur:'مصری اتھارٹی'},
    7:{en:'Tehran (Geophysics Inst.)', ur:'تہران'},
    8:{en:'Gulf Region', ur:'خلیجی ممالک'},
    9:{en:'Kuwait', ur:'کویت'},
    10:{en:'Qatar', ur:'قطر'},
    11:{en:'Singapore (MUIS)', ur:'سنگاپور'},
    12:{en:'France (UOIF)', ur:'فرانس'},
    13:{en:'Turkey (Diyanet)', ur:'ترکی (دیانت)'},
    16:{en:'Dubai', ur:'دبئی'},
    17:{en:'Malaysia (JAKIM)', ur:'ملائیشیا'},
    20:{en:'Indonesia (Kemenag)', ur:'انڈونیشیا'},
    21:{en:'Morocco', ur:'مراکش'},
    14:{en:'Russia (Spiritual Admin.)', ur:'روس'},
    18:{en:'Tunisia', ur:'تیونس'},
    19:{en:'Algeria', ur:'الجزائر'},
    23:{en:'Jordan', ur:'اردن'}
  };

  const ALARM_GRACE_SEC = 120; // ring even if the tick runs up to 2 min late
  const ALARM2_DELAY_MIN = 10; // second alarm: minutes after each prayer time
  const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const ORDER = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  const TEXT = {
    ur: {
      names: { Fajr:'فجر', Sunrise:'طلوعِ آفتاب', Dhuhr:'ظہر', Asr:'عصر', Maghrib:'مغرب', Isha:'عشاء' },
      next:'اگلی نماز', tomorrow:'کل', at:'وقت', myloc:'میری لوکیشن', settings:'ترتیبات',
      method:'حساب کا طریقہ', asr:'عصر', hanafi:'حنفی', shafi:'شافعی / جمہور',
      country:'ملک', other:'کوئی اور شہر تلاش کریں…', otherCountry:'دیگر',
      searchPh:'شہر کا نام لکھیں', searching:'تلاش ہو رہی ہے…', noResults:'کوئی نتیجہ نہیں ملا', searchFail:'تلاش نہیں ہو سکی۔ انٹرنیٹ چیک کریں۔',
      alert:'نماز کے وقت الرٹ', loading:'اوقات لوڈ ہو رہے ہیں…', error:'اوقات لوڈ نہیں ہو سکے', retry:'دوبارہ کوشش کریں',
      time:'کا وقت ہو گیا ہے', locFail:'لوکیشن نہیں ملی۔ فہرست سے شہر چنیں۔', myCity:'میری لوکیشن', lang:'EN',
      cached:'محفوظ شدہ اوقات', hijriSuffix:'ھ',
      sound:'آواز 1 (نماز کے وقت)', alarm2:'دوسرا الارم', delay:'نماز کے کتنے منٹ بعد', url2:'دوسرے الارم کا لنک', after:'منٹ بعد الارم', sAdhan:'اذان', sBeep:'گھنٹی', sOff:'خاموش', testAdhan:'اذان ٹیسٹ', testAlarm:'الارم ٹیسٹ', stopAdhan:'اذان روکیں', stopAlarm:'الارم روکیں', stop:'روکیں',
      url:'آواز 1 کا لنک (اختیاری)', noFile:'آڈیو فائل نہیں ملی، گھنٹی بجائی گئی۔ sounds فولڈر میں adhan.mp3 اور alarm.mp3 رکھیں۔',
      soundBlocked:'براؤزر نے آواز روک دی ہے۔ اسے چالو کرنے کے لیے ایپ میں ایک بار کہیں ٹیپ کریں۔'
    },
    en: {
      names: { Fajr:'Fajr', Sunrise:'Sunrise', Dhuhr:'Dhuhr', Asr:'Asr', Maghrib:'Maghrib', Isha:'Isha' },
      next:'Next prayer', tomorrow:'tomorrow', at:'at', myloc:'Use my location', settings:'Settings',
      method:'Calculation method', asr:'Asr', hanafi:'Hanafi', shafi:'Shafi / majority',
      country:'Country', other:'Search another city…', otherCountry:'Other',
      searchPh:'Type a city name', searching:'Searching…', noResults:'No results found', searchFail:'Search failed. Check your internet.',
      alert:'Alert at prayer time', loading:'Loading prayer times…', error:'Could not load prayer times', retry:'Try again',
      time:'time has come', locFail:'Could not get your location. Pick a city from the list.', myCity:'My location', lang:'اردو',
      cached:'Saved times', hijriSuffix:' AH',
      sound:'Sound 1 (at prayer time)', alarm2:'Second alarm', delay:'Minutes after prayer time', url2:'Link for second alarm', after:'min after: reminder', sAdhan:'Adhan', sBeep:'Bell', sOff:'Off', testAdhan:'Test Adhan', testAlarm:'Test Reminder', stopAdhan:'Stop Adhan', stopAlarm:'Stop Reminder', stop:'Stop',
      url:'Link for sound 1 (optional)', playing:'Playing…', noFile:'Audio file not found, played the bell instead. Put adhan.mp3 and alarm.mp3 in the sounds folder.',
      soundBlocked:'Sound is blocked by the browser. Tap anywhere in this app once to enable it.'
    }
  };

  const $ = (s) => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  const TZ_ALIAS = {
    'Asia/Dacca': 'Asia/Dhaka',
    'Asia/Calcutta': 'Asia/Kolkata',
    'Asia/Saigon': 'Asia/Ho_Chi_Minh',
    'Asia/Katmandu': 'Asia/Kathmandu',
    'Asia/Rangoon': 'Asia/Yangon',
    'Asia/Ujung_Pandang': 'Asia/Makassar',
    'Europe/Kiev': 'Europe/Kyiv',
    'US/Eastern': 'America/New_York',
    'US/Central': 'America/Chicago',
    'US/Pacific': 'America/Los_Angeles',
    'Canada/Eastern': 'America/Toronto',
    'Canada/Pacific': 'America/Vancouver',
    'Australia/ACT': 'Australia/Sydney'
  };
  function detectByTimezone() {
    try {
      const raw = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (!raw) return null;
      const tz = TZ_ALIAS[raw] || raw;
      for (const c of COUNTRIES) {
        const hit = c.cities.find((ct) => ct.tz === tz);
        if (hit) return { country: c.id, cityId: hit.id, method: c.m, school: c.s, tz };
      }
    } catch {}
    return null;
  }

  const savedSettings = store.get('nt:settings', {});
  const autoTz = !savedSettings.manualLoc ? detectByTimezone() : null;
  const S = Object.assign(
    { lang:'en', country:'PK', cityId:'Islamabad', method:1, school:1, alerts:false, alertsSince:0, alertVol:0, prayerVol:0.10, volVer:3, timeVoice:false, custom:null, manualLoc:false },
    savedSettings,
    autoTz ? { country: autoTz.country, cityId: autoTz.cityId, method: autoTz.method, school: autoTz.school, custom: null } : {}
  );
  S.lang = 'en'; // English only
  if (S.volVer !== 3) { S.alertVol = 0; S.prayerVol = S.prayerVol ?? 0.10; S.volVer = 3; }
  if (typeof S.alertVol !== 'number' || Number.isNaN(S.alertVol)) S.alertVol = 0;
  if (typeof S.timeVoice !== 'boolean') S.timeVoice = false;
  if (typeof S.prayerVol !== 'number' || Number.isNaN(S.prayerVol)) S.prayerVol = 0.10;
  S.alertVol = Math.min(1, Math.max(0, S.alertVol));
  S.prayerVol = Math.min(1, Math.max(0, S.prayerVol));
  delete S.notify; // old setting defaulted to ON; `alerts` starts OFF for everyone
  const save = () => store.set('nt:settings', S);

  const T = () => TEXT[S.lang];
  const T2 = () => TEXT[S.lang === 'ur' ? 'en' : 'ur'];

  let place = null, today = null, tomorrow = null, loadedYmd = null, usedCache = false, retryTimer = null;
  window.amPlace = () => place;
  let audioCtx = null, master = null, toastTimer = null;
  let displayMode = 'NORMAL'; // Free4Talk DISPLAY_MODE: NORMAL | MINIMIZED (MINIMIZED => all audio muted)
  const isMinimized = () => displayMode === 'MINIMIZED';

  /* ---------- time helpers (always in the selected city's timezone) ---------- */
  const clockFmtCache = new Map();
  function clock(tz) {
    let df = clockFmtCache.get(tz);
    if (!df) {
      df = new Intl.DateTimeFormat('en-CA', {
        timeZone: tz, year:'numeric', month:'2-digit', day:'2-digit',
        hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'
      });
      clockFmtCache.set(tz, df);
    }
    const parts = df.formatToParts(new Date());
    let y = '', m = '', d = '', h = 0, mi = 0, s = 0;
    for (const p of parts) {
      if (p.type === 'year') y = p.value;
      else if (p.type === 'month') m = p.value;
      else if (p.type === 'day') d = p.value;
      else if (p.type === 'hour') h = +p.value;
      else if (p.type === 'minute') mi = +p.value;
      else if (p.type === 'second') s = +p.value;
    }
    return { ymd:`${y}-${m}-${d}`, sec:h * 3600 + mi * 60 + s };
  }
  function addDay(ymd, n) {
    const [y, m, d] = ymd.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
  }
  const apiDate = (ymd) => ymd.split('-').reverse().join('-');
  const pad = (n) => String(n).padStart(2, '0');
  function fmt(sec) {
    sec = ((sec % 86400) + 86400) % 86400;
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`;
  }
  const hms = (s) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

  /* ---------- API ---------- */
  const toSec = (s) => { const m = /(\d{1,2}):(\d{2})/.exec(s); return +m[1] * 3600 + +m[2] * 60; };

  async function fetchDay(pl, ymd) {
    const key = `nt:${pl.lat.toFixed(3)},${pl.lng.toFixed(3)}:${S.method}:${S.school}:${ymd}`;
    const hit = store.get(key);
    if (hit) { usedCache = true; return hit; }
    const url = `https://api.aladhan.com/v1/timings/${apiDate(ymd)}?latitude=${pl.lat}&longitude=${pl.lng}&method=${S.method}&school=${S.school}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const d = (await res.json()).data;
    const times = {};
    ORDER.forEach((n) => { times[n] = toSec(d.timings[n]); });
    const out = {
      times, tz: d.meta.timezone,
      hijri: { day: d.date.hijri.day, en: d.date.hijri.month.en, ar: d.date.hijri.month.ar, year: d.date.hijri.year }
    };
    store.set(key, out);
    usedCache = false;
    return out;
  }

  function cleanOldCache() {
    try {
      const oldest = addDay(clock(Intl.DateTimeFormat().resolvedOptions().timeZone).ymd, -2);
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith('nt:') && k !== 'nt:settings' && k !== 'nt:fired' && k !== 'nt:pending' && k !== 'nt:place' && k.split(':').pop() < oldest) localStorage.removeItem(k);
      });
    } catch {}
  }

  /* ---------- loading ---------- */
  const countryObj = () => COUNTRIES.find((c) => c.id === S.country) || null;
  function currentPlace() {
    if (S.cityId === 'custom' && S.custom) return S.custom;
    const list = (countryObj() || COUNTRIES[0]).cities;
    return list.find((c) => c.id === S.cityId) || list[0];
  }

  // Alerts belong to one city: when it changes, drop the old city's reminder and sound.
  function resetOnPlaceChange() {
    const key = `${place.lat},${place.lng}`;
    if (store.get('nt:place', key) !== key) {
      pending = []; savePending(); missed = null;
      stopSound(); $('#toast').hidden = true; // old city's sound and message, including tests
      if (S.alerts) { S.alertsSince = Date.now(); save(); }
    }
    store.set('nt:place', key);
  }

  let loadId = 0; // only the newest city/method request may set the times
  async function load() {
    const mine = ++loadId;
    place = currentPlace();
    resetOnPlaceChange();
    today = tomorrow = null;
    $('#navName').textContent = '—'; $('#navLeft').textContent = '--:--:--'; // never show the old city's time
    clearTimeout(retryTimer);
    setStatus('loading');
    try {
      const tz = place.tz || Intl.DateTimeFormat().resolvedOptions().timeZone;
      let ymd = clock(tz).ymd;
      let data = await fetchDay(place, ymd);
      if (mine !== loadId) return;
      if (data.tz && data.tz !== place.tz) { // the API knows the real timezone
        place.tz = data.tz;
        if (S.cityId === 'custom') save();
        const real = clock(place.tz).ymd;
        if (real !== ymd) { ymd = real; data = await fetchDay(place, ymd); }
        if (mine !== loadId) return;
      }
      today = data; loadedYmd = ymd;
      renderList(); renderDates(); setStatus(usedCache ? 'cached' : 'ok');
      tick();
      fetchDay(place, addDay(ymd, 1)).then((d) => { if (mine === loadId) tomorrow = d; }).catch(() => {});
    } catch (e) {
      if (mine !== loadId) return;
      console.error(e);
      setStatus('error');
      retryTimer = setTimeout(load, 60000);
    }
  }

  /* ---------- rendering ---------- */
  function setStatus(kind) {
    const el = $('#status');
    el.className = '';
    if (kind === 'loading') el.textContent = T().loading;
    else if (kind === 'cached') el.textContent = T().cached;
    else if (kind === 'error') {
      el.className = 'err';
      el.innerHTML = `${T().error} · <button type="button" id="retry">${T().retry}</button>`;
      $('#retry').onclick = load;
    } else el.textContent = '';
  }

  function renderDates() {
    if (!today) return;
    const h = today.hijri;
    const hij = S.lang === 'ur' ? `${h.day} ${h.ar} ${h.year}${T().hijriSuffix}` : `${h.day} ${h.en} ${h.year}${T().hijriSuffix}`;
    const greg = new Intl.DateTimeFormat(S.lang === 'ur' ? 'ur-PK' : 'en-GB', {
      timeZone: place.tz, weekday:'long', day:'numeric', month:'long', year:'numeric'
    }).format(new Date());
    $('#dates').textContent = `${greg} · ${hij}`;
  }

  function renderList() {
    if (!today) return;
    $('#list').innerHTML = ORDER.map((n) => `
      <li data-n="${n}" class="${n === 'Sunrise' ? 'minor' : ''}">
        <div class="nm"><span class="p">${T().names[n]}</span></div>
        <time>${fmt(today.times[n])}</time>
      </li>`).join('');

    // Professional Islamic solar arc with glow fill, horizon line, and prayer labels
    const f = (t) => (t - today.times.Fajr) / (today.times.Isha - today.times.Fajr);
    const dots = PRAYERS.map((n, i) => {
      const p = pt(f(today.times[n]));
      const lx = Number(p.x) + (i === 0 ? 4 : i === 4 ? -4 : 0);
      const ly = Number(p.y) + (i === 0 || i === 4 ? 17 : -11);
      return `<circle class="dot" data-n="${n}" cx="${p.x}" cy="${p.y}" r="5.5"/><text class="arc-lbl" x="${lx}" y="${ly}" text-anchor="middle">${n}</text>`;
    }).join('');
    $('#arc').innerHTML = `
      <defs>
        <linearGradient id="arcFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e2b857" stop-opacity=".22"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="arcStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#10b981"/>
          <stop offset="55%" stop-color="#e2b857"/>
          <stop offset="100%" stop-color="#f7e2a8"/>
        </linearGradient>
      </defs>
      <path d="M30 118 A150 96 0 0 1 330 118 Z" fill="url(#arcFill)"/>
      <line x1="18" y1="118" x2="342" y2="118" stroke="rgba(255,255,255,.14)" stroke-width="1" stroke-dasharray="3 4"/>
      <path class="track" d="M30 118 A150 96 0 0 1 330 118" fill="none" stroke-width="3" stroke-linecap="round"/>
      <path id="prog" class="prog" d="M30 118 A150 96 0 0 1 330 118" fill="none" stroke="url(#arcStroke)" stroke-width="3.6" stroke-linecap="round" pathLength="1" stroke-dasharray="0 1"/>
      ${dots}
      <circle id="sun" class="sun" cx="30" cy="118" r="8.5"/>`;
  }

  function pt(f) {
    f = Math.min(1, Math.max(0, f));
    return { x:(180 - 150 * Math.cos(Math.PI * f)).toFixed(1), y:(118 - 96 * Math.sin(Math.PI * f)).toFixed(1) };
  }

  /* ---------- per-second update ---------- */
  const navNameEl = $('#navName'), navLeftEl = $('#navLeft'), prayerEl = $('#prayer');
  let lastNextKey = '';
  function tick(forcePanel = false) {
    if (!today || !place) { checkAlerts(null); return; }
    const c = clock(place.tz);
    checkAlerts(c.ymd === loadedYmd ? c : null);
    if (c.ymd !== loadedYmd) { load(); return; }

    let next = PRAYERS.find((n) => today.times[n] > c.sec);
    let nextT, isTomorrow = false;
    if (next) nextT = today.times[next];
    else {
      isTomorrow = true; next = 'Fajr';
      nextT = ((tomorrow || today).times.Fajr) + 86400;
    }
    const left = Math.max(0, nextT - c.sec);
    const leftStr = hms(left);
    const nextKey = `${next}:${isTomorrow}:${nextT}`;

    if (nextKey !== lastNextKey) {
      lastNextKey = nextKey;
      navNameEl.textContent = T().names[next];
    }
    navLeftEl.textContent = leftStr;
    document.title = `${T().names[next]} ${leftStr}`;

    if (!forcePanel && prayerEl.hidden) return;
    $('#nextLabel').textContent = T().next;
    $('#nextName').textContent = T().names[next] + (isTomorrow ? ` (${T().tomorrow})` : '');
    $('#nextAt').textContent = `${T().at} ${fmt(nextT)}`;
    document.querySelectorAll('#list li').forEach((li) => {
      const n = li.dataset.n, t = today.times[n];
      li.classList.toggle('done', c.sec >= t);
      li.classList.toggle('next', !isTomorrow && n === next);
    });
    document.querySelectorAll('#arc .dot').forEach((d) => {
      const n = d.dataset.n;
      d.classList.toggle('done', c.sec >= today.times[n]);
      d.classList.toggle('next', !isTomorrow && n === next);
    });

    const fr = (c.sec - today.times.Fajr) / (today.times.Isha - today.times.Fajr);
    const sun = $('#sun'), p = pt(fr);
    if (sun) {
      sun.setAttribute('cx', p.x); sun.setAttribute('cy', p.y);
      sun.classList.toggle('night', fr < 0 || fr > 1);
    }
    const prog = $('#prog');
    if (prog) prog.setAttribute('stroke-dasharray', `${Math.min(1, Math.max(0, fr))} 1`);
  }

  /* ---------- audio: at most one sound at a time ---------- */
  // Lazy preload ('none' until alerts are enabled or user opens alarm modal) avoids downloading 3.3 MB of MP3 on startup
  const players = { adhan: new Audio('sounds/adhan.mp3'), alarm: new Audio('sounds/alarm.mp3?v=74') };
  Object.values(players).forEach((p) => { p.preload = 'none'; p.volume = S.prayerVol; });
  let adhanSrc = 'sounds/adhan.mp3';
  let fajrSrc = 'sounds/adhan.mp3';
  function warmAlertsAudio() {
    Object.values(players).forEach((p) => { if (p.preload !== 'auto') p.preload = 'auto'; });
  }
  function applyAlertVolume(v) {
    S.alertVol = Math.min(1, Math.max(0, Number(v)));
    if (master) master.gain.value = isMinimized() ? 0 : S.alertVol;
    const pct = Math.round(S.alertVol * 100);
    ['alertVol', 'sideAlertVol'].forEach((id) => { const elV = $(`#${id}`); if (elV) elV.value = String(pct); });
    ['alertVolVal', 'sideAlertVolVal'].forEach((id) => { const elV = $(`#${id}`); if (elV) elV.textContent = `${pct}%`; });
    save();
  }
  function applyPrayerVolume(v) {
    S.prayerVol = Math.min(1, Math.max(0, Number(v)));
    Object.values(players).forEach((p) => { p.volume = S.prayerVol; });
    const pct = Math.round(S.prayerVol * 100);
    ['prayerVol', 'sidePrayerVol'].forEach((id) => { const elV = $(`#${id}`); if (elV) elV.value = String(pct); });
    ['prayerVolVal', 'sidePrayerVolVal'].forEach((id) => { const elV = $(`#${id}`); if (elV) elV.textContent = `${pct}%`; });
    save();
  }
  if (S.alerts) warmAlertsAudio();

  let current = null; // { kind: 'adhan' | 'alarm', auto: boolean }
  let missed = null;  // automatic sound the browser blocked: played on the next tap

  function renderButtons() {
    const on = (k) => !!current && current.kind === k;
    $('#testSound').textContent = on('adhan') ? T().stopAdhan : T().testAdhan;
    $('#testSound2').textContent = on('alarm') ? T().stopAlarm : T().testAlarm;
    $('#testSound').classList.toggle('playing', on('adhan'));
    $('#testSound2').classList.toggle('playing', on('alarm'));
    $('#toastStop').hidden = !current;
    if (current) $('#toastStop').textContent = current.kind === 'adhan' ? T().stopAdhan : T().stopAlarm;
  }
  function stopSound() {
    current = null;
    Object.values(players).forEach((p) => {
      p.onended = p.onerror = null;
      p.pause();
      try { p.currentTime = 0; } catch {}
    });
    renderButtons();
  }
  // Called directly from the click, so the browser allows playback. State changes at once (not after loading).
  function playSound(kind, { auto = false, name = '', msg = '' } = {}) {
    stopSound();
    const p = players[kind];
    const mine = current = { kind, auto };
    renderButtons();
    if (auto) showToast(msg); // every automatic sound shows its Stop button
    if (kind === 'adhan') {
      const src = name === 'Fajr' ? fajrSrc : adhanSrc;
      if (p.getAttribute('src') !== src) p.src = src;
    }
    if (p.error) p.load(); // an earlier network failure: try again
    p.volume = S.prayerVol;
    p.muted = isMinimized();
    const fail = (err) => {
      if (current !== mine) return; // already stopped or replaced
      stopSound();
      const blocked = err && err.name === 'NotAllowedError';
      if (!blocked) beep();
      if (blocked) {
        unlocked[kind] = false; renderHint();
        if (auto) missed = { kind, name, msg, until: Date.now() + ALARM_GRACE_SEC * 1000 };
      }
      const text = blocked ? T().soundBlocked : `${T().noFile} [${p.currentSrc || p.src}]`; // shows which address failed
      showToast(msg ? `${msg} · ${text}` : text);
    };
    p.onended = () => { if (current === mine) { stopSound(); $('#toast').hidden = true; } };
    p.onerror = () => fail();
    const started = p.play();
    if (started) started.then(() => { unlocked[kind] = true; renderHint(); }, fail);
  }
  // Browsers need one tap before a page may play sound on its own: play each file muted during that tap.
  const unlocked = { adhan: false, alarm: false };
  function unlockAudio() {
    if (!S.alerts) return;
    try { getCtx(); } catch {}
    if (missed) {
      const m = missed; missed = null;
      if (Date.now() <= m.until) { $('#toast').hidden = true; playSound(m.kind, { auto: true, name: m.name, msg: m.msg }); }
    }
    Object.entries(players).forEach(([kind, p]) => {
      if (unlocked[kind] || (current && current.kind === kind)) return;
      p.muted = true;
      const started = p.play();
      if (!started) return;
      started.then(() => {
        unlocked[kind] = true;
        if (!current || current.kind !== kind) { p.pause(); p.currentTime = 0; p.muted = isMinimized(); }
        renderHint();
      }, () => {});
    });
  }
  function renderHint() {
    $('#soundHint').hidden = !S.alerts || (unlocked.adhan && unlocked.alarm);
  }

  function getCtx() {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (!master) { master = audioCtx.createGain(); master.connect(audioCtx.destination); }
    master.gain.value = isMinimized() ? 0 : S.alertVol; // respects alert volume & MINIMIZED mute
    return audioCtx;
  }
  function beep() {
    if (isMinimized()) return;
    try {
      const ctx = getCtx();
      [0, 0.45, 0.9].forEach((delay, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = [523, 660, 784][i];
        const t0 = ctx.currentTime + delay;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1);
        o.connect(g).connect(master);
        o.start(t0); o.stop(t0 + 1.1);
      });
    } catch {}
  }
  function showToast(text) {
    $('#toastText').textContent = text;
    $('#toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if (!current) $('#toast').hidden = true; }, 30000);
  }


  /* ---------- prayer alerts: adhan at prayer time, reminder 10 minutes later ---------- */
  const firedMem = new Set();
  function claim(key) { // each alert happens once, even across reloads and a second open copy
    if (firedMem.has(key)) return false;
    firedMem.add(key);
    const f = store.get('nt:fired', {});
    if (f[key]) return false;
    f[key] = Date.now();
    Object.keys(f).forEach((k) => { if (f[k] < Date.now() - 2 * 864e5) delete f[k]; });
    store.set('nt:fired', f);
    return true;
  }
  // Reminders waiting to ring are stored as timestamps (no setTimeout), so they survive a reload
  // and switching alerts off removes them all.
  let pending = store.get('nt:pending', []);
  const savePending = () => store.set('nt:pending', pending);

  function checkAlerts(c) {
    if (!S.alerts) return;
    const now = Date.now();

    if (!place) return;
    const here = pending.filter((r) => r.id.endsWith(`:${place.lat},${place.lng}`)); // never ring another city's reminder
    if (here.length !== pending.length) { pending = here; savePending(); }

    const due = pending.filter((r) => now >= r.due);
    if (due.length) {
      pending = pending.filter((r) => now < r.due);
      savePending();
      due.forEach((r) => {
        if (now - r.due > ALARM_GRACE_SEC * 1000 || !claim(`${r.id}:2`)) return; // too old, or already rung
        const msg = `${T().names[r.name]}: ${ALARM2_DELAY_MIN} ${T().after}`;
        showToast(msg);
        playSound('alarm', { auto: true, msg });
      });
    }

    if (!c || !today) return;
    PRAYERS.forEach((n) => {
      const late = c.sec - today.times[n];
      if (late < 0 || late > ALARM_GRACE_SEC) return;
      const at = now - late * 1000;
      if (at < S.alertsSince - 1000) return; // prayer time passed before alerts were switched on
      const id = `${loadedYmd}:${n}:${place.lat},${place.lng}`;
      if (!claim(`${id}:1`)) return;
      pending.push({ id, name: n, due: at + ALARM2_DELAY_MIN * 60 * 1000 });
      savePending();
      const msg = `${T().names[n]} ${T().time}`;
      showToast(msg);
      playSound('adhan', { auto: true, name: n, msg });
    });
  }

  function setAlerts(on) {
    S.alerts = on;
    if (on) warmAlertsAudio();
    S.alertsSince = on ? Date.now() : 0;
    store.set('nt:settings', S);
    $('#notify').checked = on;
    if (!on) {
      pending = []; savePending();
      missed = null;
      if (current && current.auto) { stopSound(); $('#toast').hidden = true; }
    }
    renderHint();
  }
  window.addEventListener('storage', (e) => { // another open copy changed the switch or the reminders
    if (e.key === 'nt:pending') pending = store.get('nt:pending', []);
    if (e.key !== 'nt:settings') return;
    const other = store.get('nt:settings', {});
    const spot = (x) => JSON.stringify([x.country, x.cityId, x.method, x.school, x.custom && [x.custom.lat, x.custom.lng]]);
    if (other.cityId && spot(other) !== spot(S)) { // another copy changed the city: follow it
      ['country', 'cityId', 'method', 'school', 'custom', 'alertsSince'].forEach((k) => { S[k] = other[k]; });
      stopSound(); $('#toast').hidden = true; missed = null;
      pending = store.get('nt:pending', []);
      fillCountries(); fillCities(); syncMethodUI(); load();
    }
    if (!!other.alerts !== S.alerts) setAlerts(!!other.alerts);
  });

  /* ---------- UI wiring ---------- */
  const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));

  function applyLang() {
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ur' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T()[el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = T()[el.dataset.i18nTitle]; });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = T()[el.dataset.i18nPh]; });
    $('#method').innerHTML = Object.entries(METHODS).map(([id, n]) => `<option value="${id}">${n[S.lang]}</option>`).join('');
    if (!METHODS[S.method]) $('#method').insertAdjacentHTML('afterbegin', `<option value="${S.method}">${S.method}</option>`);
    $('#method').value = String(S.method);
    fillCountries(); fillCities();
    renderList(); renderDates(); renderButtons(); tick();
  }

  function fillCountries() {
    const pinned = ['PK', 'KS', 'PS'].map((id) => COUNTRIES.find((c) => c.id === id));
    const rest = COUNTRIES.filter((c) => !pinned.includes(c));
    rest.sort((x, y) => x[S.lang].localeCompare(y[S.lang], S.lang));
    const opts = [...pinned, ...rest].map((c) => `<option value="${c.id}">${c[S.lang]}</option>`);
    if (S.country === 'OTHER') opts.push(`<option value="OTHER">${T().otherCountry}</option>`);
    $('#country').innerHTML = opts.join('');
    $('#country').value = S.country;
  }

  function fillCities() {
    const c = countryObj();
    const opts = (c ? c.cities : []).map((x) => `<option value="${esc(x.id)}">${esc(x[S.lang])}</option>`);
    if (S.custom) opts.unshift(`<option value="custom">${esc(S.custom.label || T().myCity)}</option>`);
    opts.push(`<option value="__search">${T().other}</option>`);
    $('#city').innerHTML = opts.join('');
    $('#city').value = S.cityId === 'custom' && !S.custom ? '' : S.cityId;
    if ($('#city').value !== S.cityId) $('#city').selectedIndex = 0;
  }

  function openSearch() {
    $('#search').hidden = false;
    $('#q').focus();
  }
  function closeSearch() {
    $('#search').hidden = true;
    $('#q').value = ''; $('#results').innerHTML = '';
  }
  let lastResults = [], qTimer = null;
  async function search(v) {
    const box = $('#results');
    box.innerHTML = `<li class="note">${T().searching}</li>`;
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(v)}&count=8&language=en&format=json`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      lastResults = ((await res.json()).results || []).filter((r) => r.country_code !== 'IL');
      if (!lastResults.length) { box.innerHTML = `<li class="note">${T().noResults}</li>`; return; }
      box.innerHTML = lastResults.map((r, i) =>
        `<li><button type="button" data-i="${i}">${esc(r.name)}<span>${esc([r.admin1, r.country].filter(Boolean).join(', '))}</span></button></li>`).join('');
    } catch (e) {
      console.error(e);
      box.innerHTML = `<li class="note">${T().searchFail}</li>`;
    }
  }
  function syncMethodUI() {
    $('#method').value = String(S.method);
    $('#school').value = String(S.school);
  }

  $('#country').addEventListener('change', (e) => {
    S.country = e.target.value;
    S.manualLoc = true;
    const c = countryObj();
    if (c) { S.method = c.m; S.school = c.s; S.cityId = c.cities[0].id; syncMethodUI(); }
    save(); fillCities(); load();
  });
  $('#city').addEventListener('change', (e) => {
    if (e.target.value === '__search') { fillCities(); openSearch(); return; }
    S.cityId = e.target.value; S.manualLoc = true; save(); closeSearch(); load();
  });
  $('#autoLoc')?.addEventListener('click', () => {
    const tzHit = detectByTimezone();
    if (!tzHit) { showToast(T().locFail); return; }
    S.country = tzHit.country; S.cityId = tzHit.cityId; S.method = tzHit.method; S.school = tzHit.school;
    S.custom = null; S.manualLoc = false;
    save(); fillCountries(); fillCities(); syncMethodUI(); closeSearch(); load();
    showToast(`Detected: ${tzHit.cityId}`);
  });
  $('#q').addEventListener('input', () => {
    clearTimeout(qTimer);
    const v = $('#q').value.trim();
    if (v.length < 2) { $('#results').innerHTML = ''; return; }
    qTimer = setTimeout(() => search(v), 350);
  });
  $('#q').addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSearch(); });
  $('#closeSearch').addEventListener('click', closeSearch);
  $('#results').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    const r = lastResults[+b.dataset.i];
    const known = COUNTRIES.find((c) => c.id === r.country_code);
    S.custom = {
      label: [r.name, r.country].filter(Boolean).join(', '),
      lat: r.latitude, lng: r.longitude, tz: r.timezone || null
    };
    S.cityId = 'custom'; S.manualLoc = true;
    if (known) { S.country = known.id; S.method = known.m; S.school = known.s; syncMethodUI(); }
    else S.country = 'OTHER';
    save(); fillCountries(); fillCities(); closeSearch(); load();
  });
  $('#gear').addEventListener('click', () => {
    const box = $('#settings');
    box.hidden = !box.hidden;
    $('#gear').setAttribute('aria-expanded', String(!box.hidden));
  });
  $('#method').addEventListener('change', (e) => { S.method = +e.target.value; save(); load(); });
  $('#school').addEventListener('change', (e) => { S.school = +e.target.value; save(); load(); });
  $('#notify').addEventListener('change', (e) => {
    setAlerts(e.target.checked);
    if (!S.alerts) return;
    unlockAudio();
  });
  const dismiss = () => { stopSound(); $('#toast').hidden = true; };
  $('#noteMore').addEventListener('click', () => {
    const open = !$('#noteText').classList.toggle('clip');
    $('#noteMore').textContent = open ? 'less' : 'more';
    $('#noteMore').setAttribute('aria-expanded', String(open));
  });
  $('#toastClose').addEventListener('click', dismiss);
  $('#toastStop').addEventListener('click', dismiss);
  function toggleTest(kind) {
    if (current && current.kind === kind) { dismiss(); return; }
    $('#toast').hidden = true;
    playSound(kind);
  }
  $('#testSound').addEventListener('click', () => toggleTest('adhan'));
  $('#testSound2').addEventListener('click', () => toggleTest('alarm'));
  ['alertVol', 'sideAlertVol'].forEach((id) => {
    const elV = $(`#${id}`);
    if (elV) elV.addEventListener('input', (e) => applyAlertVolume(Number(e.target.value) / 100));
  });
  ['prayerVol', 'sidePrayerVol'].forEach((id) => {
    const elV = $(`#${id}`);
    if (elV) elV.addEventListener('input', (e) => applyPrayerVolume(Number(e.target.value) / 100));
  });
  function syncTimeVoiceUI() {
    const on = !!S.timeVoice;
    const b = $('#qTimeVoiceBtn');
    if (b) b.textContent = on ? '🔊 Time Over Voice: On' : '🔇 Time Over Voice: Off';
    const cb = $('#sideTimeVoice');
    if (cb) cb.checked = on;
  }
  $('#qTimeVoiceBtn')?.addEventListener('click', () => { S.timeVoice = !S.timeVoice; store.set('nt:settings', S); syncTimeVoiceUI(); });
  $('#sideTimeVoice')?.addEventListener('change', (e) => { S.timeVoice = !!e.target.checked; store.set('nt:settings', S); syncTimeVoiceUI(); });
  syncTimeVoiceUI();
  applyAlertVolume(S.alertVol);
  applyPrayerVolume(S.prayerVol);

  /* ---------- Free4Talk External App protocol ---------- */
  // Spec: Integration-Protocol.md. Validate sender + origin, send READY once, start after the parent's READY.
  const F4T_ORIGIN = 'https://www.free4talk.com';
  const embedded = window.parent !== window;
  const f4t = { me: null, participants: [] }; // latest values, kept in memory only: never stored or sent anywhere
  let started = false;
  let roster = []; // the list exactly as Free4Talk sent it
  // Count yourself even if the list only holds the other people.
  function setPeople() {
    const me = f4t.me;
    f4t.participants = me && me.id !== 'local' && !roster.some((p) => p.id === me.id) ? [me, ...roster] : roster;
    onRoster();
  }

  function applyDisplayMode(mode) {
    if (mode !== 'NORMAL' && mode !== 'MINIMIZED') return;
    displayMode = mode;
    Object.values(players).forEach((p) => { p.muted = isMinimized(); }); // MINIMIZED => mute ALL audio (spec)
    if (isMinimized()) { try { window.speechSynthesis?.cancel(); } catch {} }
    if (master) master.gain.value = isMinimized() ? 0 : S.alertVol;
    window.amMute?.(isMinimized()); window.amMuteWord?.(isMinimized());
  }

  window.addEventListener('message', (event) => {
    if (!embedded || event.source !== window.parent) return;
    if (event.origin !== F4T_ORIGIN) return;
    const m = event.data;
    if (!m || typeof m !== 'object') return;
    switch (m.cmd) {
      case 'ME': f4t.me = m.data || null; setPeople(); break;
      case 'PARTICIPANT_LIST': roster = Array.isArray(m.data) ? m.data : []; setPeople(); break;
      case 'DISPLAY_MODE': applyDisplayMode(m.data); break;
      case 'MESSAGE': onQuranMsg(m.from, m.data); break;
      case 'READY': startApp(); helloOwner(); break;                  // final message of the initial sequence
    }
  });

  /* ---------- Group Quran Recitation ---------- */
  // Set to your deployed quran-proxy.js URL. The API secret stays on the proxy, never here.
  const QURAN_PROXY = '';
  // The room OWNER holds the session; guests send requests, the owner broadcasts snapshots. No Quran text is ever sent.
  const Q = { s: null, end: 0, beat: 0, chapters: [], cache: new Map(), surah: 1, ayah: 1, translator: '', shown: '', guide: { open: false, y: 0 }, view: 'home', ai: { open: false, msgs: [] }, showAll: true, aiPublic: true };
  let hostSyncedId = '', helloRetryTimer = 0, helloTries = 0, lastHostView = '';
  const EYE_ON_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF_ICO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 7 11 7a21.8 21.8 0 0 1-3.17 4.49M1 1l22 22"/></svg>';
  function syncHostShareUI() {
    const owner = embedded && isOwner();
    const on = Q.showAll !== false;
    const label = on ? 'Showing to Everyone' : 'Hidden from Everyone';
    const b1 = $('#hostShareBtn');
    if (b1) {
      b1.hidden = !owner;
      b1.title = label;
      b1.setAttribute('aria-label', label);
      b1.setAttribute('aria-checked', on ? 'true' : 'false');
      b1.classList.toggle('on', on);
      b1.classList.toggle('off', !on);
      const ico = b1.querySelector('.hs-ico');
      if (ico) ico.innerHTML = on ? EYE_ON_ICO : EYE_OFF_ICO;
    }
    const b2 = $('#sideHostShareBtn');
    if (b2) {
      b2.hidden = !owner;
      b2.classList.toggle('on', on);
      b2.classList.toggle('off', !on);
      const st = $('#sideHostShareVal');
      if (st) st.textContent = label;
    }
    const av = $('#aiViewBtn');
    if (av) {
      const aiOn = Q.aiPublic !== false;
      av.hidden = !owner;
      av.textContent = aiOn ? '👁 Views' : '🔒 Only You';
      av.classList.toggle('on', aiOn);
      av.classList.toggle('off', !aiOn);
      $('#aiViewAll')?.classList.toggle('active', aiOn);
      $('#aiViewOnly')?.classList.toggle('active', !aiOn);
    }
  }
  window.amSetHostAIShare = (pub) => {
    if (!embedded || !isOwner()) return;
    Q.aiPublic = !!pub;
    syncHostShareUI();
    broadcast();
  };
  window.amToggleHostShare = () => {
    if (!embedded || !isOwner()) return;
    Q.showAll = !Q.showAll;
    syncHostShareUI();
    updateSyncPill();
    broadcast();
  };
  window.amHostView = (v) => {
    if (!v || !embedded || !isOwner()) return;
    if (Q.view === v) return;
    Q.view = v;
    broadcast();
  };
  window.amHostAI = (open, msgs) => {
    if (!embedded || !isOwner()) return;
    Q.ai = { open: !!open, msgs: Array.isArray(msgs) ? msgs.slice(-6) : (Q.ai?.msgs || []), say: open ? (Q.ai?.say || null) : { n: Date.now(), stop: true } };
    broadcast();
  };
  window.amHostAISay = (say) => {
    if (!embedded || !isOwner()) return;
    Q.ai = { ...(Q.ai || {}), open: true, say: say || null };
    broadcast();
  };
  function updateSyncPill() {
    const pill = $('#hostSyncPill');
    if (!pill) return;
    if (!embedded || myId() === 'local') { pill.hidden = true; return; }
    pill.hidden = false;
    if (isOwner()) {
      pill.textContent = Q.showAll !== false ? 'Host · Live' : 'Host · Hidden';
      pill.dataset.state = 'host';
    } else if (ownerId() && hostSyncedId === ownerId()) {
      pill.textContent = 'Host Synced';
      pill.dataset.state = 'synced';
    } else {
      pill.textContent = 'Syncing…';
      pill.dataset.state = 'syncing';
    }
    syncHostShareUI();
  }
  const myId = () => f4t.me && f4t.me.id;
  const isOwner = () => !!f4t.me && f4t.me.role === 'OWNER';
  window.amIsOwner = () => !embedded || myId() === 'local' || isOwner();
  const ownerId = () => (isOwner() ? myId() : (f4t.participants.find((p) => p.role === 'OWNER') || {}).id);
  const reader = () => Q.s && Q.s.queue[Q.s.turn];
  // Scroll control: active reciter controls scrolling during their turn;
  // when NO ONE is actively reciting (!s.running), Host has scrolling control.
  const isActiveReciter = () => !!(Q.s && Q.s.running && reader() === myId());
  const canScrollNow = () => !Q.s || (Q.s.running ? reader() === myId() : isOwner());
  const canSteer = () => !Q.s || isOwner() || isActiveReciter();
  const canPlayRecitation = () => !embedded || myId() === 'local' || isOwner() || isActiveReciter();
  const post = (to, data) => { if (embedded && to) window.parent.postMessage({ cmd: 'MESSAGE', protocol: 'TCP', to, data: { app: 'asq', ...data } }, F4T_ORIGIN); };
  const remain = () => Q.s.running ? Math.max(0, Q.end - Date.now()) : Q.s.dur * 1000;
  const spent = (id) => (Q.s.used[id] || 0) + (Q.s.running && id === reader() ? Q.s.dur * 1000 - remain() : 0);
  const mmss = (ms) => { const t = Math.floor(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const snapshot = () => Q.s && { ...Q.s, left: remain(), au: Q.s.au && { ...Q.s.au, t: Q.s.au.t + (Q.s.au.on ? (Date.now() - Q.s.au.at) / 1000 : 0) } };
  function bank() { if (Q.s.running) { Q.s.used[reader()] = spent(reader()); Q.s.running = false; } }
  function playSoftChime() {
    if (isMinimized() || S.alertVol <= 0) return;
    try {
      const ctx = getCtx();
      // Two soft warm sine notes with smooth fade-in and gentle decay
      [528, 660].forEach((freq, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        const t0 = ctx.currentTime + i * 0.35;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.28, t0 + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.95);
        o.connect(g).connect(master);
        o.start(t0);
        o.stop(t0 + 1.0);
      });
    } catch {}
  }
  function pickRealisticMaleVoice() {
    if (!window.speechSynthesis) return null;
    const voices = speechSynthesis.getVoices() || [];
    const femRe = /female|woman|girl|zira|samantha|victoria|karen|moira|tessa|fiona|veena|susan|helen|linda|hazel|catherine|jenny|aria|natasha|sonia|clara|emma|olivia|ava|allison|serena|kate|martha|stephanie|google us english$/i;
    const maleRe = /male|man|daniel|arthur|alex|fred|david|mark|george|james|ryan|guy|andrew|brian|christopher|eric|roger|steffan|aaron|oliver|tom|bruce|lee|rishi|richard|william|thomas|liam|noah|adam/i;
    const en = voices.filter((v) => /^en/i.test(v.lang || '') && !femRe.test(v.name || ''));
    let best = null, bestScore = -999;
    for (const v of en) {
      let sc = 0;
      if (/natural|neural|online|google uk english male/i.test(v.name)) sc += 50;
      if (maleRe.test(v.name)) sc += 40;
      if (/en-GB|en-US/i.test(v.lang)) sc += 10;
      if (sc > bestScore) { bestScore = sc; best = v; }
    }
    return best;
  }
  function timeUp() {
    $('#qAlert').hidden = false;
    if (isMinimized() || S.alertVol <= 0) return; // MINIMIZED => silent (Free4Talk rule)
    playSoftChime();
    if (!S.timeVoice) return;
    setTimeout(() => {
      if (isMinimized() || S.alertVol <= 0 || !S.timeVoice || !window.speechSynthesis) return;
      const say = new SpeechSynthesisUtterance('Time is over.');
      const mv = pickRealisticMaleVoice();
      if (mv) { say.voice = mv; say.lang = mv.lang; } else { say.lang = 'en-US'; }
      say.volume = Math.min(1, Math.max(0.25, S.alertVol));
      say.rate = 0.94;
      say.pitch = 0.88;
      speechSynthesis.cancel();
      speechSynthesis.speak(say);
    }, 1050);
  }
  function broadcast() {
    Q.beat = Date.now();
    const aiOut = Q.aiPublic !== false ? Q.ai : { open: false, msgs: [] };
    post(f4t.participants.map((p) => p.id).filter((id) => id !== myId()).join('|'), { t: 'STATE', s: snapshot(), l: Q.lobby || {}, g: Q.guide, v: Q.view, ai: aiOut, sa: Q.showAll !== false });
  }
  function newTurn(i) { const s = Q.s; s.turn = i % s.queue.length; s.n += 1; s.running = false; s.marks = []; s.see = null; if (s.au) s.au.on = false; } // waits for Start
  function apply(from, a, v) { // owner only
    const s = Q.s;
    if (a === 'start' && from === ownerId() && !s && guestReady() && f4t.participants.length >= 2 && [120, 180, 240, 300].includes(v.dur) && v.surah >= 1 && v.surah <= 114) {
      const queue = readers();
      const picked = {};
      f4t.participants.forEach((p) => {
        const c = choice(p.id);
        if (c === 'join' || c === 'watch') picked[p.id] = c;
      });
      Q.s = { surah: v.surah, ayah: 1, dur: v.dur, queue, turn: 0, n: 0, running: true, used: {}, gone: [], up: 0, picked };
      Q.end = Date.now() + v.dur * 1000;
    } else if (a === 'join' || a === 'watch') {
      if (s) {
        s.picked ||= {};
        if (s.picked[from]) return; // Role locked once chosen until End Session
        s.picked[from] = a;
        (Q.lobby ||= {})[from] = a;
        if (a === 'join' && !s.queue.includes(from)) s.queue.push(from);
      } else {
        (Q.lobby ||= {})[from] = a;
      }
    } else if (!s) return;
    else if (a === 'end' && from === ownerId()) { Q.s = null; Q.end = 0; }
    else if (a === 'begin' && from === reader() && v.n === s.n && !s.running) { s.running = true; Q.end = Date.now() + s.dur * 1000; }
    else if (a === 'next' && from === ownerId() && v.n === s.n) { bank(); newTurn(s.turn + 1); }
    else if (a === 'go' && (from === ownerId() || (s.running && from === reader()))) {
      const c = Q.chapters[v.surah - 1];
      if (!c || v.ayah < 1 || v.ayah > c.verses_count) return;
      s.surah = v.surah; s.ayah = v.ayah; s.pick = !!v.pick;
    }
    else if (a === 'au' && (from === ownerId() || (s.running && from === reader())) && v.surah >= 1 && v.surah <= 114) s.au = { surah: v.surah, r: String(v.r), t: Number(v.t) || 0, on: !!v.on, by: from, at: Date.now() };
    else if (a === 'see' && (s.running ? from === reader() : from === ownerId())) { s.see = { k: String(v.k || ''), p: Number(v.p) || 0, f: Number.isFinite(Number(v.f)) ? Number(v.f) : null }; broadcast(); together(); return; }
    else if (a === 'react' && s.queue.includes(from) && REACT[v.r]) s.fx = { id: from, r: v.r, n: ((s.fx && s.fx.n) || 0) + 1 };
    else if (a === 'mark' && s.queue.includes(from) && from !== reader()) { const m = String(v.w); s.marks = (s.marks || []).includes(m) ? s.marks.filter((x) => x !== m) : [...(s.marks || []), m].slice(-20); }
    else return;
    broadcast(); renderQuran();
  }
  // Only people who chose Recite take turns; the owner goes first if ready.
  const choice = (id) => (Q.lobby || {})[id] || (id === ownerId() ? 'join' : undefined); // the owner is ready by default
  const guestReady = () => readers().some((id) => id !== ownerId());
  const readers = () => f4t.participants.map((p) => p.id).filter((id) => choice(id) === 'join')
    .sort((a, b) => (b === ownerId()) - (a === ownerId()));
  function drop(keep) {
    const s = Q.s, was = reader();
    const before = s.queue.slice(0, s.turn).filter(keep).length;
    if (!keep(was)) bank();
    s.queue = s.queue.filter(keep);
    if (!s.queue.length) Q.s = null;
    else if (!keep(was)) newTurn(before);
    else s.turn = before;
  }
  function act(a, v = {}) {
    if (!f4t.me) return;
    if (isOwner()) { apply(myId(), a, v); return; }
    // Optimistic local state for Recite/Listen so mobile taps respond immediately
    if (a === 'join' || a === 'watch') {
      if (Q.s && Q.s.picked && Q.s.picked[myId()]) return; // Already locked for this session
      (Q.lobby ||= {})[myId()] = a;
      if (Q.s) { Q.s.picked ||= {}; Q.s.picked[myId()] = a; }
      renderQuran();
    }
    const host = ownerId();
    if (host) post(host, { t: 'REQ', a, v });
  }
  function onQuranMsg(from, d) {
    if (!d || d.app !== 'asq' || !from) return;
    if (isOwner()) {
      if (d.t === 'HELLO') {
        if (Q.s && Q.s.picked && Q.s.picked[from] === 'join' && !Q.s.queue.includes(from)) {
          Q.s.queue.push(from);
          broadcast();
          renderQuran();
        } else {
          post(from, { t: 'STATE', s: snapshot(), l: Q.lobby || {}, g: Q.guide, v: Q.view });
        }
        return;
      }
      if (!f4t.participants.some((p) => p.id === from)) return;
      if (d.t === 'REQ') apply(from, d.a, d.v || {});
    } else if (d.t === 'STATE' && (from === ownerId() || !ownerId())) {
      hostSyncedId = from;
      clearTimeout(helloRetryTimer);
      helloRetryTimer = 0;
      helloTries = 0;
      const rang = Q.s && d.s && d.s.up > Q.s.up;
      Q.lobby = d.l || {};
      if (d.g && typeof d.g === 'object') Q.guide = { open: !!d.g.open, y: Number(d.g.y) || 0 };
      Q.s = d.s;
      const hostShowing = d.sa !== false;
      if (d.s) {
        Q.end = Date.now() + d.s.left;
        if (d.s.au) d.s.au.at = Date.now();
        if (hostShowing) window.amExitHome?.('group', true);
      } else if (hostShowing && d.v && d.v !== lastHostView) {
        lastHostView = d.v;
        Q.view = d.v;
        if (d.v === 'home') window.amGoHome?.(true);
        else if (d.v === 'solo' || d.v === 'recite') window.amExitHome?.('solo', true);
        else if (d.v === 'group') window.amExitHome?.('group', true);
        else if (d.v === 'hadith') window.amExitHome?.('hadith', true);
        else if (d.v === 'prayer') window.amExitHome?.('prayer', true);
      }
      if (!hostShowing) {
        lastHostView = '';
        window.amSyncAI?.({ open: false, msgs: [] });
      } else if (d.ai && typeof d.ai === 'object') {
        Q.ai = { open: !!d.ai.open, msgs: Array.isArray(d.ai.msgs) ? d.ai.msgs : [], say: d.ai.say || null };
        window.amSyncAI?.(Q.ai);
      }
      if (rang) timeUp();
      updateSyncPill();
      renderGuide();
      renderQuran();
    }
  }
  function onRoster() {
    if (!Q.s) {
      Object.keys(Q.lobby || {}).forEach((id) => { if (!f4t.participants.some((p) => p.id === id)) delete Q.lobby[id]; });
    }
    if (isOwner()) { // also covers a guest being promoted to OWNER
      hostSyncedId = myId() || '';
      clearTimeout(helloRetryTimer);
      helloRetryTimer = 0;
      if (Q.s) {
        const online = new Set(f4t.participants.map((p) => p.id));
        drop((id) => id === myId() || online.has(id));
        // If a participant who already picked Recite rejoins after a net drop, auto-restore them in sequence
        if (Q.s && Q.s.picked) {
          f4t.participants.forEach((p) => {
            if (Q.s.picked[p.id] === 'join' && !Q.s.queue.includes(p.id)) Q.s.queue.push(p.id);
          });
        }
      }
      broadcast();
    } else {
      const host = ownerId();
      if (!host) {
        Q.s = null;
        hostSyncedId = '';
      } else if (hostSyncedId !== host) {
        helloOwner();
      }
    }
    updateSyncPill();
    renderGuide();
    renderQuran();
  }
  const helloOwner = () => {
    if (isOwner()) return;
    const host = ownerId();
    if (!host) return;
    post(host, { t: 'HELLO' });
    clearTimeout(helloRetryTimer);
    if (hostSyncedId !== host && helloTries < 4) {
      helloTries += 1;
      helloRetryTimer = setTimeout(() => {
        if (!isOwner() && ownerId() && hostSyncedId !== ownerId()) helloOwner();
      }, helloTries * 1500);
    }
  };
  function qTick() {
    const s = Q.s;
    if (!s) return;
    if (isOwner()) {
      if (s.running && Date.now() >= Q.end) { bank(); s.up += 1; newTurn(s.turn + 1); timeUp(); broadcast(); renderQuran(); return; }
      if (Date.now() - Q.beat > 2500) broadcast();
    }
    labelPeople();
    $('#qTotal').textContent = `Total recitation time: ${mmss(Object.keys({ ...s.used, [reader()]: 1 }).reduce((n, id) => n + spent(id), 0))}`;
  }

  async function qGet(path, cacheable = false, opts = {}) {
    // Without a proxy, use Quran.com's public v4 endpoint (no key needed).
    const url = QURAN_PROXY ? QURAN_PROXY.replace(/\/$/, '') + path : 'https://api.quran.com/api/v4' + path
      .replace(/^\/translations$/, '/resources/translations')
      .replace(/^\/verses\/(\d+)\?/, '/verses/by_chapter/$1?fields=text_uthmani&translations=20&per_page=50&');
    if (cacheable && !opts.signal && window.amCachedJson) return window.amCachedJson(url);
    const r = await fetch(url, opts);
    if (!r.ok) throw new Error(`Quran API error ${r.status}`);
    return r.json();
  }
  let chaptersJob = null;
  function loadChapters() {
    if (Q.chapters.length) return Promise.resolve();
    if (!chaptersJob) chaptersJob = (async () => {
      const [{ chapters }, { translations }, basRes] = await Promise.all([
        qGet('/chapters', true),
        qGet('/translations', true),
        basmala ? Promise.resolve(null) : qGet('/verses/by_key/1:1?fields=text_qpc_hafs', true)
      ]);
      if (chapters.length !== 114 || chapters.some((c, i) => c.id !== i + 1) || chapters.reduce((n, c) => n + c.verses_count, 0) !== 6236) throw new Error('Surah list is incomplete.');
      Q.translator = (translations.find((t) => t.id === 20) || {}).name;
      if (!Q.translator) throw new Error('Translation details are unavailable.');
      const ur = translations.find((t) => t.id === 234) || translations.find((t) => /urdu/i.test(t.language_name));
      if (ur) { Q.urdu = ur.id; Q.urduName = ur.name; }
      if (basRes?.verse?.text_qpc_hafs) {
        basmala = basRes.verse.text_qpc_hafs.replace(/[\s\u00a0]*[\u0660-\u0669\u06F0-\u06F9]+\s*$/, '');
      }
      Q.chapters = chapters;
      $('#qSurah').replaceChildren(...chapters.map((c) => new Option(`${c.id}. ${c.name_simple} — ${c.name_arabic}`, c.id)));
      $('#qCredit').textContent = `Quran text (Hafs, Madani Mushaf page numbering) and English translation: ${Q.translator}${Q.urduName ? `; Urdu translation: ${Q.urduName}` : ''}, via Quran Foundation (Quran.com).`;
    })().catch((e) => { chaptersJob = null; throw e; });
    return chaptersJob;
  }
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const plainTpl = document.createElement('template');
  const plain = (html) => {
    if (!html) return '';
    if (!html.includes('<') && !html.includes('&')) return html;
    plainTpl.innerHTML = html.replace(/<sup\b[^>]*>[\s\S]*?<\/sup>/gi, '');
    return plainTpl.content.textContent;
  };
  /* Madani Mushaf (Hafs, 604 pages): continuous pages, lines placed as the API reports them */
  let io = null, basmala = '';
  const pageBox = (p) => $(`#qText .pg[data-p="${p}"]`);
  function markNow() {
    const k = Q.s ? `${Q.s.surah}:${Q.s.ayah}` : `${Q.surah}:${Q.ayah}`;
    const picked = !!(Q.s ? Q.s.pick : Q.pick);
    document.querySelectorAll('#qText .now').forEach((e) => { if (!picked || e.dataset.k !== k) e.classList.remove('now'); });
    if (picked) document.querySelectorAll(`#qText [data-k="${k}"]`).forEach((e) => e.classList.add('now'));
  }
  // Active Surah: whichever line crosses the middle of the screen, first in reading order.
  const inView = new Set();
  let seenTimer = null;
  function showSurah(n) {
    if (!Q.chapters[n - 1]) return;
    $('#qSurah').value = n;
    $('#qNow').textContent = Q.chapters[n - 1].name_simple;
  }
  const reading = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    clearTimeout(seenTimer);
    seenTimer = setTimeout(() => { // wait for scrolling to settle, so the name does not flicker
      const first = [...inView].sort((x, y) => (x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))[0];
      if (first) { Q.seen = Number(first.dataset.s); showSurah(Q.seen); }
    }, 200);
  }, { rootMargin: '-49% 0px -49% 0px' });
  function setView(double) {
    const top = [...document.querySelectorAll('#qText .pg')].find((p) => p.getBoundingClientRect().bottom > innerHeight / 3);
    const before = top?.getBoundingClientRect().top;
    document.body.classList.toggle('double', double);
    $('#v1').setAttribute('aria-pressed', !double); $('#v2').setAttribute('aria-pressed', double);
    try { localStorage.setItem('am:view', double ? '2' : '1'); } catch {}
    if (top && before < innerHeight / 3) top.scrollIntoView({ block: 'start' });
  }
  $('#v1').onclick = () => setView(false);
  $('#v2').onclick = () => setView(true);
  try { setView(localStorage.getItem('am:view') === '2'); } catch { setView(false); }
  /* page text is kept in memory and on the device, so a page is downloaded only once */
  const pages = new Map();
  const visiblePages = new Set();
  let prefetchTimer = null, hydrateTimer = null;
  function pagePath(p, lang = pref.lang) {
    const tr = lang === 'en' ? '&translations=20' : lang === 'ur' && Q.urdu ? `&translations=${Q.urdu}` : '';
    return `/verses/by_page/${p}?mushaf=5&words=true&word_fields=text_qpc_hafs,page_number${tr}&per_page=50`;
  }
  function pageData(p, { high = false, lang = pref.lang } = {}) {
    const path = pagePath(p, lang);
    if (!pages.has(path)) {
      pages.set(path, (async () => {
        const id = `https://quran.cache${path}`;
        let store;
        try { store = await caches.open('am-quran-v1'); const hit = await store.match(id); if (hit) return await hit.json(); } catch {}
        const opts = {};
        try { opts.priority = high ? 'high' : 'low'; } catch {}
        const d = await qGet(path, false, opts);
        try { if (store) await store.put(id, new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } })); } catch {}
        return d;
      })().catch((e) => { pages.delete(path); throw e; }));
    }
    return pages.get(path);
  }
  function schedulePrefetch(centerPage) {
    clearTimeout(prefetchTimer);
    prefetchTimer = setTimeout(() => {
      [centerPage + 1, centerPage + 2, centerPage + 3, centerPage - 1, centerPage + 4, centerPage + 5, centerPage - 2, centerPage + 6]
        .filter((n) => n >= 1 && n <= 604)
        .forEach((n) => pageData(n, { high: false }).catch(() => {}));
    }, 60);
  }
  function hydrateVisiblePages() {
    if (document.body.classList.contains('on-home')) return;
    const qBox = $('#qText');
    if (!qBox || !qBox.children.length) return;
    const topBuf = -1200, botBuf = innerHeight + 1600;
    for (let i = 0; i < qBox.children.length; i++) {
      const pg = qBox.children[i];
      const r = pg.getBoundingClientRect();
      if (r.bottom < topBuf) continue;
      if (r.top > botBuf) break;
      if (!pg.classList.contains('ready') || (pref.lang !== 'ar' && pg.dataset.lang !== pref.lang)) {
        fillPage(pg, true);
      }
    }
  }
  addEventListener('scroll', () => {
    clearTimeout(hydrateTimer);
    hydrateTimer = setTimeout(hydrateVisiblePages, 90);
  }, { passive: true });
  function fillPage(box, high = true) {
    const lang = pref.lang;
    if (box.classList.contains('ready') && (lang === 'ar' || box.dataset.lang === lang)) return Promise.resolve();
    if (box.job && box.jobLang === lang) return box.job;
    box.jobLang = lang;
    box.job = (async () => {
      const p = Number(box.dataset.p);
      const { verses } = await pageData(p, { high, lang });
      const body = [];
      let block = null;
      verses.forEach((v) => v.words.forEach((w) => {
        if (w.page_number !== p) return;
        if (!w.text_qpc_hafs) throw new Error('Page is incomplete.');
        const [s, n] = v.verse_key.split(':').map(Number);
        if (n === 1 && w.position === 1) {
          const c = Q.chapters[s - 1], head = el('div', 'sura', `سورة ${c.name_arabic}`);
          head.dataset.s = c.id; body.push(head);
          if (c.bismillah_pre) body.push(el('div', 'ln basmala', basmala));
          block = null;
        }
        if (!block || block.surah !== s) {
          block = el('div', Number(p) <= 2 ? 'ln flow short' : 'ln flow');
          block.surah = s; body.push(block);
        } else block.append(w.char_type_name === 'end' ? '\u00a0' : ' '); // ayah number never starts a line alone
        const word = el('span', '', w.text_qpc_hafs);
        word.dataset.k = v.verse_key;
        if (w.char_type_name !== 'end') word.dataset.w = w.position;
        block.append(word);
      }));
      if (!body.length) throw new Error('Page is incomplete.');
      const here = [...new Set(verses.filter((v) => v.words.some((w) => w.page_number === p)).map((v) => Number(v.verse_key.split(':')[0])))];
      const top = el('div', 'ph');
      top.append(el('small', '', `Juz ${verses[0].juz_number}`), el('strong', '', here.map((s) => Q.chapters[s - 1].name_simple).join(' / ')));
      const out = [top, ...body];
      const trans = (cls, id) => {
        const d = el('div', `tr ${cls}`);
        verses.forEach((v) => {
          const t = v.translations?.find((x) => x.resource_id === id);
          if (t?.text) d.append(el('p', '', `${v.verse_key}  ${plain(t.text)}`));
        });
        return d;
      };
      if (lang === 'en') out.push(trans('en', 20));
      if (lang === 'ur') out.push(trans('ur', Q.urdu));
      out.push(el('small', 'num', String(p)));
      box.replaceChildren(...out);
      box.dataset.lang = lang;
      box.classList.add('ready');
      box.querySelectorAll('.sura, .ln, .tr p').forEach((l) => { // translations count too, or the name goes stale over them
        l.dataset.s = l.dataset.s || l.firstElementChild?.dataset.k.split(':')[0] || (l.tagName === 'P' ? l.textContent.split(':')[0] : '');
        if (l.dataset.s) reading.observe(l);
      });
      markNow(); showMarks();
      if (visiblePages.has(box)) schedulePrefetch(p);
    })().catch((e) => {
      box.job = null;
      if (e?.name === 'AbortError') return; // user scrolled past; keep clean placeholder
      const b = el('button', 'chip', 'Retry'); b.onclick = () => fillPage(box, true);
      box.replaceChildren(el('p', '', `Page ${p_(box)} could not load.`), b);
    });
    return box.job;
  }
  const p_ = (box) => box.dataset.p;
  /* bottom-right arrow: down while at the top, up once you have scrolled */
  const jump = $('#jump');
  const atTop = () => scrollY < 300;
  function arrow() {
    const down = atTop();
    jump.classList.toggle('down', down);
    jump.setAttribute('aria-label', down ? 'Go to the end' : 'Go to the top');
  }
  addEventListener('scroll', arrow, { passive: true });
  jump.onclick = async () => {
    if (!atTop()) return scrollTo(0, 0);
    const last = pageBox(604);
    if (!last) return scrollTo(0, document.documentElement.scrollHeight);
    last.scrollIntoView({ block: 'end' });
    await fillPage(last);
    last.scrollIntoView({ block: 'end' });
  };
  arrow();
  $('#qText').addEventListener('click', (e) => {
    const word = e.target.closest('span[data-k]');
    if (!word) return;
    const key = word.dataset.k;
    const [s, n] = key.split(':').map(Number);
    const wPos = word.dataset.w ? Number(word.dataset.w) : 0;
    if (Q.s && reader() !== myId() && wPos) act('mark', { w: `${key}:${wPos}` });
    else goTo(s, n, true);
    if (wPos) window.amWord?.(s, n, wPos, word.textContent, word);
  });
  const versePageCache = new Map();
  async function pageForVerse(key) {
    if (versePageCache.has(key)) return versePageCache.get(key);
    const [s, a] = key.split(':').map(Number);
    const ch = Q.chapters[s - 1];
    if (a === 1 && ch?.pages?.[0]) {
      versePageCache.set(key, ch.pages[0]);
      return ch.pages[0];
    }
    const { verse } = await qGet(`/verses/by_key/${key}?mushaf=5&words=true&word_fields=page_number`, true);
    const pg = verse.words[0].page_number;
    versePageCache.set(key, pg);
    return pg;
  }
  function ensurePages() {
    if (io) return;
    const box = $('#qText');
    io = new IntersectionObserver((es) => es.forEach((e) => {
      const elPg = e.target, p = Number(elPg.dataset.p);
      if (e.isIntersecting) {
        visiblePages.add(elPg);
        if (!elPg.classList.contains('ready') || (pref.lang !== 'ar' && elPg.dataset.lang !== pref.lang)) {
          fillPage(elPg, true);
        } else {
          schedulePrefetch(p);
        }
      } else {
        visiblePages.delete(elPg);
      }
    }), { rootMargin: '1800px 0px' });
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= 604; i++) {
      const d = el('article', 'pg', `Loading Page ${i}…`);
      d.dataset.p = i;
      frag.append(d);
    }
    box.replaceChildren(frag);
    [...box.children].forEach((d) => io.observe(d));
  }
  window.amWarmQuran = () => {
    loadChapters().then(() => {
      if (!basmala) {
        qGet('/verses/by_key/1:1?fields=text_qpc_hafs', true)
          .then((d) => { basmala = d.verse.text_qpc_hafs.replace(/[\s\u00a0]*[\u0660-\u0669\u06F0-\u06F9]+\s*$/, ''); })
          .catch(() => {});
      }
      [1, 2, 3, 4].forEach((p) => pageData(p, { high: false }).catch(() => {}));
    }).catch(() => {});
  };
  window.amHydratePages = hydrateVisiblePages;
  async function renderText() {
    const n = Q.s ? Q.s.surah : Q.surah, a = Q.s ? Q.s.ayah : Q.ayah;
    const key = `${n}:${a}`;
    try {
      await loadChapters();
      if (!basmala) {
        basmala = (await qGet('/verses/by_key/1:1?fields=text_qpc_hafs', true)).verse.text_qpc_hafs
          .replace(/[\s\u00a0]*[\u0660-\u0669\u06F0-\u06F9]+\s*$/, '');
      }
      ensurePages();
      showSurah(Q.shown === key && Q.seen ? Q.seen : n);
      markNow();
      if (Q.shown === key) return;
      const follow = Q.s || Q.shown; // do not jump when the app first opens
      Q.shown = key;
      if (!follow) return;
      const page = pageBox(await pageForVerse(key));
      if (!page) return;
      await fillPage(page);
      if (Q.shown !== key) return;
      const at = page.querySelector(`[data-k="${key}"]`) || page, r = at.getBoundingClientRect();
      if ((r.top < 90 || r.bottom > innerHeight - 20) && !isTypingOrKeyboard()) scrollSelfTo(at, 0.4, false);
    } catch (e) {
      Q.shown = '';
      $('#qCredit').textContent = `Quran could not load (${e.message}). Choose the Surah again.`;
    }
  }
  /* used by the player: load the page that holds an ayah */
  window.amShow = async (key) => {
    if (document.querySelector(`#qText [data-k="${key}"]`)) return;
    await loadChapters();
    ensurePages();
    const page = pageBox(await pageForVerse(key));
    if (page) await fillPage(page);
  };
  function goTo(surah, ayah, pick = false) {
    if (!canSteer() || !Q.chapters[surah - 1] || ayah < 1 || ayah > Q.chapters[surah - 1].verses_count) return;
    if (Q.s) { act('go', { surah, ayah, pick }); document.body.classList.remove('header-hidden', 'dock-hidden'); if (typeof scheduleDock === 'function') scheduleDock(); } else { Q.surah = surah; Q.ayah = ayah; Q.pick = pick; renderText(); }
  }
  /* surah chosen from the list or search: show it without auto-playing */
  function selectSurah(n) {
    if (!canSteer() || !Q.chapters[n - 1]) return;
    goTo(n, 1);
    window.amPrepareSurah?.(n);
  }
  const NEED_TWO = 'You need at least 2 people to start a session.';
  let needTimer = null;
  window.amEnough = () => true; // Peaceful Recitation also works alone
  function gateAudio() {
    const ok = window.amEnough();
    $('#needTwo').hidden = ok;
    $('#pBtn').disabled = !ok;
    if (!ok) { window.amPausePlayer?.(); window.amStopWord?.(); }
  }
  function renderQuran() {
    gateAudio();
    const s = Q.s, joined = !!s && s.queue.includes(myId());
    const owner = isOwner();
    const hostInSession = !!s && owner;
    const isMyTurnToStart = !!s && !s.running && reader() === myId();
    if (!s || s.running) { const qa = $('#qAlert'); if (qa && !qa.hidden) qa.hidden = true; }
    $('#qStart').hidden = $('#qDur').hidden = !!s || !owner; // only the host starts
    $('#qStart').disabled = !guestReady();
    const mine = choice(myId());
    const lockedPick = s && s.picked ? s.picked[myId()] : undefined;
    // Show Recite & Listen before session starts, OR once for anyone joining mid-session without a locked choice
    const showPick = !s || !lockedPick;
    $('#qJoin').hidden = !showPick;
    $('#qLeave').hidden = !showPick;
    $('#qJoin').setAttribute('aria-pressed', String(mine === 'join'));
    if (s) {
      window.amCloseRolePopForce?.();
    } else if (showPick && (!mine || !isOwner()) && !document.body.classList.contains('on-home') && !document.body.classList.contains('solo') && !document.body.classList.contains('on-hadith') && !document.body.classList.contains('on-prayer')) {
      window.amShowRolePop?.();
    }
    $('#qLeave').setAttribute('aria-pressed', String(mine === 'watch'));
    document.body.classList.toggle('insession', !!s);
    if (typeof scheduleDock === 'function') scheduleDock();
    // Next participant sees Start Reciting; Host always sees Move Turn & End Session (top and scrolled)
    $('#qBegin').hidden = !isMyTurnToStart;
    const tp = $('#turnPopModal');
    if (tp) tp.hidden = !isMyTurnToStart;
    $('#qNext').hidden = !hostInSession;
    $('#qEnd').hidden = !hostInSession;
    const showGuestReacts = !!s && !owner && reader() !== myId() && joined;
    if ($('#qReactGood')) $('#qReactGood').hidden = !showGuestReacts;
    if ($('#qReactAgain')) $('#qReactAgain').hidden = !showGuestReacts;
    if ($('#qReactDua')) $('#qReactDua').hidden = !showGuestReacts;
    $('#qTotal').hidden = !s;
    $('#qSurah').disabled = $('#qFind').disabled = !canSteer();
    const canRec = canPlayRecitation();
    if ($('#pBtn')) $('#pBtn').disabled = !canRec;
    if ($('#pRec')) $('#pRec').disabled = !canRec;
    $('.recbtn')?.classList.toggle('is-disabled', !canRec);
    renderGuide();
    $('#qInfo').textContent = !s && f4t.participants.length < 2 ? NEED_TWO : !ownerId() ? 'Waiting for the room host…' : s ? (!lockedPick ? 'Session is live · Choose Recite or Listen once for this session.' : !joined ? 'Listening · Following the Active Reciter’s page' : reader() === myId() ? (s.running ? 'You are the Active Reciter · You control scrolling' : 'It is your turn · Press Start Reciting when ready') : s.running ? 'Following the Active Reciter’s page' : 'Waiting for the next participant to press Start Reciting') : owner ? 'Choose Recite or Listen, then press Start Session.' : 'Choose Recite or Listen. The Host will start the session.';
    $('#qInfo').textContent += myId() && myId() !== 'local' ? ` (${f4t.participants.length} connected)` : ' (Not connected to a Free4Talk room)';
    renderPeople();
    together();
    qTick();
    renderText();
  }
  /* ---------- Shared listening, following and reactions ---------- */
  const REACT = { good: 'MashaAllah 🌟', again: 'Please repeat 🔁', dua: 'JazakAllah 🤲' };
  let fxSeen = 0, seen = '', heard = '', scrolled = 0, fxTimer = null;
  const live = $('#live');
  Object.entries(REACT).forEach(([r, text]) => { const b = el('button', 'chip', text); b.type = 'button'; b.onclick = () => act('react', { r }); $('#liveBtns').append(b); });
  window.amInSession = () => !!Q.s;
  window.amLeads = () => !Q.s || canSteer();
  window.amCanPlayRecitation = canPlayRecitation;
  window.amShare = (a) => { if (Q.s && canSteer()) act('au', a); };
  function showMarks() {
    document.querySelectorAll('#qText .fix').forEach((e) => e.classList.remove('fix'));
    ((Q.s && Q.s.marks) || []).forEach((m) => {
      const [s, a, w] = m.split(':').map(Number);
      $(`#qText [data-k="${s}:${a}"][data-w="${w}"]`)?.classList.add('fix');
    });
  }
  function together() {
    const s = Q.s;
    if (s && live.dataset.min === undefined) live.dataset.min = '1'; // Minimized as chat bubble by default
    const liveMinimized = !!s && live.dataset.min === '1';
    live.hidden = !s || liveMinimized;
    $('#liveRestore').hidden = !liveMinimized;
    document.body.classList.toggle('in-session', !!s);
    scheduleDock();
    showMarks();
    if (!s) { fxSeen = 0; seen = heard = ''; hostTarget = null; delete live.dataset.min; $('#liveRestore').hidden = true; clearTimeout(fxTimer); $('#fxPop').hidden = true; delete $('#fxContent').dataset.id; $('#fxContent').replaceChildren(); document.body.classList.remove('follow-lock'); $('#syncBadge').hidden = true; window.amSync?.(null); return; }
    if ($('#liveWho').dataset.id !== reader()) {
      $('#liveWho').dataset.id = reader();
      $('#liveWho').replaceChildren(embedded ? profile('name', reader(), { color: '#EFE6D0', fontSize: '12px', fontWeight: '700', lineHeight: '20px' }) : el('b', '', 'You'));
    }
    const activeMe = isActiveReciter();
    const myScroll = canScrollNow();
    const followLock = !myScroll;
    document.body.classList.toggle('follow-lock', followLock);
    const badge = $('#syncBadge');
    badge.hidden = false;
    badge.textContent = activeMe
      ? 'Active Reciter · You control scroll'
      : myScroll
        ? 'Host · You control scroll'
        : (s.running ? 'Following Active Reciter' : 'Following Host’s scroll');
    $('#liveHint').textContent = activeMe
      ? 'Active Reciter · Others follow your scroll'
      : myScroll
        ? 'No active reciter · Host controls scroll'
        : (s.running ? 'Active Reciter · Following their scroll' : 'Waiting to start · Host controls scroll');
    $('#liveBtns').hidden = reader() === myId() || !s.queue.includes(myId());
    if (s.fx && s.fx.n > fxSeen) {
      fxSeen = s.fx.n;
      const fxPop = $('#fxPop'), fxBox = $('#fxContent');
      const senderId = String(s.fx.id || '');
      let whoWrap = fxBox.querySelector('.fx-who');
      let msgEl = fxBox.querySelector('.fx-msg');
      if (!whoWrap || !msgEl) {
        whoWrap = el('span', 'fx-who');
        msgEl = el('b', 'fx-msg');
        fxBox.replaceChildren(whoWrap, msgEl);
      }
      // Only rebuild the avatar when a DIFFERENT person reacts (zero blink for same person)
      if (fxBox.dataset.id !== senderId) {
        fxBox.dataset.id = senderId;
        if (embedded && senderId && senderId !== 'local') {
          const avaWrap = el('span', 'fx-ava');
          avaWrap.append(profile('avatar', senderId, { width: '26px', height: '26px', borderRadius: '50%' }));
          whoWrap.replaceChildren(avaWrap);
        } else {
          whoWrap.replaceChildren();
        }
      }
      msgEl.classList.remove('swap');
      void msgEl.offsetWidth;
      msgEl.textContent = REACT[s.fx.r] || '';
      msgEl.classList.add('swap');
      fxPop.hidden = false;
      clearTimeout(fxTimer);
      fxTimer = setTimeout(() => { fxPop.hidden = true; delete fxBox.dataset.id; fxBox.replaceChildren(); }, 5000);
    }
    const au = s.au, sig = au ? `${au.surah}|${au.r}|${au.on}|${au.by}` : '';
    if (au && au.by !== myId()) { window.amSync?.({ ...au, t: au.t + (au.on ? (Date.now() - au.at) / 1000 : 0), fresh: sig !== heard }); heard = sig; }
    const seeObj = typeof s.see === 'string' ? { k: s.see, p: 0, f: null } : s.see;
    const seeSig = seeObj ? `${seeObj.k || ''}|${seeObj.p || 0}|${seeObj.f ?? ''}` : '';
    if (seeObj && seeSig && seeSig !== seen && !myScroll) {
      seen = seeSig;
      syncToHostTarget(seeObj);
    }
  }
  // Scroll ONLY inside this iframe window (never scrollIntoView, which moves Free4Talk's parent chat box on mobile)
  function scrollSelfTo(elTarget, frac = 0.4, smooth = true) {
    if (!elTarget) return;
    const r = elTarget.getBoundingClientRect();
    const top = Math.max(0, Math.round(window.scrollY + r.top - window.innerHeight * frac));
    window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
  }
  window.amScrollSelfTo = scrollSelfTo;
  const isTypingOrKeyboard = () => {
    const ae = document.activeElement;
    if (ae && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ae.tagName)) return true;
    if (window.visualViewport && window.visualViewport.height < window.innerHeight * 0.82) return true;
    return false;
  };
  let hostTarget = null, programmaticScrollUntil = 0, snapTimer = 0, settleTimer = 0;
  async function syncToHostTarget(target) {
    hostTarget = target;
    if (isTypingOrKeyboard()) return; // keep viewport completely still while typing or mobile keyboard is open
    window.amExitHome?.('group');
    try {
      const hasFrac = target.p && typeof target.f === 'number' && Number.isFinite(target.f);
      if (hasFrac) {
        ensurePages();
        const pg = pageBox(target.p);
        if (pg && !canScrollNow() && Q.s && !isTypingOrKeyboard()) {
          const r = pg.getBoundingClientRect();
          const top = Math.max(0, Math.round(window.scrollY + r.top + r.height * target.f - window.innerHeight * 0.35));
          if (Math.abs(window.scrollY - top) >= 4) {
            programmaticScrollUntil = Date.now() + 700;
            window.scrollTo({ top, behavior: 'smooth' });
          }
          if (!pg.classList.contains('ready')) fillPage(pg, true);
          return;
        }
      }
      let elTarget = null;
      if (target.k) {
        await window.amShow(target.k);
        elTarget = $(`#qText [data-k="${target.k}"]`);
      }
      if (!elTarget && target.p) {
        ensurePages();
        const pg = pageBox(target.p);
        if (pg) { await fillPage(pg, true); elTarget = pg; }
      }
      if (elTarget && !canScrollNow() && Q.s && !isTypingOrKeyboard()) {
        programmaticScrollUntil = Date.now() + 700;
        scrollSelfTo(elTarget, 0.35, true);
      }
    } catch {}
  }
  function sendReciterScroll() {
    if (!Q.s || !canScrollNow()) return;
    const anchorY = innerHeight * 0.35;
    const pages = [...document.querySelectorAll('#qText .pg')];
    if (!pages.length) return;
    let pg = pages.find((p) => {
      const r = p.getBoundingClientRect();
      return r.top <= anchorY && r.bottom >= anchorY;
    }) || pages.find((p) => p.getBoundingClientRect().bottom > anchorY) || pages[pages.length - 1];
    const r = pg.getBoundingClientRect();
    const rawF = r.height > 0 ? (anchorY - r.top) / r.height : 0;
    // Quantize to 0.005 (~4-5px on a Mushaf page) so even small scrolls sync immediately to all followers
    const f = Math.max(-0.5, Math.min(1.5, Math.round(rawF * 200) / 200));
    const w = [...pg.querySelectorAll('[data-k]')].find((e) => e.getBoundingClientRect().top >= anchorY);
    const k = w ? w.dataset.k : '';
    const p = Number(pg.dataset.p) || 0;
    const sig = `${k}|${p}|${f}`;
    if (p && sig !== seen) {
      seen = sig;
      act('see', { k, p, f });
    }
  }
  addEventListener('scroll', () => {
    if (!Q.s) return;
    if (canScrollNow()) {
      if (!scrolled) scrolled = setTimeout(() => { scrolled = 0; sendReciterScroll(); }, 90);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(sendReciterScroll, 120);
      return;
    }
    // Followers: if scrolled manually (e.g. scrollbar drag), snap back to active controller's position
    if (hostTarget && !isTypingOrKeyboard() && Date.now() > programmaticScrollUntil) {
      clearTimeout(snapTimer);
      snapTimer = setTimeout(() => { if (Q.s && !canScrollNow() && hostTarget) syncToHostTarget(hostTarget); }, 180);
    }
  }, { passive: true });
  // Prevent followers from scrolling the shared reading page (allow scrolling inside sidebar/modals/word panel)
  const allowLocalScroll = (target) => !!target?.closest?.('#sideBody, #prayer, #alarm, #wp, #live, #qQueue, #guide');
  const blockFollowScroll = (e) => {
    if (!Q.s || canScrollNow() || allowLocalScroll(e.target)) return;
    e.preventDefault();
  };
  addEventListener('wheel', blockFollowScroll, { passive: false });
  addEventListener('touchmove', blockFollowScroll, { passive: false });
  addEventListener('keydown', (e) => {
    if (!Q.s || canScrollNow()) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) e.preventDefault();
  });
  $('#liveMin').onclick = () => { live.dataset.min = '1'; live.hidden = true; $('#liveRestore').hidden = false; };
  $('#liveRestore').onclick = () => { live.dataset.min = '0'; live.hidden = false; $('#liveRestore').hidden = true; };
  $('#fxClose').onclick = () => { clearTimeout(fxTimer); $('#fxPop').hidden = true; delete $('#fxContent').dataset.id; $('#fxContent').replaceChildren(); };
  let grab = null; // drag the reaction box anywhere on screen
  $('#live').onpointerdown = (e) => {
    if (e.target.closest('button')) return;
    const r = live.getBoundingClientRect();
    grab = { x: e.clientX - r.left, y: e.clientY - r.top };
    live.setPointerCapture(e.pointerId);
  };
  $('#live').onpointermove = (e) => {
    if (!grab) return;
    live.style.left = `${Math.max(0, Math.min(innerWidth - live.offsetWidth, e.clientX - grab.x))}px`;
    live.style.top = `${Math.max(0, Math.min(innerHeight - live.offsetHeight, e.clientY - grab.y))}px`;
    live.style.bottom = 'auto';
  };
  $('#live').onpointerup = $('#live').onpointercancel = () => { grab = null; };
  // The full lobby scrolls like normal content. Only after it has passed does the small bar appear.
  const groupSlotEl = $('#groupSlot'), groupEl = $('#group');
  let dockRaf = 0, wasStuck = false, lastDockLeft = '', lastDockWidth = '';
  function dockBar() {
    dockRaf = 0;
    const r = groupSlotEl.getBoundingClientRect();
    if (document.body.classList.contains('on-home') || document.body.classList.contains('solo') || r.width === 0) {
      if (wasStuck || groupSlotEl.style.height || lastDockLeft || lastDockWidth) {
        groupSlotEl.style.height = '';
        groupEl.style.left = '';
        groupEl.style.width = '';
        lastDockLeft = '';
        lastDockWidth = '';
        document.body.classList.remove('stuck');
        wasStuck = false;
      }
      return;
    }
    const top = 66;
    const inSession = document.body.classList.contains('in-session') || document.body.classList.contains('insession');
    const on = inSession || r.bottom <= top + 56;
    if (on !== wasStuck) {
      if (on) groupSlotEl.style.height = '44px';
      else groupSlotEl.style.height = '';
      document.body.classList.toggle('stuck', on);
      wasStuck = on;
    }
    if (groupEl.style.left) groupEl.style.left = '';
    if (groupEl.style.width) groupEl.style.width = '';
    lastDockLeft = '';
    lastDockWidth = '';
  }
  window.amResetDock = dockBar;
  const scheduleDock = () => { if (!dockRaf) dockRaf = requestAnimationFrame(dockBar); };
  addEventListener('scroll', scheduleDock, { passive: true });
  addEventListener('resize', scheduleDock, { passive: true });
  // Keep floating bars stable above mobile keyboard using VisualViewport API
  if (window.visualViewport) {
    const syncViewport = () => {
      const vv = window.visualViewport;
      const kbOffset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      const baseBottom = kbOffset + 10;
      if (!grab && !live.style.top) live.style.bottom = `${baseBottom}px`;
      $('#liveRestore').style.bottom = `${baseBottom + 4}px`;
      $('#toast').style.bottom = `${baseBottom + 4}px`;
    };
    window.visualViewport.addEventListener('resize', syncViewport, { passive: true });
    window.visualViewport.addEventListener('scroll', syncViewport, { passive: true });
  }
  // Names and avatars come from Free4Talk's own profile iframe; the app never reads or stores them.
  const AVATAR_PLACEHOLDER = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6"/></svg>';
  function profile(type, id, style) {
    const f = el('iframe', type);
    if (id && id !== 'local') {
      f.src = `${F4T_ORIGIN}/external-app-client.html?${new URLSearchParams({ type, id, ...style })}`;
    }
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    f.setAttribute('scrolling', 'no');
    f.setAttribute('frameborder', '0');
    f.setAttribute('allowtransparency', 'true');
    f.loading = 'eager';
    f.title = type === 'name' ? 'Participant name' : 'Participant avatar';
    f.tabIndex = -1;
    return f;
  }
  function avatarBox(id) {
    const wrap = el('div', 'avatar-wrap');
    const clip = el('div', 'avatar-clip');
    clip.innerHTML = AVATAR_PLACEHOLDER;
    if (embedded && id && id !== 'local') {
      const f = profile('avatar', id, {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'block'
      });
      f.addEventListener('error', () => f.remove(), { once: true });
      clip.append(f);
    }
    wrap.append(clip);
    return wrap;
  }
  function person(id) {
    const li = el('li');
    li.dataset.id = id;
    li.append(avatarBox(id));
    const who = el('div', 'who');
    if (embedded && id && id !== 'local') {
      who.append(profile('name', id, { color: '#EFE6D0', textAlign: 'center', fontFamily: 'sans-serif', fontSize: '12px', fontWeight: '600', lineHeight: '20px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }));
    } else who.append(el('b', '', 'You'));
    who.append(el('small'));
    li.append(who, el('b', 'turn')); // the reader's remaining time sits next to the name
    return li;
  }
  function renderPeople() {
    const queue = Q.s ? Q.s.queue : [];
    const ids = [...new Set([...queue, ...f4t.participants.map((p) => p && p.id)].filter(Boolean))];
    const list = $('#qQueue');
    const keep = new Set(ids);
    const byId = new Map();
    [...list.children].forEach((li) => {
      if (!keep.has(li.dataset.id)) li.remove();
      else byId.set(li.dataset.id, li);
    });
    // Use CSS flex order instead of DOM insertBefore so avatar/name iframes NEVER reload on reorder
    // Active reciter (current turn) is ALWAYS placed in 1st position (order 0), followed by upcoming turns in rotation order
    const qLen = queue.length;
    const curTurn = Q.s ? Q.s.turn : 0;
    ids.forEach((id, i) => {
      let li = byId.get(id);
      if (!li) {
        li = person(id);
        list.append(li);
        byId.set(id, li);
      }
      let ordNum = i + 100;
      if (Q.s && qLen > 0) {
        const qIdx = queue.indexOf(id);
        if (qIdx >= 0) ordNum = (qIdx - curTurn + qLen) % qLen;
      }
      const ord = String(ordNum);
      if (li.style.order !== ord) li.style.order = ord;
      const isTurn = !!Q.s && id === reader();
      li.classList.toggle('now', isTurn);
      li.classList.toggle('is-active', isTurn && Q.s.running);
    });
    labelPeople();
  }
  function labelPeople() {
    const s = Q.s;
    [...$('#qQueue').children].forEach((li) => {
      const id = li.dataset.id, i = s ? s.queue.indexOf(id) : -1;
      const pick = choice(id);
      li.classList.toggle('is-reciter', pick === 'join' || i >= 0);
      if (i >= 0) li.dataset.rank = String(i + 1);
      else delete li.dataset.rank;
      const isTurn = !!s && i === s.turn;
      const isActive = isTurn && s.running;
      const role = !s
        ? (pick === 'join' ? 'Recite' : pick === 'watch' ? 'Listen' : 'Choosing…') + (id === ownerId() ? ' · Host' : '')
        : i < 0 ? (s.picked && s.picked[id] === 'watch' ? 'Listening' : 'Choosing…')
        : isActive ? 'Active Reciter'
        : isTurn ? 'Up next'
        : i === (s.turn + 1) % s.queue.length ? 'Next' : 'Waiting';
      const sm = li.querySelector('small');
      if (sm.className) sm.className = '';
      const smTxt = isActive ? '' : `${role}${id === myId() ? ' · You' : ''}`;
      if (sm.textContent !== smTxt) sm.textContent = smTxt;
      const turnEl = li.querySelector('.turn');
      if (!isTurn) {
        if (turnEl.dataset.state !== 'off') { turnEl.dataset.state = 'off'; turnEl.replaceChildren(); }
      } else if (isActive) {
        if (turnEl.dataset.state !== `on:${id}`) {
          turnEl.dataset.state = `on:${id}`;
          const tSpan = el('span', 't-val', mmss(remain() + 999));
          const labelSpan = el('span', 'rec-txt', id === myId() ? 'You Reciting...' : 'Reciting...');
          turnEl.replaceChildren(tSpan, labelSpan);
        } else {
          const tSpan = turnEl.querySelector('.t-val');
          const tVal = mmss(remain() + 999);
          if (tSpan && tSpan.textContent !== tVal) tSpan.textContent = tVal;
        }
      } else {
        turnEl.dataset.state = 'wait';
        turnEl.textContent = mmss(s.dur * 1000);
      }
    });
  }
  if (!embedded) { f4t.me = { id: 'local', role: 'OWNER' }; f4t.participants = [f4t.me]; } // solo: only you
  const panel = (id, open) => {
    $(`#${id}`).hidden = !open;
    if (open && id === 'prayer') tick(true);
    if (open && id === 'alarm') warmAlertsAudio();
    $(open ? `#${id}Close` : `#${id}Open`).focus({ preventScroll: true });
  };
  ['prayer', 'alarm'].forEach((id) => {
    $(`#${id}Open`).onclick = () => panel(id, true);
    $(`#${id}Close`).onclick = () => panel(id, false);
  });
  $('#alarm').onclick = (e) => { if (e.target.id === 'alarm') panel('alarm', false); };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { ['prayer', 'alarm'].forEach((id) => { if (!$(`#${id}`).hidden) panel(id, false); }); }
  });
  $('#qStart').onclick = () => {
    if (f4t.participants.length < 2) {
      $('#toastText').textContent = NEED_TWO;
      $('#toastStop').hidden = true;
      $('#toast').hidden = false;
      clearTimeout(needTimer);
      needTimer = setTimeout(() => { if ($('#toastText').textContent === NEED_TWO) $('#toast').hidden = true; }, 4000);
      return;
    }
    act('start', { dur: Number($('#qDur').value), surah: Number($('#qSurah').value) || Q.surah });
  };
  $('#group summary').onclick = (e) => e.preventDefault(); // Group Quran always stays open
  $('#group summary').tabIndex = -1;
  $('#qBegin').onclick = () => { if (Q.s && !Q.s.running && reader() === myId()) act('begin', { n: Q.s.n }); };
  $('#qEnd').onclick = () => { if (Q.s && isOwner()) act('end'); };
  $('#qAlert').onclick = () => { $('#qAlert').hidden = true; };
  $('#qJoin').onclick = () => act('join');
  $('#qLeave').onclick = () => act('watch');
  $('#qSolo').onclick = () => {
    $('#qSolo').setAttribute('aria-pressed', String(document.body.classList.toggle('solo')));
    renderQuran();
  };
  $('#qNext').onclick = () => { if (Q.s && isOwner()) act('next', { n: Q.s.n }); };
  if ($('#qReactGood')) $('#qReactGood').onclick = () => act('react', { r: 'good' });
  if ($('#qReactAgain')) $('#qReactAgain').onclick = () => act('react', { r: 'again' });
  if ($('#qReactDua')) $('#qReactDua').onclick = () => act('react', { r: 'dua' });
  $('#qSurah').onchange = (e) => { if (!Q.s && document.body.classList.contains('on-home')) window.amExitHome?.('solo'); selectSurah(Number(e.target.value)); document.body.classList.remove('header-hidden', 'dock-hidden'); if (typeof scheduleDock === 'function') scheduleDock(); };
  /* Reading settings: saved on this device */
  const pref = { lang: 'ar', theme: 'cream', size: 100 };
  try { Object.assign(pref, JSON.parse(localStorage.getItem('am:read'))); } catch {}
  function applyPref() {
    const q = $('#quran');
    q.dataset.tr = $('#qLang').value = pref.lang;
    q.dataset.theme = $('#qTheme').value = pref.theme;
    q.style.setProperty('--as', pref.size / 100);
    $('#qMinus').disabled = pref.size <= 70;
    $('#qPlus').disabled = pref.size >= 170;
    try { localStorage.setItem('am:read', JSON.stringify(pref)); } catch {}
  }
  $('#qSet').onclick = () => {
    const open = $('#qPanel').hidden;
    $('#qPanel').hidden = !open;
    $('#qSet').setAttribute('aria-expanded', open);
  };
  $('#qLang').onchange = (e) => { pref.lang = e.target.value; applyPref(); visiblePages.forEach((box) => fillPage(box, true)); };
  $('#qTheme').onchange = (e) => { pref.theme = e.target.value; applyPref(); };
  $('#qMinus').onclick = () => { pref.size = Math.max(70, pref.size - 10); applyPref(); };
  $('#qPlus').onclick = () => { pref.size = Math.min(170, pref.size + 10); applyPref(); };
  applyPref();

  const drawer = (open) => {
    document.body.classList.toggle('side-open', open);
    $('#menu').setAttribute('aria-expanded', String(open));
  };
  $('#menu').onclick = () => drawer(!document.body.classList.contains('side-open'));
  $('#shade').onclick = () => drawer(false);
  ['#prayerOpen', '#alarmOpen'].forEach((id) => $(id).addEventListener('click', () => document.body.classList.remove('side-open')));
  $('#qFind').oninput = async (e) => {
    try { await loadChapters(); } catch { $('#qHits').replaceChildren(el('li', '', 'Surah list could not load.')); return; }
    $('#qHits').replaceChildren(...window.amFind(e.target.value, Q.chapters).map((c) => {
      const li = el('li'), b = el('button', 'chip', `${c.id}. ${c.name_simple} · ${c.name_arabic}`);
      b.type = 'button';
      b.onclick = () => {
        $('#qFind').value = ''; $('#qHits').replaceChildren();
        document.body.classList.remove('side-open');
        if (!Q.s && document.body.classList.contains('on-home')) window.amExitHome?.('solo');
        Q.shown = '-'; // scroll even if this Surah is already the selected one
        selectSurah(c.id);
        document.body.classList.remove('header-hidden', 'dock-hidden');
        if (typeof scheduleDock === 'function') scheduleDock();
      };
      li.append(b);
      return li;
    }));
  };
  function startApp() {
    if (started) return;
    started = true;
    load();
    renderQuran();
    setTimeout(() => { if (!document.body.classList.contains('ios-locked') && !document.body.classList.contains('ios-unlocking')) window.amWarmQuran?.(); }, 4500);
    // A worker timer is throttled much less than a page timer in background tabs.
    try {
      const w = new Worker(URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 1000)'])));
      w.onmessage = () => { tick(); qTick(); };
      w.onerror = () => { w.terminate(); setInterval(() => { tick(); qTick(); }, 1000); };
    } catch { setInterval(() => { tick(); qTick(); }, 1000); }
  }

  /* ---------- start ---------- */
  $('#school').value = String(S.school);
  $('#notify').checked = !!S.alerts;
  ['click', 'keydown', 'touchend'].forEach((ev) => document.addEventListener(ev, (e) => {
    if (e.target.closest && e.target.closest('#testSound, #testSound2, #notify, .switch')) return; // they handle audio themselves
    unlockAudio();
  }, { passive: true }));
  renderHint();
  save();
  cleanOldCache();
  applyLang();                                          // static UI only; data loading waits for READY
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

  /* ---------- Rules / User Manual (opens via Rules button; Host syncs when Host opens) ---------- */
  const guideEl = $('#guide'), guideBtn = $('#guideBtn'), guideOk = $('#guideOk'), guideNote = $('#guideHostNote');
  const guideScroll = guideEl?.querySelector('.guide-scroll');
  const canControlGuide = () => !embedded || myId() === 'local' || isOwner();
  let guideScrollTimer = 0, lastGuideY = -1, localRulesOpen = false;
  function renderGuide() {
    if (!guideEl) return;
    const canCtrl = canControlGuide();
    const hostForced = !canCtrl && Q.guide.open;
    const isOpen = canCtrl ? Q.guide.open : (Q.guide.open || localRulesOpen);
    guideEl.hidden = !isOpen;
    if (guideBtn) guideBtn.hidden = isOpen;
    if (guideOk) guideOk.hidden = hostForced;
    if (guideNote) guideNote.hidden = !hostForced;
    if (guideScroll) {
      guideScroll.classList.toggle('locked', hostForced);
      if (hostForced) {
        const max = Math.max(0, guideScroll.scrollHeight - guideScroll.clientHeight);
        const targetTop = Math.round(max * (Q.guide.y || 0));
        if (Math.abs(guideScroll.scrollTop - targetTop) >= 3) {
          guideScroll.scrollTo({ top: targetTop, behavior: 'smooth' });
        }
      }
    }
  }
  const openGuide = () => {
    if (canControlGuide()) {
      Q.guide = { open: true, y: 0 };
      if (guideScroll) guideScroll.scrollTop = 0;
      lastGuideY = 0;
      renderGuide();
      if (embedded && isOwner()) broadcast();
    } else {
      localRulesOpen = true;
      if (guideScroll) guideScroll.scrollTop = 0;
      renderGuide();
    }
  };
  const closeGuide = () => {
    if (canControlGuide()) {
      Q.guide = { open: false, y: 0 };
      renderGuide();
      if (embedded && isOwner()) broadcast();
    } else if (!Q.guide.open) {
      localRulesOpen = false;
      renderGuide();
    }
  };
  window.amOpenRules = openGuide;
  window.amCloseRules = closeGuide;
  if (guideOk) guideOk.onclick = closeGuide;
  if (guideBtn) guideBtn.onclick = openGuide;
  if (guideEl) guideEl.onclick = (e) => { if (e.target.id === 'guide') closeGuide(); };
  document.querySelectorAll('[data-open-rules]').forEach((b) => b.addEventListener('click', openGuide));
  if (guideScroll) {
    guideScroll.addEventListener('scroll', () => {
      if (!canControlGuide() || !Q.guide.open) return;
      if (guideScrollTimer) return;
      guideScrollTimer = setTimeout(() => {
        guideScrollTimer = 0;
        const max = Math.max(0, guideScroll.scrollHeight - guideScroll.clientHeight);
        const y = max > 0 ? Math.round((guideScroll.scrollTop / max) * 200) / 200 : 0;
        if (y !== lastGuideY) {
          lastGuideY = y;
          Q.guide.y = y;
          if (embedded && isOwner()) broadcast();
        }
      }, 90);
    }, { passive: true });
    const blockGuestGuideScroll = (e) => {
      if (!canControlGuide() && Q.guide.open) e.preventDefault();
    };
    guideScroll.addEventListener('wheel', blockGuestGuideScroll, { passive: false });
    guideScroll.addEventListener('touchmove', blockGuestGuideScroll, { passive: false });
  }
  renderGuide();

  if (embedded) {
    $('#group').open = true; // Group Quran comes first inside a room
    try { window.parent.postMessage({ cmd: 'READY' }, F4T_ORIGIN); } catch {}   // sent once, after the listener exists
    setTimeout(() => {                                  // safety net: the parent never answered
      startApp();
      if (!f4t.me && !f4t.participants.length) { f4t.me = { id: 'local', role: 'OWNER' }; f4t.participants = [f4t.me]; renderQuran(); }
    }, 4000);
  } else {
    startApp();                                         // opened directly (not inside Free4Talk)
  }
})();

/* Forgiving Surah search: number, Arabic, or approximate English spelling. */
(() => {
  const ALT = { 9: 'baraah', 17: 'bani israil', 40: 'mumin', 41: 'ha mim sajdah', 76: 'dahr', 94: 'sharh inshirah', 111: 'lahab' };
  const ar = (s) => s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\s]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/^ال/, '');
  const en = (s) => s.toLowerCase().replace(/^\s*(surah?|sura)\s+/, '').replace(/^\s*(al|ar|an|as|at|ash|az|ad)[\s'’-]+/, '').replace(/[^a-z]/g, '')
    .replace(/ee/g, 'i').replace(/oo|ou/g, 'u').replace(/e/g, 'a').replace(/o/g, 'u').replace(/(.)\1+/g, '$1').replace(/h$/, '');
  const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  window.amFind = (q, list) => {
    q = q.trim(); if (!q) return [];
    if (/^\d+$/.test(q)) return list.filter((c) => c.id === +q);
    if (/[\u0600-\u06FF]/.test(q)) { const t = ar(q), hit = list.filter((c) => ar(c.name_arabic).includes(t)); return (hit.length ? hit : [...list].sort((x, y) => dist(ar(x.name_arabic), t) - dist(ar(y.name_arabic), t))).slice(0, 6); }
    const n = en(q); if (!n) return [];
    return list.map((c) => {
      const names = [c.name_simple, ALT[c.id], c.translated_name?.name].filter(Boolean).map(en);
      const score = Math.min(...names.map((m) => m === n ? 0 : m.startsWith(n) ? 0.5 : dist(n, m)));
      return [score, c];
    }).sort((a, b) => a[0] - b[0] || a[1].id - b[1].id).filter((x, i, all) => x[0] <= Math.max(1, Math.floor(n.length / 3)) || (all[0][0] > Math.max(1, Math.floor(n.length / 3)) && i < 3)).slice(0, 6).map((x) => x[1]);
  };
})();
