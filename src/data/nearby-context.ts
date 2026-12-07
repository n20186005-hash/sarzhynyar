import type { Locale } from '@/i18n/routing';

type Names = Record<Locale, string>;
export const operators: Record<string, Names> = {
  'intercession-cathedral': { uk: 'Свято-Покровський чоловічий монастир', en: 'Holy Intercession Monastery', zh: '圣母代祷修道院', ru: 'Свято-Покровский мужской монастырь' },
  'catholic-assumption-cathedral': { uk: 'Харківсько-Запорізька дієцезія Римо-католицької церкви', en: 'Roman Catholic Diocese of Kharkiv–Zaporizhzhia', zh: '罗马天主教哈尔科夫－扎波罗热教区', ru: 'Харьковско-Запорожская епархия Римско-католической церкви' },
  'kharkiv-circus': { uk: 'Державне підприємство «Харківський державний цирк»', en: 'Kharkiv State Circus state enterprise', zh: '哈尔科夫国立马戏团（国有机构）', ru: 'Государственное предприятие «Харьковский государственный цирк»' },
  derzhprom: { uk: 'Обласне комунальне виробничо-експлуатаційне підприємство «Держпром»', en: 'Derzhprom Regional Municipal Operations Enterprise', zh: '哈尔科夫州「国家工业大楼」市政运营企业', ru: 'Областное коммунальное производственно-эксплуатационное предприятие «Госпром»' },
  'central-park': { uk: 'КП «Центральний парк» Харківської міської ради', en: 'Central Park municipal enterprise, Kharkiv City Council', zh: '哈尔科夫市议会中央公园市政企业', ru: 'КП «Центральный парк» Харьковского городского совета' },
  'shevchenko-garden': { uk: 'СКП «Харківзеленбуд» Харківської міської ради (догляд за зеленими насадженнями)', en: 'Kharkivzelenbud, Kharkiv City Council (grounds maintenance)', zh: '哈尔科夫市议会 Kharkivzelenbud（绿地养护）', ru: 'СКП «Харьковзеленстрой» Харьковского городского совета (уход за зелёными насаждениями)' },
  lisopark: { uk: 'СКП «Харківзеленбуд» Харківської міської ради (догляд за зеленими насадженнями)', en: 'Kharkivzelenbud, Kharkiv City Council (grounds maintenance)', zh: '哈尔科夫市议会 Kharkivzelenbud（绿地养护）', ru: 'СКП «Харьковзеленстрой» Харьковского городского совета (уход за зелёными насаждениями)' },
  'karazin-botanical-garden': { uk: 'Харківський національний університет імені В. Н. Каразіна', en: 'V. N. Karazin Kharkiv National University', zh: '卡拉津哈尔科夫国立大学', ru: 'Харьковский национальный университет имени В. Н. Каразина' },
  'house-of-projects': { uk: 'Харківський національний університет імені В. Н. Каразіна', en: 'V. N. Karazin Kharkiv National University', zh: '卡拉津哈尔科夫国立大学', ru: 'Харьковский национальный университет имени В. Н. Каразина' },
  'sumtsov-historical-museum': { uk: 'Харківський історичний музей імені М. Ф. Сумцова', en: 'M. F. Sumtsov Kharkiv Historical Museum', zh: '苏姆佐夫哈尔科夫历史博物馆', ru: 'Харьковский исторический музей имени Н. Ф. Сумцова' },
  'kharkiv-zoo': { uk: 'Харківський зоопарк', en: 'Kharkiv Zoo', zh: '哈尔科夫动物园', ru: 'Харьковский зоопарк' },
  'railway-station': { uk: 'Укрзалізниця', en: 'Ukrzaliznytsia', zh: '乌克兰铁路公司', ru: 'Укрзализныця' },
  'city-hall': { uk: 'Харківська міська рада', en: 'Kharkiv City Council', zh: '哈尔科夫市议会', ru: 'Харьковский городской совет' },
  'art-museum': { uk: 'Харківський художній музей', en: 'Kharkiv Art Museum', zh: '哈尔科夫美术馆', ru: 'Харьковский художественный музей' },
  'literary-museum': { uk: 'Харківський літературний музей', en: 'Kharkiv Literary Museum', zh: '哈尔科夫文学博物馆', ru: 'Харьковский литературный музей' },
  'opera-house': { uk: 'Харківський національний академічний театр опери та балету імені М. В. Лисенка', en: 'Mykola Lysenko Kharkiv National Academic Opera and Ballet Theatre', zh: '利森科哈尔科夫国家歌剧与芭蕾舞剧院', ru: 'Харьковский национальный академический театр оперы и балета имени Н. В. Лысенко' },
  philharmonic: { uk: 'Харківська обласна філармонія', en: 'Kharkiv Regional Philharmonic', zh: '哈尔科夫州爱乐乐团', ru: 'Харьковская областная филармония' },
};

const groups = [
  ['derzhprom', 'freedom-square', 'house-of-projects', 'shevchenko-garden', 'kharkiv-zoo'],
  ['mirror-stream', 'opera-house', 'philharmonic', 'art-museum', 'catholic-assumption-cathedral', 'kharkiv-planetarium', 'shevchenko-drama-theatre'],
  ['constitution-square', 'sumtsov-historical-museum', 'city-hall', 'puppet-theatre', 'choral-synagogue', 'intercession-cathedral', 'dormition-cathedral', 'pavlivska-square'],
  ['annunciation-cathedral', 'strilka-square', 'cathedral-mosque', 'kharkiv-circus', 'railway-station'],
  ['central-park', 'karazin-botanical-garden', 'lisopark', 'slovo-building', 'molodizhnyi-park'],
];
export function neighbourhood(slug: string) {
  return groups.find(group => group.includes(slug))?.filter(candidate => candidate !== slug) ?? [];
}

export const guideExtras = {
  uk: {
    context: 'Орієнтир для громадського транспорту', combine: 'Що можна оглянути поруч?', recognize: 'Як упізнати це місце?',
    lodging: 'Де зупинитися', centre: 'Для кількох пам’яток у центрі порівняйте житло біля Сумської та майдану Свободи.',
    other: 'Для відвідування поза центром порівняйте житло за маршрутом до зазначеного входу.',
  },
  en: {
    context: 'Public transport landmark', combine: 'What else is in the area?', recognize: 'How will I recognise the place?',
    lodging: 'Where to stay', centre: 'For several central landmarks, compare accommodation near Sumska Street and Freedom Square.',
    other: 'For sites outside the centre, compare accommodation using the route to the entrance listed here.',
  },
  zh: {
    context: '公共交通地标', combine: '附近还有哪些地方可以一起看？', recognize: '到现场后怎样辨认这个地点？',
    lodging: '住宿建议', centre: '如果计划看多个市中心景点，可以比较苏姆斯卡街和自由广场一带的住宿。',
    other: '如果主要看市中心以外的景点，可以按住宿到上方入口的路线比较通勤时间。',
  },
  ru: {
    context: 'Ориентир для общественного транспорта', combine: 'Что ещё посмотреть поблизости?', recognize: 'Как узнать это место на месте?',
    lodging: 'Где остановиться', centre: 'Для нескольких памятников в центре сравните жильё у Сумской и площади Свободы.',
    other: 'Для объектов вне центра сравните жильё по маршруту до указанного входа.',
  },
} satisfies Record<Locale, Record<string, string>>;

export const transitLandmarks: Record<string, string> = {
  'derzhprom': 'Держпром / Університет',
  'freedom-square': 'Університет / Держпром',
  'house-of-projects': 'Університет / Держпром',
  'shevchenko-garden': 'Університет',
  'kharkiv-zoo': 'Університет',
  'karazin-botanical-garden': 'Ботанічний сад',
  'constitution-square': 'Майдан Конституції / Історичний музей',
  'sumtsov-historical-museum': 'Історичний музей / Майдан Конституції',
  'city-hall': 'Майдан Конституції',
  'puppet-theatre': 'Майдан Конституції',
  'intercession-cathedral': 'Майдан Конституції',
  'dormition-cathedral': 'Майдан Конституції',
  'pavlivska-square': 'Майдан Конституції',
  'railway-station': 'Вокзальна',
  'metalist-stadium': 'Спортивна / Метробудівників',
  'literary-museum': 'Ярослава Мудрого',
  'molodizhnyi-park': 'Ярослава Мудрого',
};
