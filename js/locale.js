(function (root) {
'use strict';
const languageNames={"ko": "ko-KR", "en": "en", "ja": "ja-JP", "zh": "zh-Hans", "es": "es", "fr": "fr", "pt": "pt-BR", "de": "de", "hi": "hi-IN", "ru": "ru", "cs": "cs-CZ"};
const seoText={ko:{title:'현재시간 초단위 · 온라인 시계와 타이머 | ClockDodo',description:'현재시간을 초 단위로 확인하고 세계 도시의 시각을 비교하세요. 알람, 타이머, 스톱워치, 날짜 계산기도 무료입니다.',introTitle:'현재시간 초단위·온라인 시계·시간 도구',intro:'현재시간을 초단위로 실시간 확인하고 미국시간 현재시간과 세계시간을 비교하세요. ClockDodo에서는 시간계산기, 알람 시계, 카운트다운 타이머, 스톱워치, 뽀모도로 타이머와 날짜 계산기를 무료로 이용할 수 있습니다.'},en:{title:'Free Online Clock, Alarm & Timer | ClockDodo',description:'Check your local time, set an alarm, run a countdown or stopwatch, compare world clocks, and focus with Pomodoro. Free online time tools.',introTitle:'Free online clock and time tools',intro:'ClockDodo brings a local clock, alarms, countdown timers, stopwatch, world clock, Pomodoro and interval timer together. Use the main clock in your device’s time zone, compare cities, and open a tool without signing up.'},ja:{title:'無料オンライン時計・アラーム・タイマー | ClockDodo',description:'現在時刻、オンラインアラーム、カウントダウン、ストップウォッチ、世界時計、ポモドーロを無料で使えます。',introTitle:'無料オンライン時計と時間ツール',intro:'ClockDodoでは、現在時刻、アラーム、カウントダウン、ストップウォッチ、世界時計、ポモドーロ、インターバルタイマーをまとめて利用できます。'},zh:{title:'免费在线时钟、闹钟与计时器 | ClockDodo',description:'免费查看当前时间、设置闹钟、使用倒计时和秒表、比较世界时钟，并用番茄钟保持专注。',introTitle:'免费在线时钟与时间工具',intro:'ClockDodo 集成当前时间、闹钟、倒计时、秒表、世界时钟、番茄钟和间歇计时器。主时钟根据设备时区显示，也可以比较多个城市的时间。'},es:{title:'Reloj, alarma y temporizador en línea gratis | ClockDodo',description:'Consulta la hora local, configura alarmas, usa temporizadores y cronómetro, compara relojes mundiales y concéntrate con Pomodoro.',introTitle:'Reloj y herramientas de tiempo en línea gratis',intro:'ClockDodo reúne reloj local, alarmas, cuenta atrás, cronómetro, reloj mundial, Pomodoro y temporizador de intervalos. Compara ciudades y usa las herramientas gratis, sin registrarte.'},fr:{title:'Horloge, réveil et minuteur en ligne gratuits | ClockDodo',description:'Consultez l’heure locale, réglez un réveil, lancez un compte à rebours ou un chronomètre et comparez les horloges mondiales.',introTitle:'Horloge et outils de temps en ligne gratuits',intro:'ClockDodo réunit horloge locale, réveil, compte à rebours, chronomètre, horloge mondiale, Pomodoro et minuteur d’intervalles. Comparez les villes et utilisez les outils gratuitement.'},pt:{title:'Relógio, alarme e temporizador on-line grátis | ClockDodo',description:'Confira a hora local, configure alarmes, use contagem regressiva e cronômetro, compare relógios mundiais e mantenha o foco.',introTitle:'Relógio e ferramentas de tempo on-line grátis',intro:'O ClockDodo reúne relógio local, alarmes, contagem regressiva, cronômetro, relógio mundial, Pomodoro e temporizador intervalado. Compare cidades e use as ferramentas grátis.'},de:{title:'Kostenlose Online-Uhr, Wecker und Timer | ClockDodo',description:'Prüfen Sie die Ortszeit, stellen Sie Wecker, nutzen Sie Countdown und Stoppuhr und vergleichen Sie Weltzeiten kostenlos.',introTitle:'Kostenlose Online-Uhr und Zeitwerkzeuge',intro:'ClockDodo vereint Ortszeit, Wecker, Countdown, Stoppuhr, Weltuhr, Pomodoro und Intervall-Timer. Vergleichen Sie Städte und nutzen Sie die Werkzeuge kostenlos.'},hi:{title:'मुफ़्त ऑनलाइन घड़ी, अलार्म और टाइमर | ClockDodo',description:'स्थानीय समय देखें, अलार्म सेट करें, काउंटडाउन और स्टॉपवॉच चलाएँ, विश्व घड़ियाँ तुलना करें और पोमोडोरो से फ़ोकस करें।',introTitle:'मुफ़्त ऑनलाइन घड़ी और समय टूल',intro:'ClockDodo में स्थानीय घड़ी, अलार्म, काउंटडाउन, स्टॉपवॉच, विश्व घड़ी, पोमोडोरो और इंटरवल टाइमर एक ही जगह मिलते हैं। शहरों का समय तुलना करें और टूल मुफ़्त इस्तेमाल करें।'},ru:{title:'Бесплатные онлайн-часы, будильник и таймер | ClockDodo',description:'Узнайте местное время, поставьте будильник, запустите таймер или секундомер и сравните мировое время.',introTitle:'Бесплатные онлайн-часы и инструменты времени',intro:'ClockDodo объединяет местные часы, будильник, обратный отсчёт, секундомер, мировые часы, Помодоро и интервальный таймер. Сравнивайте города и пользуйтесь бесплатно.'}};
seoText.cs = {
  title: 'Online hodiny, budík a časovač zdarma | ClockDodo',
  description: 'Zjistěte aktuální čas v Praze, nastavte online budík, spusťte odpočet nebo stopky a porovnejte časová pásma. Bezplatné nástroje bez registrace.',
  introTitle: 'Online hodiny a časovače zdarma',
  intro: 'ClockDodo nabízí místní čas podle nastavení zařízení, světové hodiny s časem v Praze, online budík, stopky, odpočet, Pomodoro a intervalový časovač. Porovnejte časy ve městech nebo spusťte nástroj rovnou v prohlížeči.',
};

const phraseRows=[
['ClockDodo.com — 온라인 시계와 시간 도구','ClockDodo.com — Online Clocks & Time Tools','ClockDodo.com — オンライン時計と時間ツール','ClockDodo.com — 在线时钟与时间工具'],['언어 선택','Select language','言語を選択','选择语言'],['복잡한 시간 관리 대신','Less time managing time','複雑な時間管理の代わりに','不必复杂地管理时间'],['필요한 도구만','only the tools you need','必要なツールだけ','只用需要的工具'],['시간에,','Make time','時間を','让时间'],['나만의 리듬을.','your own rhythm.','自分のリズムに。','拥有自己的节奏。'],['한눈에 보는 시계부터 집중을 돕는 타이머까지. 필요한 시간 도구를 한곳에 모았어요.','From clear clocks to focus timers, all your essential time tools are in one place.','見やすい時計から集中タイマーまで、必要な時間ツールをひとつにまとめました。','从清晰时钟到专注计时器，把常用时间工具集中在一处。'],['지금 이 순간을','Make this moment','この瞬間を','让此刻'],['더 잘 쓰는 방법.','count a little more.','もっと大切に。','更有价值。'],['아침을 시작하는 알람, 잠깐의 집중, 멀리 있는 도시의 시간까지. 매일 반복되는 작은 순간을 가볍게 정리합니다.','From morning alarms and focused moments to the time in distant cities, make everyday moments easier to manage.','朝のアラームや短い集中時間、遠くの街の時刻まで。毎日の小さな時間をすっきり整えます。','从清晨闹钟、片刻专注到远方城市时间，轻松安排每天重复的小事。'],['지금 몇 시인지 선명하게','See the time at a glance','今の時刻をはっきりと','清楚查看当前时间'],['집중하고, 잠깐 쉬어 가기','Focus, then take a break','集中したら、少し休憩','专注片刻，再休息一下'],['다른 도시와 시간을 맞추기','Stay in sync across cities','街の時間を合わせる','与其他城市同步时间'],['나라별 현재 시각','World clocks by country','国ごとの現在時刻','各国当前时间'],['주요 도시의 시간을 한눈에 비교하세요.','Compare local times in major cities.','主要都市の時刻を一覧で比較できます。','一眼比较主要城市的当地时间。'],['필요한 도구를 골라보세요.','Choose a tool to get started.','使いたいツールを選んでください。','选择所需工具开始使用。'],['가입 없이 바로 시작할 수 있는','Start right away, no sign-up needed','登録不要ですぐに使える','无需注册，即刻使用'],['10가지 무료 시간 도구','10 free time tools','10種類の無料時間ツール','10 种免费时间工具'],['ClockDodo.com · 무료 온라인 시계와 시간 도구','ClockDodo.com · Free Online Time Tools','ClockDodo.com · 無料オンライン時間ツール','ClockDodo.com · 免费在线时间工具'],['알람 소리는 이 페이지가 열려 있을 때 재생됩니다.','Alarms ring while this page is open.','アラームはこのページを開いている間に鳴ります。','此页面保持打开时，闹钟才会响起。'],
['온라인 시계','Online clock','オンライン時計','在线时钟'],['디지털 · 아날로그 · 플립','Digital · Analog · Flip','デジタル · アナログ · フリップ','数字 · 指针 · 翻页'],['알람 시계','Alarm clock','アラーム時計','闹钟'],['원하는 시간에 알림','Alerts at the time you choose','設定時刻にお知らせ','在指定时间提醒'],['카운트다운 타이머','Countdown timer','カウントダウンタイマー','倒计时'],['요리 · 공부 · 휴식','Cooking · Study · Breaks','料理 · 勉強 · 休憩','烹饪 · 学习 · 休息'],['스톱워치','Stopwatch','ストップウォッチ','秒表'],['랩타임과 경과 시간','Tempos de volta e tempo decorrido','ラップと経過時間','分段计时与用时'],['세계 시계','World clock','世界時計','世界时钟'],['도시별 현재 시각','Current time by city','都市ごとの現在時刻','各城市当前时间'],['뽀모도로','Pomodoro','ポモドーロ','番茄钟'],['집중과 휴식을 반복','Alternate focus and breaks','集中と休憩を繰り返す','交替专注与休息'],['날짜 카운트다운','Date countdown','日付カウントダウン','日期倒计时'],['기념일 · 시험 · 여행','Aniversários · provas · viagens','記念日 · 試験 · 旅行','纪念日 · 考试 · 旅行'],['인터벌 타이머','Interval timer','インターバルタイマー','间歇计时器'],['운동 구간과 휴식 설정','Defina intervalos de exercício e descanso','運動と休憩の区間を設定','设置运动与休息间隔'],['시간대 변환','Time zone converter','タイムゾーン変換','时区转换'],['도시 간 시간 비교','Compare horários entre cidades','都市間の時刻を比較','比较城市间时间'],['시계 화면 꾸미기','Clock face styles','時計画面のカスタマイズ','自定义时钟样式'],['전체 화면 시계 스타일','Estilos de relógio em tela cheia','全画面時計のスタイル','全屏时钟样式'],
['대한민국','South Korea','韓国','韩国'],['서울','Seoul','ソウル','首尔'],['일본','Japan','日本','日本'],['도쿄','Tokyo','東京','东京'],['싱가포르','Singapore','シンガポール','新加坡'],['아랍에미리트','United Arab Emirates','アラブ首長国連邦','阿联酋'],['두바이','Dubai','ドバイ','迪拜'],['영국','United Kingdom','イギリス','英国'],['런던','London','ロンドン','伦敦'],['미국','United States','アメリカ','美国'],['뉴욕','New York','ニューヨーク','纽约'],['호주','Australia','オーストラリア','澳大利亚'],['시드니','Sydney','シドニー','悉尼'],['홍콩','Hong Kong','香港','香港'],['태국','Thailand','タイ','泰国'],['방콕','Bangkok','バンコク','曼谷'],['프랑스','France','フランス','法国'],['파리','Paris','パリ','巴黎'],['미국 서부','US West Coast','米国西海岸','美国西海岸'],['로스앤젤레스','Los Angeles','ロサンゼルス','洛杉矶'],['브라질','Brazil','ブラジル','巴西'],['상파울루','São Paulo','サンパウロ','圣保罗'],
['디지털','Digital','デジタル','数字'],['아날로그','Analog','アナログ','指针'],['플립','Flip','フリップ','翻页'],['⛶ 전체 화면','⛶ Full screen','⛶ 全画面','⛶ 全屏'],['화면을 켜 두고 책상 시계나 발표용 시계로 사용해 보세요.','Keep the screen on and use it as a desk or presentation clock.','画面をつけたまま、デスク時計やプレゼン時計として使えます。','保持屏幕开启，可用作桌面时钟或演示时钟。'],['현재 시각 · 서울','Current time · Seoul','現在時刻 · ソウル','当前时间 · 首尔'],['알람 시간','Alarm time','アラーム時刻','闹钟时间'],['알람 이름 (선택)','Alarm label (optional)','アラーム名（任意）','闹钟名称（可选）'],['알람 추가','Add alarm','アラームを追加','添加闹钟'],['알람은 이 페이지가 열려 있는 동안 작동합니다. 브라우저 탭을 닫지 마세요.','Alarms work while this page is open. Keep this browser tab open.','アラームはこのページを開いている間に動作します。タブを閉じないでください。','此页面打开时闹钟才会运行，请勿关闭浏览器标签页。'],['알람을 설정했어요.','Alarm set.','アラームを設定しました。','闹钟已设置。'],['알람 시간이 되었습니다!','Your alarm is ringing!','アラーム時刻です！','闹钟时间到了！'],['설정한 알람이 여기에 표시됩니다.','Your alarms will appear here.','設定したアラームがここに表示されます。','设置的闹钟会显示在这里。'],['시간을 정하고 시작하세요','Set a time and start','設定して開始','设置时间并开始'],['시간을 입력해 주세요.','Please enter a time.','時刻を入力してください。','请输入时间。'],['시간이 시작됐어요.','The timer has started.','タイマーを開始しました。','计时已开始。'],['타이머가 끝났어요!','Timer complete!','タイマーが終了しました！','计时结束！'],['시작','Start','開始','开始'],['일시정지','Pause','一時停止','暂停'],['계속','Resume','再開','继续'],['초기화','Reset','リセット','重置'],['삭제','Delete','削除','删除'],['분','min','分','分钟'],['초','sec','秒','秒'],['랩타임을 기록할 수 있어요','Record your lap times','ラップタイムを記録できます','可记录分段用时'],['랩','Lap','ラップ','分段'],['도시의 현재 시각을 한눈에 비교해 보세요','Compare current times across cities','都市の現在時刻を一覧で比較','一眼比较各城市当前时间'],['도시 추가','Add city','都市を追加','添加城市'],['추가','Add','追加','添加'],['집중 세션','Focus session','集中セッション','专注时段'],['회차','round','回目','轮'],['집중 시각','Focus duration','集中時間','专注时长'],['집중','Focus','集中','专注'],['휴식','Break','休憩','休息'],['집중 시작','Start focus','集中を開始','开始专注'],['휴식 시작','Start break','休憩を開始','开始休息'],['기다리는 날짜까지 얼마나 남았는지 확인하세요','See how much time remains until your date','予定日まであとどれくらいか確認','看看距离目标日期还有多久'],['계산하기','Calculate','計算','计算'],['날짜 이름 (예: 여름휴가)','Date name (e.g. summer trip)','日付の名前（例：夏休み）','日期名称（例如：暑假旅行）'],['날짜를 선택해 주세요.','Please select a date.','日付を選択してください。','请选择日期。'],['선택한 날짜','Selected date','選択した日付','所选日期'],['까지','until','まで','之前'],['일 남음','days left','日後','天后'],['일 지남','days ago','日前','天前'],['시간 (날짜 기준)','hours (calendar days)','時間（暦日基準）','小时（按日历日）'],['내년 설날','Lunar New Year','旧正月','春节'],['크리스마스','Christmas','クリスマス','圣诞节'],['새해','New Year','新年','新年'],['운동 · 1 / 8','Workout · 1 / 8','運動 · 1 / 8','运动 · 1 / 8'],['운동','Workout','運動','运动'],['라운드','Rounds','ラウンド','轮数'],['인터벌 운동을 완료했어요!','Interval workout complete!','インターバルトレーニング完了！','间歇训练已完成！'],['한 도시의 시간을 다른 시간대로 변환해 보세요.','Convert a city time to another time zone.','ある都市の時刻を別のタイムゾーンに変換します。','将一个城市的时间转换到其他时区。'],['변환','Convert','変換','转换'],['각 지역의 서머타임 규칙을 반영해 계산합니다.','Calculations account for daylight saving time.','各地域の夏時間ルールを反映して計算します。','计算会考虑各地区的夏令时规则。'],['시계 색상','Watch color','時計の色','表盘颜色'],['실버','Silver','シルバー','银色'],['블랙','Black','ブラック','黑色'],['그린','Green','グリーン','绿色'],['골드','Gold','ゴールド','金色'],['브론즈 포인트가 들어간 다크 다이얼 시계','Dark-dial watch with bronze accents','ブロンズのアクセントを備えたダーク文字盤の時計','带青铜色点缀的深色表盘腕表'],['뒤로','Back','戻る','返回'],['알람','Alarm','アラーム','闹钟'],['라운드','Rounds','ラウンド','轮数']
];
const phrases=Object.fromEntries(phraseRows.map(([ko,en,ja,zh])=>[ko,{en,ja,zh}]));
const extraRows=[
['복잡한 시간 관리 대신','Menos gestión del tiempo','Moins de gestion du temps','Menos gestão do tempo','Weniger Zeitverwaltung','समय प्रबंधन की झंझट छोड़ें','Меньше забот о времени'],['필요한 도구만','solo las herramientas que necesitas','seulement les outils utiles','só as ferramentas de que precisa','nur die Werkzeuge, die Sie brauchen','सिर्फ़ ज़रूरी टूल','только нужные инструменты'],['시간에,','Dale tiempo a','Accordez du temps à','Dê tempo ao','Geben Sie der Zeit','समय को दें','Пусть время'],['나만의 리듬을.','tu propio ritmo.','votre propre rythme.','o seu próprio ritmo.','Ihren eigenen Rhythmus.','अपनी लय।','ваш собственный ритм.'],['지금 이 순간을','Aprovecha este momento','Profitez de cet instant','Aproveite este momento','Nutzen Sie diesen Moment','इस पल को बेहतर बनाएँ','Используйте этот момент'],['더 잘 쓰는 방법.','mejor.','au mieux.','melhor.','besser.','और बेहतर ढंग से।','с большей пользой.'],['한눈에 보는 시계부터 집중을 돕는 타이머까지. 필요한 시간 도구를 한곳에 모았어요.','Desde relojes claros hasta temporizadores de concentración: todas tus herramientas de tiempo en un solo lugar.','Des horloges lisibles aux minuteurs de concentration : tous vos outils de gestion du temps au même endroit.','De relógios claros a temporizadores de foco: todas as ferramentas de tempo em um só lugar.','Von übersichtlichen Uhren bis zu Fokus-Timern: alle Zeitwerkzeuge an einem Ort.','साफ़ घड़ियों से फ़ोकस टाइमर तक—समय के ज़रूरी टूल एक ही जगह।','От удобных часов до таймеров концентрации — все нужные инструменты времени в одном месте.'],['아침을 시작하는 알람, 잠깐의 집중, 멀리 있는 도시의 시간까지. 매일 반복되는 작은 순간을 가볍게 정리합니다.','Alarmas para empezar la mañana, momentos de concentración y la hora en ciudades lejanas. Organiza fácilmente esos pequeños momentos cotidianos.','Alarmes du matin, moments de concentration et heure des villes lointaines. Organisez facilement ces petits moments du quotidien.','Alarmes para começar o dia, momentos de foco e horários de cidades distantes. Organize com facilidade os pequenos momentos do dia a dia.','Wecker für den Morgen, konzentrierte Momente und die Uhrzeit ferner Städte. Organisieren Sie die kleinen Momente des Alltags ganz einfach.','सुबह के अलार्म, थोड़ी देर का फ़ोकस और दूर के शहरों का समय—रोज़मर्रा के छोटे पलों को आसानी से सँभालें।','Утренние будильники, время для концентрации и часы далёких городов. Легко планируйте небольшие повседневные дела.'],['지금 몇 시인지 선명하게','Consulta la hora de un vistazo','L’heure en un coup d’œil','Veja as horas rapidamente','Die Uhrzeit auf einen Blick','एक नज़र में समय देखें','Узнайте время одним взглядом'],['집중하고, 잠깐 쉬어 가기','Concéntrate y tómate un descanso','Concentrez-vous, puis faites une pause','Concentre-se e faça uma pausa','Konzentrieren und kurz pausieren','ध्यान लगाएँ, फिर थोड़ा आराम करें','Сосредоточьтесь, затем отдохните'],['다른 도시와 시간을 맞추기','Sincroniza la hora entre ciudades','Synchronisez les heures entre villes','Compare os horários entre cidades','Uhrzeiten verschiedener Städte abgleichen','अलग-अलग शहरों का समय मिलाएँ','Сравнивайте время в разных городах'],['나라별 현재 시각','Hora actual por país','Heure actuelle par pays','Hora atual por país','Aktuelle Uhrzeit nach Ländern','देश के अनुसार वर्तमान समय','Текущее время по странам'],['주요 도시의 시간을 한눈에 비교하세요.','Compara de un vistazo la hora de las principales ciudades.','Comparez en un coup d’œil l’heure des grandes villes.','Compare os horários das principais cidades de uma só vez.','Vergleichen Sie die Uhrzeiten wichtiger Städte auf einen Blick.','प्रमुख शहरों का समय एक नज़र में देखें।','Сравнивайте время в крупных городах одним взглядом.'],['필요한 도구를 골라보세요.','Elige una herramienta para empezar.','Choisissez un outil pour commencer.','Escolha uma ferramenta para começar.','Wählen Sie ein Werkzeug aus.','शुरू करने के लिए कोई टूल चुनें।','Выберите инструмент, чтобы начать.'],['가입 없이 바로 시작할 수 있는','Empieza ahora, sin registrarte','Utilisation immédiate, sans inscription','Comece agora, sem cadastro','Sofort loslegen, ohne Anmeldung','बिना साइन अप तुरंत शुरू करें','Начните сразу, без регистрации'],['10가지 무료 시간 도구','10 herramientas gratuitas de tiempo','10 outils gratuits pour gérer le temps','10 ferramentas gratuitas de tempo','10 kostenlose Zeitwerkzeuge','समय के 10 मुफ़्त टूल','10 бесплатных инструментов времени'],['온라인 시계','Reloj en línea','Horloge en ligne','Relógio on-line','Online-Uhr','ऑनलाइन घड़ी','Онлайн-часы'],['알람 시계','Despertador','Réveil','Despertador','Wecker','अलार्म घड़ी','Будильник'],['원하는 시간에 알림','Avisos a la hora que elijas','Alertes à l’heure choisie','Alertas no horário escolhido','Benachrichtigung zur gewünschten Zeit','चुने हुए समय पर अलर्ट','Уведомление в выбранное время'],['카운트다운 타이머','Temporizador de cuenta atrás','Minuteur compte à rebours','Temporizador regressivo','Countdown-Timer','उलटी गिनती टाइमर','Таймер обратного отсчёта'],['요리 · 공부 · 휴식','Cocina · estudio · descanso','Cuisine · études · pause','Cozinha · estudo · descanso','Kochen · Lernen · Pause','खाना · पढ़ाई · आराम','Готовка · учёба · отдых'],['스톱워치','Cronómetro','Chronomètre','Cronômetro','Stoppuhr','स्टॉपवॉच','Секундомер'],['세계 시계','Reloj mundial','Horloge mondiale','Relógio mundial','Weltuhr','विश्व घड़ी','Мировые часы'],['도시별 현재 시각','Hora actual por ciudad','Heure actuelle par ville','Hora atual por cidade','Aktuelle Uhrzeit nach Städten','शहर के अनुसार वर्तमान समय','Текущее время по городам'],['뽀모도로','Pomodoro','Pomodoro','Pomodoro','Pomodoro','पोमोडोरो','Помодоро'],['집중과 휴식을 반복','Alterna concentración y descansos','Alternez concentration et pauses','Alterne foco e descanso','Wechsel zwischen Fokus und Pausen','फ़ोकस और आराम बारी-बारी से','Чередуйте работу и отдых'],['날짜 카운트다운','Cuenta atrás de fechas','Compte à rebours de date','Contagem regressiva de datas','Datums-Countdown','तारीख़ तक उलटी गिनती','Обратный отсчёт до даты'],['인터벌 타이머','Temporizador de intervalos','Minuteur d’intervalles','Temporizador intervalado','Intervall-Timer','इंटरवल टाइमर','Интервальный таймер'],['시간대 변환','Conversor de zonas horarias','Convertisseur de fuseaux horaires','Conversor de fuso horário','Zeitzonen-Umrechner','समय क्षेत्र कन्वर्टर','Конвертер часовых поясов'],['시계 화면 꾸미기','Estilos de reloj','Styles d’horloge','Estilos de relógio','Uhrenstile','घड़ी की शैली','Стили часов'],['시작','Iniciar','Démarrer','Iniciar','Starten','शुरू करें','Старт'],['일시정지','Pausar','Pause','Pausar','Pause','रोकें','Пауза'],['계속','Continuar','Continuer','Continuar','Fortsetzen','जारी रखें','Продолжить'],['초기화','Reiniciar','Réinitialiser','Redefinir','Zurücksetzen','रीसेट करें','Сбросить'],['삭제','Eliminar','Supprimer','Excluir','Löschen','हटाएँ','Удалить'],['계산하기','Calcular','Calculer','Calcular','Berechnen','गणना करें','Рассчитать'],['도시 추가','Añadir ciudad','Ajouter une ville','Adicionar cidade','Stadt hinzufügen','शहर जोड़ें','Добавить город'],['추가','Añadir','Ajouter','Adicionar','Hinzufügen','जोड़ें','Добавить'],['변환','Convertir','Convertir','Converter','Umrechnen','बदलें','Перевести'],['시계 색상','Color del reloj','Couleur de l’horloge','Cor do relógio','Uhrenfarbe','घड़ी का रंग','Цвет часов'],['실버','Plateado','Argenté','Prateado','Silber','सिल्वर','Серебристый'],['블랙','Negro','Noir','Preto','Schwarz','काला','Чёрный'],['그린','Verde','Vert','Verde','Grün','हरा','Зелёный'],['골드','Dorado','Doré','Dourado','Gold','सुनहरा','Золотой'],['뒤로','Volver','Retour','Voltar','Zurück','वापस','Назад'],['스페인','España','Espagne','Espanha','Spanien','स्पेन','Испания'],['마드리드','Madrid','Madrid','Madri','Madrid','मैड्रिड','Мадрид'],['프랑스','Francia','France','França','Frankreich','फ़्रांस','Франция'],['파리','París','Paris','Paris','Paris','पेरिस','Париж'],['브라질','Brasil','Brésil','Brasil','Brasilien','ब्राज़ील','Бразилия'],['상파울루','São Paulo','São Paulo','São Paulo','São Paulo','साओ पाउलो','Сан-Паулу'],['독일','Alemania','Allemagne','Alemanha','Deutschland','जर्मनी','Германия'],['베를린','Berlín','Berlin','Berlim','Berlin','बर्लिन','Берлин'],['인도','India','Inde','Índia','Indien','भारत','Индия'],['뉴델리','Nueva Delhi','New Delhi','Nova Délhi','Neu-Delhi','नई दिल्ली','Нью-Дели'],['러시아','Rusia','Russie','Rússia','Russland','रूस','Россия'],['모스크바','Moscú','Moscou','Moscou','Moskau','मॉस्को','Москва']
];
Object.assign(phrases,{'즐겨찾는 도구':{en:'Favorite tools',ja:'お気に入りツール',zh:'收藏工具',es:'Favoritos',fr:'Favoris',pt:'Favoritos',de:'Favoriten',hi:'पसंदीदा टूल',ru:'Избранные инструменты'},'별표를 눌러 자주 쓰는 도구를 여기에 고정하세요.':{en:'Star the tools you use most to pin them here.',ja:'よく使うツールに星を付けて、ここに固定できます。',zh:'点亮星标，将常用工具固定在这里。',es:'Marca con una estrella tus herramientas más usadas para fijarlas aquí.',fr:'Ajoutez une étoile à vos outils fréquents pour les épingler ici.',pt:'Marque com estrela as ferramentas que mais usa para fixá-las aqui.',de:'Markieren Sie häufig genutzte Werkzeuge mit einem Stern, um sie hier anzuheften.',hi:'अक्सर इस्तेमाल होने वाले टूल पर तारा लगाकर यहाँ रखें।',ru:'Отметьте часто используемые инструменты звездой, чтобы закрепить их здесь.'},'즐겨찾기 추가':{en:'Add to favorites',ja:'お気に入りに追加',zh:'添加到收藏',es:'Añadir a favoritos',fr:'Ajouter aux favoris',pt:'Adicionar aos favoritos',de:'Zu Favoriten hinzufügen',hi:'पसंदीदा में जोड़ें',ru:'Добавить в избранное'},'즐겨찾기 해제':{en:'Remove from favorites',ja:'お気に入りから削除',zh:'从收藏中移除',es:'Quitar de favoritos',fr:'Retirer des favoris',pt:'Remover dos favoritos',de:'Aus Favoriten entfernen',hi:'पसंदीदा से हटाएँ',ru:'Убрать из избранного'},'링크 복사':{en:'Copy link',ja:'リンクをコピー',zh:'复制链接',es:'Copiar enlace',fr:'Copier le lien',pt:'Copiar link',de:'Link kopieren',hi:'लिंक कॉपी करें',ru:'Скопировать ссылку'},'링크를 복사했어요.':{en:'Link copied.',ja:'リンクをコピーしました。',zh:'链接已复制。',es:'Enlace copiado.',fr:'Lien copié.',pt:'Link copiado.',de:'Link kopiert.',hi:'लिंक कॉपी हो गया।',ru:'Ссылка скопирована.'},'링크를 복사할 수 없어요. 주소를 직접 복사해 주세요.':{en:'Could not copy the link. Please copy the address manually.',ja:'リンクをコピーできません。アドレスを手動でコピーしてください。',zh:'无法复制链接，请手动复制网址。',es:'No se pudo copiar el enlace. Copia la dirección manualmente.',fr:'Impossible de copier le lien. Copiez l’adresse manuellement.',pt:'Não foi possível copiar o link. Copie o endereço manualmente.',de:'Der Link konnte nicht kopiert werden. Bitte kopieren Sie die Adresse manuell.',hi:'लिंक कॉपी नहीं हुआ। कृपया पता स्वयं कॉपी करें।',ru:'Не удалось скопировать ссылку. Скопируйте адрес вручную.'},'홈 화면에 추가':{en:'Add to home screen',ja:'ホーム画面に追加',zh:'添加到主屏幕',es:'Añadir a pantalla de inicio',fr:'Ajouter à l’écran d’accueil',pt:'Adicionar à tela inicial',de:'Zum Startbildschirm',hi:'होम स्क्रीन पर जोड़ें',ru:'Добавить на главный экран'},'브라우저 메뉴에서 “홈 화면에 추가” 또는 “앱 설치”를 선택하세요.':{en:'Open your browser menu and choose “Add to home screen” or “Install app.”',ja:'ブラウザーのメニューから「ホーム画面に追加」または「アプリをインストール」を選択してください。',zh:'打开浏览器菜单，选择“添加到主屏幕”或“安装应用”。',es:'Abre el menú del navegador y elige «Añadir a pantalla de inicio» o «Instalar aplicación».',fr:'Ouvrez le menu du navigateur et choisissez « Ajouter à l’écran d’accueil » ou « Installer l’application ».',pt:'Abra o menu do navegador e escolha “Adicionar à tela inicial” ou “Instalar aplicativo”.',de:'Öffnen Sie das Browsermenü und wählen Sie „Zum Startbildschirm“ oder „App installieren“.',hi:'ब्राउज़र मेनू खोलें और “होम स्क्रीन पर जोड़ें” या “ऐप इंस्टॉल करें” चुनें।',ru:'Откройте меню браузера и выберите «Добавить на главный экран» или «Установить приложение».'},'앱 설치가 완료됐어요.':{en:'App installed.',ja:'アプリをインストールしました。',zh:'应用已安装。',es:'Aplicación instalada.',fr:'Application installée.',pt:'Aplicativo instalado.',de:'App installiert.',hi:'ऐप इंस्टॉल हो गया।',ru:'Приложение установлено.'}});
const extraTranslations=Object.fromEntries(extraRows.map(([ko,es,fr,pt,de,hi,ru])=>[ko,{es,fr,pt,de,hi,ru}])),phraseKeys=Object.keys(phrases).sort((a,b)=>b.length-a.length);
Object.assign(extraTranslations, {
  '디지털 · 아날로그 · 플립': { es: 'Digital · Analógico · Flip' },
  '랩타임과 경과 시간': { es: 'Tiempos de vuelta y tiempo transcurrido' },
  '기념일 · 시험 · 여행': { es: 'Aniversarios · exámenes · viajes' },
  '운동 구간과 휴식 설정': { es: 'Configura intervalos de ejercicio y descanso' },
  '도시 간 시간 비교': { es: 'Compara horarios entre ciudades' },
  '전체 화면 시계 스타일': { es: 'Estilos de reloj en pantalla completa' },
});
const exactLabels = new Map([
  ["실시간 현지 시각", {"en":"Live local time","ja":"現在の現地時刻","zh":"实时当地时间","es":"Hora local en directo","fr":"Heure locale en direct","pt":"Hora local em tempo real","de":"Aktuelle Ortszeit","hi":"वर्तमान स्थानीय समय","ru":"Текущее местное время"}],
  ["도구 안내", {"en": "English tool guides", "ja": "ツールガイド", "zh": "工具指南", "es": "Guías de herramientas", "fr": "Guides des outils", "pt": "Guias das ferramentas", "de": "Tool-Ratgeber", "hi": "टूल गाइड", "ru": "Руководства по инструментам"}],
  ["온라인 알람 시계", {"en": "Online Alarm Clock", "ja": "オンライン目覚まし時計", "zh": "在线闹钟", "es": "Despertador online", "fr": "Réveil en ligne", "pt": "Despertador online", "de": "Online-Wecker", "hi": "ऑनलाइन अलार्म घड़ी", "ru": "Онлайн-будильник"}],
  ["카운트다운 타이머", {"en": "Countdown Timer", "ja": "カウントダウンタイマー", "zh": "倒计时器", "es": "Temporizador de cuenta atrás", "fr": "Minuteur compte à rebours", "pt": "Temporizador de contagem regressiva", "de": "Countdown-Timer", "hi": "काउंटडाउन टाइमर", "ru": "Таймер обратного отсчёта"}],
  ["온라인 스톱워치", {"en": "Stopwatch Online", "ja": "オンラインストップウォッチ", "zh": "在线秒表", "es": "Cronómetro online", "fr": "Chronomètre en ligne", "pt": "Cronômetro online", "de": "Online-Stoppuhr", "hi": "ऑनलाइन स्टॉपवॉच", "ru": "Онлайн-секундомер"}],
  ["세계 시계", {"en": "World Clock", "ja": "世界時計", "zh": "世界时钟", "es": "Reloj mundial", "fr": "Horloge mondiale", "pt": "Relógio mundial", "de": "Weltuhr", "hi": "विश्व घड़ी", "ru": "Мировые часы"}],
  ["시간대 변환기", {"en": "Time Zone Converter", "ja": "タイムゾーン変換", "zh": "时区转换器", "es": "Conversor de zonas horarias", "fr": "Convertisseur de fuseaux horaires", "pt": "Conversor de fuso horário", "de": "Zeitzonen-Umrechner", "hi": "समय क्षेत्र कन्वर्टर", "ru": "Конвертер часовых поясов"}],
  ["뽀모도로 타이머", {"en": "Pomodoro Timer", "ja": "ポモドーロタイマー", "zh": "番茄钟计时器", "es": "Temporizador Pomodoro", "fr": "Minuteur Pomodoro", "pt": "Temporizador Pomodoro", "de": "Pomodoro-Timer", "hi": "पोमोडोरो टाइमर", "ru": "Таймер Помодоро"}],
  ["광고 게재 공간", {"en": "Ad space", "ja": "広告枠", "zh": "广告位", "es": "Espacio publicitario", "fr": "Espace publicitaire", "pt": "Espaço publicitário", "de": "Werbefläche", "hi": "विज्ञापन के लिए स्थान", "ru": "Рекламное место"}],
  ["사이트 정보", {"en": "Site information", "ja": "サイト情報", "zh": "网站信息", "es": "Información del sitio", "fr": "Informations sur le site", "pt": "Informações do site", "de": "Website-Informationen", "hi": "साइट की जानकारी", "ru": "Информация о сайте"}],
  ["사이트 소개", {"en": "About", "ja": "サイトについて", "zh": "关于本站", "es": "Acerca del sitio", "fr": "À propos", "pt": "Sobre", "de": "Über die Website", "hi": "साइट के बारे में", "ru": "О сайте"}],
  ["사용 가이드", {"en": "User guide", "ja": "使い方", "zh": "使用指南", "es": "Guía de uso", "fr": "Guide d’utilisation", "pt": "Guia de uso", "de": "Anleitung", "hi": "उपयोग गाइड", "ru": "Руководство"}],
  ["개인정보처리방침", {"en": "Privacy policy", "ja": "プライバシーポリシー", "zh": "隐私政策", "es": "Política de privacidad", "fr": "Politique de confidentialité", "pt": "Política de privacidade", "de": "Datenschutzerklärung", "hi": "गोपनीयता नीति", "ru": "Политика конфиденциальности"}],
  ["이용약관", {"en": "Terms of use", "ja": "利用規約", "zh": "使用条款", "es": "Condiciones de uso", "fr": "Conditions d’utilisation", "pt": "Termos de uso", "de": "Nutzungsbedingungen", "hi": "उपयोग की शर्तें", "ru": "Условия использования"}],
  ["문의", {"en": "Contact", "ja": "お問い合わせ", "zh": "联系我们", "es": "Contacto", "fr": "Contact", "pt": "Contato", "de": "Kontakt", "hi": "संपर्क", "ru": "Контакты"}],
  ["ClockDodo.com · 무료 온라인 시계와 시간 도구", {"en": "ClockDodo.com · Free online clocks and time tools", "ja": "ClockDodo.com · 無料オンライン時計と時間ツール", "zh": "ClockDodo.com · 免费在线时钟和时间工具", "es": "ClockDodo.com · Relojes y herramientas de tiempo gratis", "fr": "ClockDodo.com · Horloges et outils de temps gratuits", "pt": "ClockDodo.com · Relógios e ferramentas de tempo grátis", "de": "ClockDodo.com · Kostenlose Online-Uhren und Zeitwerkzeuge", "hi": "ClockDodo.com · मुफ़्त ऑनलाइन घड़ी और समय के टूल", "ru": "ClockDodo.com · Бесплатные онлайн-часы и таймеры"}],
  ["알람 소리는 이 페이지가 열려 있을 때 재생됩니다.", {"en": "Alarms ring while this page is open.", "ja": "ページを開いている間はアラームが鳴ります。", "zh": "页面保持打开时，闹钟才会响起。", "es": "Las alarmas suenan mientras esta página esté abierta.", "fr": "Les alarmes sonnent tant que cette page reste ouverte.", "pt": "Os alarmes tocam enquanto esta página estiver aberta.", "de": "Der Wecker klingelt, solange diese Seite geöffnet ist.", "hi": "यह पेज खुला रहने पर अलार्म बजेगा।", "ru": "Будильник сработает, пока эта страница открыта."}],
  ["Advertisement", {"en": "Advertisement", "ja": "広告", "zh": "广告", "es": "Publicidad", "fr": "Publicité", "pt": "Publicidade", "de": "Werbung", "hi": "विज्ञापन", "ru": "Реклама", "ko": "광고"}],
  ["LIVE LOCAL TIME", {"en": "Live local time", "ja": "現在の現地時刻", "zh": "实时当地时间", "es": "Hora local en directo", "fr": "Heure locale en direct", "pt": "Hora local em tempo real", "de": "Aktuelle Ortszeit", "hi": "वर्तमान स्थानीय समय", "ru": "Текущее местное время", "ko": "실시간 현지 시각"}],
  ["QUICK ACCESS", {"en": "Quick access", "ja": "クイックアクセス", "zh": "快速访问", "es": "Acceso rápido", "fr": "Accès rapide", "pt": "Acesso rápido", "de": "Schnellzugriff", "hi": "त्वरित पहुँच", "ru": "Быстрый доступ", "ko": "빠른 접근"}],
]);
const czechLabels = new Map([
  ["실시간 현지 시각", "Aktuální místní čas"],
  ["ClockDodo.com — 온라인 시계와 시간 도구", "ClockDodo.com — online hodiny a nástroje pro měření času"],
  ["언어 선택", "Výběr jazyka"],
  ["복잡한 시간 관리 대신", "Méně času plánováním"],
  ["필요한 도구만", "jen nástroje, které potřebujete"],
  ["시간에,", "Najděte si"],
  ["나만의 리듬을.", "vlastní rytmus."],
  ["한눈에 보는 시계부터 집중을 돕는 타이머까지. 필요한 시간 도구를 한곳에 모았어요.", "Od přehledných hodin po časovače pro soustředění. Všechny potřebné nástroje máte na jednom místě."],
  ["지금 이 순간을", "Využijte"],
  ["더 잘 쓰는 방법.", "každou chvíli lépe."],
  ["아침을 시작하는 알람, 잠깐의 집중, 멀리 있는 도시의 시간까지. 매일 반복되는 작은 순간을 가볍게 정리합니다.", "Ranní budík, čas na soustředění i aktuální čas ve vzdálených městech. Vše pro snazší organizaci dne."],
  ["지금 몇 시인지 선명하게", "Zjistěte čas na první pohled"],
  ["집중하고, 잠깐 쉬어 가기", "Soustřeďte se a pak si dejte pauzu"],
  ["다른 도시와 시간을 맞추기", "Slaďte se s lidmi v jiných městech"],
  ["나라별 현재 시각", "Aktuální čas ve světě"],
  ["주요 도시의 시간을 한눈에 비교하세요.", "Porovnejte místní čas ve velkých městech."],
  ["필요한 도구를 골라보세요.", "Vyberte si nástroj."],
  ["가입 없이 바로 시작할 수 있는", "K dispozici ihned, bez registrace"],
  ["10가지 무료 시간 도구", "10 bezplatných nástrojů pro měření času"],
  ["ClockDodo.com · 무료 온라인 시계와 시간 도구", "ClockDodo.com · Online hodiny a časovače zdarma"],
  ["알람 소리는 이 페이지가 열려 있을 때 재생됩니다.", "Budík zazvoní, jen když je stránka otevřená."],
  ["온라인 시계", "Online hodiny"],
  ["디지털 · 아날로그 · 플립", "Digitální · Analogové · Překlápěcí"],
  ["알람 시계", "Budík"],
  ["원하는 시간에 알림", "Upozornění v nastavený čas"],
  ["카운트다운 타이머", "Odpočítávací časovač"],
  ["요리 · 공부 · 휴식", "Vaření · Studium · Přestávky"],
  ["스톱워치", "Stopky"],
  ["랩타임과 경과 시간", "Mezičasy a uplynulý čas"],
  ["세계 시계", "Světové hodiny"],
  ["도시별 현재 시각", "Aktuální čas v jednotlivých městech"],
  ["뽀모도로", "Pomodoro"],
  ["집중과 휴식을 반복", "Střídejte soustředění a přestávky"],
  ["날짜 카운트다운", "Odpočet do data"],
  ["기념일 · 시험 · 여행", "Výročí · Zkoušky · Cesty"],
  ["인터벌 타이머", "Intervalový časovač"],
  ["운동 구간과 휴식 설정", "Nastavte intervaly cvičení a odpočinku"],
  ["시간대 변환", "Převod časových pásem"],
  ["도시 간 시간 비교", "Porovnejte čas v různých městech"],
  ["시계 화면 꾸미기", "Vzhled hodin"],
  ["전체 화면 시계 스타일", "Styly hodin na celou obrazovku"],
  ["대한민국", "Jižní Korea"],
  ["서울", "Soul"],
  ["일본", "Japonsko"],
  ["도쿄", "Tokio"],
  ["싱가포르", "Singapur"],
  ["아랍에미리트", "Spojené arabské emiráty"],
  ["두바이", "Dubaj"],
  ["영국", "Spojené království"],
  ["런던", "Londýn"],
  ["미국", "Spojené státy"],
  ["뉴욕", "New York"],
  ["호주", "Austrálie"],
  ["시드니", "Sydney"],
  ["홍콩", "Hongkong"],
  ["태국", "Thajsko"],
  ["방콕", "Bangkok"],
  ["프랑스", "Francie"],
  ["파리", "Paříž"],
  ["미국 서부", "Západní pobřeží USA"],
  ["로스앤젤레스", "Los Angeles"],
  ["브라질", "Brazílie"],
  ["상파울루", "São Paulo"],
  ["디지털", "Digitální"],
  ["아날로그", "Analogové"],
  ["플립", "Překlápěcí"],
  ["⛶ 전체 화면", "⛶ Celá obrazovka"],
  ["화면을 켜 두고 책상 시계나 발표용 시계로 사용해 보세요.", "Nechte obrazovku zapnutou a používejte hodiny na stole nebo při prezentaci."],
  ["현재 시각 · 서울", "Aktuální čas · Soul"],
  ["알람 시간", "Čas buzení"],
  ["알람 이름 (선택)", "Název budíku (nepovinné)"],
  ["알람 추가", "Přidat budík"],
  ["알람은 이 페이지가 열려 있는 동안 작동합니다. 브라우저 탭을 닫지 마세요.", "Budík funguje, jen když je stránka otevřená. Nezavírejte kartu prohlížeče."],
  ["알람을 설정했어요.", "Budík je nastavený."],
  ["알람 시간이 되었습니다!", "Budík zvoní!"],
  ["설정한 알람이 여기에 표시됩니다.", "Zde se zobrazí nastavené budíky."],
  ["시간을 정하고 시작하세요", "Nastavte čas a spusťte odpočet"],
  ["시간을 입력해 주세요.", "Zadejte prosím čas."],
  ["시간이 시작됐어요.", "Časovač byl spuštěn."],
  ["타이머가 끝났어요!", "Čas vypršel!"],
  ["시작", "Spustit"],
  ["일시정지", "Pozastavit"],
  ["계속", "Pokračovat"],
  ["초기화", "Vynulovat"],
  ["삭제", "Smazat"],
  ["분", "min"],
  ["초", "s"],
  ["랩타임을 기록할 수 있어요", "Zaznamenávejte mezičasy"],
  ["랩", "Mezičas"],
  ["도시의 현재 시각을 한눈에 비교해 보세요", "Porovnejte aktuální čas v různých městech"],
  ["도시 추가", "Přidat město"],
  ["추가", "Přidat"],
  ["집중 세션", "Soustředění"],
  ["회차", "kolo"],
  ["집중 시각", "Délka soustředění"],
  ["집중", "Soustředění"],
  ["휴식", "Přestávka"],
  ["집중 시작", "Zahájit soustředění"],
  ["휴식 시작", "Zahájit přestávku"],
  ["기다리는 날짜까지 얼마나 남았는지 확인하세요", "Zjistěte, kolik času zbývá do vybraného data"],
  ["계산하기", "Vypočítat"],
  ["날짜 이름 (예: 여름휴가)", "Název události (např. letní dovolená)"],
  ["날짜를 선택해 주세요.", "Vyberte prosím datum."],
  ["선택한 날짜", "Vybrané datum"],
  ["까지", "do"],
  ["일 남음", "dní zbývá"],
  ["일 지남", "dní uplynulo"],
  ["시간 (날짜 기준)", "hodin podle kalendářních dnů"],
  ["내년 설날", "Lunární nový rok"],
  ["크리스마스", "Vánoce"],
  ["새해", "Nový rok"],
  ["운동 · 1 / 8", "Cvičení · 1 / 8"],
  ["운동", "Cvičení"],
  ["라운드", "Počet kol"],
  ["인터벌 운동을 완료했어요!", "Intervalový trénink je u konce!"],
  ["한 도시의 시간을 다른 시간대로 변환해 보세요.", "Převeďte čas z jednoho časového pásma do druhého."],
  ["변환", "Převést"],
  ["각 지역의 서머타임 규칙을 반영해 계산합니다.", "Výpočet zohledňuje pravidla letního času."],
  ["시계 색상", "Barva hodinek"],
  ["실버", "Stříbrná"],
  ["블랙", "Černá"],
  ["그린", "Zelená"],
  ["골드", "Zlatá"],
  ["브론즈 포인트가 들어간 다크 다이얼 시계", "Hodinky s tmavým ciferníkem a bronzovými detaily"],
  ["뒤로", "Zpět"],
  ["알람", "Budík"],
  ["즐겨찾는 도구", "Oblíbené nástroje"],
  ["별표를 눌러 자주 쓰는 도구를 여기에 고정하세요.", "Kliknutím na hvězdičku si sem připnete nejpoužívanější nástroje."],
  ["즐겨찾기 추가", "Přidat do oblíbených"],
  ["즐겨찾기 해제", "Odebrat z oblíbených"],
  ["링크 복사", "Zkopírovat odkaz"],
  ["링크를 복사했어요.", "Odkaz zkopírován."],
  ["링크를 복사할 수 없어요. 주소를 직접 복사해 주세요.", "Odkaz se nepodařilo zkopírovat. Zkopírujte adresu ručně."],
  ["홈 화면에 추가", "Přidat na plochu"],
  ["브라우저 메뉴에서 “홈 화면에 추가” 또는 “앱 설치”를 선택하세요.", "V nabídce prohlížeče zvolte „Přidat na plochu“ nebo „Nainstalovat aplikaci“."],
  ["앱 설치가 완료됐어요.", "Aplikace byla nainstalována."],
  ["도구 안내", "Návody k nástrojům"],
  ["온라인 알람 시계", "Online budík"],
  ["온라인 스톱워치", "Online stopky"],
  ["시간대 변환기", "Převodník časových pásem"],
  ["뽀모도로 타이머", "Časovač Pomodoro"],
  ["광고 게재 공간", "Reklamní plocha"],
  ["사이트 정보", "Informace o webu"],
  ["사이트 소개", "O webu"],
  ["사용 가이드", "Návod k použití"],
  ["개인정보처리방침", "Ochrana soukromí"],
  ["이용약관", "Podmínky používání"],
  ["문의", "Kontakt"],
  ["Advertisement", "Reklama"],
  ["LIVE LOCAL TIME", "Aktuální místní čas"],
  ["QUICK ACCESS", "Rychlý přístup"],
  ["마드리드", "Madrid"],
  ["스페인", "Španělsko"],
  ["베를린", "Berlín"],
  ["독일", "Německo"],
  ["뉴델리", "Nové Dillí"],
  ["인도", "Indie"],
  ["모스크바", "Moskva"],
  ["러시아", "Rusko"],
  ["체코", "Česko"],
  ["프라하", "Praha"],
  ["전체 화면", "Celá obrazovka"],
  ["알람 시간을 선택해 주세요.", "Vyberte čas buzení."],
  ["집중 세션 · 1회차", "Soustředění · 1. kolo"],
  ["세션 ·", "Kolo ·"],
  ["날짜를 확인해 주세요.", "Zkontrolujte datum."],
  ["중국 · 베이징", "Čína · Peking"],
  ["날짜와 시간을 입력해 주세요.", "Zadejte datum a čas."],
  ["LOCAL TIME / ", "MÍSTNÍ ČAS / "],
  ["STUDY · FOCUS · EVERYDAY", "STUDIUM · SOUSTŘEDĚNÍ · KAŽDÝ DEN"],
  ["A LITTLE MORE ON TIME", "VÍC ČASU NA TO PODSTATNÉ"],
  ["01 — MAKE TIME YOURS", "01 — VYUŽIJTE SVŮJ ČAS"],
  ["01 / SEE", "01 / ČAS"],
  ["02 / FOCUS", "02 / SOUSTŘEDĚNÍ"],
  ["03 / CONNECT", "03 / SPOJENÍ"],
  ["01 — WORLD CLOCK", "01 — SVĚTOVÉ HODINY"],
  ["02 — TIME TOOLS", "02 — HODINY A ČASOVAČE"],
]);
const czechKeys = [...czechLabels.keys()].sort((a, b) => b.length - a.length);
function translateCzech(value) {
  if (czechLabels.has(value)) return czechLabels.get(value);
  for (const key of czechKeys) value = value.split(key).join(czechLabels.get(key));
  return value;
}
const portugueseNames = new Map([["스페인", "Espanha"], ["마드리드", "Madri"], ["독일", "Alemanha"], ["베를린", "Berlim"], ["인도", "Índia"], ["뉴델리", "Nova Délhi"], ["러시아", "Rússia"], ["모스크바", "Moscou"], ["체코", "Tchéquia"], ["프라하", "Praga"], ["중국", "China"], ["베이징", "Pequim"], ["서울", "Seul"], ["대한민국", "Coreia do Sul"], ["도쿄", "Tóquio"], ["일본", "Japão"], ["싱가포르", "Singapura"], ["아랍에미리트", "Emirados Árabes Unidos"], ["두바이", "Dubai"], ["영국", "Reino Unido"], ["런던", "Londres"], ["미국", "Estados Unidos"], ["뉴욕", "Nova York"], ["프랑스", "França"], ["파리", "Paris"], ["브라질", "Brasil"], ["상파울루", "São Paulo"], ["호주", "Austrália"], ["시드니", "Sydney"], ["홍콩", "Hong Kong"], ["태국", "Tailândia"], ["방콕", "Bangkok"], ["미국 서부", "Costa Oeste dos EUA"], ["로스앤젤레스", "Los Angeles"]]);
function legacyTranslate(value, siteLang){if(typeof value!=='string')return value;if(siteLang==='pt'){for(const [source,target] of portugueseNames)value=value.split(source).join(target)}if(siteLang==='cs')return translateCzech(value);const exact=exactLabels.get(value)?.[siteLang];if(exact)return exact;let out=value;for(const key of phraseKeys){const translated=extraTranslations[key]?.[siteLang]||phrases[key][siteLang]||(siteLang!=='ko'?phrases[key].en:null);if(translated)out=out.split(key).join(translated)}return out}
const dateDescriptions = {"ko":"오늘부터 선택한 목표일까지 남은 일수를 확인하세요. 여행, 시험, 기념일을 준비할 때 사용할 수 있습니다.","en":"See how many calendar days remain from today to a selected date. Use it to plan a trip, exam, or anniversary.","ja":"今日から選んだ日までの日数を確認できます。旅行や試験、記念日の準備に使えます。","zh":"查看从今天到所选日期还剩多少天，可用于规划旅行、考试或纪念日。","es":"Consulta los días que faltan desde hoy hasta una fecha elegida. Úsalo para preparar viajes, exámenes o aniversarios.","fr":"Voyez le nombre de jours entre aujourd’hui et la date choisie. Utile pour préparer un voyage, un examen ou un anniversaire.","pt":"Veja quantos dias faltam de hoje até a data escolhida. Use para planejar viagens, provas ou aniversários.","de":"Sehen Sie, wie viele Kalendertage von heute bis zum gewählten Datum verbleiben. Für Reisen, Prüfungen oder Jahrestage.","hi":"आज से चुनी गई तारीख तक बचे दिनों की संख्या देखें। यात्रा, परीक्षा या सालगिरह की योजना में उपयोग करें।","ru":"Узнайте число дней от сегодняшней даты до выбранной. Подходит для планирования поездки, экзамена или годовщины.","cs":"Zjistěte počet dní od dneška do vybraného data. Hodí se pro plánování cesty, zkoušky nebo výročí."};
const supplemental = typeof module === 'object' && module.exports ? require('./localization-data.js') : root.clockDodoLocalizationData;
const supplementalKeys = Object.keys(supplemental.rows).sort((a,b) => b.length - a.length);
const decorativeAliases = {'시계와 시간 도구':'CLOCK & TIME TOOLS','현지 시각 /':'LOCAL TIME /','시간을 더 알차게':'A LITTLE MORE ON TIME','01 — 나만의 시간':'01 — MAKE TIME YOURS','01 / 확인':'01 / SEE','02 / 집중':'02 / FOCUS','03 / 연결':'03 / CONNECT','01 — 세계 시계':'01 — WORLD CLOCK','02 — 시간 도구':'02 — TIME TOOLS','공부 · 집중 · 일상':'STUDY · FOCUS · EVERYDAY'};
function translate(value, siteLang) {
  if (typeof value !== 'string' || siteLang === 'ko') return legacyTranslate(value, siteLang);
  const index = supplemental.langs.indexOf(siteLang);
  if (index < 0) return legacyTranslate(value, siteLang);
  const exact = supplemental.rows[decorativeAliases[value] || value];
  if (exact) return exact[index];
  let result = legacyTranslate(value, siteLang);
  if (/[가-힣]/.test(result)) {
    for (const key of supplementalKeys) {
      if (/[가-힣]/.test(key)) result = result.split(key).join(supplemental.rows[key][index]);
    }
  }
  return result;
}
const locale = { languageNames, seoText, translate, dateDescriptions };
if (typeof module === 'object' && module.exports) module.exports = locale;
else root.clockDodoLocale = locale;
})(globalThis);

