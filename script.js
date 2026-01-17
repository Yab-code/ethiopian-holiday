const holidays = [
    {
        name: "Ethiopian New Year (Enkutatash)",
        date: "Meskerem 1",
        description: "Ethiopian New Year is celebrated on Meskerem 1 (September 11 Gregorian). Families exchange gifts, children sing traditional songs, and people greet each other for a prosperous new year.",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Enkutatash.jpg",
        video: "https://www.youtube.com/embed/5i1-5k3xU2s"
    },
    {
        name: "Meskel (Finding of the True Cross)",
        date: "Meskerem 17",
        description: "Meskel commemorates the discovery of the True Cross by Queen Helena. People light large bonfires called 'Demera' as part of the celebrations.",
        image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Meskel_Celebration.jpg",
        video: "https://www.youtube.com/embed/0vKxD3t-ZVU"
    },
    {
        name: "Ethiopian Christmas (Genna)",
        date: "Tahsas 29",
        description: "Genna is celebrated on Tahsas 29 (January 7 Gregorian). It marks the birth of Jesus Christ and is observed with church ceremonies, feasts, and traditional games.",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/8b/Genna_church_service.jpg",
        video: "https://www.youtube.com/embed/q5Fzq1c1Jb4"
    },
    {
        name: "Timket (Epiphany)",
        date: "Tir 11",
        description: "Timket celebrates the baptism of Jesus in the River Jordan. Colorful processions, music, and ceremonial blessings are common.",
        image: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Timket_Celebration.jpg",
        video: "https://www.youtube.com/embed/MbF2yfJ56hY"
    },
    {
        name: "Fasika (Ethiopian Easter)",
        date: "Nehase 27 (varies)",
        description: "Fasika is Ethiopian Orthodox Easter, celebrated with fasting, church services, and feasts.",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Ethiopian_Fasika.jpg",
        video: "https://www.youtube.com/embed/xLx6bK2V_4o"
    },
    {
        name: "Adwa Victory Day",
        date: "Yekatit 23",
        description: "Adwa Victory Day celebrates Ethiopia's victory over Italian forces at the Battle of Adwa in 1896.",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/42/Battle_of_Adwa_1896.jpg",
        video: "https://www.youtube.com/embed/IhUjBLp6sC4"
    },
    {
        name: "Patriots’ Victory Day",
        date: "Miyazya 27",
        description: "This day commemorates the Ethiopian resistance fighters who fought against the Italian occupation during 1935–1941.",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Patriots_Victory_Day.jpg",
        video: "https://www.youtube.com/embed/3n7yRkz2qT4"
    },
    {
        name: "Derg Downfall Day",
        date: "Ginbot 20",
        description: "Marks the fall of the Derg regime in 1991, ending a period of military rule.",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Derg_fall_1991.jpg",
        video: "https://www.youtube.com/embed/7G0VtM_qbd0"
    },
    {
        name: "International Labor Day",
        date: "Miyazya 23",
        description: "Labor Day is celebrated to honor workers and labor rights.",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/94/Labor_Day_Ethiopia.jpg",
        video: "https://www.youtube.com/embed/9aT3LqY7u-U"
    },
    {
        name: "Eid al-Fitr",
        date: "Shawwal 1 (Islamic Calendar, varies)",
        description: "Marks the end of Ramadan. Families celebrate with prayers, feasts, and community gatherings.",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Eid_al-Fitr_Celebration.jpg",
        video: "https://www.youtube.com/embed/0Iyc6Z53XrA"
    },
    {
        name: "Eid al-Adha",
        date: "Dhu al-Hijjah 10 (Islamic Calendar, varies)",
        description: "Commemorates Ibrahim's willingness to sacrifice his son. Animals are sacrificed and shared with the needy.",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/88/Eid_al-Adha_Celebration.jpg",
        video: "https://www.youtube.com/embed/7hGrJv7hEuw"
    },
    {
        name: "Prophet Muhammad’s Birthday (Mawlid)",
        date: "Rabi' al-awwal 12 (Islamic Calendar, varies)",
        description: "Mawlid celebrates the birth of Prophet Muhammad. Religious ceremonies and prayers are observed.",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/37/Mawlid_celebration.jpg",
        video: "https://www.youtube.com/embed/Hzm_A5k1jRk"
    },
    {
        name: "Defense Day",
        date: "Tikimt 18",
        description: "Honors Ethiopian soldiers and their role in protecting the nation.",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Defense_Day_Ethiopia.jpg",
        video: "https://www.youtube.com/embed/2Jv1zK5hD9s"
    },
    {
        name: "Nations, Nationalities and Peoples' Day",
        date: "Hidar 30",
        description: "Celebrates Ethiopia’s diverse cultures, languages, and ethnic groups.",
        image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Nations_day_Ethiopia.jpg",
        video: "https://www.youtube.com/embed/6K5R8qTxlE4"
    }
];

const holidayList = document.getElementById("holidayList");
const nameEl = document.getElementById("name");
const dateEl = document.getElementById("date");
const descEl = document.getElementById("description");
const searchInput = document.getElementById('search');
const refreshBtn = document.getElementById('refreshBtn');
const calendarGrid = document.getElementById('calendarGrid');
const monthLabel = document.getElementById('monthLabel');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');

let selectedIndex = -1;
const msPerDay = 24 * 60 * 60 * 1000;

const ethiopianMonths = [
    'Meskerem','Tikimt','Hidar','Tahsas','Tir','Yekatit','Megabit','Miyazya','Ginbot','Sene','Hamle','Nehase','Pagume'
];

function isGregorianLeap(y){ return (y%4===0 && y%100!==0) || (y%400===0); }
function isEthiopianLeap(ey){ return ey % 4 === 3; }

function getEthiopianNewYearGregorian(ethYear){
    // 1 Meskerem of `ethYear` falls on Sep 11 (or Sep 12 before a Gregorian leap year)
    const gYear = ethYear + 7;
    const day = isGregorianLeap(gYear + 1) ? 12 : 11;
    return new Date(gYear, 8, day);
}

function gregorianToEthiopian(gDate){
    const gY = gDate.getFullYear();
    const newYearDay = isGregorianLeap(gY + 1) ? 12 : 11;
    const newYearDate = new Date(gY, 8, newYearDay);
    let ethYear, start;
    if (gDate >= newYearDate){
        ethYear = gY - 7;
        start = newYearDate;
    } else {
        const prevNewYearDay = isGregorianLeap(gY) ? 12 : 11;
        start = new Date(gY - 1, 8, prevNewYearDay);
        ethYear = gY - 8;
    }
    const dayIndex = Math.floor((Date.UTC(gDate.getFullYear(), gDate.getMonth(), gDate.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / msPerDay);
    const month = Math.floor(dayIndex / 30) + 1;
    const day = (dayIndex % 30) + 1;
    return { year: ethYear, month, day };
}

function ethiopianMonthLength(ethYear, ethMonth){
    if (ethMonth === 13) return isEthiopianLeap(ethYear) ? 6 : 5;
    return 30;
}

// parse holidays' gregorian month/day when available
function parseHolidayDates(){
    const months = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
    const ethNames = ethiopianMonths.map(m => m.toLowerCase());
    const now = new Date();
    const etNow = gregorianToEthiopian(now);
    holidays.forEach(h => {
        // Prefer Gregorian parse if provided (e.g., "September 11")
        const g = h.date.match(/([A-Za-z]+)\s*(\d{1,2})/);
        if (g){
            const mon = g[1].slice(0,3).toLowerCase();
            if (months[mon]){
                h.gregMonth = months[mon];
                h.gregDay = parseInt(g[2],10);
                return;
            }
        }

        // Try Ethiopian month format (e.g., "Meskerem 1")
        const e = h.date.match(/([A-Za-z'\-]+)\s*(\d{1,2})/);
        if (e){
            const name = e[1].toLowerCase();
            const idx = ethNames.findIndex(n => n.startsWith(name.slice(0,3)) || n === name);
            const day = parseInt(e[2],10);
            if (idx !== -1 && day >= 1){
                const ethMonth = idx + 1;
                const ethYear = etNow.year; // map to current Ethiopian year
                const newYear = getEthiopianNewYearGregorian(ethYear);
                const gDate = new Date(Date.UTC(newYear.getFullYear(), newYear.getMonth(), newYear.getDate()) + ((ethMonth - 1) * 30 + (day-1)) * msPerDay);
                h.gregMonth = gDate.getUTCMonth() + 1;
                h.gregDay = gDate.getUTCDate();
                return;
            }
        }

        h.gregMonth = null; h.gregDay = null;
    });
}

// build calendar grid for given Ethiopian month/year
let viewEthYear, viewEthMonth;
function buildCalendar(ethYear, ethMonth){
    if (!calendarGrid) return;
    calendarGrid.innerHTML = '';
    // header row (weekdays)
    const daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    daysOfWeek.forEach(d => {
        const el = document.createElement('div'); el.className = 'cal-head'; el.textContent = d; calendarGrid.appendChild(el);
    });

    const newYear = getEthiopianNewYearGregorian(ethYear);
    const monthStart = new Date(Date.UTC(newYear.getFullYear(), newYear.getMonth(), newYear.getDate()) + ((ethMonth - 1) * 30) * msPerDay);
    const weekday = monthStart.getUTCDay();
    // add blanks
    for(let i=0;i<weekday;i++){ const b = document.createElement('div'); b.className='cal-day'; calendarGrid.appendChild(b); }

    const len = ethiopianMonthLength(ethYear, ethMonth);
    const today = new Date();
    const etToday = gregorianToEthiopian(today);

    for(let d=1; d<=len; d++){
        const gDate = new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth(), monthStart.getUTCDate()) + (d-1)*msPerDay);
        const cell = document.createElement('div');
        cell.className = 'cal-day';
        const ethDay = document.createElement('div'); ethDay.className='eth-day'; ethDay.textContent = d;
        const gregDay = document.createElement('div'); gregDay.className='greg-day'; gregDay.textContent = `${gDate.getUTCDate()} ${gDate.toLocaleString('en', { month: 'short' })}`;
        cell.appendChild(ethDay); cell.appendChild(gregDay);

        // mark today
        if (etToday.year === ethYear && etToday.month === ethMonth && etToday.day === d){ cell.classList.add('today'); }

        // check holidays by matching Gregorian month/day
        const matched = holidays.findIndex(h => h.gregMonth === (gDate.getUTCMonth()+1) && h.gregDay === gDate.getUTCDate());
        if (matched !== -1){
            cell.classList.add('holiday');
            const badge = document.createElement('div'); badge.className='holiday-badge'; badge.textContent='H';
            cell.appendChild(badge);
            cell.addEventListener('click', () => selectHoliday(matched));
        }

        calendarGrid.appendChild(cell);
    }

    monthLabel.textContent = `${ethiopianMonths[ethMonth-1]} ${ethYear}`;
    viewEthYear = ethYear; viewEthMonth = ethMonth;
}

if (prevMonthBtn && nextMonthBtn) {
    prevMonthBtn.addEventListener('click', ()=>{
        let m = viewEthMonth-1, y = viewEthYear;
        if (m < 1){ m = 13; y -= 1; }
        buildCalendar(y,m);
    });
    nextMonthBtn.addEventListener('click', ()=>{
        let m = viewEthMonth+1, y = viewEthYear;
        if (m > 13){ m = 1; y += 1; }
        buildCalendar(y,m);
    });
}

// initialize calendar if present
parseHolidayDates();
if (calendarGrid) {
    const now = new Date();
    const etNow = gregorianToEthiopian(now);
    buildCalendar(etNow.year, etNow.month);
}

function createCard(holiday, idx) {
    const wrapper = document.createElement('div');
    wrapper.className = 'card';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role','button');
    wrapper.dataset.index = idx;

    // accent bar
    const accent = document.createElement('div');
    accent.className = 'card-accent ' + (idx % 3 === 0 ? 'accent-green' : idx % 3 === 1 ? 'accent-yellow' : 'accent-red');
    wrapper.appendChild(accent);

    // optional thumbnail
    // thumbnails removed (images/videos disabled)

    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = holiday.name;
    wrapper.appendChild(title);

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = holiday.date;
    wrapper.appendChild(meta);

    wrapper.addEventListener('click', () => selectHoliday(idx));
    wrapper.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectHoliday(idx); }
    });

    return wrapper;
}

function renderList(filter = ''){
    if (!holidayList) return;
    holidayList.innerHTML = '';
    const q = filter.trim().toLowerCase();
    holidays.forEach((h, i) => {
        if (q && !(h.name.toLowerCase().includes(q) || h.date.toLowerCase().includes(q) || h.description.toLowerCase().includes(q))) return;
        const card = createCard(h, i);
        if (i === selectedIndex) card.classList.add('selected');
        holidayList.appendChild(card);
    });
}

function selectHoliday(i){
    const h = holidays[i];
    if(!h) return;
    selectedIndex = i;
    // update details (if present)
    if (nameEl) nameEl.textContent = h.name;
    if (dateEl) dateEl.textContent = h.date;
    if (descEl) descEl.textContent = h.description;
    // media display disabled — images and videos are intentionally not shown
    // update visual selection (if list present)
    if (document.querySelectorAll('.card')) document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    const selected = document.querySelector(`.card[data-index="${i}"]`);
    if(selected) selected.classList.add('selected');
}

if (searchInput) searchInput.addEventListener('input', (e) => renderList(e.target.value));
if (refreshBtn) refreshBtn.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    selectedIndex = -1;
    if (nameEl) nameEl.textContent = '—';
    if (dateEl) dateEl.textContent = '—';
    if (descEl) descEl.textContent = '—';
    renderList();
});

// initial render
renderList();
 
