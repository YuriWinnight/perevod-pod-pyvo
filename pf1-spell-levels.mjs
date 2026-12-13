// PF1 9.6 assigns the level using the spellbook's exact English class tag.
// Foundry runs preCreateItem after that lookup, before saving the embedded item.
const tags = new Map(Object.entries({
  "bard": "Бард",
  "antipaladin": "Антипаладин",
  "sorcerer": "Чародей",
  "wizard": "Волшебник",
  "cleric": "Жрец",
  "oracle": "Оракул",
  "summoner": "Призыватель",
  "magus": "Магус",
  "bloodrager": "Наследник ярости",
  "warpriest": "Капеллан",
  "skald": "Скальд",
  "druid": "Друид",
  "ranger": "Следопыт",
  "shaman": "Шаман",
  "occultist": "Оккультист",
  "hunter": "Охотник",
  "paladin": "Паладин",
  "inquisitor": "Инквизитор",
  "adept": "Адепт",
  "witch": "Ведьма",
  "medium": "Медиум",
  "mesmerist": "Гипнотизёр",
  "psychic": "Экстрасенс",
  "arcanist": "Арканист",
  "investigator": "Следователь",
  "alchemist": "Алхимик",
  "spiritualist": "Спиритуалист",
  "summonerUnchained": "Призыватель_альт",
  "redMantisAssassin": "Ассасин_Красного_Богомола",
  "omudra": "Омудра"
}).map(([tag, name]) => [tag.toLowerCase(), name]));
tags.set("unchained summoner", tags.get("summonerunchained"));

// Index the specific level-granting features. Several PF1 system.tag values
// are empty or shared by different bloodlines. Use source UUIDs and exact names.
const featureRows = [
  ["tkAwNf7p491LQqt4", "domain", "Безумия", "Сфера безумия", "Madness Domain"],
  ["Qz7gj7PBUdi5XX7w", "domain", "Благородства", "Сфера благородства", "Nobility Domain"],
  ["x5r1aUHgVddaXgpH", "domain", "Воды", "Сфера воды", "Water Domain"],
  ["hrzc9PRqix8q0pcH", "domain", "Войны", "Сфера войны", "War Domain"],
  ["VcFUoL6RXfqvkloZ", "domain", "Вредителей", "Сфера вредителей", "Vermin Domain"],
  ["ZJREMLDCot2SIyxn", "domain", "Добра", "Сфера добра", "Good Domain"],
  ["ruhXHdwOnQMNC8MJ", "domain", "Животных", "Сфера животных", "Animal Domain"],
  ["TuImlp1M6SEHf8Ux", "domain", "Защиты", "Сфера защиты", "Protection Domain"],
  ["UPubKtjNABglIPas", "domain", "Земли", "Сфера земли", "Earth Domain"],
  ["y3GfByCA2xEzunNq", "domain", "Зла", "Сфера зла", "Evil Domain"],
  ["zoGKekzNcRw9PEJP", "domain", "Знания", "Сфера знания", "Knowledge Domain"],
  ["yOOMvujYPHTVjrUZ", "domain", "Лечения", "Сфера лечения", "Healing Domain"],
  ["VMQoasri76A14RQO", "domain", "Магии", "Сфера магии", "Magic Domain"],
  ["8P6TSLxcGoQEtS6H", "domain", "Обмана", "Сфера обмана", "Trickery Domain"],
  ["ezY8K2QPhrHsxD9h", "domain", "Обольщения", "Сфера обольщения", "Charm Domain"],
  ["jqCjYi8OzEy47KiE", "domain", "Огня", "Сфера огня", "Fire Domain"],
  ["HreSYmvo9TyAt7Db", "domain", "Освобождения", "Сфера освобождения", "Liberation Domain"],
  ["VnB4jzQGsYRqFFGi", "domain", "Погоды", "Сфера погоды", "Weather Domain"],
  ["IXfVO7qnjhTcTx95", "domain", "Принципиальности", "Сфера принципиальности", "Law Domain"],
  ["p9FMZ8kzrfvX3K0G", "domain", "Пустоты", "Сфера пустоты", "Void Domain"],
  ["JlMeEAj25DemHwPo", "domain", "Путешествий", "Сфера путешествий", "Travel Domain"],
  ["H0sbn9oRfUXSNUKP", "domain", "Разрушения", "Сфера разрушения", "Destruction Domain"],
  ["16byPXMZGsaV90OJ", "domain", "Растений", "Сфера растений", "Plant Domain"],
  ["", "domain", "Руин", "Сфера руин", "Ruins Domain"],
  ["ZZ2RDZS7Jxh2gRCG", "domain", "Рун", "Сфера рун", "Rune Domain"],
  ["k4JFNSyXGXtLWUuF", "domain", "Силы", "Сфера силы", "Strength Domain"],
  ["fqM3zpISRNdu8kzG", "domain", "Славы", "Сфера славы", "Glory Domain"],
  ["88xRApXiZuKNRLko", "domain", "Смерти", "Сфера смерти", "Death Domain"],
  ["SpJgPxrHpifzu2ap", "domain", "Созидания", "Сфера созидания", "Artifice Domain"],
  ["2SCn3WkfV7EnPZe9", "domain", "Солнца", "Сфера солнца", "Sun Domain"],
  ["Grw9KO5AeVSy0qG3", "domain", "Товарищества", "Сфера товарищества", "Community Domain"],
  ["iNwucEIsOo080StN", "domain", "Тьмы", "Сфера тьмы", "Darkness Domain"],
  ["OcQo6EMUEcHbzylg", "domain", "Удачи", "Сфера удачи", "Luck Domain"],
  ["GhE8RTDloTjCe4cR", "domain", "Упокоения", "Сфера упокоения", "Repose Domain"],
  ["E0N1nw9F1FIqu42k", "domain", "Хаоса", "Сфера хаоса", "Chaos Domain"],
  ["VPqLRuafmV5YkeAJ", "domain", "Чешуйчатых", "Сфера чешуйчатых", "Scalykind Domain"],
  ["eWYmbWw1ylfiijxQ", "subDomain", "Агатионов", "Подсфера агатионов", "Agathion Subdomain"],
  ["AwiDUB3o33QBfBM5", "subDomain", "Азат", "Подсфера азат", "Azata Subdomain"],
  ["lFT0rDqZ5jGVAK5z", "subDomain", "Алчности", "Подсфера алчности", "Greed Subdomain"],
  ["KPNXXwEL51VEQEeT", "subDomain", "Аристократии", "Подсфера аристократии", "Aristocracy Subdomain"],
  ["rrC3pLVbf0KrzKzU", "subDomain", "Архонов", "Подсфера архонов", "Archon Subdomain"],
  ["9jPrW5JnH6naOPkr", "subDomain", "Бунта", "Подсфера бунта", "Riot Subdomain"],
  ["MqdA6n9mFzlVyU8E", "subDomain", "Бурь", "Подсфера бурь", "Storms Subdomain"],
  ["H1kts2AHleWSmYG1", "subDomain", "Верности", "Подсфера верности", "Loyalty Subdomain"],
  ["VBGytwla03TOXm3P", "subDomain", "Ветра", "Подсфера ветра", "Wind Subdomain"],
  ["2LZaTLqusLguRLFd", "subDomain", "Вожделения", "Подсфера вожделения", "Lust Subdomain"],
  ["rnHcY2WTR2vCVuIK", "subDomain", "Воображения", "Подсфера воображения", "Imagination Subdomain"],
  ["OZlnQwjvndY1Fnw5", "subDomain", "Воровства", "Подсфера воровства", "Thievery Subdomain"],
  ["oxCFkRCoYSupbeq5", "subDomain", "Воскрешения", "Подсфера воскрешения", "Resurrection Subdomain"],
  ["DlrmR1x0wcFnxBJT", "subDomain", "Восстановления", "Подсфера восстановления", "Restoration Subdomain"],
  ["DGUEufNMIpSfPOcE", "subDomain", "Времён года", "Подсфера времён года", "Seasons Subdomain"],
  ["EIDDaA5Rw7W70Fdy", "subDomain", "Героизма", "Подсфера героизма", "Heroism Subdomain"],
  ["j5UDBmjk58uGSwye", "subDomain", "Даймонов", "Подсфера даймонов", "Daemon Subdomain"],
  ["q2d58YkhtePRAmpN", "subDomain", "Демодандов", "Подсфера демодандов", "Demodand Subdomain"],
  ["gCwit5MkLvkIdwv6", "subDomain", "Демонов", "Подсфера демонов", "Demon Subdomain"],
  ["KFX1bKHd2rdzALFf", "subDomain", "Дома", "Подсфера дома", "Home Subdomain"],
  ["QFMLTOElLaZsLYDu", "subDomain", "Драконов", "Подсфера драконов", "Dragon Subdomain"],
  ["7hOSlSS77lpzPy5I", "subDomain", "Дружбы", "Подсфера дружбы", "Friendship Subdomain"],
  ["nbK4bGMMjgasmI76", "subDomain", "Душ", "Подсфера душ", "Souls Subdomain"],
  ["zqcg7wuzV0pXIBDo", "subDomain", "Дуэлей", "Подсфера дуэлей", "Duels Subdomain"],
  ["zVxpuYsNTfaFCMj2", "subDomain", "Дыма", "Подсфера дыма", "Smoke Subdomain"],
  ["9h5dNlcH3Olz6Tbt", "subDomain", "Дьяволов", "Подсфера дьяволов", "Devil Subdomain"],
  ["tSiE2rh73NPGozGM", "subDomain", "Законодательства", "Подсфера законодательства", "Legislation Subdomain"],
  ["d5m7hbkwZDoVVWgb", "subDomain", "Засады", "Подсфера засады", "Ambush Subdomain"],
  ["n1tqICEIhswJrVAb", "subDomain", "Звёзд", "Подсфера звёзд", "Stars Subdomain"],
  ["vXuUE3naWoWlaF88", "subDomain", "Изоляции", "Подсфера изоляции", "Isolation Subdomain"],
  ["Y93YcTkj6A46C423", "subDomain", "Искупления", "Подсфера искупления", "Redemption Subdomain"],
  ["x2SEEmnBLTCzinde", "subDomain", "Исследования", "Подсфера исследования", "Exploration Subdomain"],
  ["iQbnCfQzVXkJKUNR", "subDomain", "Кайтонов", "Подсфера кайтонов", "Kyton Subdomain"],
  ["ZjjnlJYiR9rNgJcE", "subDomain", "Каннибализма", "Подсфера каннибализма", "Cannibalism Subdomain"],
  ["Uexcsy3sfvHOKcC2", "subDomain", "Капканов", "Подсфера капканов", "Trap Subdomain"],
  ["mt3ehsWZ1X6uMsM6", "subDomain", "Катастрофы", "Подсфера катастрофы", "Catastrophe Subdomain"],
  ["SftFYHXRfnkTOPcG", "subDomain", "Клеветы", "Подсфера клеветы", "Innuendo Subdomain"],
  ["dcVVPAJLx3ScVlCm", "subDomain", "Конструкций", "Подсфера конструкций", "Construct Subdomain"],
  ["xBrvrs3DpajcuoKu", "subDomain", "Кошмаров", "Подсфера кошмаров", "Nightmare Subdomain"],
  ["wweRxigeJRbOkEVO", "subDomain", "Крови", "Подсфера крови", "Blood Subdomain"],
  ["tBZst6vA0MCtDp33", "subDomain", "Кулака", "Подсфера кулака", "Fist Subdomain"],
  ["mo4NmVycBR3f9PMs", "subDomain", "Лжи", "Подсфера лжи", "Deception Subdomain"],
  ["Ruq1BxrUCtRYG4dl", "subDomain", "Лидерства", "Подсфера лидерства", "Leadership Subdomain"],
  ["8fHJ22qsb0d25CSv", "subDomain", "Луны", "Подсфера луны", "Moon Subdomain"],
  ["usCFQxGWiSYYxdR4", "subDomain", "Льда", "Подсфера льда", "Ice Subdomain"],
  ["NXwNvrYZQjIzAOmr", "subDomain", "Любви", "Подсфера любви", "Love Subdomain"],
  ["BDWbMfztGh6bJPH8", "subDomain", "Металла", "Подсфера металла", "Metal Subdomain"],
  ["QQI8ulCkxLRZK6Ea", "subDomain", "Меха", "Подсфера меха", "Fur Subdomain"],
  ["zOWexRFjxJ6eUgKj", "subDomain", "Мистической магии", "Подсфера мистической магии", "Arcane Subdomain"],
  ["mKbpS6SkweyMsiDt", "subDomain", "Мученика", "Подсфера мученика", "Martyr Subdomain"],
  ["vGssEUNpcVCpFXkH", "subDomain", "Мыслей", "Подсфера мыслей", "Thought Subdomain"],
  ["bO3TaCHjBYGg40Tk", "subDomain", "Нежити", "Подсфера нежити", "Undead Subdomain"],
  ["q4VFJfqsgrYN2ceu", "subDomain", "Неизбежных", "Подсфера неизбежных", "Inevitable Subdomain"],
  ["dzcO1hKGeLCzHhv6", "subDomain", "Ненависти", "Подсфера ненависти", "Hatred Subdomain"],
  ["YdKf8NQHfPuZv2JX", "subDomain", "Ночи", "Подсфера ночи", "Night Subdomain"],
  ["mWFYZVnOhoNC08W2", "subDomain", "Оберегов", "Подсфера оберегов", "Wards Subdomain"],
  ["VT8UEf184vsu3sZ6", "subDomain", "Облаков", "Подсфера облаков", "Cloud Subdomain"],
  ["yN0mkf1GhqTdrP1w", "subDomain", "Обороны", "Подсфера обороны", "Defense Subdomain"],
  ["COX5DFLbWQ3sBSsC", "subDomain", "Образования", "Подсфера образования", "Education Subdomain"],
  ["f2rTqx9dqEkV2nwT", "subDomain", "Океанов", "Подсфера океанов", "Oceans Subdomain"],
  ["COTBZ1S5mNyDpWye", "subDomain", "Откровения", "Подсфера откровения", "Revelation Subdomain"],
  ["wThVJM4mcb8yPBwS", "subDomain", "Памяти", "Подсфера памяти", "Memory Subdomain"],
  ["xALMpXuv9xoLuo0s", "subDomain", "Пепла", "Подсфера пепла", "Ash Subdomain"],
  ["yVa263RLX9BvBxSL", "subDomain", "Пернатых", "Подсфера пернатых", "Feather Subdomain"],
  ["JkIG8TWPi3JkIHwz", "subDomain", "Пещер", "Подсфера пещер", "Caves Subdomain"],
  ["Ce4UJVXKmR01dwri", "subDomain", "Пиршеств", "Подсфера пиршеств", "Revelry Subdomain"],
  ["DfJICKu9tTCKuKMi", "subDomain", "Плавучих обломков", "Подсфера плавучих обломков", "Flotsam Subdomain"],
  ["0vIYcczoSQp86WxH", "subDomain", "Поджогов", "Подсфера поджогов", "Arson Subdomain"],
  ["ztRoaKOfq9uumPpK", "subDomain", "Помешательства", "Подсфера помешательства", "Insanity Subdomain"],
  ["ueVmSzZ9JdGLtEz2", "subDomain", "Порчи", "Подсфера порчи", "Corruption Subdomain"],
  ["qDogA0lEIKyses9Y", "subDomain", "Правосудия", "Подсфера правосудия", "Judgment Subdomain"],
  ["VjHfv2mcO0YdsIbr", "subDomain", "Предков", "Подсфера предков", "Ancestors Subdomain"],
  ["5k5D7BtTwuQ3m5cs", "subDomain", "Причуд", "Подсфера причуд", "Whimsy Subdomain"],
  ["W1FF7gbKfLCeNmgD", "subDomain", "Проклятий", "Подсфера проклятий", "Curse Subdomain"],
  ["CmbDu25tinBN42SN", "subDomain", "Промышленности", "Подсфера промышленности", "Industry Subdomain"],
  ["qIUqykMPPKpVL7R9", "subDomain", "Протеан", "Подсфера протеан", "Protean Subdomain"],
  ["3zZDdrHRuF4lRq6s", "subDomain", "Психопомпов", "Подсфера психопомпов", "Psychopomp Subdomain"],
  ["nzveGirSjfoKgCHp", "subDomain", "Пыток", "Подсфера пыток", "Torture Subdomain"],
  ["jvL4eZLdsvzxixuQ", "subDomain", "Рабства", "Подсфера рабства", "Slavery Subdomain"],
  ["N3cUA1vTOp3Z7dLg", "subDomain", "Радиации", "Подсфера радиации", "Radiation Subdomain"],
  ["OjOvC5QsJVBsJw17", "subDomain", "Разложения", "Подсфера разложения", "Decay Subdomain"],
  ["UwuW9P3gDZmyNRZM", "subDomain", "Революции", "Подсфера революции", "Revolution Subdomain"],
  ["5EuzzCWZdCUfk7fC", "subDomain", "Рек", "Подсфера рек", "Rivers Subdomain"],
  ["TXKmWaS5qnLFHuo6", "subDomain", "Решимости", "Подсфера решимости", "Resolve Subdomain"],
  ["yjrJ0kiBSqH9itku", "subDomain", "Роста", "Подсфера роста", "Growth Subdomain"],
  ["kVVguAPZtURf4JIy", "subDomain", "Сакральной магии", "Подсфера сакральной магии", "Divine Subdomain"],
  ["b4SnBwfRKuCzJuKW", "subDomain", "Света", "Подсфера света", "Light Subdomain"],
  ["Zr972yNkSQUCRkIT", "subDomain", "Свирепости", "Подсфера свирепости", "Ferocity Subdomain"],
  ["G1uTdG0mkmDvxhhl", "subDomain", "Свободы", "Подсфера свободы", "Freedom Subdomain"],
  ["EcrNXxihKW0DNXVf", "subDomain", "Семьи", "Подсфера семьи", "Family Subdomain"],
  ["KLB9XhJnHQTXhUno", "subDomain", "Состязания", "Подсфера состязания", "Competition Subdomain"],
  ["l3JS12edr9JFf4UJ", "subDomain", "Сотрудничества", "Подсфера сотрудничества", "Cooperation Subdomain"],
  ["rRVyJw9f7KF4uVjL", "subDomain", "Страха", "Подсфера страха", "Fear Subdomain"],
  ["gvhjzwIf3cIdDiiG", "subDomain", "Судьбы", "Подсфера судьбы", "Fate Subdomain"],
  ["mPfDZPQLXHiZ3YiP", "subDomain", "Тактики", "Подсфера тактики", "Tactics Subdomain"],
  ["OVyp4ZURGaeMuTLX", "subDomain", "Течения", "Подсфера течения", "Flowing Subdomain"],
  ["2uU80L5KapdHVgSp", "subDomain", "Тирании", "Подсфера тирании", "Tyranny Subdomain"],
  ["t8EVtuOkfHsSMEHw", "subDomain", "Торговли", "Подсфера торговли", "Trade Subdomain"],
  ["dtPdVjzQ8jzM66nI", "subDomain", "Труда", "Подсфера труда", "Toil Subdomain"],
  ["q1IovkHhht8Tkryz", "subDomain", "Убийства", "Подсфера убийства", "Murder Subdomain"],
  ["qwXO7wHqsFP4kySb", "subDomain", "Уединения", "Подсфера уединения", "Solitude Subdomain"],
  ["vfVMVFyx05pq19v6", "subDomain", "Укреплений", "Подсфера укреплений", "Fortification Subdomain"],
  ["HQJ0P7z9nxDI7yyJ", "subDomain", "Утраты", "Подсфера утраты", "Loss Subdomain"],
  ["GN90pEDJw58vIbIA", "subDomain", "Чести", "Подсфера чести", "Honor Subdomain"],
  ["2usCZBrC65dSGKj0", "subDomain", "Чистоты", "Подсфера чистоты", "Purity Subdomain"],
  ["a2GzJMyHmjA3adtH", "subDomain", "Чумы", "Подсфера чумы", "Plague Subdomain"],
  ["3mDguLczKnoYUX3Y", "subDomain", "Шпионажа", "Подсфера шпионажа", "Espionage Subdomain"],
  ["mBtLx1LO7VAZEP6Z", "subDomain", "Энтропии", "Подсфера энтропии", "Entropy Subdomain"],
  ["6MlROrIpFU1CUjUn", "subDomain", "Эонов", "Подсфера эонов", "Aeon Subdomain"],
  ["kDyklzlNlomeKvba", "subDomain", "Яда", "Подсфера яда", "Venom Subdomain"],
  ["DRyO4bbHHh7h7EXx", "subDomain", "Языков", "Подсфера языков", "Language Subdomain"],
  ["xYH0q4l8W8amhMWU", "subDomain", "Ярости", "Подсфера ярости", "Rage Subdomain"],
  ["NlJmU9raP6IhW1Zs", "subDomain", "Ящеров", "Подсфера ящеров", "Saurian Subdomain"],
  ["v1tiiGo5swa1VOUS", "bloodline", "Арктическое", "Арктическое наследие", "Boreal Bloodline"],
  ["151t5maNt9pkquEM", "bloodline", "Астральное", "Астральное наследие", "Astral Bloodline"],
  ["3vWvGyvQkJjHv1Pb", "bloodline", "Властителя", "Наследие властителя", "Imperious Bloodline"],
  ["0eFY0GZbn25DXvtr", "bloodline", "Грёз", "Наследие грёз", "Dreamspun Bloodline"],
  ["VOWFk2sYzkOmxlj7", "bloodline", "Даймонов", "Наследие даймонов", "Daemon Bloodline"],
  ["JN0lmFbfjp0cbHGg", "bloodline", "Демоническое", "Демоническое наследие", "Abyssal Bloodline"],
  ["0Y5IObfLcNA2JfTw", "bloodline", "Демоническое (НЯ)", "Демоническое наследие (Наследник ярости)", "Abyssal Bloodrager Bloodline"],
  ["doOVqps5rRVjC6oZ", "bloodline", "Джиннов", "Наследие джиннов", "Djinni Bloodline"],
  ["IZMYCd8n2ZlJWwno", "bloodline", "Дивов", "Наследие дивов", "Div Bloodline"],
  ["hSPKo1cQI9AN9ddC", "bloodline", "Драконье", "Драконье наследие", "Draconic Bloodline"],
  ["q3dU8EUmOv79v7jK", "bloodline", "Драконье (НЯ)", "Драконье наследие (Наследник ярости)", "Draconic Bloodrager Bloodline"],
  ["GmI3wXjTZuSDEqhS", "bloodline", "Дьявольское", "Дьявольское наследие", "Infernal Bloodline"],
  ["XyPdgl2HPKcgod8P", "bloodline", "Дьявольское (НЯ)", "Дьявольское наследие (Наследник ярости)", "Infernal Bloodrager Bloodline"],
  ["CWG0c6KZZJoCIxUa", "bloodline", "Единорогов", "Наследие единорогов", "Unicorn Bloodline"],
  ["D6EvZKRLgC84KwrN", "bloodline", "Загробное", "Загробное наследие", "Undead Bloodline"],
  ["fHeRcPkAed3a72ww", "bloodline", "Загробное (НЯ)", "Загробное наследие (Наследник ярости)", "Undead Bloodline"],
  ["Agcxh88aHJ2QL1uk", "bloodline", "Звёздное", "Звёздное наследие", "Starsoul Bloodline"],
  ["HHEowCzGR7ysuIvv", "bloodline", "Земных глубин", "Наследие земных глубин", "Deep Earth Bloodline"],
  ["ZoWGwUqvp2kqRXZf", "bloodline", "Змеиное", "Змеиное наследие", "Serpentine Bloodline"],
  ["9jPaR2lvPONcwi59", "bloodline", "Кайтонов (НЯ)", "Наследие кайтонов (Наследник ярости)", "Kyton Bloodrager Bloodline"],
  ["eFyFyHFsfDUnJ0yG", "bloodline", "Карги (НЯ)", "Наследие карги (Наследник ярости)", "Hag Bloodrager Bloodline"],
  ["RP1uQHJlbCg4ECXf", "bloodline", "Кобольдов", "Наследие кобольдов", "Kobold Bloodline"],
  ["OqASgfKlQx1lssk1", "bloodline", "Маридов", "Наследие маридов", "Marid Bloodline"],
  ["L9VM76E3oGOyYBxL", "bloodline", "Маэстро", "Наследие маэстро", "Maestro Bloodline"],
  ["z3Mb7OEsq6BEl5YZ", "bloodline", "Медузы (НЯ)", "Наследие медузы (Наследник ярости)", "Medusa Bloodrager Bloodline"],
  ["biMvSYweSyb641e0", "bloodline", "Мистическое", "Мистическое наследие", "Arcane Bloodline"],
  ["nuWFiqGzMumzGS8w", "bloodline", "Мистическое (НЯ)", "Мистическое наследие (Наследник ярости)", "Arcane Bloodrager Bloodline"],
  ["Rayaqx3aupCLwOh7", "bloodline", "Мора", "Наследие мора", "Pestilence Bloodline"],
  ["gUAREMfEdKfDQK06", "bloodline", "Мученика", "Наследие мученика", "Martyred Bloodline"],
  ["54J1CwuTs4MTC7KV", "bloodline", "Мученика (НЯ)", "Наследие мученика (Наследник ярости)", "Martyred Bloodrager Bloodline"],
  ["8f6L7cDXbuRhgu5g", "bloodline", "Наги", "Наследие наги", "Naga Bloodline"],
  ["c9wUPuzECZe9AZr0", "bloodline", "Наги (НЯ)", "Наследие наги (Наследник ярости)", "Naga Bloodrager Bloodline"],
  ["dGPybZKUJfNuqa72", "bloodline", "Нанитов", "Наследие нанитов", "Nanite Bloodline"],
  ["o4TrqCCasqdR7rs7", "bloodline", "Небесное", "Небесное наследие", "Celestial Bloodline"],
  ["KoJl6ZDTtkhFBxW7", "bloodline", "Небесное (НЯ)", "Небесное наследие (Наследник ярости)", "Celestial Bloodrager Bloodline"],
  ["fqIfKUJStlbTkOK6", "bloodline", "Невозможное", "Невозможное наследие", "Impossible Bloodline"],
  ["cVKzANP8cNpwJb9y", "bloodline", "Одержимости", "Наследие одержимости", "Possessed Bloodline"],
  ["6e51uXi2zdfJQJd1", "bloodline", "Они", "Наследие они", "Oni Bloodline"],
  ["PVFUvzzdG1Eqf9Og", "bloodline", "Орков", "Наследие орков", "Orc Bloodline"],
  ["tADxlBqtRbzRPJAJ", "bloodline", "Перевёртыша", "Наследие перевёртыша", "Shapechanger Bloodline"],
  ["uoDjzz8VDlRP9LEc", "bloodline", "Перевёртыша (НЯ)", "Наследие перевёртыша (Наследник ярости)", "Shapechanger Bloodrager Bloodline"],
  ["vWCaTPxgnvEuwUCH", "bloodline", "Подводное", "Подводное наследие", "Aquatic Bloodline"],
  ["66tF1OaRGxaIMYqm", "bloodline", "Подводное (НЯ)", "Подводное наследие (Наследник ярости)", "Aquatic Bloodrager Bloodline"],
  ["gcJUNTLq1oJlleGG", "bloodline", "Проклятое", "Проклятое наследие", "Accursed Bloodline"],
  ["QcuIEoBZ74q15orO", "bloodline", "Протеанское", "Протеанское наследие", "Protean Bloodline"],
  ["rizlO1xzHqAwRmtv", "bloodline", "Противоестественное", "Противоестественное наследие", "Aberrant Bloodline"],
  ["t1j40DqYmyoooOep", "bloodline", "Противоестественное (НЯ)", "Противоестественное наследие (Наследник ярости)", "Aberrant Bloodrager Bloodline"],
  ["GouEFf1fKCMh5BzO", "bloodline", "Ракшас", "Наследие ракшас", "Rakshasa Bloodline"],
  ["eRBFodbvsRkY4hC6", "bloodline", "Саламандры", "Наследие саламандры", "Salamander Bloodline"],
  ["oICGamR95KhhSnPH", "bloodline", "Саламандры (НЯ)", "Наследие саламандры (Наследник ярости)", "Salamander Bloodrager Bloodline"],
  ["z3lQBtF50X1L72cE", "bloodline", "Скорпионов", "Наследие скорпионов", "Scorpion Bloodline"],
  ["GILHxbomv7lvRrmJ", "bloodline", "Солнца", "Наследие солнца", "Solar Bloodline"],
  ["PruABslPuy2v4bgH", "bloodline", "Стихийное", "Стихийное наследие", "Elemental Bloodline"],
  ["fmFCwjcSgKSwRqNo", "bloodline", "Стихийное (НЯ)", "Стихийное наследие (Наследник ярости)", "Elemental Bloodrager Bloodline"],
  ["bfCA1mlZO2M9tjiJ", "bloodline", "Судьбоносное", "Судьбоносное наследие", "Destined Bloodline"],
  ["2liyMdAsBjbiZZ1D", "bloodline", "Судьбоносное (НЯ)", "Судьбоносное наследие (Наследник ярости)", "Destined Bloodrager Bloodline"],
  ["JVEQqbfvkePdYqoV", "bloodline", "Теневое", "Теневое наследие", "Shadow Bloodline"],
  ["mq5FTYq5XmwqA8JJ", "bloodline", "Теневое (НЯ)", "Теневое наследие (Наследник ярости)", "Shadow Bloodrager Bloodline"],
  ["GUJtKiOWG8rmBKu4", "bloodline", "Упырей", "Наследие упырей", "Ghoul Bloodline"],
  ["OqMLtU5sE1WfSlax", "bloodline", "Утерянное", "Утерянное наследие", "Vestige Bloodline"],
  ["YzARg7Agzz5z5qiL", "bloodline", "Утерянное (НЯ)", "Утерянное наследие (Наследник ярости)", "Vestige Bloodrager Bloodline"],
  ["r2dbnJW8PqErjzDE", "bloodline", "Фей", "Наследие фей", "Fey Bloodline"],
  ["cGQflLr9WGkDhG5P", "bloodline", "Фейское (НЯ)", "Фейское наследие (Наследник ярости)", "Fey Bloodrager Bloodline"],
  ["3hDC3vp5icLx2F9w", "bloodline", "Феникса", "Наследие феникса", "Phoenix Bloodline"],
  ["sA48WopRL6Iw2mSl", "bloodline", "Феникса (НЯ)", "Наследие феникса (Наследник ярости)", "Phoenix Bloodrager Bloodline"],
  ["xZOsggBTxQt9Aaw9", "bloodline", "Харо", "Наследие Харо", "Harrow Bloodline"],
  ["XUiTHuhRhk0v5oSr", "bloodline", "Цветущее", "Цветущее наследие", "Verdant Bloodline"],
  ["7uHkX2kpqsyPYmqI", "bloodline", "Цветущее (НЯ)", "Цветущее наследие (Наследник ярости)", "Verdant Bloodrager Bloodline"],
  ["kp8YfuQe18CjAn8D", "bloodline", "Чёрной крови (НЯ)", "Наследие чёрной крови (Наследник ярости)", "Black Blood Bloodrager Bloodline"],
  ["VwBE6Qlu0CcszB9H", "bloodline", "Шайтанов", "Наследие шайтанов", "Shaitan Bloodline"],
  ["m9R5AYVHTG8zkZ7a", "bloodline", "Штормовое", "Штормовое наследие", "Stormborn Bloodline"],
  ["4qmhGxWKlxGPiFfO", "bloodline", "Экстрасенсорное", "Экстрасенсорное наследие", "Psychic Bloodline"],
  ["OIeLIGPOOF5NCidV", "bloodline", "Эктоплазматическое", "Эктоплазматическое наследие", "Ectoplasm Bloodline"],
  ["hNGVa4fCyf8APQC0", "bloodline", "Эфрита", "Наследие эфрита", "Efreeti Bloodline"]
];
const normalize = s => String(s ?? "").trim().replace(/\s+/g," ").toLowerCase().replaceAll("ё","е");
const byId = new Map(), byTitle = new Map();
for (const [id, field, tag, ru, en] of featureRows) {
  const entry = { field, tag, ru, rage: tag.endsWith("(НЯ)") };
  if (id) byId.set(id, entry);
  for (const name of [ru, en, ru.replace("(Наследник ярости)", "(НЯ)")]) {
    const key = normalize(name);
    if (!byTitle.has(key)) byTitle.set(key, new Set());
    byTitle.get(key).add(entry);
  }
}
function findFeature(feat) {
  const source = feat.flags?.core?.sourceId ?? feat._stats?.compendiumSource;
  const id = /^Compendium\.perevod-pod-pyvo\.features\.(?:Item\.)?([a-z0-9]+)$/i.exec(source)?.[1];
  if (byId.has(id)) return byId.get(id);
  for (const part of (feat.name ?? "").split("/")) {
    const candidates = byTitle.get(normalize(part));
    if (!candidates) continue;
    if (candidates.size === 1) return candidates.values().next().value;
    // Both versions of Undead Bloodline have the same English title.
    const classes = feat.system?.associations?.classes?.map(normalize) ?? [];
    const matching = [...candidates].filter(c => classes.includes(c.rage ? "bloodrager" : "sorcerer"));
    if (matching.length === 1) return matching[0];
  }
}
const classKey = name => {
  const key = normalize(name);
  for (const [en,ru] of tags) if (normalize(ru) === key) return en;
  return key;
};
const valid = n => Number.isInteger(n) && n >= 0 && n <= 9;

function featureLevel(actor, book, learnedAt) {
  if (!book || book.startsWith("_") || !actor.items) return;
  if (!["domain","subDomain","bloodline"].some(k => Object.keys(learnedAt[k] ?? {}).length)) return;
  const items = actor.items.contents ?? Array.from(actor.items);
  const owners = new Map();
  for (const cls of items) {
    if (cls.type !== "class") continue;
    for (const id of Object.keys(cls.flags?.pf1?.links?.classAssociations ?? {})) {
      if (!owners.has(id)) owners.set(id, new Set());
      owners.get(id).add(classKey(cls.system.tag));
    }
  }
  const matches = { bloodline: [], subDomain: [], domain: [] };
  for (const feat of items) {
    if (feat.type !== "feat") continue;
    const feature = findFeature(feat);
    if (!feature) continue;
    const { field, tag, ru, rage } = feature;
    const values = learnedAt[field];
    const level = values?.[tag] ?? values?.[ru];
    if (!valid(level)) continue;
    // Honor explicit class links first. Otherwise keep manually dropped
    // features in their corresponding books, including multiclass actors.
    const linked = owners.get(feat.id);
    if (linked) {
      if (!linked.has(book)) continue;
    } else {
      const allowed = field === "bloodline"
        ? (rage ? ["bloodrager"] : ["sorcerer","arcanist"])
        : ["cleric","druid","inquisitor"];
      if (!allowed.includes(book)) continue;
    }
    matches[field].push(level);
  }
  for (const levels of [matches.bloodline, matches.subDomain, matches.domain]) {
    if (levels.length) return Math.min(...levels);
  }
}

Hooks.on("preCreateItem", item => {
  if (game.system.id !== "pf1" || item.type !== "spell" || !item.actor) return;
  if (item.flags?.["perevod-pod-pyvo"]?.spellLevels !== true) return;
  const { spellbook, learnedAt } = item.system;
  const key = item.actor.system?.attributes?.spells?.spellbooks?.[spellbook]?.class;
  if (typeof key !== "string" || !learnedAt) return;
  const book = classKey(key);
  const label = tags.get(book);
  const level = featureLevel(item.actor, book, learnedAt) ?? learnedAt.class?.[label];
  if (valid(level) && item.system.level !== level) {
    item.updateSource({ "system.level": level });
  }
});

