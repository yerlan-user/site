#!/usr/bin/env python3
"""Собирает страницы сайта «Мамонтёнок»: index.html, stati/*.html и assets/articles.js.
Запуск: python3 build.py (из папки mamontenok). Тексты статей и общий шаблон — в этом файле."""
import json
import pathlib

ROOT = pathlib.Path(__file__).parent
SITE = "https://sakenov.kz/mamontenok/"
WA = "https://wa.me/77012339556?text=" + "Здравствуйте! Пишу с сайта «Мамонтёнок».".replace(" ", "%20")

SIZE_TABLE = """
<div class="table-wrap"><table class="sizes">
<thead><tr><th>Размер (рост)</th><th>Возраст</th><th>Вес малыша</th><th>Обхват головы</th></tr></thead>
<tbody>
<tr><td><b>50</b></td><td>с рождения</td><td>до 3,5 кг</td><td>34–36 см</td></tr>
<tr><td><b>56</b></td><td>0–2 месяца</td><td>3,5–5 кг</td><td>36–38 см</td></tr>
<tr><td><b>62</b></td><td>2–4 месяца</td><td>5–6,5 кг</td><td>38–40 см</td></tr>
<tr><td><b>68</b></td><td>4–6 месяцев</td><td>6,5–8 кг</td><td>40–42 см</td></tr>
<tr><td><b>74</b></td><td>6–9 месяцев</td><td>8–9,5 кг</td><td>42–44 см</td></tr>
<tr><td><b>80</b></td><td>9–12 месяцев</td><td>9,5–11 кг</td><td>44–46 см</td></tr>
</tbody></table></div>
<p class="note">Таблица ориентировочная: у разных производителей лекала немного отличаются. Если сомневаетесь — напишите нам рост и вес малыша, подберём.</p>
"""

ARTICLES = [
    {
        "slug": "chto-kupit-novorozhdennomu",
        "title": "Что купить новорождённому: список одежды на первый месяц",
        "lead": "Сколько боди, слипов и шапочек нужно на самом деле — короткий список без лишнего, чтобы не скупить полмагазина.",
        "time": 5,
        "cover": {"color": "peach", "items": [["slip", "peach", "heart"], ["body", "sky", "cloud"], ["hat", "sun", "star"]]},
        "body": """
<p>Перед рождением малыша хочется купить всё и сразу. Но из первого размера дети вырастают за 3–6 недель, поэтому гардероб на первый месяц лучше собирать небольшим и продуманным. Ниже — список, которого хватает при стирке раз в один-два дня.</p>
<h2>Базовый список на первый месяц</h2>
<ul class="check">
<li><b>Слипы (комбинезоны на кнопках) — 4–5 штук.</b> Главная вещь первых месяцев: в них спят, гуляют и ходят к врачу.</li>
<li><b>Боди — 4–5 штук.</b> Для новорождённого удобнее модели с запахом: их не нужно надевать через голову.</li>
<li><b>Ползунки — 3–4 пары.</b> С широкой мягкой резинкой, которая не давит на пупочную ранку.</li>
<li><b>Кофточки или распашонки — 2–3 штуки.</b> С застёжкой спереди.</li>
<li><b>Шапочки и чепчики — 2–3 штуки.</b> Тонкий после купания, потеплее на прогулку.</li>
<li><b>Носочки — 3–4 пары, царапки — 2 пары.</b> Мелочи, которые постоянно теряются.</li>
<li><b>Пелёнки — 4–6 штук.</b> Половина тонких, половина фланелевых. Пригодятся, даже если вы не пеленаете.</li>
<li><b>Плед или конверт</b> по сезону — для прогулок и выписки.</li>
</ul>
<h2>Какой размер брать</h2>
<p>Размер 50 подходит только в первые недели и не всем: крупным малышам он мал уже в роддоме. Разумно взять одну-две вещи 50-го размера, а основу гардероба — в 56-м. Размер 62 можно покупать уже после рождения, когда станет понятно, как быстро растёт ребёнок.</p>
<h2>На что смотреть при покупке</h2>
<ul>
<li><b>Ткань.</b> Хлопок без синтетики в слое, который касается кожи.</li>
<li><b>Швы.</b> Плоские или вынесенные наружу, без жёстких бирок внутри.</li>
<li><b>Застёжки.</b> Кнопки по всей длине и между ножек — чтобы менять подгузник, не раздевая малыша целиком.</li>
<li><b>Горловина.</b> С запахом или кнопками на плече.</li>
</ul>
<h2>От чего можно отказаться</h2>
<p>Джинсы, вещи с капюшоном для сна, одежда с тугими резинками и жёсткими аппликациями на спинке красиво смотрятся на витрине, но малышу в них неудобно. Нарядные комплекты имеет смысл покупать под конкретный повод — выписку, сорок дней, фотосессию.</p>
<p>Остальное лучше докупать по ходу: через пару недель вы точно будете знать, что ваш малыш носит, а что лежит в комоде.</p>
""",
    },
    {
        "slug": "kak-vybrat-razmer",
        "title": "Размеры одежды для новорождённых: как не ошибиться",
        "lead": "Что означают цифры 50, 56 и 62 на бирке, как снять мерки и почему не стоит брать сильно «на вырост».",
        "time": 4,
        "cover": {"color": "sky", "items": [["body", "milk", "star"], ["pants", "sky", "cloud"], ["socks", "peach", "none"]]},
        "body": """
<p>Детские размеры до года — это рост ребёнка в сантиметрах. Вещь с цифрой 56 рассчитана на малыша ростом от 51 до 56 см, с цифрой 62 — от 57 до 62 см. Возраст на бирке указан приблизительно: дети растут в разном темпе, поэтому ориентироваться надёжнее на рост и вес.</p>
<h2>Таблица размеров до года</h2>
""" + SIZE_TABLE + """
<h2>Как снять мерки</h2>
<ul>
<li><b>Рост.</b> Положите малыша на спину на ровную поверхность, выпрямите ножки и измерьте от макушки до пяток.</li>
<li><b>Обхват головы.</b> Сантиметровая лента проходит над бровями и по самой выступающей части затылка.</li>
<li><b>Вес</b> поможет, если малыш между двумя размерами: крупным детям берите больший.</li>
</ul>
<h2>Брать ли на вырост</h2>
<p>На один размер больше — можно: рукава подворачиваются, а запас уйдёт за пару недель. На два размера — не стоит. В слишком большом слипе ножки выскальзывают из штанин, ткань собирается складками под спинкой и мешает спать.</p>
<h2>Несколько практичных правил</h2>
<ul>
<li>Трикотаж после первой стирки может сесть на 3–5 %. Если вещь впритык — берите следующий размер.</li>
<li>Боди и слипы должны свободно застёгиваться поверх подгузника.</li>
<li>Шапочки подбирают по обхвату головы, а не по возрасту.</li>
<li>Верхняя одежда и конверты берутся с запасом: под них надевается ещё один-два слоя.</li>
</ul>
<p>Если покупаете в подарок и не знаете роста ребёнка, самый безопасный вариант — размер 62 или 68: пригодится точно.</p>
""",
    },
    {
        "slug": "vypiska-iz-roddoma-astana",
        "title": "Выписка из роддома в Астане: как одеть малыша в любой сезон",
        "lead": "Зимой −25 и ветер, летом +30. Собираем комплект на выписку под астанинскую погоду — по слоям.",
        "time": 5,
        "cover": {"color": "rose", "items": [["envelope", "milk", "none"], ["bonnet", "rose", "heart"], ["blanket", "sky", "none"]]},
        "body": """
<p>В Астане между палатой роддома и тёплой машиной может быть всего минута, но зимой эта минута — на морозе и ветру. А летом главная ошибка обратная: малыша кутают так, что он перегревается. Одевать новорождённого удобно по принципу слоёв.</p>
<h2>Общее правило</h2>
<p>На малыше должно быть на один слой больше, чем на взрослом в ту же погоду. Нижний слой — всегда тонкий хлопок. Верхний слой снимается или расстёгивается в машине, чтобы ребёнок не вспотел по дороге домой.</p>
<h2>Зима: от −10 °C и ниже</h2>
<ul class="check">
<li>Подгузник и хлопковый слип или боди с ползунками.</li>
<li>Тёплый слип с начёсом или флисовый комбинезон.</li>
<li>Тонкий чепчик и тёплая шапочка поверх.</li>
<li>Зимний конверт на утеплителе с капюшоном.</li>
<li>Плед в запас — накрыть сверху, если поднимется ветер.</li>
</ul>
<h2>Весна и осень: от −5 до +10 °C</h2>
<ul class="check">
<li>Хлопковый слип.</li>
<li>Трикотажный или флисовый комбинезон.</li>
<li>Трикотажная шапочка.</li>
<li>Демисезонный конверт или плотный плед.</li>
</ul>
<h2>Лето: от +20 °C</h2>
<ul class="check">
<li>Тонкое боди или слип из кулирки.</li>
<li>Лёгкий чепчик.</li>
<li>Летний конверт-плед или муслиновая пелёнка — от ветра и кондиционера в машине.</li>
</ul>
<h2>О чём часто забывают</h2>
<ul>
<li><b>Автолюлька.</b> Объёмный конверт должен иметь прорези для ремней — иначе пристегнуть малыша правильно не получится.</li>
<li><b>Запасной комплект.</b> Подгузник и один слип — на случай неожиданностей перед самым выходом.</li>
<li><b>Примерка заранее.</b> Постирайте и прогладьте вещи, проверьте, что всё застёгивается.</li>
<li><b>Размер.</b> На выписку почти всегда берут 56-й: 50-й может оказаться мал.</li>
</ul>
<p>Как понять, что малышу комфортно: потрогайте шею сзади. Тёплая и сухая — всё хорошо. Влажная — жарко, прохладная — добавьте слой.</p>
""",
    },
    {
        "slug": "tkani-dlya-novorozhdennyh",
        "title": "Интерлок, кулирка, футер: разбираемся в тканях",
        "lead": "Незнакомые слова на бирке — это виды хлопкового трикотажа. Объясняем, чем они отличаются и что для чего брать.",
        "time": 4,
        "cover": {"color": "sage", "items": [["swaddle", "sage", "star"], ["jumper", "sun", "heart"], ["mittens", "milk", "star"]]},
        "body": """
<p>Почти вся одежда для новорождённых шьётся из хлопкового трикотажа. Состав у полотен похожий, а плотность, мягкость и тепло — разные. Зная названия, проще собрать гардероб под сезон.</p>
<h2>Кулирка</h2>
<p>Самый тонкий и лёгкий трикотаж: гладкий с лица, хорошо пропускает воздух. Тянется в ширину, почти не тянется в длину. Из кулирки шьют летние боди, распашонки и чепчики. <b>Когда брать:</b> лето, жаркая квартира, нижний слой.</p>
<h2>Интерлок</h2>
<p>Двойное плотное полотно, одинаково гладкое с обеих сторон. Мягкий, держит форму, не закручивается по краям и выдерживает частые стирки. Это основная ткань для слипов и ползунков. <b>Когда брать:</b> круглый год, на каждый день.</p>
<h2>Рибана</h2>
<p>Эластичный трикотаж в мелкий рубчик. Хорошо тянется и возвращает форму, поэтому из рибаны делают манжеты, горловины, шапочки и штанишки. <b>Когда брать:</b> когда важно, чтобы вещь облегала, но не давила.</p>
<h2>Футер</h2>
<p>Плотный трикотаж с петельками или начёсом на изнанке. Тёплый и мягкий внутри. Из него шьют утеплённые слипы, костюмы и комбинезоны. <b>Когда брать:</b> осень, зима, прохладная квартира, второй слой на прогулку.</p>
<h2>Фланель, ситец, муслин</h2>
<p>Это уже не трикотаж, а ткани для пелёнок. Ситец — тонкий, на лето. Фланель — с мягким ворсом, тёплая. Муслин — рыхлый многослойный хлопок, который дышит и становится мягче с каждой стиркой.</p>
<h2>Как проверить качество в магазине</h2>
<ul>
<li>Слегка растяните ткань: хороший трикотаж сразу возвращается в форму.</li>
<li>Посмотрите изнанку: швы ровные, мягкие, без торчащих ниток.</li>
<li>Понюхайте вещь: резкого запаха краски быть не должно.</li>
<li>Потрите ткань белой салфеткой: краска не должна оставлять след.</li>
</ul>
<p>Синтетика допустима в верхнем слое — в утеплителе конверта или флисовом комбинезоне. Всё, что касается кожи новорождённого, пусть будет хлопковым.</p>
""",
    },
    {
        "slug": "kak-stirat-detskie-veshchi",
        "title": "Как стирать и хранить вещи новорождённого",
        "lead": "Первая стирка до роддома, температура, средство и глажка — простые правила, чтобы вещи оставались мягкими.",
        "time": 4,
        "cover": {"color": "sun", "items": [["bib", "sun", "star"], ["body", "rose", "heart"], ["pants", "sage", "none"]]},
        "body": """
<p>Кожа новорождённого тонкая и чувствительная, поэтому уход за одеждой начинается ещё до первой носки. Сложного ничего нет — достаточно нескольких привычек.</p>
<h2>Перед первой ноской</h2>
<p>Все новые вещи нужно постирать: на ткани остаются пыль, излишки краски и следы обработки с производства. Заодно вещь даст усадку, и вы увидите её настоящий размер. Срежьте бирки и жёсткие ярлыки на изнанке.</p>
<h2>Стирка</h2>
<ul>
<li><b>Отдельно от взрослых вещей</b> — хотя бы в первые месяцы.</li>
<li><b>Средство</b> — детский порошок или гель без резких отдушек. Не превышайте дозировку: излишки хуже выполаскиваются.</li>
<li><b>Температура</b> — 40 °C для повседневной стирки, 60 °C для сильно загрязнённых вещей и пелёнок, если это разрешено на ярлыке.</li>
<li><b>Дополнительное полоскание</b> — полезная опция, включайте её всегда.</li>
<li><b>Кнопки и молнии застегните,</b> вещи выверните наизнанку: так они дольше не теряют вид.</li>
<li>Мелочи — носочки, царапки, чепчики — стирайте в сетчатом мешочке.</li>
</ul>
<h2>Пятна</h2>
<p>Свежее пятно сразу замойте прохладной водой: от горячей белковые загрязнения закрепляются. Затем застирайте детским или хозяйственным мылом и отправьте в машинку. Хлорные отбеливатели для детских вещей не подходят.</p>
<h2>Сушка и глажка</h2>
<p>Сушите вещи расправленными, вдали от горячих батарей — трикотаж от пересушивания грубеет. Гладить одежду с двух сторон принято в первые недели, пока заживает пупочная ранка; дальше — по желанию. Утюг заодно делает ткань мягче.</p>
<h2>Хранение</h2>
<ul>
<li>Разложите вещи по размерам: текущий — под рукой, следующий — в отдельной коробке.</li>
<li>Раз в две недели пересматривайте комод: из маленького малыш вырастает незаметно.</li>
<li>Вещи, из которых ребёнок вырос, постирайте и уберите в чехол или коробку — хороший трикотаж спокойно служит второму и третьему ребёнку.</li>
</ul>
""",
    },
    {
        "slug": "progulka-zimoy",
        "title": "Первая зимняя прогулка в Астане: слои, время и ветер",
        "lead": "Как одеть грудничка в мороз, чтобы не замёрз и не перегрелся, и когда прогулку лучше заменить балконом.",
        "time": 4,
        "cover": {"color": "lilac", "items": [["hat", "peach", "heart"], ["slip", "cocoa", "star"], ["booties", "sky", "none"]]},
        "body": """
<p>Астанинская зима — это не только мороз, но и ветер: при −15 °C и порывах ощущается как −25. Гулять с малышом зимой можно, если одеть его по слоям и смотреть на ощущаемую температуру, а не только на градусник.</p>
<h2>Три слоя</h2>
<ul class="check">
<li><b>Нижний.</b> Хлопковый слип или боди с ползунками, тонкий чепчик. Впитывает влагу и не раздражает кожу.</li>
<li><b>Утепляющий.</b> Слип из футера с начёсом или флисовый комбинезон, тёплые носочки.</li>
<li><b>Верхний.</b> Зимний комбинезон-мешок или конверт, тёплая шапка, закрывающая лоб и уши. В коляску — плед.</li>
</ul>
<h2>Сколько гулять</h2>
<p>Точные сроки и температуру первой прогулки лучше обсудить с педиатром: они зависят от веса и самочувствия ребёнка. Общий ориентир такой: начинать с 10–15 минут и постепенно прибавлять. В сильный мороз и при ветре прогулку сокращают или заменяют сном в коляске на застеклённом балконе.</p>
<h2>Как понять, что малышу комфортно</h2>
<ul>
<li><b>Шея сзади тёплая и сухая</b> — всё в порядке.</li>
<li><b>Шея влажная, лицо красное</b> — жарко. Дома в следующий раз уберите один слой.</li>
<li><b>Нос и щёки холодные и бледные, малыш беспокоится</b> — замёрз, пора домой.</li>
</ul>
<p>Холодный нос сам по себе не показатель: проверяйте именно шею и спинку.</p>
<h2>Мелочи, которые решают</h2>
<ul>
<li>Одевайтесь сами первыми, малыша — в последнюю очередь, чтобы он не вспотел в прихожей.</li>
<li>Не закрывайте лицо шарфом: от дыхания ткань намокает и леденеет. Достаточно капюшона коляски и ветрозащитного чехла.</li>
<li>В магазине или в машине расстегните конверт и снимите шапку.</li>
<li>Объёмный конверт в автокресле мешает ремням — используйте модель с прорезями.</li>
</ul>
<p>Всё для зимних прогулок — тёплые слипы, шапочки, конверты и пледы — есть в нашем магазине. Подскажем, что подойдёт вашему малышу по возрасту и росту.</p>
""",
    },
]


def page(title, desc, body, root="", canonical="", extra_head=""):
    r = root
    return f"""<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{SITE}{canonical}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="{SITE}assets/og.png">
<meta name="theme-color" content="#fbf5ec">
<link rel="icon" href="{r}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{r}assets/style.css">
{extra_head}</head>
<body>
<a class="skip" href="#main">К содержанию</a>
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="{r or './'}" aria-label="Мамонтёнок — на главную">
      <span class="logo-mark" data-mammoth="46"></span>
      <span class="logo-text"><b>Мамонтёнок</b><small>детская одежда · Астана · с 2008</small></span>
    </a>
    <nav class="nav" id="nav" aria-label="Разделы">
      <a href="{r}#catalog">Каталог</a>
      <a href="{r}#sizes">Размеры</a>
      <a href="{r}#articles">Статьи</a>
      <a href="{r}#about">О магазине</a>
      <a href="{r}#contacts">Контакты</a>
    </nav>
    <button class="list-btn" id="listBtn" type="button" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.500-4.700-9.600-9.300C.900 8.300 2.800 4.500 6.500 4.500c2 0 3.500 1 4.500 2.400h2c1-1.400 2.500-2.400 4.500-2.400 3.700 0 5.600 3.800 4.100 7.200C19.500 16.300 12 21 12 21z"/></svg>
      <span>Мой список</span><b id="listCount" hidden>0</b>
    </button>
    <button class="burger" id="burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div class="foot-brand">
      <a class="logo" href="{r or './'}"><span class="logo-mark" data-mammoth="44"></span><span class="logo-text"><b>Мамонтёнок</b><small>магазин детской одежды</small></span></a>
      <p>Нежные вещи для новорождённых и одежда для детей постарше. Одеваем малышей Астаны с 2008 года.</p>
      <div class="social">
        <a href="{WA}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.9 14.200c-.2.6-1.200 1.100-1.700 1.200-.4.100-1 .1-1.600-.1-2.800-1-4.600-3.300-5.300-4.500-.6-1-.9-2.300.2-3.300.2-.2.5-.3.700-.3h.5c.2 0 .4 0 .6.4l.8 1.900c.1.2.1.3 0 .5l-.6.8c-.1.2-.2.3 0 .6.600 1 1.500 1.900 2.700 2.400.2.1.4.1.5-.1l.8-1c.2-.2.4-.2.6-.1l1.700.8c.300.1.3.4.1.800z"/></svg></a>
        <a href="https://www.instagram.com/mamontenok_astana" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.500" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.300" cy="6.700" r="1.300" fill="currentColor"/></svg></a>
        <a href="tel:+77012339556" aria-label="Позвонить"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.600 2.500l3 .5c.5.1.8.4.9.900l.6 3.200c.1.4-.1.800-.4 1.100L9 9.800a13 13 0 0 0 5.200 5.200l1.600-1.700c.3-.3.7-.5 1.100-.4l3.200.6c.5.1.8.4.9.900l.5 3c.1.600-.2 1.200-.800 1.400-1.500.6-3.100.7-4.700.4C9.700 18 6 14.300 4.800 8c-.3-1.600-.2-3.200.4-4.700.200-.6.800-.9 1.400-.8z"/></svg></a>
      </div>
    </div>
    <div>
      <h3>Каталог</h3>
      <a href="{r}#cat-body">Боди и слипы</a><a href="{r}#cat-pants">Ползунки и кофточки</a><a href="{r}#cat-head">Шапочки и пинетки</a><a href="{r}#cat-swaddle">Пелёнки и пледы</a><a href="{r}#cat-out">На выписку</a><a href="{r}#cat-dressy">Нарядное</a>
    </div>
    <div>
      <h3>Покупателям</h3>
      <a href="{r}#sets">Готовые комплекты</a><a href="{r}#sizes">Таблица размеров</a><a href="{r}#articles">Статьи и советы</a><a href="{r}#about">О магазине</a><a href="{r}#contacts">Как добраться</a>
    </div>
    <div>
      <h3>Магазин</h3>
      <span>Астана, ул. Габита Мусрепова, 2</span>
      <span>Ежедневно 10:00–20:00</span>
      <a href="tel:+77012339556"><b>+7 701 233 95 56</b></a>
      <a href="https://2gis.kz/astana/firm/70000001018103679" target="_blank" rel="noopener">Открыть в 2ГИС →</a>
    </div>
  </div>
  <div class="wrap foot-copy"><span>© Мамонтёнок, 2008–2026</span><span>51.150876° с. ш., 71.499773° в. д.</span></div>
</footer>

<a class="wa-float" href="{WA}" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200c-1.500 0-3-.400-4.200-1.200l-.300-.200-3 .800.800-2.900-.200-.300A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.200-.100-1.500-.700-1.700-.800-.200-.100-.400-.100-.600.100l-.800 1c-.100.200-.300.200-.500.100a6.700 6.700 0 0 1-3.300-2.900c-.200-.400.200-.400.700-1.300.100-.200 0-.300 0-.500l-.800-1.900c-.200-.500-.400-.400-.600-.400h-.500c-.200 0-.500.100-.700.300-.900.900-1.100 2-.600 3.400a9.400 9.400 0 0 0 5.300 5c1.700.600 2.500.400 3.200 0 .500-.300 1-.900 1.100-1.500.100-.400.100-.500-.200-.600z"/></svg>
</a>

<div class="scrim" id="scrim" hidden></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" hidden>
  <div class="drawer-head"><h2 id="drawerTitle">Мой список</h2><button class="x" type="button" data-close aria-label="Закрыть">×</button></div>
  <div class="drawer-body" id="drawerBody"></div>
  <div class="drawer-foot" id="drawerFoot"></div>
</aside>
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle" hidden><div class="modal-card" id="modalCard"></div></div>

<script>window.ROOT = "{r}";</script>
<script src="{r}assets/art.js"></script>
<script src="{r}assets/products.js"></script>
<script src="{r}assets/articles.js"></script>
<script src="{r}assets/app.js"></script>
</body>
</html>
"""


INDEX_BODY = f"""
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-text">
      <p class="eyebrow">Одежда для новорождённых в Астане</p>
      <h1>Нежные вещи для&nbsp;первых дней <span class="hl">новой жизни</span></h1>
      <p class="lead">Боди, слипы, пелёнки, конверты на выписку и всё, во что хочется одеть долгожданного малыша. Натуральные ткани, мягкие швы и размеры с рождения.</p>
      <div class="cta">
        <a class="btn primary" href="#catalog">Смотреть каталог</a>
        <a class="btn ghost" href="{WA}" target="_blank" rel="noopener">Спросить в WhatsApp</a>
      </div>
      <ul class="facts">
        <li><b>с 2008</b><span>года в Астане</span></li>
        <li><b>2500+</b><span>видов детской одежды</span></li>
        <li><b>10–20</b><span>без выходных</span></li>
      </ul>
    </div>
    <div class="hero-art">
      <div class="hero-pic" id="heroPic"></div>
      <div class="bubble b1">♡ мягкий хлопок</div>
      <div class="bubble b2">размеры 50–80</div>
    </div>
  </div>
</section>

<section class="section cats-sec" aria-label="Категории">
  <div class="wrap"><div class="cats" id="cats"></div></div>
</section>

<section class="section" id="catalog">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow">Каталог</p><h2>Одежда для новорождённых</h2></div>
      <p class="sec-note">Добавляйте вещи в список и отправляйте его нам в WhatsApp — подтвердим наличие, размеры и цену.</p>
    </div>
    <div class="tools">
      <label class="search"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.500 16.500L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="q" type="search" placeholder="Найти: слип, пелёнка, конверт…" aria-label="Поиск по каталогу"></label>
      <label class="select"><span>Размер</span>
        <select id="size" aria-label="Размер"><option value="">любой</option><option>50</option><option>56</option><option>62</option><option>68</option><option>74</option><option>80</option></select></label>
    </div>
    <div class="chips" id="chips" role="tablist" aria-label="Категория"></div>
    <div class="grid" id="grid" aria-live="polite"></div>
    <p class="photo-note">Изображения показывают тип вещи. Точные модели, расцветки и наличие подскажем в WhatsApp или в магазине.</p>
    <p class="empty" id="empty" hidden>Ничего не нашлось. Попробуйте другой запрос или <a href="{WA}" target="_blank" rel="noopener">спросите нас в WhatsApp</a> — в магазине ассортимент шире, чем на сайте.</p>
  </div>
</section>

<section class="section" id="sets">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow">Готовые комплекты</p><h2>Собрали за вас — осталось выбрать размер</h2></div>
      <p class="sec-note">Одной кнопкой добавьте весь комплект в список и отправьте нам — подберём по росту и сезону.</p>
    </div>
    <div class="sets" id="setsGrid"></div>
  </div>
</section>

<section class="section tint" id="sizes">
  <div class="wrap two">
    <div>
      <p class="eyebrow">Подсказка</p>
      <h2>Таблица размеров до года</h2>
      <p>Размер детской одежды — это рост малыша в сантиметрах. На выписку обычно берут 56-й: из 50-го дети вырастают за пару недель.</p>
      <a class="btn ghost" href="stati/kak-vybrat-razmer.html">Как снять мерки</a>
    </div>
    <div>{SIZE_TABLE}</div>
  </div>
</section>

<section class="section" id="articles">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow">Полезное</p><h2>Статьи для будущих и молодых родителей</h2></div>
    </div>
    <div class="posts" id="posts"></div>
  </div>
</section>

<section class="section tint" id="about">
  <div class="wrap two">
    <div>
      <p class="eyebrow">О магазине</p>
      <h2>«Мамонтёнок» одевает детей Астаны с 2008 года</h2>
      <p>В магазине больше 2500 видов детской одежды производства Турции, России, Китая, Узбекистана и Кыргызстана — от первых распашонок до школьной формы.</p>
      <p>Отдельное направление — карнавальные и праздничные костюмы для утренников: с магазином работают более 45 детских садов и школ города.</p>
    </div>
    <ul class="also">
      <li><span data-item="slip,peach,heart,plain"></span><div><b>Одежда для новорождённых</b><small>с рождения до года</small></div></li>
      <li><span data-item="dress,lilac,star,plain"></span><div><b>Платья и костюмы на выпускной</b><small>в детский сад</small></div></li>
      <li><span data-item="jumper,sage,none,plain"></span><div><b>Трикотаж для детского сада</b><small>на каждый день</small></div></li>
      <li><span data-item="hat,sun,star,plain"></span><div><b>Карнавальные костюмы</b><small>продажа и аренда</small></div></li>
    </ul>
  </div>
</section>

<section class="section benefits-sec" aria-label="Почему у нас удобно">
  <div class="wrap"><ul class="benefits">
    <li><i>🌿</i><div><b>Натуральные ткани</b><span>хлопок в слое, который касается кожи</span></div></li>
    <li><i>📏</i><div><b>Размеры с рождения</b><span>от 50-го до 80-го и старше</span></div></li>
    <li><i>💬</i><div><b>Подберём в WhatsApp</b><span>напишите рост, вес и сезон</span></div></li>
    <li><i>🕙</i><div><b>Без выходных</b><span>каждый день с 10:00 до 20:00</span></div></li>
  </ul></div>
</section>

<section class="section" id="contacts">
  <div class="wrap">
    <div class="sec-head"><div><p class="eyebrow">Контакты</p><h2>Приезжайте — подскажем и покажем</h2></div>
      <p class="open" id="openNow" hidden></p></div>
    <div class="where">
      <div class="map">
        <iframe title="Магазин «Мамонтёнок» на карте Астаны" loading="lazy" referrerpolicy="no-referrer"
          src="https://www.openstreetmap.org/export/embed.html?bbox=71.4928%2C51.1474%2C71.5068%2C51.1544&amp;layer=mapnik&amp;marker=51.150876%2C71.499773"></iframe>
        <div class="map-pin"><span data-mammoth="34"></span><div><b>Мамонтёнок</b><small>ул. Мусрепова, 2</small></div></div>
      </div>
      <div class="where-card">
        <dl>
          <div><dt>Адрес</dt><dd>Астана, ул. Габита Мусрепова, 2<br><small>9-й микрорайон, район Алматы</small></dd></div>
          <div><dt>Режим работы</dt><dd>10:00–20:00<br><small>ежедневно, без выходных</small></dd></div>
          <div><dt>Телефон и WhatsApp</dt><dd><a href="tel:+77012339556">+7 701 233 95 56</a></dd></div>
          <div><dt>Координаты</dt><dd class="coords"><span id="coords">51.150876, 71.499773</span><button type="button" id="copyCoords" aria-label="Скопировать координаты">Скопировать</button></dd></div>
        </dl>
        <div class="cta">
          <a class="btn primary" href="{WA}" target="_blank" rel="noopener">Написать в WhatsApp</a>
          <a class="btn ghost" href="tel:+77012339556">Позвонить</a>
        </div>
        <div class="routes"><span>Построить маршрут:</span>
          <a href="https://2gis.kz/astana/firm/70000001018103679" target="_blank" rel="noopener">2ГИС</a>
          <a href="https://yandex.kz/maps/?pt=71.499773,51.150876&amp;z=17&amp;l=map" target="_blank" rel="noopener">Яндекс Карты</a>
          <a href="https://www.google.com/maps/search/?api=1&amp;query=51.150876,71.499773" target="_blank" rel="noopener">Google Maps</a>
        </div>
      </div>
    </div>
  </div>
</section>
"""


def article_page(a, others):
    more = "".join(
        f'<a class="post" href="{o["slug"]}.html"><div class="post-cover" data-cover="{o["slug"]}"></div>'
        f'<div class="post-body"><small>{o["time"]} мин чтения</small><h3>{o["title"]}</h3></div></a>'
        for o in others
    )
    body = f"""
<article class="article">
  <div class="wrap narrow">
    <nav class="crumbs" aria-label="Навигация"><a href="../">Главная</a> / <a href="../#articles">Статьи</a></nav>
    <h1>{a["title"]}</h1>
    <p class="lead">{a["lead"]}</p>
    <p class="meta">{a["time"]} мин чтения · магазин «Мамонтёнок», Астана</p>
    <div class="article-cover" data-cover="{a["slug"]}"></div>
    <div class="prose">{a["body"]}</div>
    <div class="article-cta">
      <div><h2>Подберём гардероб для вашего малыша</h2><p>Напишите рост, вес и сезон — соберём комплект и подскажем по наличию.</p></div>
      <div class="cta"><a class="btn primary" href="{WA}" target="_blank" rel="noopener">Написать в WhatsApp</a><a class="btn ghost" href="../#catalog">В каталог</a></div>
    </div>
  </div>
  <div class="wrap"><h2 class="more-title">Читайте также</h2><div class="posts">{more}</div></div>
</article>
"""
    return page(f'{a["title"]} — Мамонтёнок', a["lead"], body, root="../", canonical=f'stati/{a["slug"]}.html')


def main():
    (ROOT / "stati").mkdir(exist_ok=True)
    (ROOT / "index.html").write_text(
        page(
            "Мамонтёнок — одежда для новорождённых в Астане",
            "Магазин детской одежды «Мамонтёнок» в Астане: боди, слипы, ползунки, пелёнки, конверты на выписку. Работаем с 2008 года, ул. Мусрепова, 2.",
            INDEX_BODY,
        ),
        encoding="utf-8",
    )
    for i, a in enumerate(ARTICLES):
        others = [ARTICLES[(i + k) % len(ARTICLES)] for k in (1, 2, 3)]
        (ROOT / "stati" / f'{a["slug"]}.html').write_text(article_page(a, others), encoding="utf-8")
    meta = [{k: a[k] for k in ("slug", "title", "lead", "time", "cover")} for a in ARTICLES]
    (ROOT / "assets" / "articles.js").write_text(
        "/* Сгенерировано build.py — не править вручную. */\nwindow.ARTICLES = "
        + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print("ok:", 1 + len(ARTICLES), "pages")


if __name__ == "__main__":
    main()
