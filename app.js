/* ==========================================================================
   NÛR - PRAYER TIMES & TASBIH APP ENGINE
   ========================================================================== */

// --- ADHAN AUDIO PLAYER CONFIG ---
const adhanAudio = new Audio('https://www.islamcan.com/audio/adhan/azan2.mp3');
let lastAdhanPlayedMinute = '';

// --- GLOBAL STATE & CONFIGURATION ---
const STATE = {
    activeTab: 'dashboard',
    location: {
        city: 'İstanbul',
        lat: 41.0082,
        lng: 28.9784,
        source: 'default' // 'default', 'gps', 'selected'
    },
    prayerTimes: null, // Timings for today
    nextPrayer: { name: '', time: '', date: '' },
    activePrayer: '',
    hijriDate: '',
    tasbih: {
        counter: 0,
        total: 0,
        target: 33,
        soundEnabled: true,
        vibrateEnabled: true,
        currentZikir: 'Subhanallah',
        customZikirName: '',
        customZikirTarget: null
    },
    compass: {
        userHeading: 0,
        qiblaAngle: 0,
        hasSensor: false
    }
};

// Preset Major Cities for Manual Selection
const POPULAR_CITIES = [
    { name: 'Adana', lat: 36.9914, lng: 35.3308 },
    { name: 'Ankara', lat: 39.9334, lng: 32.8597 },
    { name: 'Antalya', lat: 36.8969, lng: 30.7133 },
    { name: 'Bursa', lat: 40.1885, lng: 29.0610 },
    { name: 'Diyarbakır', lat: 37.9144, lng: 40.2106 },
    { name: 'Erzurum', lat: 39.9056, lng: 41.2658 },
    { name: 'Eskişehir', lat: 39.7767, lng: 30.5206 },
    { name: 'Gaziantep', lat: 37.0662, lng: 37.3833 },
    { name: 'İstanbul', lat: 41.0082, lng: 28.9784 },
    { name: 'İzmir', lat: 38.4237, lng: 27.1428 },
    { name: 'Kayseri', lat: 38.7205, lng: 35.4826 },
    { name: 'Konya', lat: 37.8714, lng: 32.4847 },
    { name: 'Mersin', lat: 36.8121, lng: 34.6415 },
    { name: 'Sakarya', lat: 40.7569, lng: 30.3783 },
    { name: 'Samsun', lat: 41.2867, lng: 36.3300 },
    { name: 'Şanlıurfa', lat: 37.1674, lng: 38.7955 },
    { name: 'Trabzon', lat: 41.0027, lng: 39.7168 },
    { name: 'Van', lat: 38.5012, lng: 43.3730 }
];

// Islamic Inspirational Quotes
const INSPIRATIONS = [
    { text: "Şüphesiz namaz, müminler üzerine belirli vakitlere bağlanmış bir farzdır.", source: "Nisâ Suresi, 103. Ayet" },
    { text: "Namaz dinin direğidir, kim onu kılarsa dinini ayakta tutmuş olur.", source: "Hadis-i Şerif (Tirmizî)" },
    { text: "Kalpler ancak Allah'ı anmakla huzur bulur.", source: "Ra'd Suresi, 28. Ayet" },
    { text: "Sizin en hayırlınız, ahlakı en güzel olanınızdır.", source: "Hadis-i Şerif (Buhârî)" },
    { text: "Rabbim! Beni namazı dosdoğru kılan bir kimse eyle. Soyumdan gelenleri de. Rabbimiz! Duamı kabul buyur.", source: "İbrâhim Suresi, 40. Ayet" },
    { text: "Kulun Rabbine en yakın olduğu an secde anıdır; secdede duayı çoğaltın.", source: "Hadis-i Şerif (Müslim)" },
    { text: "Şüphesiz güçlükle beraber bir kolaylık vardır.", source: "İnşirâh Suresi, 5. Ayet" },
    { text: "Küçük de olsa hayırlı işleri yapmaktan geri durmayın.", source: "Hadis-i Şerif (Buhârî)" }
];

// Dualar (Prayers) Database
const DUALAR_DATA = [
    {
        id: 'ayetel-kursi',
        title: 'Ayetel Kürsi',
        subtitle: 'Bakara Suresi 255. Ayet - Koruyucu Zırh',
        arabic: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
        pronunciation: 'Allâhu lâ ilâhe illâ huvel hayyul kayyûm, lâ te’huzuhu sinetun velâ nevm, lehu mâ fis semâvâti vemâ fil ard, men zellezî yeşfeu indehu illâ bi iznih, ya’lemu mâ beyne eydîhim vemâ halfehum, velâ yuhîtûne bişey’in min ilmihî illâ bimâ şâe, vesia kursiyyuhus semâvâti vel arda, velâ yeûduhu hıfzuhumâ ve huvel aliyyul azîm.',
        meaning: 'Allah, O’ndan başka ilah yoktur; diridir, her şeyin varlığı O’na bağlıdır. Kendisine ne uyuklama gelir ne de uyku. Göklerde ve yerde ne varsa hepsi O’nundur. İzni olmadan O’nun katında kim şefaat edebilir? O, kullarının önlerinde ve arkalarında ne varsa hepsini bilir. Onlar O’nun ilminden, dilediği kadarından başka hiçbir şeyi kavrayamazlar. O’nun kürsüsü bütün gökleri ve yeri kuşatmıştır. Gökleri ve yeri koruyup gözetmek O’na güç gelmez. O, yücedir, büyüktür.',
        benefits: 'Her farz namazdan sonra okuyanın cennete girmesine ölümden başka engel kalmaz. Gece yatarken okunursa şeytan yaklaşamaz ve melekler korur.'
    },
    {
        id: 'fatiha',
        title: 'Fatiha Suresi',
        subtitle: 'Kur\'an-ı Kerim\'in Başlangıcı (Şifa Kaynağı)',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ Dِينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾',
        pronunciation: 'Bismillâhir rahmânir rahîm. El hamdu lillâhi rabbil âlemîn. Er rahmânir rahîm. Mâliki yevmid dîn. İyyâke na’budu ve iyyâke nesteîn. İhdinas sırâtal mustekîm. Sırâtal lezîne en’amte aleyhim, gayril magdûbi aleyhim ve led dâllîn.',
        meaning: 'Rahman ve Rahim olan Allah’ın adıyla. Hamd, alemlerin Rabbi olan Allah’a mahsustur. O, Rahman ve Rahim’dir. Din gününün sahibidir. Ancak Sana kulluk eder ve yalnız Senden yardım dileriz. Bizi dosdoğru yola ilet. Nimet verdiğin kimselerin yoluna; gazaba uğramışların ve sapmışların yoluna değil.',
        benefits: 'Fatiha suresi şifa suresidir. Her türlü maddi ve manevi hastalıklarda, huzursuzluklarda sıklıkla okunması faziletlidir.'
    },
    {
        id: 'ihlas',
        title: 'İhlas Suresi',
        subtitle: 'Tevhid İnancının Özü (Kur\'an\'ın Üçte Biri)',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴿٤﴾',
        pronunciation: 'Bismillâhir rahmânir rahîm. Kul huvallâhu ehad. Allâhus samed. Lem yelid ve lem yûled. Ve lem yekun lehu kufuven ehad.',
        meaning: 'De ki: O Allah tektir. Allah Samed’dir (her şey O’na muhtaçtır, O hiçbir şeye muhtaç değildir). O doğurmamış ve doğmamıştır. O’nun hiçbir dengi yoktur.',
        benefits: 'Peygamber Efendimiz (s.a.v.) "İhlas suresini okumak Kur\'an\'ın üçte birine denktir" buyurmuştur. Yatmadan önce 3 defa okunması sünnettir.'
    },
    {
        id: 'nazar',
        title: 'Nazar Duası (Kalem Suresi 51-52)',
        subtitle: 'Kötü Gözlerden ve Hasetten Korunma',
        arabic: 'وَإِن يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ ﴿٥١﴾ وَمَا هُوَ إِلَّا ذِكْرٌ لِّلْعَالَمِينَ ﴿٥٢﴾',
        pronunciation: 'Ve in yekâdullezîne keferû leyuzlikûneke bi ebsârihim lemmâ semiûz zikra ve yekûlûne innehû le mecnûn. Ve mâ huve illâ zikrun lil âlemîn.',
        meaning: 'Şüphesiz o inkâr edenler, Kur\'an\'ı işittikleri zaman seni neredeyse gözleriyle devireceklerdi. "O, gerçekten delidir" diyorlar. Halbuki o, âlemler için bir öğütten başka bir şey değildir.',
        benefits: 'Kem gözlerden, hasetçilerin nazarından, negatif enerjilerden korunmak için üzerinize veya çocuklara okunması çok tesirlidir.'
    },
    {
        id: 'bereket',
        title: 'Karınca (Bereket) Duası',
        subtitle: 'Helal Kazanç ve İş Yeri Bereketi',
        arabic: 'اللَّهُمَّ يَا رَبِّ جَبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ وَعِزْرَائِيلَ وَإِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَمُنْزِلَ الْبَرَكَاتِ وَمُنْزِلَ التَّوْرَاةِ وَالإِنْجِيلِ وَالزَّبُورِ وَالْفُرْقَانِ. وَلا حَوْلَ وَلا قُوَّةَ إِلاَّ بِاللَّهِ الْعَلِيِّ الْعَظِيمِ. لا إِلَهَ إِلاَّ اللَّهُ الْمَلِكُ الْحَقُّ الْمُبِينُ...',
        pronunciation: 'Allahümme ya Rabbi Cebraile ve Mikaile ve İsrafile ve Azraile ve İbrahime ve İsmaile ve İshaka ve Yakube ve münzilel berekati ve münzilete Tevrati vet İncili vez Zeburi vel Furkan. Ve la havle ve la kuvvete illa billahil aliyyil azim. La ilahe illallahül melikül hakkul mübin...',
        meaning: 'Ey Cebrail’in, Mikail’in, İsrafil’in, Azrail’in, İbrahim’in, İsmail’in, İshak’ın ve Yakub’un Rabbi olan Allah’ım! Ey bereketleri indiren, Tevrat, İncil, Zebur ve Kur’ân-ı Kerîm’i indiren Rabbim! Yüce ve azamet sahibi olan Allah’tan başka güç ve kuvvet yoktur. Hak ve apaçık Melik olan Allah’tan başka ilah yoktur...',
        benefits: 'Ticaret hanelere, evlere asılması ve okunması rızkın artmasına, bereketlenmesine ve borçlardan kurtulmaya vesile olur.'
    }
];

// Esmaül Hüsna (99 Names of Allah) - Sample database containing popular 20 names for high premium feel (easily expandable)
const ESMA_DATA = [
    { arabic: 'الرَّحْمَنُ', turkish: 'Er-Rahmân', meaning: 'Dünyada bütün mahlukata merhamet eden, şefkat gösteren.', benefits: 'Her gün 100 defa okuyanın kalbi yumuşar, merhameti artar.' },
    { arabic: 'الرَّحِيمُ', turkish: 'Er-Rahîm', meaning: 'Ahirette yalnız müminlere rahmet ve ihsan eden.', benefits: 'Namazlardan sonra okuyanın rızkı bereketlenir, işleri kolaylaşır.' },
    { arabic: 'الْمَلِكُ', turkish: 'El-Melik', meaning: 'Kainatın mutlak sahibi, egemenliği sürekli olan.', benefits: 'Zeval vaktinde okuyanın maddi ve manevi gücü artar, sözü dinlenir.' },
    { arabic: 'الْقُدُّوسُ', turkish: 'El-Kuddûs', meaning: 'Her türlü noksanlıktan uzak, mutlak temiz olan.', benefits: 'Gönül temizliği ve ruhi sıkıntılardan kurtulmak için sıklıkla zikredilir.' },
    { arabic: 'السَّلَامُ', turkish: 'Es-Selâm', meaning: 'Kullarını selamete çıkaran, cennet kapılarını açan.', benefits: 'Hasta üzerine okunduğunda şifaya vesile olur, korkulardan emin kılar.' },
    { arabic: 'الْمُؤْمِنُ', turkish: 'El-Mu\'min', meaning: 'Gönüllerde iman ışığı uyandıran, kendine sığınanları koruyan.', benefits: 'Her gün okuyanın imanı güçlenir, düşman şerrinden emin olur.' },
    { arabic: 'الْمُهَيْمِنُ', turkish: 'El-Müheymin', meaning: 'Görüp gözeten, her şeyi koruması altında tutan.', benefits: 'Yatsı namazından sonra zikredenin basireti açılır, iç huzuru artar.' },
    { arabic: 'الْعَزِيزُ', turkish: 'El-Azîz', meaning: 'Yenilmeyen tek galip, izzet ve şerefin tek sahibi.', benefits: 'Namaz sonraları zikredeni kimse ezemez, toplumda saygınlığı artar.' },
    { arabic: 'الْجَبَّارُ', turkish: 'El-Cebbâr', meaning: 'Kırık kalpleri onaran, dilediğini zorla yaptırmaya muktedir.', benefits: 'Sabah ve akşam zikreden zalimlerin şerrinden ve baskısından kurtulur.' },
    { arabic: 'الْخَالِقُ', turkish: 'El-Hâlık', meaning: 'Yoktan var eden, yaratan, her şeyi programlayan.', benefits: 'Geceleri zikredenin kalbi aydınlanır, işlerinde muvaffakiyet elde eder.' },
    { arabic: 'الْغَفَّارُ', turkish: 'El-Gaffâr', meaning: 'Günahları örten, çok mağfiret eden, bağışlayan.', benefits: 'Cuma günleri zikredenin günahları affolur, rızık kapıları aralanır.' },
    { arabic: 'الْوَهَّابُ', turkish: 'El-Vehhâb', meaning: 'Karşılıksız veren, hibeler sunan, ihsanı bol olan.', benefits: 'Duadan sonra zikredenin rızkı umulmadık yerden gelir.' },
    { arabic: 'الرَّزَّاقُ', turkish: 'Er-Rezzâk', meaning: 'Yarattığı her varlığa rızkını veren.', benefits: 'Sabah namazından önce evinde okuyanın geçim darlığı kalkar.' },
    { arabic: 'الْفَتَّاحُ', turkish: 'El-Fettâh', meaning: 'Her türlü zorluk kapısını açan, kolaylaştıran.', benefits: 'Sabah namazından sonra göğsüne elini koyup okuyanın kalbi nurlanır, işleri açılır.' },
    { arabic: 'الْعَلِيمُ', turkish: 'El-Alîm', meaning: 'Her şeyi en ince detayına kadar bilen, ilmi kuşatan.', benefits: 'Zikrine devam edenin anlama kabiliyeti, hafızası ve ilmi artar.' },
    { arabic: 'الْوَاسِعُ', turkish: 'El-Vâsi\'', meaning: 'İlim ve ihsanı her şeyi içine alan, geniş olan.', benefits: 'Sıkıntılı anlarda okuyan ferahlığa ve genişliğe kavuşur.' },
    { arabic: 'الْحَكِيمُ', turkish: 'El-Hakîm', meaning: 'Her işi hikmetli, faydalı ve yerli yerinde olan.', benefits: 'Zikreden ilahi sırlara mazhar olur, kararsızlıktan kurtulur.' },
    { arabic: 'الْوَدُودُ', turkish: 'El-Vedûd', meaning: 'Kullarını çok seven ve sevilmeye en layık olan.', benefits: 'Yemek üzerine okunup eşler birlikte yerse aralarındaki sevgi pekişir.' },
    { arabic: 'النُّورُ', turkish: 'En-Nûr', meaning: 'Alemleri nurlandıran, dilediğine nur veren.', benefits: 'Her gün okuyanın gönlü aydınlanır, zihni berraklaşır.' },
    { arabic: 'الْبَاقِي', turkish: 'El-Bâkî', meaning: 'Varlığının sonu olmayan, ebedi olan.', benefits: 'Güneş doğmadan önce 100 defa okuyanın ömrü bereketli, sıhhati daim olur.' }
];

// Hijri Month Turkish Translations Mapping
const HIJRI_MONTHS_TR = {
    "Muharram": "Muharrem",
    "Safar": "Safer",
    "Rabi' al-awwal": "Rebiülevvel",
    "Rabi' al-thani": "Rebiülahir",
    "Jumada al-awwal": "Cemaziyelevvel",
    "Jumada al-thani": "Cemaziyelahir",
    "Rajab": "Recep",
    "Sha'ban": "Şaban",
    "Ramadan": "Ramazan",
    "Shawwal": "Şevval",
    "Dhu al-Qadah": "Zilkade",
    "Dhu al-Hijjah": "Zilhicce"
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadCachedData();
    setupNavigation();
    setupLocationModal();
    setupZikirmatik();
    setupCompass();
    setupDualarAndEsma();
    setupDailyInspirations();
    setupAdhanBannerControls();
    
    // Core Clock and Countdown Loop
    runCountdownLoop();
    setInterval(runCountdownLoop, 1000);

    // Fetch Initial Prayer Times
    fetchPrayerTimes(STATE.location.lat, STATE.location.lng, STATE.location.city);
}

function setupAdhanBannerControls() {
    const banner = document.getElementById('adhan-banner');
    const muteBtn = document.getElementById('btn-mute-adhan');

    if (muteBtn) {
        muteBtn.addEventListener('click', () => {
            adhanAudio.pause();
            adhanAudio.currentTime = 0;
            banner.classList.add('hidden');
        });
    }
}

// --- STATE PERSISTENCE ---
function loadCachedData() {
    // Location cache
    const cachedLoc = localStorage.getItem('nur_location');
    if (cachedLoc) {
        STATE.location = JSON.parse(cachedLoc);
    }
    document.getElementById('current-city-label').textContent = STATE.location.city;

    // Tasbih cache
    const cachedTasbih = localStorage.getItem('nur_tasbih');
    if (cachedTasbih) {
        const data = JSON.parse(cachedTasbih);
        STATE.tasbih = { ...STATE.tasbih, ...data };
    }
    
    // Notification bells cache
    let bells = localStorage.getItem('nur_bells');
    if (!bells) {
        // Default: Enable notifications for all active prayers except sunrise
        const defaultBells = { imsak: true, gunes: false, ogle: true, ikindi: true, aksam: true, yatsi: true };
        localStorage.setItem('nur_bells', JSON.stringify(defaultBells));
        bells = JSON.stringify(defaultBells);
    }
    
    const bellConfig = JSON.parse(bells);
    Object.keys(bellConfig).forEach(prayer => {
        const btn = document.querySelector(`[data-bell="${prayer}"]`);
        if (btn) {
            const icon = btn.querySelector('i');
            if (bellConfig[prayer]) {
                btn.classList.add('active');
                icon.className = 'fa-solid fa-bell';
            } else {
                btn.classList.remove('active');
                icon.className = 'fa-regular fa-bell-slash text-muted';
            }
        }
    });
}

function saveLocationCache() {
    localStorage.setItem('nur_location', JSON.stringify(STATE.location));
}

function saveTasbihCache() {
    localStorage.setItem('nur_tasbih', JSON.stringify({
        counter: STATE.tasbih.counter,
        total: STATE.tasbih.total,
        target: STATE.tasbih.target,
        soundEnabled: STATE.tasbih.soundEnabled,
        vibrateEnabled: STATE.tasbih.vibrateEnabled,
        currentZikir: STATE.tasbih.currentZikir,
        customZikirName: STATE.tasbih.customZikirName,
        customZikirTarget: STATE.tasbih.customZikirTarget
    }));
}

// --- APP NAVIGATION ---
function setupNavigation() {
    const navItems = document.querySelectorAll('.app-navigation-bar .nav-item');
    const panels = document.querySelectorAll('.app-content .tab-panel');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');
            if (targetTab === STATE.activeTab) return;

            // Update navigation bar items
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // Switch content panels with premium transition
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `tab-${targetTab}`) {
                    panel.classList.add('active');
                }
            });

            STATE.activeTab = targetTab;

            // Trigger tab specific setups if needed
            if (targetTab === 'pusula') {
                requestCompassOrientation();
            }
        });
    });

    // Sub-Navigation inside Dualar Tab
    const subTabBtns = document.querySelectorAll('.sub-tab-nav .sub-tab-btn');
    const subPanels = document.querySelectorAll('.sub-panel-content');

    subTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetSub = btn.getAttribute('data-sub');
            subTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            subPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `sub-panel-${targetSub}`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// --- PRAYER TIMES ENGINE ---
async function fetchPrayerTimes(lat, lng, cityName) {
    const loaderLabel = document.getElementById('current-city-label');
    loaderLabel.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${cityName}`;

    // Try reading cache for current day first
    const todayStr = getTodayFormattedString();
    const cacheKey = `nur_times_${cityName.toLowerCase()}_${todayStr}`;
    const cachedTimes = localStorage.getItem(cacheKey);

    if (cachedTimes) {
        const data = JSON.parse(cachedTimes);
        renderPrayerTimes(data);
        loaderLabel.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${cityName}`;
        return;
    }

    try {
        // Aladhan API using Diyanet calculation method (method=13)
        const url = `https://api.aladhan.com/v1/timingsByAddress/${todayStr}?address=${cityName},Turkey&method=13`;
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('API request failed, trying coordinate lookup');
        
        const resJson = await response.json();
        const timingsData = resJson.data;

        // Cache the result
        localStorage.setItem(cacheKey, JSON.stringify(timingsData));
        
        renderPrayerTimes(timingsData);
        loaderLabel.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${cityName}`;
        
    } catch (err) {
        console.warn('API lookup by address failed, falling back to coordinate API:', err);
        try {
            const urlCoords = `https://api.aladhan.com/v1/timings/${Math.floor(Date.now() / 1000)}?latitude=${lat}&longitude=${lng}&method=13`;
            const responseCoords = await fetch(urlCoords);
            const resJsonCoords = await responseCoords.json();
            const timingsData = resJsonCoords.data;

            // Cache coordinate result
            localStorage.setItem(cacheKey, JSON.stringify(timingsData));
            
            renderPrayerTimes(timingsData);
            loaderLabel.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${cityName}`;
        } catch (coordErr) {
            console.error('All prayer time fetches failed:', coordErr);
            loaderLabel.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Hata`;
            alert('Namaz vakitleri alınamadı. Lütfen internet bağlantınızı kontrol edin.');
        }
    }
}

function renderPrayerTimes(data) {
    STATE.prayerTimes = data.timings;
    
    // Hijri date extraction and translation
    const hijri = data.date.hijri;
    let hijriMonthTR = hijri.month.en;
    if (HIJRI_MONTHS_TR[hijri.month.en]) {
        hijriMonthTR = HIJRI_MONTHS_TR[hijri.month.en];
    }
    STATE.hijriDate = `${hijri.day} ${hijriMonthTR} ${hijri.year}`;
    document.getElementById('hijri-date').textContent = STATE.hijriDate;

    // Display timings on DOM
    const mappings = {
        'imsak': 'time-imsak',
        'Fajr': 'time-gunes', // Use Fajr as Sunrise or Sun indicator for list
        'Dhuhr': 'time-ogle',
        'Asr': 'time-ikindi',
        'Maghrib': 'time-aksam',
        'Isha': 'time-yatsi'
    };

    document.getElementById('time-imsak').textContent = STATE.prayerTimes.Imsak;
    document.getElementById('time-gunes').textContent = STATE.prayerTimes.Sunrise;
    document.getElementById('time-ogle').textContent = STATE.prayerTimes.Dhuhr;
    document.getElementById('time-ikindi').textContent = STATE.prayerTimes.Asr;
    document.getElementById('time-aksam').textContent = STATE.prayerTimes.Maghrib;
    document.getElementById('time-yatsi').textContent = STATE.prayerTimes.Isha;

    // Re-trigger countdown computation
    calculateActiveAndNextPrayer();
}

function getTodayFormattedString() {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
}

// --- REAL-TIME TIMER & COUNTDOWN ---
function calculateActiveAndNextPrayer() {
    if (!STATE.prayerTimes) return;

    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentTimeVal = currentHours * 60 + currentMinutes; // Current time in minutes from midnight

    const getMinutes = (timeStr) => {
        const [h, m] = timeStr.split(':').map(Number);
        return h * 60 + m;
    };

    // Vakit times in minutes
    const vImsak = getMinutes(STATE.prayerTimes.Imsak);
    const vGunes = getMinutes(STATE.prayerTimes.Sunrise);
    const vOgle = getMinutes(STATE.prayerTimes.Dhuhr);
    const vIkindi = getMinutes(STATE.prayerTimes.Asr);
    const vAksam = getMinutes(STATE.prayerTimes.Maghrib);
    const vYatsi = getMinutes(STATE.prayerTimes.Isha);

    const times = [
        { name: 'İmsak', min: vImsak, timeStr: STATE.prayerTimes.Imsak, key: 'imsak' },
        { name: 'Güneş', min: vGunes, timeStr: STATE.prayerTimes.Sunrise, key: 'gunes' },
        { name: 'Öğle', min: vOgle, timeStr: STATE.prayerTimes.Dhuhr, key: 'ogle' },
        { name: 'İkindi', min: vIkindi, timeStr: STATE.prayerTimes.Asr, key: 'ikindi' },
        { name: 'Akşam', min: vAksam, timeStr: STATE.prayerTimes.Maghrib, key: 'aksam' },
        { name: 'Yatsı', min: vYatsi, timeStr: STATE.prayerTimes.Isha, key: 'yatsi' }
    ];

    let activeIdx = 5; // Default is Yatsi if after Yatsi
    let nextIdx = 0; // Default is next day Imsak

    for (let i = 0; i < times.length; i++) {
        if (currentTimeVal >= times[i].min) {
            activeIdx = i;
            nextIdx = (i + 1) % times.length;
        }
    }

    // Edge case: Time is before morning Imsak
    if (currentTimeVal < times[0].min) {
        activeIdx = 5; // Yesterday Yatsi is still active
        nextIdx = 0; // Next is morning Imsak
    }

    STATE.activePrayer = times[activeIdx].name;
    STATE.nextPrayer = {
        name: times[nextIdx].name,
        time: times[nextIdx].timeStr,
        key: times[nextIdx].key,
        targetMinutes: times[nextIdx].min,
        isNextDay: nextIdx === 0 && currentTimeVal >= times[5].min
    };

    // Update UI highlights
    document.getElementById('active-prayer-badge').textContent = STATE.activePrayer;
    document.getElementById('next-prayer-name').textContent = STATE.nextPrayer.name;

    // Highlight row in prayer list
    const cards = document.querySelectorAll('.prayer-row-card');
    cards.forEach(card => {
        card.classList.remove('active-now');
        const prayerAttr = card.getAttribute('data-prayer');
        if (prayerAttr === times[activeIdx].key) {
            card.classList.add('active-now');
        }
    });

    // Update dynamic background ambient
    updateDynamicAmbientTheme(times[activeIdx].key);
}

function updateDynamicAmbientTheme(activeKey) {
    const bgElement = document.getElementById('dynamic-bg');
    bgElement.className = ''; // Reset classes

    switch (activeKey) {
        case 'imsak':
        case 'gunes':
            bgElement.classList.add('bg-morning');
            break;
        case 'ogle':
        case 'ikindi':
            bgElement.classList.add('bg-day');
            break;
        case 'aksam':
            bgElement.classList.add('bg-sunset');
            break;
        case 'yatsi':
        default:
            bgElement.classList.add('bg-night');
            break;
    }
}

function runCountdownLoop() {
    // Update top time clocks
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    
    const clockLabel = document.getElementById('current-time');
    if (clockLabel) clockLabel.textContent = `${hh}:${mm}`;

    if (!STATE.prayerTimes) return;

    // Check if an Adhan needs to be triggered at this exact minute
    checkAndTriggerAdhan(hh, mm);

    // Recalculate which prayer is next (to keep state in sync)
    calculateActiveAndNextPrayer();

    // Calculate time differences for the countdown
    const nextTimeStr = STATE.nextPrayer.time;
    const [nextH, nextM] = nextTimeStr.split(':').map(Number);
    
    let targetDate = new Date();
    targetDate.setHours(nextH, nextM, 0, 0);

    // If target is next day, add 24 hours
    if (STATE.nextPrayer.isNextDay) {
        targetDate.setDate(targetDate.getDate() + 1);
    } else if (targetDate.getTime() < now.getTime() && STATE.nextPrayer.name === 'İmsak') {
        // If it's early morning before imsak, and target is imsak today
        // no-op, targetDate is today and is in the future
    }

    let diffMs = targetDate.getTime() - now.getTime();
    
    // Catch-all safety for minor sync boundaries
    if (diffMs < 0) {
        diffMs = 0;
    }

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const diffSecs = Math.floor((diffMs % (1000 * 60)) / 1000);

    const formatTimer = 
        String(diffHours).padStart(2, '0') + ':' + 
        String(diffMins).padStart(2, '0') + ':' + 
        String(diffSecs).padStart(2, '0');

    document.getElementById('countdown-timer').textContent = formatTimer;

    // --- Circular Progress Calculation ---
    // Let's find duration from previous prayer to next prayer
    let prevPrayerMin = 0;
    const getMinutes = (timeStr) => {
        const [h, m] = timeStr.split(':').map(Number);
        return h * 60 + m;
    };

    const vImsak = getMinutes(STATE.prayerTimes.Imsak);
    const vGunes = getMinutes(STATE.prayerTimes.Sunrise);
    const vOgle = getMinutes(STATE.prayerTimes.Dhuhr);
    const vIkindi = getMinutes(STATE.prayerTimes.Asr);
    const vAksam = getMinutes(STATE.prayerTimes.Maghrib);
    const vYatsi = getMinutes(STATE.prayerTimes.Isha);

    const timesInMin = [vImsak, vGunes, vOgle, vIkindi, vAksam, vYatsi];

    // Find the active index
    let activeIdx = 0;
    for (let i = 0; i < timesInMin.length; i++) {
        const currentMin = now.getHours() * 60 + now.getMinutes();
        if (currentMin >= timesInMin[i]) {
            activeIdx = i;
        }
    }
    
    let prevMin = timesInMin[activeIdx];
    let nextMin = STATE.nextPrayer.targetMinutes;

    let totalDurationMin = 0;
    let elapsedMin = 0;

    const currentMin = now.getHours() * 60 + now.getMinutes();

    if (STATE.nextPrayer.isNextDay) {
        // From Yatsi to Imsak (spans midnight)
        totalDurationMin = (1440 - prevMin) + nextMin;
        elapsedMin = currentMin >= prevMin ? (currentMin - prevMin) : (1440 - prevMin + currentMin);
    } else {
        totalDurationMin = nextMin - prevMin;
        elapsedMin = currentMin - prevMin;
    }

    // Percent elapsed
    let percent = totalDurationMin > 0 ? (elapsedMin / totalDurationMin) : 0;
    if (percent > 1) percent = 1;
    if (percent < 0) percent = 0;

    // SVG Circular progress update
    const circle = document.getElementById('countdown-progress');
    if (circle) {
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        
        // Progress goes from full (1) to empty (0) representing time left,
        // or empty to full depending on preference. Let's make it represent time left (starts full, drains down)
        const offset = circumference - (percent * circumference);
        circle.style.strokeDashoffset = offset;
    }
}

// --- ADHAN AUTOMATIC TRIGGER MOTOR ---
function checkAndTriggerAdhan(hh, mm) {
    const timeNowStr = `${hh}:${mm}`;
    if (lastAdhanPlayedMinute === timeNowStr) return; // Processed already

    // We trigger ezan for imsak (sabah), ogle, ikindi, aksam, yatsi
    const activeTimings = {
        'imsak': STATE.prayerTimes.Imsak,
        'ogle': STATE.prayerTimes.Dhuhr,
        'ikindi': STATE.prayerTimes.Asr,
        'aksam': STATE.prayerTimes.Maghrib,
        'yatsi': STATE.prayerTimes.Isha
    };

    const prayerNames = {
        'imsak': 'Sabah / İmsak',
        'ogle': 'Öğle',
        'ikindi': 'İkindi',
        'aksam': 'Akşam',
        'yatsi': 'Yatsı'
    };

    let matchedKey = null;
    Object.keys(activeTimings).forEach(key => {
        if (activeTimings[key] === timeNowStr) {
            matchedKey = key;
        }
    });

    if (matchedKey) {
        lastAdhanPlayedMinute = timeNowStr; // Lock execution for this minute

        // Get notification status
        let bellConfig = { imsak: true, gunes: false, ogle: true, ikindi: true, aksam: true, yatsi: true };
        const cachedBells = localStorage.getItem('nur_bells');
        if (cachedBells) bellConfig = JSON.parse(cachedBells);

        if (bellConfig[matchedKey]) {
            const banner = document.getElementById('adhan-banner');
            const label = document.getElementById('adhan-prayer-name');

            if (banner && label) {
                label.textContent = prayerNames[matchedKey];
                banner.classList.remove('hidden');

                // Trigger play
                adhanAudio.currentTime = 0;
                adhanAudio.play()
                    .then(() => {
                        console.log(`Adhan started playing successfully for ${prayerNames[matchedKey]} vakt.`);
                    })
                    .catch(err => {
                        console.warn('Autoplay blocked. Page needs user interaction (touch/click) first:', err);
                    });
            }
        }
    }
}

// --- LOCATION MANAGEMENT ---
function setupLocationModal() {
    const modal = document.getElementById('location-modal');
    const btnOpen = document.getElementById('btn-location-select');
    const btnClose = document.getElementById('btn-close-location');
    const btnGps = document.getElementById('btn-use-gps');
    const cityInput = document.getElementById('city-search-input');
    const resultsContainer = document.getElementById('city-list-results');

    // Toggle Modal
    btnOpen.addEventListener('click', () => {
        modal.classList.remove('hidden');
        renderPopularCitiesSuggestions('');
        cityInput.value = '';
    });

    const closeModal = () => {
        modal.classList.add('hidden');
    };

    btnClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Popular cities dynamic list rendering
    const renderPopularCitiesSuggestions = (query) => {
        resultsContainer.innerHTML = '';
        const filtered = POPULAR_CITIES.filter(c => 
            c.name.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
            resultsContainer.innerHTML = `<div class="text-muted" style="text-align:center; padding: 20px; font-size: 0.85rem;">Şehir bulunamadı.</div>`;
            return;
        }

        filtered.forEach(city => {
            const div = document.createElement('div');
            div.className = 'city-item';
            div.textContent = city.name;
            div.addEventListener('click', () => {
                STATE.location = {
                    city: city.name,
                    lat: city.lat,
                    lng: city.lng,
                    source: 'selected'
                };
                saveLocationCache();
                document.getElementById('current-city-label').textContent = city.name;
                fetchPrayerTimes(city.lat, city.lng, city.name);
                closeModal();
            });
            resultsContainer.appendChild(div);
        });
    };

    cityInput.addEventListener('input', (e) => {
        renderPopularCitiesSuggestions(e.target.value);
    });

    // GPS Geolocation trigger
    btnGps.addEventListener('click', () => {
        if (!navigator.geolocation) {
            alert('GPS bu cihazda desteklenmiyor.');
            return;
        }

        btnGps.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> GPS Aranıyor...`;

        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // Perform reverse geocoding to find city name using open reverse geocoder
            let detectedCity = 'Tespit Edilen Konum';
            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`);
                if (response.ok) {
                    const geoData = await response.json();
                    detectedCity = geoData.address.city || geoData.address.town || geoData.address.province || geoData.address.county || 'Konumunuz';
                    // Clean up string
                    detectedCity = detectedCity.replace('Province', '').replace('İli', '').trim();
                }
            } catch (err) {
                console.warn('Reverse geocoding city name failed, using default label:', err);
            }

            STATE.location = {
                city: detectedCity,
                lat: lat,
                lng: lng,
                source: 'gps'
            };
            saveLocationCache();
            document.getElementById('current-city-label').textContent = detectedCity;
            
            // Re-fetch prayer times
            await fetchPrayerTimes(lat, lng, detectedCity);
            
            btnGps.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> GPS ile Otomatik Konum Bul`;
            closeModal();

        }, (err) => {
            console.error('GPS positioning failed:', err);
            alert('GPS konumunuz alınamadı. Lütfen konum izinlerini kontrol edin.');
            btnGps.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> GPS ile Otomatik Konum Bul`;
        }, {
            enableHighAccuracy: true,
            timeout: 8000,
            maximumAge: 0
        });
    });

    // Sound alert bell switches on dashboard list
    const bellButtons = document.querySelectorAll('.row-bell');
    bellButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering card click
            const prayer = btn.getAttribute('data-bell');
            const icon = btn.querySelector('i');
            
            let bellConfig = {};
            const cachedBells = localStorage.getItem('nur_bells');
            if (cachedBells) bellConfig = JSON.parse(cachedBells);

            const isCurrentlyActive = btn.classList.contains('active');
            
            if (isCurrentlyActive) {
                btn.classList.remove('active');
                icon.className = 'fa-regular fa-bell-slash text-muted';
                bellConfig[prayer] = false;
            } else {
                btn.classList.add('active');
                icon.className = 'fa-solid fa-bell';
                bellConfig[prayer] = true;
                
                // Simulate alarm activation sound
                playSynthesizedClick(700, 'sine', 0.05, 0.1);
            }
            
            localStorage.setItem('nur_bells', JSON.stringify(bellConfig));
        });
    });
}

// --- DYNAMIC DIHIKRMATIK (TASBIH) ENGINE ---
let audioCtx = null;

function playSynthesizedClick(freq = 600, type = 'sine', vol = 0.1, duration = 0.04) {
    if (!STATE.tasbih.soundEnabled) return;
    
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // Safety resume
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = type;
        
        // Neumorphic organic pop click synthesis
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + duration);

        gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.warn('Audio Context click sound failed:', e);
    }
}

function setupZikirmatik() {
    const btnClick = document.getElementById('btn-tasbih-click');
    const cntMain = document.getElementById('tasbih-counter');
    const cntTotal = document.getElementById('tasbih-total');
    const cntTarget = document.getElementById('tasbih-target-val');
    
    const selectZikir = document.getElementById('zikir-select');
    const customGroup = document.getElementById('custom-zikir-input-group');
    const customNameInput = document.getElementById('custom-zikir-name');
    const customTargetInput = document.getElementById('custom-zikir-target');

    const btnSound = document.getElementById('btn-tasbih-sound');
    const btnVibrate = document.getElementById('btn-tasbih-vibrate');
    const btnReset = document.getElementById('btn-btn-tasbih-reset') || document.getElementById('btn-tasbih-reset');

    // Populate Initial Counters
    cntMain.textContent = STATE.tasbih.counter;
    cntTotal.textContent = STATE.tasbih.total;
    cntTarget.textContent = STATE.tasbih.target === Infinity ? '∞' : STATE.tasbih.target;

    // Toggle Sound controls
    btnSound.addEventListener('click', () => {
        STATE.tasbih.soundEnabled = !STATE.tasbih.soundEnabled;
        btnSound.classList.toggle('active', STATE.tasbih.soundEnabled);
        saveTasbihCache();
    });

    // Toggle Vibration controls
    btnVibrate.addEventListener('click', () => {
        STATE.tasbih.vibrateEnabled = !STATE.tasbih.vibrateEnabled;
        btnVibrate.classList.toggle('active', STATE.tasbih.vibrateEnabled);
        saveTasbihCache();
    });

    // Dropdown list switch logic
    selectZikir.addEventListener('change', (e) => {
        const val = e.target.value;
        customGroup.classList.add('hidden');
        
        if (val === 'custom') {
            customGroup.classList.remove('hidden');
            STATE.tasbih.currentZikir = 'custom';
            STATE.tasbih.target = 99; // Default special target
            cntTarget.textContent = '99';
        } else {
            STATE.tasbih.currentZikir = val;
            const contains33 = ['Subhanallah', 'Elhamdulillah', 'AllahuEkber'].includes(val);
            STATE.tasbih.target = contains33 ? 33 : Infinity;
            cntTarget.textContent = STATE.tasbih.target === Infinity ? '∞' : STATE.tasbih.target;
        }

        // Reset clicker count upon zikir type switch
        STATE.tasbih.counter = 0;
        cntMain.textContent = '0';
        saveTasbihCache();
    });

    // Custom inputs handler
    customNameInput.addEventListener('input', (e) => {
        STATE.tasbih.customZikirName = e.target.value;
        saveTasbihCache();
    });

    customTargetInput.addEventListener('input', (e) => {
        const parsed = parseInt(e.target.value);
        STATE.tasbih.target = !isNaN(parsed) && parsed > 0 ? parsed : Infinity;
        cntTarget.textContent = STATE.tasbih.target === Infinity ? '∞' : STATE.tasbih.target;
        saveTasbihCache();
    });

    // ZIKIR CLICK CLICK TRIGGER
    btnClick.addEventListener('click', () => {
        // Physical click feedback sound
        playSynthesizedClick(600, 'sine', 0.12, 0.04);

        // Haptic Vibration simulation
        if (STATE.tasbih.vibrateEnabled && navigator.vibrate) {
            navigator.vibrate(45);
        }

        // Increment counts
        STATE.tasbih.counter++;
        STATE.tasbih.total++;

        // Visual trigger animations
        cntMain.classList.add('clicked');
        btnClick.classList.add('clicked');
        
        setTimeout(() => {
            btnClick.classList.remove('clicked');
        }, 300);

        // Target goal check
        if (STATE.tasbih.counter === STATE.tasbih.target) {
            // Target Completed sound fan-fare (2 consecutive high notes!)
            setTimeout(() => playSynthesizedClick(850, 'sine', 0.1, 0.08), 80);
            setTimeout(() => playSynthesizedClick(1100, 'sine', 0.15, 0.12), 180);

            // Double strong vibration
            if (STATE.tasbih.vibrateEnabled && navigator.vibrate) {
                navigator.vibrate([100, 50, 150]);
            }
            
            alert(`${STATE.tasbih.currentZikir === 'custom' ? (STATE.tasbih.customZikirName || 'Özel') : STATE.tasbih.currentZikir} zikriniz hedefine ulaştı! Maşallah.`);
            
            // Loop reset
            STATE.tasbih.counter = 0;
        }

        // Update DOM
        cntMain.textContent = STATE.tasbih.counter;
        cntTotal.textContent = STATE.tasbih.total;

        saveTasbihCache();
    });

    // Reset button
    btnReset.addEventListener('click', () => {
        if (confirm('Zikirmatik sayılarını sıfırlamak istediğinize emin misiniz?')) {
            STATE.tasbih.counter = 0;
            STATE.tasbih.total = 0;
            cntMain.textContent = '0';
            cntTotal.textContent = '0';
            saveTasbihCache();
            playSynthesizedClick(300, 'triangle', 0.08, 0.15);
        }
    });
}

// --- GPS-BASED QIBLA COMPASS FORMULA ---
function setupCompass() {
    const compassWarning = document.getElementById('compass-warning');
    const dial = document.getElementById('compass-dial');
    const qiblaPtr = document.getElementById('qibla-pointer');
    const valueLabel = document.getElementById('qibla-angle-value');
    const permissionBtn = document.getElementById('btn-compass-permission');
    const instructionText = document.getElementById('compass-instruction-text');

    // Computes Qibla angle from user's GPS coords utilizing spherical trigonometry
    const computeQiblaHeading = (userLat, userLng) => {
        const meccaLat = 21.4225 * Math.PI / 180;
        const meccaLng = 39.8262 * Math.PI / 180;
        const phi = userLat * Math.PI / 180;
        const lambda = userLng * Math.PI / 180;
        
        const y = Math.sin(meccaLng - lambda);
        const x = Math.cos(phi) * Math.tan(meccaLat) - Math.sin(phi) * Math.cos(meccaLng - lambda);
        
        let qiblaRad = Math.atan2(y, x);
        let qiblaDeg = qiblaRad * 180 / Math.PI;
        
        // Wrap to 360 degrees
        return (qiblaDeg + 360) % 360;
    };

    STATE.compass.qiblaAngle = computeQiblaHeading(STATE.location.lat, STATE.location.lng);
    valueLabel.textContent = `${Math.round(STATE.compass.qiblaAngle)}°`;
    qiblaPtr.style.transform = `rotate(${STATE.compass.qiblaAngle}deg)`;

    // Handle Orientation API events
    const handleOrientation = (e) => {
        let heading = e.alpha; // Compass heading in degrees (0-360)
        
        if (e.webkitCompassHeading) {
            // iOS specialty compass pointer
            heading = e.webkitCompassHeading;
        }

        if (heading === null || heading === undefined) {
            return;
        }

        STATE.compass.userHeading = heading;
        STATE.compass.hasSensor = true;

        compassWarning.classList.add('hidden');
        instructionText.innerHTML = `Cihaz sensörü aktif. Kıble yönü altın Kâbe ikonu ile gösterilmiştir.`;

        // Rotate Dial opposite to device heading to lock points to true earth north
        dial.style.transform = `rotate(${-heading}deg)`;
    };

    window.requestCompassOrientation = () => {
        // Request DeviceOrientation permission on iOS 13+ devices
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            permissionBtn.classList.remove('hidden');
            instructionText.innerHTML = `iOS sistemlerde pusulanın yön gösterebilmesi için izin vermelisiniz.`;

            permissionBtn.onclick = () => {
                DeviceOrientationEvent.requestPermission()
                    .then(permissionState => {
                        if (permissionState === 'granted') {
                            window.addEventListener('deviceorientation', handleOrientation, true);
                            permissionBtn.classList.add('hidden');
                        } else {
                            alert('Sensör izni reddedildi. Pusula çalışmayacaktır.');
                        }
                    })
                    .catch(err => {
                        console.error('Sensor request error:', err);
                    });
            };
        } else {
            // Standard Android / Desktop events
            window.addEventListener('deviceorientationabsolute', handleOrientation, true);
            window.addEventListener('deviceorientation', handleOrientation, true);
        }
    };
}

// --- DUALAR & ESMAÜL HÜSNA DATABASES ---
function setupDualarAndEsma() {
    const listDua = document.getElementById('dualar-list-container');
    const gridEsma = document.getElementById('esma-grid-container');

    const searchDua = document.getElementById('dua-search-input');
    const searchEsma = document.getElementById('esma-search-input');

    const sheet = document.getElementById('detail-sheet');
    const sTitle = document.getElementById('sheet-title');
    const sArabic = document.getElementById('sheet-arabic');
    const sPron = document.getElementById('sheet-pronunciation');
    const sMean = document.getElementById('sheet-meaning');
    const sBenefits = document.getElementById('sheet-benefits');
    const sBenefitsContainer = document.getElementById('sheet-benefits-container');

    const btnCloseSheet = document.getElementById('btn-close-sheet');

    // Close Detail Sheet modal
    const closeSheet = () => sheet.classList.add('hidden');
    btnCloseSheet.addEventListener('click', closeSheet);
    sheet.addEventListener('click', (e) => {
        if (e.target === sheet) closeSheet();
    });

    // Populate DUALAR (PRAYERS)
    const renderDualar = (query = '') => {
        listDua.innerHTML = '';
        const filtered = DUALAR_DATA.filter(d => 
            d.title.toLowerCase().includes(query.toLowerCase()) || 
            d.subtitle.toLowerCase().includes(query.toLowerCase()) ||
            d.meaning.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
            listDua.innerHTML = `<div class="text-muted" style="text-align:center; padding: 20px;">Dua bulunamadı.</div>`;
            return;
        }

        filtered.forEach(d => {
            const card = document.createElement('div');
            card.className = 'dua-row-card glass-card';
            card.innerHTML = `
                <div class="dua-info">
                    <h4>${d.title}</h4>
                    <p>${d.subtitle}</p>
                </div>
                <i class="fa-solid fa-chevron-right"></i>
            `;
            card.addEventListener('click', () => {
                sTitle.textContent = d.title;
                sArabic.textContent = d.arabic;
                sPron.textContent = d.pronunciation;
                sMean.textContent = d.meaning;
                sBenefitsContainer.classList.remove('hidden');
                sBenefits.textContent = d.benefits;
                
                sheet.classList.remove('hidden');
                playSynthesizedClick(600, 'sine', 0.04, 0.05);
            });
            listDua.appendChild(card);
        });
    };

    // Populate ESMAÜL HÜSNA (99 NAMES)
    const renderEsma = (query = '') => {
        gridEsma.innerHTML = '';
        const filtered = ESMA_DATA.filter(e => 
            e.turkish.toLowerCase().includes(query.toLowerCase()) || 
            e.meaning.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
            gridEsma.innerHTML = `<div class="text-muted" style="grid-column: span 2; text-align:center; padding: 20px;">Esma bulunamadı.</div>`;
            return;
        }

        filtered.forEach(e => {
            const card = document.createElement('div');
            card.className = 'esma-card glass-card';
            card.innerHTML = `
                <span class="esma-arabic">${e.arabic}</span>
                <span class="esma-turkish">${e.turkish}</span>
                <span class="esma-meaning">${e.meaning.length > 38 ? e.meaning.substring(0, 38) + '...' : e.meaning}</span>
            `;
            card.addEventListener('click', () => {
                sTitle.textContent = e.turkish;
                sArabic.textContent = e.arabic;
                sPron.textContent = e.meaning;
                sMean.textContent = 'Bu mübarek esma-i şerifi zikretmek kalpleri nurlandırır.';
                sBenefitsContainer.classList.remove('hidden');
                sBenefits.textContent = e.benefits;
                
                sheet.classList.remove('hidden');
                playSynthesizedClick(650, 'sine', 0.04, 0.05);
            });
            gridEsma.appendChild(card);
        });
    };

    // Listeners for typing inside search bars
    searchDua.addEventListener('input', (e) => renderDualar(e.target.value));
    searchEsma.addEventListener('input', (e) => renderEsma(e.target.value));

    // Render Initial Lists
    renderDualar();
    renderEsma();
}

// --- DAILY INSPIRATION MANAGEMENT ---
function setupDailyInspirations() {
    const qText = document.getElementById('daily-quote-text');
    const qSrc = document.getElementById('daily-quote-source');
    const btnNext = document.getElementById('btn-next-quote');
    const btnShare = document.getElementById('btn-share-quote');

    // Cycle through inspiration arrays randomly on launch
    let idx = Math.floor(Math.random() * INSPIRATIONS.length);
    const setQuote = (i) => {
        qText.textContent = `"${INSPIRATIONS[i].text}"`;
        qSrc.textContent = INSPIRATIONS[i].source;
    };
    setQuote(idx);

    btnNext.addEventListener('click', () => {
        idx = (idx + 1) % INSPIRATIONS.length;
        setQuote(idx);
        playSynthesizedClick(500, 'sine', 0.05, 0.05);
    });

    btnShare.addEventListener('click', () => {
        const textToShare = `${qText.textContent} - ${qSrc.textContent} (Nûr Namaz Vakti Uygulaması)`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Günün İlhamı',
                text: textToShare
            }).catch(console.error);
        } else {
            navigator.clipboard.writeText(textToShare)
                .then(() => alert('Mesaj kopyalandı! Dilediğiniz yerde paylaşabilirsiniz.'))
                .catch(() => alert('Kopyalama başarısız oldu.'));
        }
    });
}
