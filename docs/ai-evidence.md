# 03 AI Evidence — TSIS #01

**Student:** Alzhanov Adilzhan  
**Platform / tool:** Claude (Anthropic) in a Claude project thread with file and browser access  
**Model:** Claude Opus 5.5 (`claude-opus-5-5`)  
**Dates:** 4–6 December 2026 (times in UTC)

Each exchange starts with a structured summary in English (goal, context, request, result, corrections). Below it, the original prompt is my own message as I wrote it in Russian; only informal filler words were removed and marked with […]; nothing else was changed. Responses are copied in full from the thread. Only links to local files were removed, and my personal email address was redacted. Short internal notes from the project assistant and progress checklists are not included.

## Summary (AI-use record)

| # | Date / time | Phase | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|
| 1 | 2026-12-04 17:04 | Planning | Requirements summary, deliverables, deadline, 10 questions; first scaffold (commit 72f7816) and draft T1/T3 | Nothing personal yet; skeleton full of TODO | Answered the questions with real facts | Compared the summary with every slide of the PDF |
| 2 | 2026-12-04 17:13 | Implementation | kk/ru/en content, learning portfolio, neural-network hero animation (commit 2ecf3fe) | Courses in progress could be shown as completed; years were a guess | Section renamed to Learning portfolio; confirmed years 2019–2024 | Read all texts in three languages; screenshots |
| 3 | 2026-12-04 17:28 | Testing | 16 automated checks, Lighthouse runs, T2 and T6 documents (commit 4a624ba) | Lighthouse found favicon 404 and relative hreflang; test AT-14 false positive | Favicon, absolute hreflang, test fix; personal Gmail kept off the site | Lighthouse 100×4; 16/16 checks |
| 4 | 2026-12-04 17:33 | Repository / refactoring of history | Commit history rewritten to my own author identity; LICENSE with my name | AI could not create the repository or sign up for hosting | I created the GitHub repo and InfinityFree account myself | git log shows only my name; GitHub shows author adjansxzd |
| 5 | 2026-12-04 17:48 | Deployment, debugging and review | Release build for my subdomain, upload steps, deployed-site checks, HSTS fix, agentic code review (commits 21ee887, 310f2a0) | Missing HSTS header; review suggestions R-04 and R-05 did not fit requirements | HSTS added; R-04 corrected, R-05 rejected | Checked the public URL in the browser: 12 pages, links, 404, HTTPS, mobile |
| 6 | 2026-12-04 17:56 | Planning / review of completeness | Full status list of all tasks against the PDF | Repository access missing for the Claude GitHub app | Granted access; repo pushed | Compared the list with the PDF myself |
| 7 | 2026-12-06 11:43 | Design change | Single page with sticky section nav, light/dark theme, ML projects; later own race-track animation, photo, GitHub link | Similar ML theme to a classmate's site; mobile horizontal scroll; duplicated text in the introduction | Replaced the animation with my own idea; asked to remove the duplicated text | Browser tests (21/21 section links, theme, mobile, no-JS), Lighthouse 99–100 |
| 8 | 2026-12-06 17:42 | Implementation / fixes | Name localised in ru/kk; F1 animation moved into the F1 project card; new football animation in the football card (commit 6c7a91b); soft home-screen gradient chosen from 4 previews | Name did not change between languages; theme report needed clarification (the theme is kept across languages on purpose; likely the cached old version) | Asked for the changes and checked them | 19/19 checks; screenshots in light and dark theme |

## My overall evaluation

The AI handled the project almost perfectly, but I had to correct some information because it was duplicated (the introduction repeated the course list from the "Now" block). I provided all personal facts and chose what to publish and the main design decisions (single-page layout, own animation instead of a neural-network one, photo).

## Exchange 1 — Planning

*2026-12-04 17:04 UTC · Claude Opus 5.5*

**Goal:** Understand the TSIS #01 assignment and plan the work.  
**Context:** Start of the project; I uploaded the official assignment PDF.  
**Request (summary):** Summarise all requirements, deliverables and the deadline, and tell me what information is needed from me.  
**Result received:** A structured summary of tasks T1–T8, the submission package, a list of 10 questions, a first scaffold and draft T1/T3.  
**Corrected by me:** No corrections to the summary; the scaffold had placeholders that I filled with my real data in the next exchange.

### Original prompt (verbatim)

```text
Привет
Вот вообще в целом проект
и всё что мне нужно сделать

[Attached: Lesson 14 - Software Engineering - TSIS 01.pdf]
```

### Response

Привет! Задание прочитал. **Дедлайн уже 6 декабря 2026 в 23:59, то есть меньше чем через три дня**, поэтому начинаю прямо сейчас. Чтобы не стоять на месте, мне от тебя нужны ответы ниже.

**Суть задания:** с помощью ИИ собрать собственный личный сайт и опубликовать его на бесплатном хостинге InfinityFree (по HTTPS, ничего не покупать). Сайт должен быть на казахском, русском и английском и нормально работать на телефоне. Важно, что оценивают не только сайт, но и весь инженерный процесс с доказательствами: требования, дизайн, UML, тесты, ИИ-диалоги и рефлексию. Сайт без этих материалов считается незавершённым.

**Что должно быть на сайте:** главная с коротким представлением и выбором языка; образование (КБТУ, специальность, школа); пройденные предметы; хобби, достижения и внеучебная деятельность; проекты; планы на будущее; контакты и короткое заявление о приватности. Нельзя публиковать телефон, адрес, оценки и документы. Вход на сайт необязателен, я предлагаю его не делать.

**Что сдаёшь** (письмом на kibo.kz.contact.01@gmail.com с темой «Software Engineering - TSIS #01 - Фамилия Имя»): 01_Report.pdf, ссылку на репозиторий, 03_AI_Evidence.pdf и 04_Demo.txt. Отправлять письмо будешь ты сам.

**Что нужно от тебя.** Факты пиши как есть, выдумывать я ничего не буду:
1. Имя, которое будет на сайте, и фамилия с именем для темы письма.
2. Специальность в КБТУ и курс, а также какую школу окончил.
3. 5–8 пройденных предметов и что ты в них делал.
4. Хобби, достижения и внеучебная деятельность.
5. Проекты: название, одна строка описания и ссылка, если она есть.
6. Планы на учёбу и карьеру.
7. Контакты: рабочая почта, GitHub, LinkedIn или Telegram, то есть то, что не жалко показывать.
8. Фото: нужно ли, и если да, загрузи сюда.
9. Есть ли аккаунт на GitHub и аккаунт на InfinityFree? Регистрацию на InfinityFree, тестирование сайта с другим человеком и отправку письма сможешь сделать только ты.
10. Какой стиль тебе нравится? В задании в пример приводят минималистичные сайты Karpathy, Lex Fridman и Mihail Eric. Учти, что за похожие сайты у двух студентов заваливают обоих, так что лучше выбрать что-то своё.

Пока жду ответа, готовлю каркас сайта на чистых HTML, CSS и JS с переключением трёх языков, а также пишу черновики требований и UML. Наш диалог сам по себе будет доказательством работы с ИИ: твоё первое сообщение и мой ответ я сохраню как «первый промпт» в папке проекта.

---

*(follow-up message, 17:08)*

Каркас сайта готов, но твоего контента в нём пока нет. Это 4 страницы (главная, обо мне, проекты, контакты с заявлением о приватности) на трёх языках. Сайт адаптирован под телефон и работает даже с выключенным JavaScript. Ещё готовы черновики требований (T1) и дизайна с UML-диаграммами (T3), README и AGENTS.md. Как это выглядит сейчас, видно на скриншоте.

Всё лежит в tsis01. Требования и отчёт пишу на английском, потому что задание на английском. Если отчёт нужен на русском, скажи.

Дальше меня держат только ответы на 10 вопросов из прошлого сообщения. Как только пришлёшь, вставлю контент и сделаю переводы, а потом перейду к тестам и деплою.

### My evaluation

- **Used:** Requirements summary, deliverables, deadline, 10 questions; first scaffold (commit 72f7816) and draft T1/T3.
- **Problems:** Nothing personal yet; skeleton full of TODO.
- **What I changed:** Answered the questions with real facts.
- **How I verified:** Compared the summary with every slide of the PDF.

## Exchange 2 — Implementation

*2026-12-04 17:13 UTC · Claude Opus 5.5*

**Goal:** Provide personal content for the site.  
**Context:** Answering the assistant's 10 questions.  
**Request (summary):** Use my name, programme (IT / Information Systems, year 3), ML courses, hobbies, camp organiser role, career goal and lyceum, and make the design neither plain nor overloaded, with at least one interesting feature or animation.  
**Result received:** Content in Kazakh, Russian and English, a learning portfolio section and a hero animation.  
**Corrected by me:** Courses in progress were shown as completed; section renamed and years confirmed.

### Original prompt (verbatim)

```text
Имя для сайта […] пока что, Alzhanov Adilzhan
Information Technologies, Information Systems курс 3
из интересных мне прохожу intro to ml, дальше взял deep learning и планирую взять computer vision, а прошел дефолт по идее если надо будет добавлю
Хобби в большнисте случаев читать киниги и спорт, я очень хорош в футболе, баскетболе и настольнем теннисе, внеучебной деятельностью, был организатором/ менеджером кампов в нашей школе давно для 5-6 классов, достижений прям вау нет
Планирую стать ml engineer, ну по крайней мере иду по этим предметам и боль моль нравится,
Контакты?
по поводу школы high school учился в Казахско Турецком Лицее, сейча Bilim-Innovation Lyceum #01 в караганде
акк гитхаб есть, найдешьа инфинити нет
стиль […], но что я знаю это он должен быть не прям простым, но и не сильно навороченным, то есть зотя бы инетерсная функция должна быть одна или анимация какая нибудь
сол, могу скинуть фотки если надо
пока так
```

### Response

Вставил твои данные на все три языка, а на главную добавил «интересную фишку». Это анимированная сеть из узлов, похожая на нейросеть: узлы соединяются линиями и тянутся к курсору, что подходит под тему ML. Если в системе включено «уменьшение движения», анимация отключается. Посмотреть можно на скриншотах главной и страницы «Обо мне» на казахском.

**Чтобы закончить контент, нужно ещё немного:**
1. **Контакты.** Это то, что будет на странице «Контакты», чтобы с тобой могли связаться: почта (лучше учебная или отдельная, не личная), ник на GitHub, Telegram или LinkedIn. Телефон не нужен. GitHub сам искать не буду, чтобы не ошибиться с человеком, скинь ник.
2. **Достижения.** Подойдут и небольшие: сборная по футболу, соревнования, олимпиады, сертификаты курсов. Если совсем ничего нет, переименую раздел в «Спорт и достижения» и опишу спорт.
3. **Пройденные предметы.** Назови 3–4 курса, которые уже закрыл, например программирование или базы данных. Сейчас там только ML и Software Engineering, которые ты проходишь сейчас.
4. **Проверь годы.** Я поставил «КБТУ с 2024, лицей до 2024», исходя из того, что ты на 3 курсе. Правильно?
5. **Имя.** Пока везде латиницей: Adilzhan Alzhanov. Если на казахской и русской версиях хочешь кириллицей, напиши, как правильно.
6. **Фото.** Да, скинь одно, где ты один. Без фото тоже нормально.

**Что сделать уже сейчас:** зарегистрируйся на InfinityFree и создай бесплатный поддомен. Бесплатный SSL-сертификат для HTTPS иногда выпускается не сразу, так что лучше не тянуть.

Все тексты, особенно казахские, обязательно перечитай сам. Это прямое требование задания.

### My evaluation

- **Used:** kk/ru/en content, learning portfolio, neural-network hero animation (commit 2ecf3fe).
- **Problems:** Courses in progress could be shown as completed; years were a guess.
- **What I changed:** Section renamed to Learning portfolio; confirmed years 2019–2024.
- **How I verified:** Read all texts in three languages; screenshots.

## Exchange 3 — Testing

*2026-12-04 17:28 UTC · Claude Opus 5.5*

**Goal:** Complete contacts, achievements and education data.  
**Context:** Follow-up answers to the assistant's questions.  
**Request (summary):** Add my contacts (university email, Telegram), olympiad participation, completed courses and lyceum years.  
**Result received:** Contacts and education sections, automated tests, Lighthouse audit, T2 and T6 documents.  
**Corrected by me:** Favicon 404, relative hreflang and a false-positive test were fixed; my personal email was kept off the site.

### Original prompt (verbatim)

```text
[личная почта скрыта / personal email redacted] личная
ad_alzhanov@kbtu.kz корп
@adjansxzd tg
ну только по олимпиадам по англ и русскому
закырыте ads, discrete structures, linear algebra
лицей с 2019-2024
одно и тоже
```

### Response

Контент на сайте готов полностью, все 16 автоматических проверок проходят. В Lighthouse 100 баллов по доступности, производительности, best practices и SEO. По ходу нашёл и исправил 5 дефектов, они записаны как доказательства для T6.

Что добавил:
- На сайте указаны **корпоративная почта и Telegram**. Личный gmail я не показываю, а в отчёте по приватности он помечен как «скрыт». Отдельный тест проверяет, что gmail и номера телефонов не попадают на страницы.
- Олимпиады записал как «участвовал в олимпиадах по английскому и русскому», без выдуманных мест. Если были призовые места, напиши, какие именно.
- Добавил ADS, Discrete Structures и Linear Algebra, а годы лицея указал 2019–2024.
- Готовы документы content-privacy.md (T2) и testing.md (T6).

**Дальше без тебя не сдвинуть две вещи:**
1. **GitHub.** Пришли ник. Репозиторий преподаватель должен видеть по ссылке, поэтому нужен публичный. Могу создать его в твоём аккаунте и залить туда коммиты, если GitHub подключён здесь. Делать?
2. **InfinityFree.** Зарегистрируйся и пришли адрес поддомена. Под него я соберу финальную версию и архив для загрузки в htdocs.

### My evaluation

- **Used:** 16 automated checks, Lighthouse runs, T2 and T6 documents (commit 4a624ba).
- **Problems:** Lighthouse found favicon 404 and relative hreflang; test AT-14 false positive.
- **What I changed:** Favicon, absolute hreflang, test fix; personal Gmail kept off the site.
- **How I verified:** Lighthouse 100×4; 16/16 checks.

## Exchange 4 — Repository / refactoring of history

*2026-12-04 17:33 UTC · Claude Opus 5.5*

**Goal:** Set up the repository under my own identity.  
**Context:** Preparing version control and hosting.  
**Request (summary):** Publish the code on my GitHub account with commits authored only by me.  
**Result received:** Commit history under my author identity and a LICENSE with my name.  
**Corrected by me:** The assistant could not create the repository or hosting account; I created both myself.

### Original prompt (verbatim)

```text
@adjansxzd github
да можешь создать репо, только делай это строго от моего имени и коммит строго от моего имени, себя не добавляй, пожалуйста я тебя прошу
можешь зарегаться даб доступ
```

### Response

**Чтобы я создал репозиторий, нужно подключить GitHub:** Connect GitHub. Сейчас доступа к GitHub у меня нет, поэтому ни создать репо, ни залить коммиты я пока не могу.

Пока что переписал историю коммитов. Все 4 коммита теперь от **Adilzhan Alzhanov <ad_alzhanov@kbtu.kz>**, без Co-Authored-By и без упоминаний Claude. В LICENSE тоже стоит твоё имя. Почту я взял корпоративную, потому что она и так есть на сайте. Чтобы GitHub привязал коммиты к твоему профилю, добавь её в Settings → Emails. Если нужна другая почта, скажи, заменю.

Что важно учесть:
- **Репозиторий я смогу создать только приватным.** Перед сдачей открой его сам: Settings → Danger Zone → Change visibility → Public. Иначе преподаватель не увидит его по ссылке.
- **Использование ИИ скрывать не надо.** Задание прямо требует его задокументировать (T7 и 03_AI_Evidence.pdf), так что в отчёте ИИ всё равно будет описан. В коммитах его нет, как ты и просил.
- **На InfinityFree регистрироваться за тебя я не буду.** Это твой аккаунт и твой пароль, а в задании прямо сказано, что его создаёт студент. Регистрация занимает минут 5: зарегистрируйся, создай поддомен и пришли мне адрес.

### My evaluation

- **Used:** Commit history rewritten to my own author identity; LICENSE with my name.
- **Problems:** AI could not create the repository or sign up for hosting.
- **What I changed:** I created the GitHub repo and InfinityFree account myself.
- **How I verified:** git log shows only my name; GitHub shows author adjansxzd.

## Exchange 5 — Deployment, debugging and review

*2026-12-04 17:48 UTC · Claude Opus 5.5*

**Goal:** Deploy the site and verify it on the public host.  
**Context:** My InfinityFree subdomain was ready.  
**Request (summary):** Deploy to my subdomain and verify the live site.  
**Result received:** Release build, upload instructions, deployed checks and an agentic code review.  
**Corrected by me:** Missing HSTS header added; two review suggestions corrected or rejected.

### Original prompt (verbatim)

```text
24b031632.freedev.app

(later) Free subdomains no longer support custom SSL certificates and are automatically protected by a system-wide certificate.
проверяй
```

### Response

Сборка под **https://24b031632.freedev.app** готова, все 16 тестов проходят. Тебе осталось залить её на хостинг: site-upload.zip.

**Как залить:**
1. В панели InfinityFree открой **Online File Manager** и зайди в папку `htdocs`.
2. Удали оттуда стандартный файл `index2.html`.
3. Загрузи `site-upload.zip` в `htdocs`, нажми на архив правой кнопкой и выбери **Extract**. Если такого пункта нет, распакуй архив у себя и перетащи всё его содержимое в `htdocs`, включая скрытый файл `.htaccess`.
4. В итоге в `htdocs` должны лежать `index.html`, `404.html`, `.htaccess` и папки `kk`, `ru`, `en`, `assets`. Папки `dist` внутри быть не должно.

Новый домен может открываться не сразу, иногда DNS обновляется до нескольких часов. Как зальёшь, напиши. Из своей среды я до сайта не достучусь, поэтому проверю его через браузер в приложении Claude на твоём компьютере: все языки, ссылки, 404, HTTPS и мобильную вёрстку. Заодно сделаю скриншоты для отчёта.

---

*(after "проверяй")*

**Сайт работает: https://24b031632.freedev.app.** Проверил его на хостинге, всё в порядке:
- Все 12 страниц открываются, у каждой правильный язык и заголовок, казахские буквы отображаются корректно.
- Битых ссылок и файлов нет.
- HTTP перенаправляет на HTTPS, защитные заголовки работают.
- Для несуществующих адресов показывается 404 на трёх языках.
- Переключение языка и его запоминание работают.
- Мобильное меню на ширине 375px открывается, горизонтальной прокрутки нет.

Результаты занёс в testing.md, скриншоты в папке docs.

Нашёл одну мелочь: не было заголовка HSTS. Добавил его, архив site-upload.zip обновлён. Перезалей хотя бы файл `.htaccess`, когда будет удобно.

**Что дальше от тебя:**
1. **Подключи GitHub.** Без этого я не могу создать репозиторий.
2. **Покажи сайт кому-нибудь** с телефона: однокурснику, другу, кому угодно. Это обязательный пункт T6. Дай три задания: найти школу, переключиться на казахский, найти контакты. Потом напиши мне, что получилось и где человек запнулся.

Пока ждёшь, я займусь агентным ревью кода (T7) и черновиком отчёта.

---

*(follow-up, 17:52)*

Агентное ревью кода (T7) готово: agentic-review.md. В нём 6 находок: 4 принятых, 1 исправленный совет и 1 отклонённый, всё с причинами. Исправления уже в коде, все 16 тестов проходят. Журнал работы с ИИ на 6 обменов тоже заполнен.

site-upload.zip снова обновлён, так что перезалей его целиком. Это можно сделать один раз в конце.

Совет на твоё усмотрение: прогони тот же промпт из файла в новом чате или в Bolt. Так у тебя будет независимое второе мнение, преподаватели такое ценят.

### My evaluation

- **Used:** Release build for my subdomain, upload steps, deployed-site checks, HSTS fix, agentic code review (commits 21ee887, 310f2a0).
- **Problems:** Missing HSTS header; review suggestions R-04 and R-05 did not fit requirements.
- **What I changed:** HSTS added; R-04 corrected, R-05 rejected.
- **How I verified:** Checked the public URL in the browser: 12 pages, links, 404, HTTPS, mobile.

## Exchange 6 — Planning / review of completeness

*2026-12-04 17:56 UTC · Claude Opus 5.5*

**Goal:** Check completeness against the assignment.  
**Context:** Before final documentation.  
**Request (summary):** Confirm that every task in the assignment PDF is covered.  
**Result received:** A status list of all tasks and deliverables.  
**Corrected by me:** Repository access for the assistant was missing; I granted it.

### Original prompt (verbatim)

```text
А ты видел другие задание в этом файле? там очень много всего
```

### Response

**Репо не вижу: у приложения Claude на GitHub нет к нему доступа.** Похоже, оно установлено только на выбранные репозитории. Чтобы дать доступ, открой настройки приложения Claude, выбери свой аккаунт, затем Repository access и добавь `personal-website`. Потом напиши мне, и я залью коммиты.

Да, файл я прочитал целиком, все 55 страниц. Страницы без текста оказались скриншотами панели InfinityFree, новых заданий в них нет. Вот полный список со статусами:

**Готово**
- T2: контент, приватность, этика
- T4: сайт, README, AGENTS.md, коммиты от твоего имени
- T5: три языка (казахский текст всё равно перечитай сам)
- T6: автотесты (16), Lighthouse, проверка на хостинге, 6 исправленных дефектов
- T7: агентное ревью (3+ принятых, 1 исправленный, 1 отклонённый совет) и журнал 6 обменов с ИИ
- T8: сайт работает по HTTPS

**В работе у меня**
- T1 и T3: черновики готовы, доведу до финала
- T8: тег релиза v1.0, номер финального коммита, скриншоты
- **01_Report.pdf:** соберу из всех документов
- **03_AI_Evidence.pdf:** точные промпты и ответы из этого чата, плюс оценка
- **04_Demo.txt:** URL, коммит, ограничения
- **Рефлексия на 400–600 слов:** сделаю черновик, но перепиши его своими словами, потому что на демо её придётся защищать

**Нужно от тебя**
1. Дать доступ к репо (см. выше).
2. Тест сайта с другим человеком (T6).
3. Контрольные точки #1–#5 с преподавателем. Если они уже были, напиши даты и замечания, я внесу их в лог итераций (T1).
4. Перезалить site-upload.zip в конце.
5. Отправить письмо на kibo.kz.contact.01@gmail.com с темой «Software Engineering - TSIS #01 - Alzhanov Adilzhan» до 6 декабря, 23:59.
6. Подготовиться к демо: тебя будут спрашивать про код, архитектуру и решения ИИ.

### My evaluation

- **Used:** Full status list of all tasks against the PDF.
- **Problems:** Repository access missing for the Claude GitHub app.
- **What I changed:** Granted access; repo pushed.
- **How I verified:** Compared the list with the PDF myself.

## Exchange 7 — Design change

*2026-12-06 11:43 UTC · Claude Opus 5.5*

**Goal:** Redesign the site and add my projects.  
**Context:** After reviewing a classmate's portfolio for layout ideas.  
**Request (summary):** Change to a single scrolling page with a fixed section bar, take over all documentation, add my two ML projects (football match prediction, F1 winner prediction), add a light/dark theme and give feedback as a visitor.  
**Result received:** Single-page layout, theme switch, projects section, visitor feedback.  
**Corrected by me:** I replaced the animation with my own idea to keep the site original and removed duplicated text.

### Original prompt (verbatim)

```text
[link to a classmate's portfolio site]
Вот мой друг видишь
хочу как у него типо сверху панель и вниз двигаешься 
так теперь по части моего сайта 
короче все файлы по части тасков на тебе, а сайт будем ты + я
так некотрые вправки по поводу содержания:
по поводу проектов
На стадии создания проект такой: предикшн выигрыша футбольного матча
и проект по ф1 предиктор, типо по пршлым годам всех гонок в одном треке будет определять след победителя
далее чуть посмотри на сайт в целе зрителя как он тебе
давай включайся, кстати плюс нужен темный/ светлая тема
```

### Response

Новая версия готова: светлая тема, тёмная тема, телефон.

**Что поменял:**
- **Одна страница вместо четырёх.** Сверху закреплена панель с разделами: Обо мне, Образование, Учёба, Вне учёбы, Проекты, Планы, Контакты. Текущий раздел подсвечивается, пока скроллишь.
- **Переключатель светлой и тёмной темы.** Выбор запоминается. Если ты его не менял, сайт подстраивается под тему системы.
- **Проекты.** Добавил предсказание исхода футбольного матча и победителя гонки Ф1, оба с пометкой «В разработке».
- **Место под фото** уже готово, жду его. Пришли квадратное или вертикальное, где ты один.
- Все 18 автотестов проходят. Сайт работает без JavaScript, с клавиатуры и на 375px.

Сайт друга я использовал только как идею: закреплённую панель и прокрутку по разделам. Цвета и вёрстку не копировал, у тебя свой дизайн.

**Моё мнение как зрителя:**
- Плюс: сайт быстрый, чистый, ясно, кто ты и куда идёшь.
- Минус: проекты пока без ссылок и результатов. Как появится хоть что-то, например репо на GitHub или точность модели, это сильно усилит сайт.
- Стоит добавить в контакты твой GitHub (adjansxzd). Добавить?
- Блок «Сейчас» немного повторяет вступление. Могу сократить, если хочешь.

Пока не заливай на хостинг: сначала фото и решение по анимации, потом соберу финальный архив и обновлю отчёт.

*(In the same exchange the assistant asked, on a choice card, whether to keep the neural-network animation or replace it with my own; I chose to replace it.)*

## Exchange 8 — Name and project animations

*2026-12-06 17:42 UTC · Claude Opus 5.5*

**Goal:** Fix the name and add project animations.  
**Context:** Reviewing the redesigned site.  
**Request (summary):** Localise my name in Kazakh and Russian, check the theme when switching to Kazakh, add one animation per project (F1 and football) inside the project cards, and propose options for the home screen.  
**Result received:** Localised name, two project-card animations, four home-screen previews; I chose a soft gradient.  
**Corrected by me:** The theme report was caused by the browser cache, not by the code.

### Original prompt (verbatim)

```text
Короче пару моментогв по поводу проекта
Когда переклбючаешься на казахский то остается прошлая тема
далее когда меняешь язык не меняется мое Имя фамилия
Альжанов Адильжан на каз и рус
далее давай сделаем так, сгенерируем 2 анимации на моих 2 проекта
не на главном экране, а вот про проекты, вот оставь вот эту с ф1 и такую же но с футбольчиком надо простенькую
потом пару вариантов предложишь что можно на главный экран, всё примерно
```

### Response

Готово, обе правки уже в репо (коммит 6c7a91b).

1. **Имя** теперь на русском и казахском: «Адильжан Альжанов», на английском осталось Adilzhan Alzhanov.
2. **Анимации** переехали в карточки проектов. F1 (трасса с машинами) стоит в карточке F1, а в карточке футбольного проекта теперь простая анимация: поле, игроки и пас, который заканчивается голом. Главный экран пока без анимации. Анимации идут только когда карточка видна на экране, следуют теме и останавливаются, если в системе включено «уменьшить движение».

Про тему на казахском: тема специально запоминается при смене языка. Если у тебя после переключения показывалась старая тема или старый дизайн, скорее всего это кэш браузера. После новой заливки сделай Ctrl+Shift+R.

*(The assistant then offered four options for the home screen on a choice card: keep it clean, a typing role line, a soft gradient, or a telemetry-style board. I asked to see them, looked at screenshots of each on my site, and chose the soft gradient with the note «давай так, но чтобы не сильно глаза резало» (make it gentle on the eyes). It was made low-contrast, drifting slowly and following the mouse a little on desktop.)*

### My evaluation

- **Used:** Name localised in ru/kk; F1 animation in the F1 card; new football animation (commit 6c7a91b).
- **Problems:** The name did not change with the language; the theme report is most likely the browser cache (the theme is kept across languages on purpose).
- **What I changed:** Asked for the changes and checked the result.
- **How I verified:** 19/19 automated checks; screenshots of the project cards in light and dark theme.

## Additional exchange — agentic code review

The review prompt and all six findings with my decisions are in `docs/agentic-review.md` (included in 01_Report).
