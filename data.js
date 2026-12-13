const STOPS = [
  {
    id: 1,
    short: "Кемерово",
    title: "Остановка 1. Кемерово",
    x: 245,
    y: 75,
    labelDx: 16,
    labelDy: 4,
    anchor: "start",
    images: [
            { thumb: "kem/photo1_small.jpg", full: "kem/photo1.jpg" },
            { thumb: "kem/photo2_small.jpg", full: "kem/photo2.jpg" }
    ],
    paragraphs: [
      "Маршрут стартует в административном центре региона — в Кемерово. Музей-заповедник «Томская Писаница» расположен в 50 км от города в сосновом бору на берегу реки Томь и представляет собой комплекс под открытым небом с древними наскальными рисунками (петроглифами), возраст которых достигает 3–4 тысяч лет. Вторая локация связана с гастрономическим брендом региона — посещением фирменного пространства/фабрики «КДВ Яшкино» (одного из крупнейших производителей снеков и сладостей в России).",
      "«Томская Писаница» имеет общероссийское археологическое и историко-культурное значение как памятник первобытного искусства Северной Азии. «КДВ Яшкино» демонстрирует современный экономический и промышленный потенциал региона в пищевой отрасли.",
      "От Кемерово двигаемся на юг по трассе в сторону Ленинск-Кузнецка и Крапивинского округа (Зелёновский), переходя от древней истории к современным ремеслам."
    ]
  },
  {
    id: 2,
    short: "Зеленогорский",
    title: "Остановка 2. Поселок Зеленогорский",
    x: 345,
    y: 128,
    labelDx: 16,
    labelDy: 4,
    anchor: "start",
    images: [
            { thumb: "zel/photo1_small.jpg", full: "zel/photo1.jpg" },
            { thumb: "zel/photo2_small.jpg", full: "zel/photo2.jpg" }
    ],
    paragraphs: [
      "Это небольшой поселок в Крапивинском муниципальном округе, который в начале августа становится центром притяжения мастеров художественной ковки со всей Сибири. Здесь ежегодно 9–10 августа проходит межрегиональный фестиваль кузнечного искусства «Железное кружево» с мастер-классами, выставками кованых скульптур и народными гуляньями.",
      "Это событие подчеркивает культурную преемственность региона: металл и кузнечное дело исторически связаны с развитием сибирской промышленности, превращаясь сегодня в объект нематериального культурного наследия и событийного туризма.",
      "После насыщенной фестивальной программы маршрут направляется на юго-запад к степным просторам Беловского района для отдыха у воды."
    ]
  },
  {
    id: 3,
    short: "Белово / Инской",
    title: "Остановка 3. Белово / поселок Инской",
    x: 240,
    y: 195,
    labelDx: 16,
    labelDy: 4,
    anchor: "start",
    images: [
            { thumb: "bel/photo1_small.jpg", full: "bel/photo1.jpg" },
            { thumb: "bel/photo2_small.jpg", full: "bel/photo2.jpg" }
    ],
    paragraphs: [
      "Следующий объект, который вам предстоит посетить — Беловское водохранилище. Это искусственный водоем на реке Иня, созданный для нужд Беловской ГРЭС, который благодаря теплой воде получил неофициальное название «Кузбасское море». С начала августа здесь функционирует благоустроенная пляжная зона «Золотые пески» с прокатом сапбордов, катамаранов и яхт-клубом.",
      "Объект имеет двойную значимость: стратегическую (обеспечение работы крупной электростанции) и рекреационную (главный летний пляжный курорт центральной части Кузбасса).",
      "От «Кузбасского моря» едем на запад к предгорьям Салаирского кряжа — в один из старейших промышленных городов региона."
    ]
  },
  {
    id: 4,
    short: "Гурьевск",
    title: "Остановка 4. Гурьевск",
    x: 185,
    y: 205,
    labelDx: 0,
    labelDy: -20,
    anchor: "middle",
    images: [
            { thumb: "gur/photo1_small.jpg", full: "gur/photo1.jpg" },
            { thumb: "gur/photo2_small.jpg", full: "gur/photo2.jpg" }
    ],
    paragraphs: [
      "Это город, основанный в 1816 году вокруг сереброплавильного, а затем металлургического завода. Прогулка включает посещение уютного парка «Металлург», сохранившего атмосферу советской парковой архитектуры, и отдых на берегу живописного Гурьевского водохранилища.",
      "Историко-экономическая значимость связана с тем, что Гурьевский металлургический завод является старейшим действующим предприятием черной металлургии в Сибири, сыгравшим ключевую роль в индустриализации края.",
      "Всего в нескольких километрах от Гурьевска находится город-спутник Салаир, куда ведет живописная дорога вдоль кряжа, туда мы и держим наш путь."
    ]
  },
  {
    id: 5,
    short: "Салаир / Гавриловка",
    title: "Остановка 5. Салаир / село Гавриловка",
    x: 145,
    y: 262,
    labelDx: 0,
    labelDy: 28,
    anchor: "middle",
    images: [
            { thumb: "sal/photo1_small.jpg", full: "sal/photo1.jpg" },
            { thumb: "sal/photo2_small.jpg", full: "sal/photo2.jpg" }
    ],
    paragraphs: [
      "Около Гавриловки расположены «Салаирские плёсы» — современный центр семейного отдыха и туризма на берегу Гавриловского водохранилища в окружении хвойных лесов Салаирского кряжа. Место оборудовано экотропами, зонами для пикников, спортивными площадками и благоустроенным пляжем.",
      "Локация является примером успешной рекреационной трансформации исторического горнорудного района (Салаирских рудников XVIII века) в экологически чистую зону отдыха регионального масштаба.",
      "От предгорий Салаира перемещаемся на юго-восток в Прокопьевский округ, к месту воинской славы и памяти."
    ]
  },
  {
    id: 6,
    short: "Трудоармейский",
    title: "Остановка 6. Поселок Трудоармейский",
    x: 205,
    y: 320,
    labelDx: -16,
    labelDy: 10,
    anchor: "end",
    images: [
            { thumb: "tru/photo1_small.jpg", full: "tru/photo1.jpg" },
            { thumb: "tru/photo2_small.jpg", full: "tru/photo2.jpg" }
    ],
    paragraphs: [
      "Уникальный патриотический парк и мемориальный комплекс под открытым небом «Застава» расположен в Прокопьевском районе. На его территории представлена выставка военной техники (танки, артиллерия, авиация), пограничные столбы, блиндажи и памятники защитникам Отечества разных эпох.",
      "Мемориальная и воспитательная значимость объекта заключается в сохранении памяти о вкладе кузбассовцев в защиту границ страны и Победу в Великой Отечественной войне.",
      "После посещения «Заставы» мы продолжаем движение на юг в сторону Прокопьевска, меняя военно-патриотическую тематику на оздоровительную и природную."
    ]
  },
  {
    id: 7,
    short: "Прокопьевск",
    title: "Остановка 7. Прокопьевск",
    x: 282,
    y: 365,
    labelDx: -16,
    labelDy: 4,
    anchor: "end",
    images: [
            { thumb: "zen/photo1_small.jpg", full: "zen/photo1.jpg" },
            { thumb: "zen/photo2_small.jpg", full: "zen/photo2.jpg" }
    ],
    paragraphs: [
      "Зенковский парк — крупнейший лесопарк в черте города, расположенный вокруг живописного пруда на базе известного санатория «Шахтёр». Здесь проложены терренкуры (маршруты лечебной ходьбы) среди вековых сосен, работают лодочная станция и зоны отдыха.",
      "Социально-оздоровительная значимость: парк и санаторий десятилетиями служат главной здравницей для реабилитации и отдыха работников угольной промышленности Кузбасса.",
      "Далее от «жемчужины» Прокопьевска отправляемся в южную столицу региона — Новокузнецк, богатый историческими памятниками."
    ]
  },
  {
    id: 8,
    short: "Новокузнецк",
    title: "Остановка 8. Новокузнецк",
    x: 335,
    y: 418,
    labelDx: -16,
    labelDy: 4,
    anchor: "end",
    images: [
            { thumb: "nov/photo1_small.jpg", full: "nov/photo1.jpg" },
            { thumb: "nov/photo2_small.jpg", full: "nov/photo2.jpg" }
    ],
    paragraphs: [
      "Насыщенный культурно-исторический блок экскурсий в старейшем городе области. Он включает подъем на смотровую площадку Соколиной горы (Соколухи), изучение истории края в одном из старейших музеев Сибири (основан в 1927 году) и осмотр Кузнецкой крепости — каменного фортификационного сооружения начала XIX века.",
      "Кузнецкая крепость имеет федеральное историко-культурное и военно-стратегическое значение как уникальный памятник сибирской фортификации, защищавший южные рубежи Российской империи.",
      "После насыщенных экскурсий по Новокузнецку маршрут делает остановку для восстановления сил перед финальным этапом — горным туризмом."
    ]
  },
  {
    id: 9,
    short: "Кедровка",
    title: "Остановка 9. Спа-комплекс Кедровка",
    x: 425,
    y: 368,
    labelDx: 16,
    labelDy: 4,
    anchor: "start",
    images: [
            { thumb: "ked/photo1_small.jpg", full: "ked/photo1.jpg" },
            { thumb: "ked/photo2_small.jpg", full: "ked/photo2.jpg" }
    ],
    paragraphs: [
      "Загородный оздоровительный Спа-комплекс, ориентированный на расслабление, банный отдых и термальные процедуры на свежем воздухе.",
      "Рекреационная значимость точки в контексте маршрута — обеспечение комфортного перехода и восстановления физических сил туристов перед сложными пешими маршрутами в горах.",
      "Отдохнув в Спа-комплексе, мы возвращаемся через Новокузнецк и выдвигаемся на самый юг региона, в сердце Горной Шории — поселок Шерегеш."
    ]
  },
  {
    id: 10,
    short: "Шерегеш",
    title: "Остановка 10. Посёлок Шерегеш",
    x: 412,
    y: 525,
    labelDx: 16,
    labelDy: 4,
    anchor: "start",
    images: [
            { thumb: "she/photo1_small.jpg", full: "she/photo1.jpg" },
            { thumb: "she/photo2_small.jpg", full: "she/photo2.jpg" },
            { thumb: "she/photo3_small.jpg", full: "she/photo3.jpg" },
            { thumb: "she/photo4_small.jpg", full: "she/photo4.jpg" }
    ],
    paragraphs: [
      "Финальная и самая высокая точка маршрута. В августе горнолыжный курорт превращается в центр летнего треккинга. В этом месте нам предстоит пройти 2 маршрута. Первый проходит по живописным горным хребтам: от горы Утуя и урочища Устье к знаменитым гранитным останцам «Верблюды», а второй через Учебную скалу и Малые Сарлыки к вершине горы Сарлык.",
      "Природная и культурно-этнографическая значимость: скалы-останцы являются геологическими памятниками природы, а сами горы считаются священными у коренного народа (шорцев).",
      "В этом замечательном месте наш длинный туристический маршрут, к сожалению, заканчивается. Но ваши приключения на этом не заканчиваются, мы желаем вам сохранить в памяти величие Горной Шории, тепло кузбасских водохранилищ и дыхание древней истории. Пусть энергия этих сибирских вершин вдохновляет вас на новые открытия, а впереди всегда ждут увлекательные дороги и яркие горизонты!"
    ]
  }
];

function renderRouteMap(containerId, activeId = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const byId = (id) => STOPS.find((s) => s.id === id);

  const kemerovo = byId(1);
  const zelenogorsky = byId(2);
  const belovo = byId(3);
  const trudoarmeysky = byId(6);
  const prokopyevsk = byId(7);
  const novokuznetsk = byId(8);
  const kedrovka = byId(9);
  const sheregesh = byId(10);

  const tZel = 0.2;
  const splitX = kemerovo && belovo ? kemerovo.x + (belovo.x - kemerovo.x) * tZel : 0;
  const splitY = kemerovo && belovo ? kemerovo.y + (belovo.y - kemerovo.y) * tZel : 0;

  const t = 2 / 3;
  const trudoForkX = belovo && prokopyevsk
    ? belovo.x + (prokopyevsk.x - belovo.x) * t - 20
    : 0;
  const trudoForkY = belovo && prokopyevsk
    ? belovo.y + (prokopyevsk.y - belovo.y) * t
    : 0;

  const sherBend1X = novokuznetsk ? novokuznetsk.x : 0;
  const sherBend1Y = novokuznetsk ? novokuznetsk.y + 30 : 0;
  const sherStepY = sheregesh ? (sheregesh.y - sherBend1Y) * 0.5 : 0;
  const sherDirX = sheregesh && novokuznetsk && sheregesh.x < novokuznetsk.x ? -1 : 1;
  const sherBend2X = sherBend1X + sherDirX * sherStepY * Math.tan(Math.PI / 6);
  const sherBend2Y = sherBend1Y + sherStepY;

  const mainPoints = [
    kemerovo && `${kemerovo.x},${kemerovo.y}`,
    kemerovo && belovo && `${splitX},${splitY}`,
    belovo && `${belovo.x},${belovo.y}`,
    belovo && prokopyevsk && `${trudoForkX},${trudoForkY}`,
    prokopyevsk && `${prokopyevsk.x},${prokopyevsk.y}`,
    novokuznetsk && `${novokuznetsk.x},${novokuznetsk.y}`,
    novokuznetsk && sheregesh && `${sherBend1X},${sherBend1Y}`,
    novokuznetsk && sheregesh && `${sherBend2X},${sherBend2Y}`,
    sheregesh && `${sheregesh.x},${sheregesh.y}`
  ].filter(Boolean).join(" ");

  const bendX = zelenogorsky ? (splitX + zelenogorsky.x) / 2 : 0;
  const bendY = splitY;
  const zelenogorskyBranch = kemerovo && zelenogorsky && belovo
    ? `<polyline points="${splitX},${splitY} ${bendX},${bendY} ${zelenogorsky.x},${zelenogorsky.y}" fill="none" stroke="#1f4e46" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"></polyline>`
    : "";

  const westBranchStops = [byId(3), byId(4), byId(5)].filter(Boolean);
  const westBranch = westBranchStops.length === 3
    ? `<polyline points="${westBranchStops.map((s) => `${s.x},${s.y}`).join(" ")}" fill="none" stroke="#1f4e46" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" opacity="0.7"></polyline>`
    : "";

  const trudoBranch = belovo && trudoarmeysky && prokopyevsk
    ? `<line x1="${trudoForkX}" y1="${trudoForkY}" x2="${trudoarmeysky.x}" y2="${trudoarmeysky.y}" stroke="#1f4e46" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" opacity="0.7"></line>`
    : "";

  const kedStepY = novokuznetsk && kedrovka
    ? (novokuznetsk.y - kedrovka.y) * 0.8 + 5
    : 0;
  const kedDirX = novokuznetsk && kedrovka && kedrovka.x < novokuznetsk.x ? -1 : 1;
  const kedBendX = novokuznetsk
    ? novokuznetsk.x + kedDirX * kedStepY * Math.tan((25 * Math.PI) / 180)
    : 0;
  const kedBendY = novokuznetsk
    ? novokuznetsk.y - kedStepY
    : 0;
  const eastBranch = novokuznetsk && kedrovka
    ? `<polyline points="${novokuznetsk.x},${novokuznetsk.y} ${kedBendX},${kedBendY} ${kedrovka.x},${kedrovka.y}" fill="none" stroke="#1f4e46" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"></polyline>`
    : "";

  const pointsMarkup = STOPS.map((s) => {
    const isActive = s.id === activeId;
    const radius = isActive ? 15 : 12;
    const fill = isActive ? "#d97706" : "#1f4e46";
    const stroke = isActive ? "#fef3c7" : "#ffffff";

    return `
      <a href="stop.html?id=${s.id}" class="map-stop${isActive ? " is-active" : ""}" aria-label="${s.title}">
        ${isActive ? `<circle cx="${s.x}" cy="${s.y}" r="22" fill="#f59e0b" opacity="0.28"></circle>` : ""}
        <circle cx="${s.x}" cy="${s.y}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="3"></circle>
        <text x="${s.x}" y="${s.y + 4}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${s.id}</text>
        <text x="${s.x + s.labelDx}" y="${s.y + s.labelDy}" text-anchor="${s.anchor}" fill="#182625" font-size="13" font-weight="${isActive ? "700" : "600"}" class="map-label">${s.short}</text>
      </a>
    `;
  }).join("");

  container.innerHTML = `
    <svg viewBox="0 0 600 580" class="route-svg" role="img" aria-label="Интерактивная карта маршрута по Кузбассу">
      <rect x="0" y="0" width="600" height="580" rx="16" fill="#eef5f0" stroke="#d8e2de" stroke-width="2"></rect>
      <text x="24" y="34" fill="#4b5d5a" font-size="12" font-weight="700">СЕВЕР ↑</text>
      <text x="24" y="558" fill="#4b5d5a" font-size="12" font-weight="700">ГОРНАЯ ШОРИЯ ↓</text>
      <polyline points="${mainPoints}" fill="none" stroke="#1f4e46" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"></polyline>
      ${zelenogorskyBranch}
      ${westBranch}
      ${trudoBranch}
      ${eastBranch}
      ${pointsMarkup}
    </svg>
  `;
}
