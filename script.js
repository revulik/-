window.PORTFOLIO_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: ""
};

const W=[
['Проверка файлов и программ','safety','Проверка временных файлов, корзины, старых установщиков и дубликатов без удаления.','<p>Удаление в рамках проверки не выполняется. Возможные кандидаты: временные файлы приложений после завершения работы; содержимое корзины после проверки; старые установщики уже установленных программ; подтверждённые дубликаты личных файлов. Системные папки, неизвестные файлы и документы других пользователей удалять нельзя без разрешения.</p>'],
['Организация рабочего места','safety','Оценка посадки, освещения, положения монитора и кабелей.','<ul><li>Монитор прямо перед пользователем, примерно на расстоянии вытянутой руки.</li><li>Верхняя часть экрана на уровне глаз или немного ниже.</li><li>Спина имеет опору, плечи расслаблены, стопы стоят на полу.</li><li>Предплечья примерно горизонтальны, кисти не перегибаются.</li><li>Освещение равномерное, без бликов; провода не мешают проходу.</li></ul>'],
['Электробезопасность периферии','safety','Правила подключения и использования периферийных устройств.','<table><tr><th>Правило</th><th>Назначение</th></tr><tr><td>Осматривать кабели и вилки</td><td>Предупредить токовый удар и короткое замыкание</td></tr><tr><td>Не работать мокрыми руками</td><td>Снизить риск поражения током</td></tr><tr><td>Не перегружать розетки</td><td>Предотвратить перегрев и пожар</td></tr><tr><td>Не тянуть за провод</td><td>Не повредить кабель и контакты</td></tr><tr><td>Отключать питание перед обслуживанием</td><td>Исключить случайный запуск</td></tr><tr><td>Не закрывать вентиляцию</td><td>Обеспечить охлаждение</td></tr></table>'],
['Клавиатура и мышь: нарушения','safety','Ошибки эксплуатации и способы их устранения.','<table><tr><th>Нарушение</th><th>Решение</th></tr><tr><td>Сильное нажатие на клавиши</td><td>Нажимать без чрезмерного усилия</td></tr><tr><td>Еда и напитки рядом</td><td>Убрать жидкости, чистить отключённое устройство</td></tr><tr><td>Резкие удары мышью</td><td>Перемещать плавно, использовать коврик</td></tr><tr><td>Согнутые кисти</td><td>Держать запястья прямо и делать перерывы</td></tr></table>'],
['Работа за монитором','safety','Рекомендации при длительной работе за компьютером.','<p>Монитор располагают примерно на расстоянии вытянутой руки, немного ниже уровня глаз. Следует исключить блики, настроить комфортную яркость, обеспечить равномерный свет. Спина должна иметь опору, стопы — опираться на пол, локти — находиться около прямого угла. Нужно регулярно менять положение, переводить взгляд вдаль и делать короткие перерывы.</p>'],
['Безопасная замена картриджа','safety','Порядок обслуживания принтера.','<ol><li>Отменить печать и выключить принтер штатной кнопкой.</li><li>При необходимости отключить питание и дождаться остывания.</li><li>Открыть крышку и извлечь картридж за предусмотренные части.</li><li>Не касаться фотобарабана и контактов, не вдыхать тонер.</li><li>Установить совместимый картридж по направляющим.</li><li>Закрыть крышку, включить принтер и напечатать тестовую страницу.</li></ol>'],
['Сканер и МФУ: сравнение','safety','Требования безопасности при работе со сканером и МФУ.','<table><tr><th>Критерий</th><th>Сканер</th><th>МФУ</th></tr><tr><td>Питание</td><td>Проверять кабель и адаптер</td><td>Учитывать нагрузку при печати</td></tr><tr><td>Механика</td><td>Не касаться движущейся каретки</td><td>Не касаться роликов подачи</td></tr><tr><td>Нагрев</td><td>Не закрывать вентиляцию</td><td>Дать остыть узлу закрепления</td></tr><tr><td>Уход</td><td>Чистить стекло при выключенном устройстве</td><td>Соблюдать правила принтера и сканера</td></tr></table>'],
['Безопасная работа с наушниками','safety','Памятка по использованию гарнитуры.','<ul><li>Устанавливать умеренную громкость и делать перерывы.</li><li>Перед подключением снижать звук.</li><li>Не использовать повреждённые кабели и разъёмы.</li><li>Содержать амбушюры в чистоте.</li><li>Снимать наушники там, где важно слышать сигналы окружающей среды.</li></ul>'],
['Внешние накопители информации','safety','Правила использования флеш-накопителей и внешних дисков.','<table><tr><th>Правило</th><th>Зачем</th></tr><tr><td>Проверять антивирусом</td><td>Снизить риск заражения</td></tr><tr><td>Не подключать неизвестные носители</td><td>Избежать вредоносного ПО</td></tr><tr><td>Безопасно извлекать</td><td>Дождаться окончания записи</td></tr><tr><td>Делать резервные копии</td><td>Защититься от потери данных</td></tr><tr><td>Шифровать важные файлы</td><td>Ограничить доступ при потере</td></tr></table>'],
['Повреждение сетевого кабеля','diagnostics','Алгоритм действий при повреждении кабеля или разъёма.','<ol><li>Не трогать оголённые проводники.</li><li>Сообщить преподавателю или администратору.</li><li>Прекратить использование повреждённого соединения.</li><li>Не пытаться ремонтировать кабель под напряжением.</li><li>Замену поручить ответственному специалисту.</li><li>Проверить соединение после замены.</li></ol>'],
['Аварийная ситуация с периферией','diagnostics','Действия при дыме, запахе гари, искрении или перегреве.','<ol><li>Прекратить работу и предупредить окружающих.</li><li>Не прикасаться к повреждённому устройству и проводам.</li><li>Отключить питание только если это безопасно.</li><li>Сообщить ответственному, при пожаре эвакуироваться и вызвать экстренные службы.</li><li>Не тушить электрооборудование водой.</li><li>Не включать устройство до проверки специалистом.</li></ol>'],
['Общая памятка по периферии','safety','Правила безопасной работы с основными периферийными устройствами.','<ul><li>Осматривать корпус, кабели и разъёмы.</li><li>Использовать исправные розетки и подходящее питание.</li><li>Не перегружать удлинители и не ставить жидкости рядом.</li><li>Не закрывать вентиляционные отверстия.</li><li>Не разбирать включённые устройства.</li><li>Отключать питание перед чисткой.</li><li>Сообщать о неисправностях ответственному.</li></ul>'],
['Внутренние и внешние устройства ПК','hardware','Назначение основных компонентов компьютера.','<table><tr><th>Устройство</th><th>Тип</th><th>Назначение</th></tr><tr><td>Материнская плата</td><td>Внутреннее</td><td>Соединяет компоненты</td></tr><tr><td>Процессор</td><td>Внутреннее</td><td>Выполняет команды</td></tr><tr><td>ОЗУ</td><td>Внутреннее</td><td>Временно хранит данные программ</td></tr><tr><td>SSD/HDD</td><td>Внутреннее</td><td>Долговременное хранение</td></tr><tr><td>Видеокарта</td><td>Внутреннее</td><td>Обрабатывает графику</td></tr><tr><td>Блок питания</td><td>Внутреннее</td><td>Подаёт питание компонентам</td></tr><tr><td>Монитор</td><td>Внешнее</td><td>Выводит изображение</td></tr><tr><td>Клавиатура и мышь</td><td>Внешнее</td><td>Вводят команды</td></tr><tr><td>Принтер/сканер</td><td>Внешнее</td><td>Печатает/оцифровывает</td></tr></table>'],
['Системная плата: компоненты','hardware','Назначение основных компонентов и интерфейсов.','<ul><li>Сокет CPU — установка процессора.</li><li>DIMM — слоты оперативной памяти.</li><li>PCI Express — видеокарты и платы расширения.</li><li>SATA — подключение дисков.</li><li>M.2 — установка компактного SSD.</li><li>Чипсет — взаимодействие компонентов.</li><li>ATX 24-pin и CPU power — питание платы и процессора.</li><li>BIOS/UEFI — начальная настройка и запуск.</li><li>USB, Ethernet, аудио и видеовыходы — внешние подключения.</li></ul>'],
['Сравнение центральных процессоров','hardware','Параметры для сравнения современных CPU.','<table><tr><th>Параметр</th><th>Что показывает</th></tr><tr><td>Ядра и потоки</td><td>Параллельная обработка задач</td></tr><tr><td>Частота</td><td>Рабочая частота, но не единственный показатель скорости</td></tr><tr><td>Кэш</td><td>Быстрое хранение часто используемых данных</td></tr><tr><td>Архитектура</td><td>Особенности реализации процессора</td></tr><tr><td>Энергопотребление</td><td>Требования к питанию и охлаждению</td></tr><tr><td>Сокет</td><td>Совместимость с материнской платой</td></tr><tr><td>Графика</td><td>Возможность вывода изображения без отдельной видеокарты</td></tr></table>'],
['Характеристики оперативной памяти','hardware','Основные параметры модулей RAM.','<table><tr><th>Параметр</th><th>Описание</th></tr><tr><td>Поколение</td><td>DDR3, DDR4, DDR5 — разные стандарты</td></tr><tr><td>Объём</td><td>Измеряется в ГБ</td></tr><tr><td>Скорость</td><td>Влияет на пропускную способность</td></tr><tr><td>Тайминги</td><td>Задержки при операциях</td></tr><tr><td>Форм-фактор</td><td>DIMM для ПК, SO-DIMM для ноутбуков</td></tr><tr><td>Канальность</td><td>Одноканальный или многоканальный режим</td></tr></table>'],
['Диагностика накопителя','diagnostics','Проверка состояния SSD или HDD.','<ol><li>Сделать резервную копию важных данных.</li><li>Проверить кабели SATA и питание либо установку M.2.</li><li>Проверить, определяется ли накопитель в BIOS/UEFI и системе.</li><li>Оценить свободное место и ошибки файловой системы.</li><li>Проверить SMART-показатели диагностической программой.</li><li>При щелчках HDD или критических ошибках прекратить нагрузку и обратиться к специалисту.</li></ol>'],
['Диагностика клавиатуры и мыши','diagnostics','Проверка подключения, настроек и драйверов.','<ol><li>Проверить кабель, USB-порт, батарейки или заряд.</li><li>Переподключить устройство в другой порт.</li><li>Проверить на другом компьютере.</li><li>Проверить состояние драйвера в диспетчере устройств.</li><li>Проверить раскладку и настройки указателя.</li><li>При необходимости очистить отключённое устройство или заменить его.</li></ol>'],
['Настройка принтера или монитора','diagnostics','Алгоритм подключения и настройки периферии.','<ol><li>Проверить совместимость и подключение.</li><li>Включить устройство.</li><li>Установить официальный драйвер, если требуется.</li><li>Для принтера выбрать устройство, формат бумаги и выполнить тест.</li><li>Для монитора выбрать рекомендуемое разрешение и частоту.</li><li>Проверить результат и сообщения об ошибках.</li></ol>'],
['Профилактика персонального компьютера','hardware','Операции для поддержания исправности ПК.','<ul><li>Очистка корпуса и вентиляции при отключённом питании.</li><li>Проверка кабелей и креплений.</li><li>Контроль температуры и шума вентиляторов.</li><li>Проверка свободного места на диске.</li><li>Обновление системы и программ.</li><li>Антивирусная проверка и резервное копирование.</li><li>Проверка периферийных устройств.</li></ul>'],
['Первичная диагностика периферии','diagnostics','Общий порядок выявления неисправности.','<ol><li>Уточнить симптомы.</li><li>Осмотреть корпус, кабель и разъёмы.</li><li>Проверить питание и подключение.</li><li>Перезапустить устройство, если безопасно.</li><li>Проверить другой порт, кабель или компьютер.</li><li>Проверить драйверы и настройки.</li><li>При запахе гари, искрении или повреждении прекратить использование.</li></ol>'],
['Неисправности монитора','diagnostics','Признаки и вероятные причины неисправностей.','<table><tr><th>Признак</th><th>Причина/проверка</th></tr><tr><td>Нет изображения</td><td>Питание, кабель, выбранный вход</td></tr><tr><td>Мерцание</td><td>Частота обновления, кабель, драйвер</td></tr><tr><td>Полосы</td><td>Кабель, видеокарта или матрица</td></tr><tr><td>Искажённые цвета</td><td>Настройки изображения или соединение</td></tr><tr><td>Тёмный экран</td><td>Яркость, энергосбережение, подсветка</td></tr></table>'],
['Неисправности аудиоустройств','diagnostics','Типовые проблемы микрофона, колонок и гарнитуры.','<ul><li>Нет звука — проверить громкость и устройство вывода.</li><li>Микрофон не записывает — проверить устройство ввода и разрешения.</li><li>Треск — проверить кабель, разъём и уровень усиления.</li><li>Звук в одном канале — проверить баланс и штекер.</li><li>Bluetooth прерывается — проверить заряд, расстояние и помехи.</li></ul>'],
['Неисправности веб-камеры','diagnostics','Проверка камеры и способы устранения проблем.','<ul><li>Не определяется — проверить USB-порт и драйвер.</li><li>Камера занята — закрыть другие приложения.</li><li>Чёрное изображение — проверить шторку и выбранное устройство.</li><li>Плохое качество — очистить объектив и улучшить освещение.</li><li>Нет доступа — проверить разрешения конфиденциальности.</li></ul>'],
['Комплексная диагностика и ремонт периферии','diagnostics','Последовательность выявления неисправности, ремонта и проверки.','<ol><li>Записать симптомы.</li><li>Провести внешний осмотр.</li><li>Определить вероятную причину.</li><li>Отключить питание перед обслуживанием.</li><li>Заменить неисправную деталь только при наличии навыков и разрешения.</li><li>Собрать устройство и проверить соединения.</li><li>Протестировать основные режимы.</li><li>Записать результат. Сложный ремонт поручить специалисту.</li></ol>']
];

const Q=[
['Почему резкое извлечение USB во время записи повреждает файловую систему?','Запись может ещё находиться в кэше и не быть сохранена полностью. Прерывание процесса приводит к неполным данным и повреждению структуры файлов.'],
['Чем опасны неизвестные USB-накопители?','На них могут находиться вирусы, трояны или устройства, имитирующие клавиатуру и выполняющие вредоносные команды.'],
['Чем отличаются SSD/Flash и HDD при транспортировке?','У SSD нет движущихся механических частей, поэтому он обычно лучше переносит удары. HDD имеет пластины и головки и чувствительнее к вибрации. Оба требуют бережного обращения.'],
['Какие меры защиты важны для портативных накопителей?','Антивирусная проверка, шифрование важных данных, резервные копии, безопасное извлечение и отказ от неизвестных носителей.'],
['Как громкий звук влияет на слух и нервную систему?','Длительный громкий звук может повреждать внутреннее ухо, вызывать шум в ушах и снижение слуха, а также усталость и головную боль.'],
['Зачем снижать громкость перед подключением аудиоустройства?','Чтобы избежать резкого громкого сигнала, неприятного акустического воздействия и риска для слуха.'],
['Какие риски есть у гарнитуры при зарядке устройства от сети?','Повреждённые зарядное устройство, кабель или розетка могут привести к утечке тока, перегреву и поражению током. Используют только исправные адаптеры.'],
['Почему полноразмерные наушники могут быть предпочтительнее внутриканальных?','Они не вставляются глубоко в слуховой канал и могут быть комфортнее. Однако безопасность зависит прежде всего от громкости и времени прослушивания.'],
['Какие симптомы мышечно-суставной усталости бывают?','Боль и скованность в шее, спине, плечах и кистях, онемение, покалывание, усталость глаз и головная боль.'],
['Как расположить предплечья и кисти?','Предплечья примерно параллельны полу, плечи расслаблены, локти около прямого угла, кисти находятся на одной линии с предплечьями.'],
['Почему клавиатура и мышь тоже требуют правил безопасности?','Повреждённые кабели и разъёмы создают электрические риски, загрязнение — гигиенические, а неправильная поза — эргономические.'],
['Как нагрев лазерного принтера влияет на его подключение?','Нужны исправное питание, свободная вентиляция и размещение вдали от горючих материалов. Нельзя перегружать удлинитель.'],
['Почему замена расходников струйного и лазерного принтера различается?','При работе со струйным принтером важно не испачкаться чернилами и не повредить головку; в лазерном — не вдыхать тонер, не касаться фотобарабана и дождаться остывания нагревателя.'],
['Чем опасно извлекать бумагу металлическим предметом при включённом принтере?','Можно повредить контакты и механизмы, вызвать короткое замыкание, поражение током или ожог.'],
['Почему лазерный принтер опаснее по нагреву и пожарному риску?','В нём есть горячий узел закрепления тонера и мощные электрические узлы. Перегрев и закрытая вентиляция увеличивают риск.'],
['Как сетевое оборудование связывает устройства?','Коммутаторы соединяют устройства локальной сети, маршрутизаторы направляют трафик между сетями, точки доступа дают беспроводное подключение.'],
['Почему сетевому оборудованию важно охлаждение?','Оно часто работает непрерывно и выделяет тепло. Нужны вентиляция, чистота и исправные блоки питания.'],
['Чем опасно статическое электричество при подключении сетевых компонентов?','Электростатический разряд способен повредить чувствительные электронные компоненты и вызвать сбой.'],
['Почему нельзя паниковать при признаках возгорания?','Паника и промедление мешают предупредить людей и эвакуироваться. Нужно действовать по плану и сообщить ответственному.'],
['Какие признаки могут предшествовать отказу блока питания?','Запах гари, треск, гудение, искрение, необычный нагрев, потемнение корпуса и перебои питания.'],
['Зачем знать расположение автомата и средств пожаротушения?','Это помогает быстро сообщить ответственным, безопасно отключить питание при возможности и знать путь эвакуации.'],
['Как связаны электробезопасность, эргономика и гигиена?','Электробезопасность предотвращает травмы и пожары, эргономика уменьшает нагрузку на тело, гигиена снижает утомление и загрязнение.'],
['Почему комплексная защита лучше правил для одного устройства?','Рабочая зона состоит из связанных устройств, кабелей, программ и данных. Нарушение одного правила может повлиять на всю систему.'],
['Как предотвратить короткие замыкания в зоне оргтехники?','Проверять кабели и розетки, не перегружать удлинители, не допускать жидкости, использовать заземление и отключать питание перед обслуживанием.'],
['Каковы причины неисправности электрооборудования?','Износ, перегрев, пыль, влага, скачки напряжения, механические повреждения и неправильное подключение. Возможны поломка, потеря данных, пожар и поражение током.'],
['Какие факторы среды влияют на самочувствие за ПК?','Освещение, блики, расстояние до экрана, высота стола и кресла, положение тела, температура, вентиляция и шум.'],
['Что проверить перед включением электронного устройства?','Осмотреть корпус, вилку и кабель, проверить сухость рук и поверхности, соответствие питания и исправность розетки.'],
['Какие признаки говорят о зрительном утомлении?','Сухость, жжение, покраснение глаз, затуманивание, трудность фокусировки, головная боль и чувствительность к свету.'],
['Почему блики на экране утомляют зрение?','Они снижают контраст изображения и заставляют глаза постоянно приспосабливаться. Свет лучше располагать сбоку.'],
['Как правильное освещение влияет на работоспособность?','Равномерный свет без резких контрастов и бликов снижает напряжение глаз и помогает сохранять внимание.'],
['Почему МФУ создаёт большую нагрузку, чем сканер?','В одном корпусе работают модули печати, сканирования и копирования, поэтому больше электрических и механических узлов.'],
['Почему нагреватели и механизмы подачи бумаги требуют внимания?','Нагреватели могут вызвать ожог, механизмы — защемить пальцы, а перегрев и пыль повышают риск неисправности.'],
['Что может произойти при повреждении силового кабеля?','Поражение током, короткое замыкание, искрение, перегрев и пожар. Повреждённый кабель использовать нельзя.'],
['Как внешние блоки питания и кабели повышают риск?','Они увеличивают число соединений и нагрузку на розетки, создают путаницу и риск споткнуться.'],
['Почему нельзя отключать некоторые кабели при включённом оборудовании?','Не все интерфейсы поддерживают горячее подключение. Возможны искра, повреждение контактов или сбой; нужно следовать инструкции.'],
['Зачем нужно заземление системного блока и розеток?','Защитное заземление помогает отвести опасный ток при повреждении изоляции и снижает риск поражения человека.'],
['Как неправильная высота стола влияет на мышцы?','Она заставляет поднимать плечи, сгибать запястья или наклонять спину, из-за чего быстрее возникают усталость и боль.'],
['Почему периферия должна быть в зоне досягаемости?','Это уменьшает наклоны и вытягивание рук, снижая нагрузку на спину и плечи.'],
['Как шум и освещение дополняют эргономическую нагрузку?','Шум мешает концентрации, а плохой свет и блики увеличивают зрительное напряжение. Комфортная среда уменьшает утомление.']
];

const NOTES = [
 {id:'demo-1',title:'Организация рабочего места',category:'Практика',body:'Проверка посадки, положения монитора, освещения и расположения кабелей.',created_at:'2026-12-01T09:00:00Z'},
 {id:'demo-2',title:'Компьютерные компоненты',category:'Оборудование',body:'Краткая памятка о назначении основных внутренних и внешних устройств ПК.',created_at:'2026-12-02T09:00:00Z'},
 {id:'demo-3',title:'Диагностика периферии',category:'Диагностика',body:'Последовательность безопасной проверки подключения, питания и драйверов.',created_at:'2026-12-03T09:00:00Z'},
 {id:'demo-4',title:'Основы HTML',category:'Веб-разработка',body:'Структура документа, семантические элементы и организация содержимого страницы.',created_at:'2026-12-04T09:00:00Z'},
 {id:'demo-5',title:'Основы CSS',category:'Веб-разработка',body:'Работа с цветами, типографикой, отступами, сетками и адаптивной вёрсткой.',created_at:'2026-12-05T09:00:00Z'}
];

(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const categoryNames = { safety: 'Безопасность и охрана труда', hardware: 'Компьютерное оборудование', diagnostics: 'Диагностика и решение проблем' };
  let activeCategory = 'all';
  let supabaseClient = null;
  let adminUser = null;
  let currentNotes = [];

  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  menuToggle.addEventListener('click', () => {
    const opened = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
  }));
  const themeToggle = $('#themeToggle');
  const savedTheme = localStorage.getItem('eva-portfolio-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  const updateThemeIcon = () => $('.theme-icon').textContent = document.body.classList.contains('dark') ? '☀' : '☾';
  updateThemeIcon();
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('eva-portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeIcon();
  });

  const workGrid = $('#workGrid');
  const workSearch = $('#workSearch');
  const workCount = $('#workCount');
  function renderWorks() {
    const query = workSearch.value.trim().toLocaleLowerCase('ru');
    const filtered = W.filter(item => (activeCategory === 'all' || item[1] === activeCategory) && (item[0] + ' ' + item[2]).toLocaleLowerCase('ru').includes(query));
    workCount.textContent = `${filtered.length} ${wordForm(filtered.length, ['работа', 'работы', 'работ'])}`;
    workGrid.innerHTML = filtered.length ? filtered.map((item) => `
      <article class="work-card" tabindex="0" role="button" data-work-index="${W.indexOf(item)}" aria-label="Открыть работу: ${escapeHtml(item[0])}">
        <small>${escapeHtml(categoryNames[item[1]] || 'Учебная работа')}</small><h3>${escapeHtml(item[0])}</h3><p>${escapeHtml(item[2])}</p><strong><span>Открыть разбор</span><span>↗</span></strong>
      </article>`).join('') : '<p class="empty-state">По вашему запросу ничего не найдено. Попробуйте изменить поиск или фильтр.</p>';
  }
  $('#workFilters').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]'); if (!button) return;
    activeCategory = button.dataset.filter;
    $$('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
    renderWorks();
  });
  workSearch.addEventListener('input', renderWorks);
  const workDialog = $('#workDialog');
  function openWork(index) {
    const item = W[index]; if (!item) return;
    $('#dialogCategory').textContent = categoryNames[item[1]] || 'Учебная работа';
    $('#dialogTitle').textContent = item[0];
    const intro = item[1] === 'safety' ? 'Безопасная работа с компьютером начинается с внимательного отношения к рабочему месту, технике и собственному самочувствию.' : item[1] === 'hardware' ? 'Понимание устройства компьютера помогает правильно пользоваться оборудованием, обслуживать его и находить причины неисправностей.' : 'При диагностике важно действовать последовательно, начиная с простых и безопасных проверок.';
    const purpose = item[1] === 'safety' ? 'Разобраться, какие правила помогают предупредить травмы, повреждение оборудования и потерю информации.' : item[1] === 'hardware' ? 'Изучить устройство компьютера, назначение его компонентов и особенности их взаимодействия.' : 'Освоить понятный порядок проверки и научиться выбирать безопасный способ устранения проблемы.';
    const conclusion = item[1] === 'safety' ? 'Соблюдение простых правил, аккуратное обращение с техникой и своевременное сообщение о неисправностях помогают избежать опасных ситуаций.' : item[1] === 'hardware' ? 'Каждый компонент выполняет свою задачу, а эффективная работа компьютера зависит от их правильного взаимодействия.' : 'При диагностике важно не спешить, проверять причины поэтапно и передавать сложный ремонт специалисту.';
    $('#dialogBody').innerHTML = `<div class="work-intro"><span>КРАТКОЕ ОПИСАНИЕ</span><p>${intro}</p></div><h3>Цель работы</h3><p>${purpose}</p><h3>Результат выполнения</h3>${item[3]}<div class="work-conclusion"><span>ВЫВОД</span><p>${conclusion}</p></div>`;
    workDialog.showModal();
  }
  workGrid.addEventListener('click', event => { const card = event.target.closest('[data-work-index]'); if (card) openWork(Number(card.dataset.workIndex)); });
  workGrid.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-work-index]')) { event.preventDefault(); openWork(Number(event.target.dataset.workIndex)); } });
  $('#dialogClose').addEventListener('click', () => workDialog.close());
  renderWorks();

  const prototypes = {
    coffee: { name: 'MELLOW / COFFEE', description: 'Сценарий: знакомство с меню, выбор напитка и оформление заказа.', screens: [
      { kicker: 'MELLOW COFFEE', emoji: '☕', title: 'Кофе с настроением', body: 'Любимые напитки и десерты — рядом. Выбери свой вкус и забери заказ без ожидания.', items: ['Авторский кофе', 'Свежая выпечка'], action: 'Открыть меню' },
      { kicker: 'НАШЕ МЕНЮ', emoji: '🥤', title: 'Выбери напиток', body: 'Популярные напитки с понятным описанием и стоимостью.', items: ['Капучино · 1 200 ₸', 'Латте · 1 400 ₸', 'Матча · 1 600 ₸'], action: 'Добавить в заказ' },
      { kicker: 'ЗАКАЗ ОФОРМЛЕН', emoji: '✓', title: 'Спасибо за заказ!', body: 'Твой напиток скоро будет готов. Покажи этот экран бариста при получении.', items: ['Самовывоз', 'Оплата на кассе'], action: 'Вернуться в начало' }
    ]},
    books: { name: 'BOOKS / STORE', description: 'Сценарий: просмотр каталога, карточка книги и добавление в корзину.', screens: [
      { kicker: 'BOOKS STORE', emoji: '📚', title: 'Найди свою историю', body: 'Книги для вдохновения, учёбы и отдыха. Подборки на любой вкус.', items: ['Новинки', 'Популярное'], action: 'Смотреть каталог' },
      { kicker: 'КАРТОЧКА КНИГИ', emoji: '📖', title: 'Маленький принц', body: 'Антуан де Сент-Экзюпери · Художественная литература.', items: ['Описание', 'Отзывы читателей'], action: 'Добавить в корзину' },
      { kicker: 'КОРЗИНА', emoji: '🛍️', title: 'Книга добавлена', body: 'В корзине 1 товар. Можно продолжить покупки или перейти к оформлению.', items: ['Маленький принц · 2 900 ₸', 'Итого · 2 900 ₸'], action: 'Завершить просмотр' }
    ]},
    study: { name: 'STUDY SPACE / LEARN', description: 'Сценарий: знакомство с платформой, выбор курса и просмотр прогресса.', screens: [
      { kicker: 'STUDY SPACE', emoji: '✦', title: 'Учись в своём темпе', body: 'Понятные уроки, практические задания и личный прогресс в одном месте.', items: ['Веб-дизайн', 'Основы программирования'], action: 'Выбрать курс' },
      { kicker: 'КАТАЛОГ КУРСОВ', emoji: '💻', title: 'Основы веб-дизайна', body: 'Изучи структуру сайта, основы HTML и CSS, а затем собери свою первую страницу.', items: ['12 уроков', '4 практические работы'], action: 'Записаться на курс' },
      { kicker: 'ЛИЧНЫЙ КАБИНЕТ', emoji: '🎯', title: 'Твой прогресс', body: 'Отличное начало! Продолжай обучение и отмечай выполненные задания.', items: ['Пройдено: 4 из 12', 'Следующий урок: CSS'], action: 'На главную' }
    ]}
  };
  let activePrototype = 'coffee'; let prototypeIndex = 0;
  function renderPrototype() {
    const project = prototypes[activePrototype]; const screen = project.screens[prototypeIndex];
    $('#prototypeName').textContent = project.name;
    $('#prototypeStep').textContent = `ЭКРАН ${prototypeIndex + 1} ИЗ 3`;
    $('#prototypeDescription').textContent = project.description;
    $('#prototypeScreen').innerHTML = `<span class="prototype-kicker">${screen.kicker}</span><div class="proto-emoji">${screen.emoji}</div><h3>${screen.title}</h3><p>${screen.body}</p><div class="prototype-items">${screen.items.map(value => `<span class="prototype-item">${value}</span>`).join('')}</div><button class="prototype-action" id="prototypeAction" type="button">${screen.action} ↗</button>`;
    $('#prototypePrev').disabled = prototypeIndex === 0;
    $('#prototypeNext').disabled = prototypeIndex === 2;
    $('#prototypeAction').addEventListener('click', () => { prototypeIndex = prototypeIndex === 2 ? 0 : prototypeIndex + 1; renderPrototype(); });
  }
  $$('.prototype-tab').forEach(button => button.addEventListener('click', () => {
    activePrototype = button.dataset.prototype; prototypeIndex = 0;
    $$('.prototype-tab').forEach(tab => tab.classList.toggle('active', tab === button)); renderPrototype();
  }));
  $('#prototypePrev').addEventListener('click', () => { if (prototypeIndex > 0) { prototypeIndex--; renderPrototype(); } });
  $('#prototypeNext').addEventListener('click', () => { if (prototypeIndex < 2) { prototypeIndex++; renderPrototype(); } });
  renderPrototype();

  function renderQuestions() {
    const term = $('#questionSearch').value.trim().toLocaleLowerCase('ru');
    const found = Q.filter(item => (item[0] + ' ' + item[1]).toLocaleLowerCase('ru').includes(term));
    $('#faqList').innerHTML = found.length ? found.map(item => `<details class="faq-item"><summary>${escapeHtml(item[0])}</summary><p>${escapeHtml(item[1])}</p></details>`).join('') : '<p class="empty-state">Совпадений не найдено.</p>';
  }
  $('#questionSearch').addEventListener('input', renderQuestions); renderQuestions();

  const config = window.PORTFOLIO_CONFIG || {};
  const supabaseReady = Boolean(config.supabaseUrl && config.supabaseAnonKey && window.supabase);
  if (supabaseReady) supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
  const contactForm = $('#contactForm');
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget; const status = $('#formStatus'); const button = $('button[type="submit"]', form);
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    if (data.name.trim().length < 2 || data.message.trim().length < 5) { status.textContent = 'Проверьте заполнение обязательных полей.'; return; }
    button.disabled = true; status.textContent = 'Отправка…';
    try {
      if (supabaseReady) {
        const { error } = await supabaseClient.from('portfolio_messages').insert([{ name: data.name.trim(), email: data.email.trim(), message: data.message.trim() }]);
        if (error) throw error;
      } else {
        const stored = JSON.parse(localStorage.getItem('eva-portfolio-messages') || '[]');
        stored.push({ ...data, created_at: new Date().toISOString() });
        localStorage.setItem('eva-portfolio-messages', JSON.stringify(stored));
      }
      form.reset(); status.textContent = supabaseReady ? 'Сообщение отправлено. Спасибо!' : 'Сообщение сохранено в этом браузере. Для отправки в базу данных подключите Supabase.';
    } catch (error) { status.textContent = 'Не удалось отправить сообщение. Попробуйте позже.'; console.error(error); }
    finally { button.disabled = false; }
  });

  function renderNotes(items) {
    currentNotes = items;
    $('#notesGrid').innerHTML = items.length ? items.map(note => `<article class="note-card"><small>${escapeHtml(note.category || 'ЗАМЕТКА')}</small><h3>${escapeHtml(note.title)}</h3><p>${escapeHtml(note.body)}</p></article>`).join('') : '<p class="empty-state">Пока нет опубликованных записей.</p>';
  }
  async function loadNotes() {
    if (!supabaseReady) { renderNotes(NOTES); return; }
    const { data, error } = await supabaseClient.from('portfolio_notes').select('id,title,category,body,created_at').order('created_at', { ascending: false });
    if (error) { console.error(error); renderNotes(NOTES); return; }
    renderNotes(data || []);
  }
  loadNotes();

  const adminDialog = $('#adminDialog');
  $('#adminLaunch').addEventListener('click', () => adminDialog.showModal());
  $('#adminClose').addEventListener('click', () => adminDialog.close());
  function showAdminState() {
    $('#adminAuth').hidden = Boolean(adminUser);
    $('#adminWorkspace').hidden = !adminUser;
  }
  function renderAdminList() {
    $('#adminList').innerHTML = currentNotes.map(note => `<div class="admin-row"><b>${escapeHtml(note.title)}</b><div><button data-edit-note="${escapeHtml(String(note.id))}">Изменить</button> <button class="delete" data-delete-note="${escapeHtml(String(note.id))}">Удалить</button></div></div>`).join('') || '<p class="empty-state">Записей пока нет.</p>';
  }
  function resetNoteForm() { $('#noteForm').reset(); $('#noteForm [name="id"]').value = ''; $('#noteForm').hidden = true; }
  $('#adminLoginForm').addEventListener('submit', async event => {
    event.preventDefault(); const status = $('#adminAuthStatus');
    if (!supabaseReady) { status.textContent = 'Сначала подключите Supabase в файле js/config.js и выполните настройку из README.'; return; }
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email: values.email, password: values.password });
    if (error) { status.textContent = 'Не удалось войти. Проверьте данные аккаунта.'; return; }
    adminUser = data.user; showAdminState(); await refreshAdminNotes(); await refreshAdminMessages();
  });
  async function refreshAdminNotes() {
    const { data, error } = await supabaseClient.from('portfolio_notes').select('id,title,category,body,created_at').order('created_at', { ascending: false });
    if (error) { $('#noteStatus').textContent = 'Нет доступа к записям. Проверьте права администратора.'; return; }
    renderNotes(data || []); renderAdminList();
  }
  async function refreshAdminMessages() {
    const { data, error } = await supabaseClient.from('portfolio_messages').select('id,name,email,message,created_at').order('created_at', { ascending: false });
    if (error) { $('#messagesList').innerHTML = '<p class="empty-state">Не удалось загрузить сообщения.</p>'; return; }
    $('#messagesList').innerHTML = data.length ? data.map(message => `<article class="admin-message"><b>${escapeHtml(message.name)}</b><small>${escapeHtml(message.email)} · ${new Date(message.created_at).toLocaleString('ru-RU')}</small><p>${escapeHtml(message.message)}</p><button data-delete-message="${escapeHtml(message.id)}">Удалить сообщение</button></article>`).join('') : '<p class="empty-state">Входящих сообщений пока нет.</p>';
  }
  $('#adminLogout').addEventListener('click', async () => { await supabaseClient.auth.signOut(); adminUser = null; showAdminState(); resetNoteForm(); });
  $('#addNote').addEventListener('click', () => { resetNoteForm(); $('#noteForm').hidden = false; $('#noteForm [name="title"]').focus(); });
  $('#cancelNote').addEventListener('click', resetNoteForm);
  $('#noteForm').addEventListener('submit', async event => {
    event.preventDefault(); const form = event.currentTarget; const values = Object.fromEntries(new FormData(form));
    const payload = { title: values.title.trim(), category: values.category.trim(), body: values.body.trim() };
    const result = values.id ? await supabaseClient.from('portfolio_notes').update(payload).eq('id', values.id) : await supabaseClient.from('portfolio_notes').insert([payload]);
    if (result.error) { $('#noteStatus').textContent = 'Не удалось сохранить запись. Проверьте права доступа.'; return; }
    $('#noteStatus').textContent = 'Изменения сохранены.'; resetNoteForm(); await refreshAdminNotes();
  });
  $('#adminList').addEventListener('click', async event => {
    const editButton = event.target.closest('[data-edit-note]'); const deleteButton = event.target.closest('[data-delete-note]');
    if (editButton) {
      const note = currentNotes.find(item => String(item.id) === editButton.dataset.editNote); if (!note) return;
      const form = $('#noteForm'); form.hidden = false; form.elements.id.value = note.id; form.elements.title.value = note.title; form.elements.category.value = note.category || ''; form.elements.body.value = note.body; form.elements.title.focus();
    }
    if (deleteButton && confirm('Удалить эту запись?')) {
      const { error } = await supabaseClient.from('portfolio_notes').delete().eq('id', deleteButton.dataset.deleteNote);
      if (error) { $('#noteStatus').textContent = 'Не удалось удалить запись.'; return; }
      await refreshAdminNotes();
    }
    const deleteMessage = event.target.closest('[data-delete-message]');
    if (deleteMessage && confirm('Удалить это сообщение?')) {
      const { error } = await supabaseClient.from('portfolio_messages').delete().eq('id', deleteMessage.dataset.deleteMessage);
      if (error) { $('#noteStatus').textContent = 'Не удалось удалить сообщение.'; return; }
      await refreshAdminMessages();
    }
  });
  $('#messagesList').addEventListener('click', async event => {
    const button = event.target.closest('[data-delete-message]'); if (!button || !confirm('Удалить это сообщение?')) return;
    const { error } = await supabaseClient.from('portfolio_messages').delete().eq('id', button.dataset.deleteMessage);
    if (error) { $('#noteStatus').textContent = 'Не удалось удалить сообщение.'; return; }
    await refreshAdminMessages();
  });
  showAdminState();

  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
  function wordForm(number, forms) { const n = Math.abs(number) % 100; const last = n % 10; if (n > 10 && n < 20) return forms[2]; if (last > 1 && last < 5) return forms[1]; if (last === 1) return forms[0]; return forms[2]; }
})();