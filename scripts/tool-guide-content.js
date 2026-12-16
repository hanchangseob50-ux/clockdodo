'use strict';

// Editorial examples and instructions for each tool and language.
module.exports = {
  "slugs": [
    "online-clock",
    "digital-clock",
    "analog-clock",
    "flip-clock",
    "online-alarm-clock",
    "countdown-timer",
    "stopwatch-online",
    "world-clock",
    "time-zone-converter",
    "pomodoro-timer",
    "date-countdown"
  ],
  "labels": {
    "ko": [
      "사용 절차",
      "주의할 점",
      "관련 시간 가이드",
      "/learn/"
    ],
    "en": [
      "Steps",
      "Keep in mind",
      "Related time guides",
      "/en/learn/"
    ],
    "ja": [
      "手順",
      "注意点",
      "詳しいガイド（英語）",
      "/en/learn/"
    ],
    "zh": [
      "操作步骤",
      "注意事项",
      "详细指南（英语）",
      "/en/learn/"
    ],
    "es": [
      "Pasos",
      "Ten en cuenta",
      "Guías detalladas (inglés)",
      "/en/learn/"
    ],
    "fr": [
      "Étapes",
      "À retenir",
      "Guides détaillés (anglais)",
      "/en/learn/"
    ],
    "pt-br": [
      "Etapas",
      "Atenção",
      "Guias detalhados (inglês)",
      "/en/learn/"
    ],
    "de": [
      "Schritte",
      "Hinweis",
      "Ausführliche Ratgeber (Englisch)",
      "/en/learn/"
    ],
    "hi": [
      "चरण",
      "ध्यान दें",
      "विस्तृत मार्गदर्शिका (अंग्रेज़ी)",
      "/en/learn/"
    ],
    "ru": [
      "Шаги",
      "Важно",
      "Подробные руководства (английский)",
      "/en/learn/"
    ],
    "cs": [
      "Postup",
      "Upozornění",
      "Podrobné návody (anglicky)",
      "/en/learn/"
    ]
  },
  "core": {
    "ko": [
      [
        "책상 옆에 현재 시각을 크게 띄워 두면 작업 중 휴대전화를 확인하지 않아도 됩니다.",
        [
          "온라인 시계를 열고 디지털, 아날로그, 플립 중 읽기 편한 표시를 고릅니다.",
          "전체 화면을 눌러 화면을 넓힙니다. 전체 화면에서 나오려면 Esc 키를 누릅니다.",
          "화면 날짜가 오늘인지 기기의 날짜와 함께 확인합니다."
        ],
        "표시 시각은 기기 시계를 따릅니다. 시간대가 틀리면 기기 설정을 확인하세요."
      ],
      [
        "발표 시작 시각을 보려면 숫자 표시가 멀리서 읽기 편합니다.",
        [
          "디지털 시계를 열어 시·분·초를 확인합니다.",
          "전체 화면을 눌러 발표 자료 옆 화면이나 별도 모니터에 표시합니다.",
          "기기 날짜와 시간대가 발표 장소에 맞는지 확인합니다."
        ],
        "초가 표시되어도 표준시 오차가 측정되는 것은 아닙니다."
      ],
      [
        "시침과 분침의 위치로 회의 종료까지 남은 시간을 가늠할 때 유용합니다.",
        [
          "아날로그 시계를 열고 시침과 분침 위치를 확인합니다.",
          "예를 들어 10시 20분에 시작해 11시에 끝나는 회의라면 분침이 12로 돌아오는 시점을 봅니다.",
          "큰 화면이 필요하면 전체 화면을 선택하고 Esc로 돌아옵니다."
        ],
        "시계는 경과 시간이나 남은 시간을 자동 계산하지 않습니다. 정확한 경과 시간은 스톱워치를 쓰세요."
      ],
      [
        "플립 시계는 숫자가 넘어가는 모습을 보여 주어 책상용 시계로 쓸 수 있습니다.",
        [
          "플립 시계를 열고 현재 시·분 표시를 확인합니다.",
          "전체 화면을 선택해 숫자 크기가 보기 편한지 확인합니다.",
          "기기 시간을 바꾼 뒤 표시가 이상하다면 페이지를 다시 열고 시간대 설정을 확인합니다."
        ],
        "숫자 전환 효과는 기기 시각을 표현합니다. 별도의 표준시 서버에 연결하지 않습니다."
      ],
      [
        "예를 들어 오후 3시 10분에 물을 마시도록 알림을 설정할 수 있습니다.",
        [
          "알람 시계에서 15:10을 입력하고 필요하면 이름을 적습니다.",
          "알람 추가를 누르고 목록에서 활성 상태를 확인합니다.",
          "탭을 열어 두고 기기 음량과 무음 설정을 확인합니다. 먼저 2분 뒤 시험 알람을 설정해 보세요."
        ],
        "탭을 닫거나 기기가 절전 상태가 되면 울리지 않을 수 있습니다. 중요한 일정은 기기 알람에도 등록하세요."
      ],
      [
        "차를 3분 30초 우릴 때 카운트다운으로 남은 시간을 볼 수 있습니다.",
        [
          "분에 3, 초에 30을 입력합니다.",
          "시작을 누르고 남은 시간이 줄어드는지 확인합니다.",
          "잠깐 멈추려면 일시정지를 누르고, 다시 시작하거나 초기화합니다."
        ],
        "탭이 백그라운드에 있으면 종료 알림이 늦을 수 있습니다. 요리 중에는 화면과 소리 상태를 확인하세요."
      ],
      [
        "세 바퀴 기록을 비교하려면 스톱워치의 랩을 이용합니다.",
        [
          "시작을 눌러 첫 바퀴를 측정합니다.",
          "각 바퀴가 끝날 때 랩을 눌러 기록을 남깁니다.",
          "일시정지 후 랩 목록을 읽고 필요한 값은 초기화 전에 기록합니다."
        ],
        "랩 목록은 시작부터 각 지점까지의 누적 시간입니다. 예를 들어 01:12와 02:25의 차이는 두 번째 구간 01:13입니다. 랩은 실행 중에만 기록할 수 있습니다."
      ],
      [
        "서울과 뉴욕 팀의 현재 근무 시간을 비교할 때 세계 시계를 열어 둡니다.",
        [
          "세계 시계에서 도시 선택 목록을 엽니다.",
          "필요한 도시를 골라 도시 추가를 누릅니다.",
          "각 도시 카드의 시각과 날짜를 함께 읽습니다. 다른 도시도 같은 순서로 추가합니다."
        ],
        "도시 설정은 현재 브라우저에 저장됩니다. 미래 날짜의 회의는 시간대 변환기를 이용하세요."
      ],
      [
        "서울 오전 9시 회의가 뉴욕에서는 전날 저녁일 수 있습니다. 날짜를 지정해 계산하세요.",
        [
          "출발 도시 현지 날짜와 시각을 입력하고 출발 도시를 서울로 고릅니다.",
          "도착 도시를 뉴욕으로 선택하고 변환을 누릅니다.",
          "2026년 1월 15일 09:00 서울은 뉴욕 1월 14일 19:00입니다. 7월 15일 09:00 서울은 뉴욕 7월 14일 20:00입니다."
        ],
        "서머타임 때문에 시차가 달라집니다. 초대장에 양쪽 날짜와 도시를 적으세요."
      ],
      [
        "공부 2시간을 집중 25분과 휴식 5분으로 나누어 진행할 수 있습니다.",
        [
          "뽀모도로에서 집중 25분, 휴식 5분을 확인합니다.",
          "시작을 눌러 한 회차를 진행하고 휴식으로 전환되는지 봅니다.",
          "네 회차는 집중 100분과 휴식 20분으로 총 120분입니다. 마지막 휴식까지 포함할지 정하세요."
        ],
        "탭이 멈추거나 기기가 잠들면 구간 알림이 늦을 수 있습니다."
      ],
      [
        "휴가 날짜까지 며칠 남았는지 날짜 카운트다운으로 확인합니다.",
        [
          "목표 날짜를 고르고 필요하면 날짜 이름을 적습니다.",
          "계산하기를 누르고 남은 일수를 확인합니다.",
          "예를 들어 오늘이 6월 10일이고 목표가 6월 15일이면 날짜 차이는 5일입니다."
        ],
        "기기 날짜가 틀리면 남은 일수도 달라집니다. 자정 이후에는 다시 계산하세요."
      ]
    ],
    "en": [
      [
        "Keep the current time visible beside your work so you can check it without reaching for your phone.",
        [
          "Open the online clock and choose digital, analog, or flip display.",
          "Select full screen for a larger view. Press Esc to leave full screen.",
          "Compare the displayed date with your device date."
        ],
        "The display follows your device clock. Check device settings if the time zone is wrong."
      ],
      [
        "Large digits make a presentation start time easier to read from across a room.",
        [
          "Open the digital clock and check hours, minutes, and seconds.",
          "Select full screen to enlarge the display on a separate monitor.",
          "Confirm that the device date and time zone match the presentation location."
        ],
        "Showing seconds does not measure accuracy against a time standard."
      ],
      [
        "The hands can help you see where you are in an hour-long meeting.",
        [
          "Open the analog clock and locate the hour and minute hands.",
          "For a meeting from 10:20 to 11:00, watch the minute hand approach 12.",
          "Select full screen for a larger view and press Esc to return."
        ],
        "The clock does not calculate elapsed or remaining time. Use the stopwatch for elapsed time."
      ],
      [
        "A flip display can serve as a desk clock with a visible change as the digits advance.",
        [
          "Open the flip clock and read the current hours and minutes.",
          "Select full screen and check whether the digits are easy to read.",
          "If the time looks wrong after changing device settings, reopen the page and check the time zone."
        ],
        "The transition displays device time. It does not connect to a separate time-standard server."
      ],
      [
        "For example, set a reminder to take a break at 3:10 p.m.",
        [
          "Enter 15:10 in the alarm clock and add an optional label.",
          "Select Add alarm and check that it is enabled in the list.",
          "Keep the tab open and check volume and silent mode. Try a test alarm two minutes ahead first."
        ],
        "A closed tab or sleeping device can prevent an alarm from ringing. Add a device alarm for important events."
      ],
      [
        "Use a countdown to steep tea for three minutes and thirty seconds.",
        [
          "Enter 3 minutes and 30 seconds.",
          "Select Start and watch the remaining time decrease.",
          "Pause if needed, then resume or reset the timer."
        ],
        "An alert can be delayed in a background tab. Check the screen and sound during cooking."
      ],
      [
        "Use laps to compare the times for three circuits.",
        [
          "Select Start at the beginning of the first circuit.",
          "Select Lap at the end of each circuit.",
          "Pause and read the lap list. Record any values you need before resetting."
        ],
        "Lap entries show elapsed time since the start. For example, 02:25 minus 01:12 gives a second interval of 01:13. Record laps while the stopwatch is running."
      ],
      [
        "Compare current working hours for teams in Seoul and New York with the world clock.",
        [
          "Open the city selection list.",
          "Choose a city and select Add city.",
          "Read the time and date on each card. Repeat for other cities."
        ],
        "City choices are stored in this browser. Use the converter for a future meeting date."
      ],
      [
        "A 9:00 a.m. meeting in Seoul can be the previous evening in New York. Enter the event date to calculate it.",
        [
          "Enter the source city's local date and time, then choose Seoul as the source.",
          "Choose New York as the destination and select Convert.",
          "January 15, 2026 at 09:00 in Seoul is January 14 at 19:00 in New York. July 15 at 09:00 is July 14 at 20:00 in New York."
        ],
        "Daylight saving changes the offset. Include both dates and cities in the invitation."
      ],
      [
        "Divide two hours of study into focus periods of 25 minutes and breaks of 5 minutes.",
        [
          "Open Pomodoro and check the focus and break durations.",
          "Select Start and follow the change from focus to break.",
          "Four rounds contain 100 minutes of focus and 20 minutes of breaks, including the final break."
        ],
        "A suspended tab or sleeping device can delay phase alerts."
      ],
      [
        "Use the date countdown to see how many days remain until a vacation.",
        [
          "Choose the target date and optionally enter a name.",
          "Select Calculate and read the remaining days.",
          "If today is June 10 and the target is June 15, the calendar-date difference is five days."
        ],
        "An incorrect device date changes the result. Recalculate after midnight."
      ]
    ]
  },
  "localized": {
    "ja": [
      [
        "机の横に現在時刻を表示して作業中に確認できます。",
        "表示形式を選び、全画面を押します。Esc キーで戻れます。"
      ],
      [
        "発表時刻は大きな数字で確認しやすくなります。",
        "デジタル時計を開き、全画面で時・分・秒を確認します。端末の時間帯も確認してください。"
      ],
      [
        "会議が10時20分から11時までなら、分針が12に近づく様子を確認できます。",
        "アナログ時計を開き、時針と分針を確認します。必要なら全画面にします。"
      ],
      [
        "机上の時計として数字の切り替わりを確認できます。",
        "フリップ時計を開き、全画面で表示を確認します。時刻が違う場合は端末の時間帯を確認します。"
      ],
      [
        "15時10分の休憩を知らせる例です。",
        "時刻に15:10を入力し、名前を付けてアラームを追加します。タブを開いたまま音量を確認します。"
      ],
      [
        "紅茶を3分30秒蒸らす場合に使えます。",
        "3分30秒を入力して開始します。必要に応じて一時停止またはリセットします。"
      ],
      [
        "3周の時間を比べるにはラップを記録します。",
        "開始を押し、各周の終わりにラップを押します。リセット前に記録を確認します。"
      ],
      [
        "ソウルとニューヨークの現在時刻を比較できます。",
        "都市を選択して追加し、各カードの日付と時刻を確認します。"
      ],
      [
        "ソウルの9時はニューヨークでは前日になる場合があります。",
        "出発地の日時と到着地を選んで変換します。夏時間で差が変わるため日付も確認します。"
      ],
      [
        "2時間の勉強を25分の集中と5分の休憩に分けられます。",
        "集中と休憩の長さを確認して開始します。4回で集中100分、休憩20分です。"
      ],
      [
        "旅行までの日数を調べられます。",
        "目標日を選んで計算します。6月10日から15日までは5日です。"
      ]
    ],
    "zh": [
      [
        "在工作时把当前时间放在桌面旁，方便随时查看。",
        "选择数字、指针或翻页样式并进入全屏。按 Esc 退出。"
      ],
      [
        "演示开始时间用大数字更容易看清。",
        "打开数字时钟并进入全屏，检查设备日期和时区。"
      ],
      [
        "会议从10:20到11:00时，可以观察分针接近12的位置。",
        "打开指针时钟，找到时针和分针，必要时进入全屏。"
      ],
      [
        "翻页时钟适合作为桌面时钟显示时间变化。",
        "打开翻页时钟并调整为全屏。时间不对时检查设备时区。"
      ],
      [
        "例如设置15:10的休息提醒。",
        "输入15:10和可选名称，添加闹钟。保持页面打开并检查音量。"
      ],
      [
        "泡茶3分30秒时可使用倒计时。",
        "输入3分30秒后开始。需要时暂停或重置。"
      ],
      [
        "用计圈功能比较三圈的用时。",
        "开始秒表，每圈结束时点击计圈。重置前查看记录。"
      ],
      [
        "可以比较首尔和纽约的当前时间。",
        "选择城市并添加，查看每张卡片上的日期和时间。"
      ],
      [
        "首尔上午9点可能是纽约前一天晚上。",
        "输入出发城市的日期和时间，选择到达城市并转换。夏令时会改变时差。"
      ],
      [
        "两小时学习可分为25分钟专注和5分钟休息。",
        "确认专注和休息时长后开始。四轮共100分钟专注、20分钟休息。"
      ],
      [
        "可以查看距离假期还有多少天。",
        "选择目标日期并计算。例如6月10日到15日相差5天。"
      ]
    ],
    "es": [
      [
        "Mantén la hora visible junto al escritorio mientras trabajas.",
        "Elige el reloj digital, analógico o de solapas y abre la pantalla completa. Pulsa Esc para salir."
      ],
      [
        "Los números grandes facilitan ver la hora de una presentación. ",
        "Abre el reloj digital, usa pantalla completa y revisa la zona horaria del dispositivo."
      ],
      [
        "En una reunión de 10:20 a 11:00 puedes observar cómo el minutero llega al 12. ",
        "Abre el reloj analógico y localiza las agujas de horas y minutos."
      ],
      [
        "El reloj de solapas muestra el cambio de dígitos en el escritorio. ",
        "Abre el reloj, selecciona pantalla completa y revisa la zona del dispositivo si la hora difiere."
      ],
      [
        "Por ejemplo, programa un descanso a las 15:10. ",
        "Introduce 15:10, añade un nombre y guarda la alarma. Mantén la pestaña abierta y revisa el volumen."
      ],
      [
        "Una infusión de 3 minutos y 30 segundos se puede medir con la cuenta atrás. ",
        "Introduce 3 minutos y 30 segundos, inicia y pausa o reinicia cuando sea necesario."
      ],
      [
        "Compara tres vueltas con la función de vueltas del cronómetro. ",
        "Inicia el cronómetro y pulsa Vuelta al final de cada circuito. Revisa los registros antes de reiniciar."
      ],
      [
        "Compara la hora actual en Seúl y Nueva York. ",
        "Selecciona una ciudad, añádela y lee la fecha y hora de cada tarjeta."
      ],
      [
        "Las 9:00 en Seúl pueden ser la tarde anterior en Nueva York. ",
        "Introduce fecha y hora de origen, elige ambas ciudades y convierte. El horario de verano cambia la diferencia."
      ],
      [
        "Dos horas de estudio se pueden dividir en bloques de 25 minutos y descansos de 5. ",
        "Revisa las duraciones e inicia Pomodoro. Cuatro rondas suman 100 minutos de trabajo y 20 de descanso."
      ],
      [
        "Consulta los días que faltan para las vacaciones. ",
        "Elige la fecha y calcula. Del 10 al 15 de junio hay cinco días."
      ]
    ],
    "fr": [
      [
        "Gardez l’heure visible sur votre bureau pendant le travail. ",
        "Choisissez le cadran numérique, analogique ou à volets, puis le plein écran. Échap permet de revenir."
      ],
      [
        "De grands chiffres facilitent la lecture de l’heure pendant une présentation. ",
        "Ouvrez l’horloge numérique en plein écran et vérifiez le fuseau de l’appareil."
      ],
      [
        "Pour une réunion de 10 h 20 à 11 h, observez l’aiguille des minutes approcher de 12. ",
        "Ouvrez l’horloge analogique et repérez les aiguilles."
      ],
      [
        "Une horloge à volets permet de voir défiler les chiffres sur le bureau. ",
        "Ouvrez-la en plein écran et vérifiez le fuseau de l’appareil si l’heure semble incorrecte."
      ],
      [
        "Par exemple, programmez une pause à 15 h 10. ",
        "Saisissez 15:10, ajoutez une étiquette et activez l’alarme. Gardez l’onglet ouvert et vérifiez le volume."
      ],
      [
        "Mesurez une infusion de 3 minutes 30 secondes. ",
        "Saisissez 3 minutes et 30 secondes, démarrez puis mettez en pause ou réinitialisez si nécessaire."
      ],
      [
        "Comparez trois tours grâce aux temps intermédiaires. ",
        "Démarrez le chronomètre et marquez chaque tour. Consultez les valeurs avant la remise à zéro."
      ],
      [
        "Comparez l’heure actuelle à Séoul et à New York. ",
        "Sélectionnez une ville, ajoutez-la et lisez la date et l’heure de chaque carte."
      ],
      [
        "Il peut être la veille à New York lorsqu’il est 9 h à Séoul. ",
        "Saisissez la date et l’heure de départ, choisissez les villes et convertissez. L’heure d’été modifie le décalage."
      ],
      [
        "Répartissez deux heures d’étude en périodes de 25 minutes et pauses de 5 minutes. ",
        "Vérifiez les durées puis démarrez. Quatre cycles donnent 100 minutes de travail et 20 de pause."
      ],
      [
        "Calculez le nombre de jours avant les vacances. ",
        "Choisissez la date et lancez le calcul. Du 10 au 15 juin, il reste cinq jours."
      ]
    ],
    "pt-br": [
      [
        "Deixe a hora visível na mesa enquanto trabalha. ",
        "Escolha o relógio digital, analógico ou de virar e use a tela cheia. Pressione Esc para sair."
      ],
      [
        "Números grandes ajudam a ver a hora de uma apresentação. ",
        "Abra o relógio digital em tela cheia e confira o fuso do dispositivo."
      ],
      [
        "Numa reunião das 10h20 às 11h, observe o ponteiro dos minutos chegar ao 12. ",
        "Abra o relógio analógico e identifique os ponteiros."
      ],
      [
        "O relógio de virar mostra a mudança dos números na mesa. ",
        "Abra-o em tela cheia e confira o fuso do dispositivo se a hora estiver errada."
      ],
      [
        "Por exemplo, programe uma pausa às 15h10. ",
        "Digite 15:10, adicione um nome e crie o alarme. Mantenha a aba aberta e confira o volume."
      ],
      [
        "Marque 3 minutos e 30 segundos para preparar chá. ",
        "Informe minutos e segundos, inicie e pause ou reinicie quando necessário."
      ],
      [
        "Compare três voltas usando a função de volta. ",
        "Inicie o cronômetro e marque cada volta. Confira os registros antes de zerar."
      ],
      [
        "Compare a hora atual em Seul e Nova York. ",
        "Selecione e adicione uma cidade, depois leia a data e a hora de cada cartão."
      ],
      [
        "Às 9h em Seul pode ser o dia anterior em Nova York. ",
        "Informe a data e hora de origem, escolha as cidades e converta. O horário de verão altera a diferença."
      ],
      [
        "Divida duas horas de estudo em sessões de 25 minutos e pausas de 5. ",
        "Confira as durações e inicie. Quatro ciclos somam 100 minutos de foco e 20 de pausa."
      ],
      [
        "Veja quantos dias faltam para as férias. ",
        "Escolha a data e calcule. De 10 a 15 de junho são cinco dias."
      ]
    ],
    "de": [
      [
        "Lassen Sie die Uhrzeit beim Arbeiten auf dem Schreibtisch sichtbar. ",
        "Wählen Sie Digital-, Analog- oder Flip-Uhr und den Vollbildmodus. Mit Esc verlassen Sie ihn."
      ],
      [
        "Große Ziffern helfen, den Beginn einer Präsentation zu erkennen. ",
        "Öffnen Sie die Digitaluhr im Vollbild und prüfen Sie die Zeitzone des Geräts."
      ],
      [
        "Bei einer Besprechung von 10:20 bis 11:00 sehen Sie den Minutenzeiger zur 12 wandern. ",
        "Öffnen Sie die analoge Uhr und erkennen Sie Stunden- und Minutenzeiger."
      ],
      [
        "Die Flip-Uhr zeigt den Wechsel der Ziffern am Arbeitsplatz. ",
        "Öffnen Sie die Uhr im Vollbild und prüfen Sie bei falscher Zeit die Gerätezeitzone."
      ],
      [
        "Stellen Sie etwa für 15:10 eine Pause ein. ",
        "Geben Sie 15:10 und optional einen Namen ein. Fügen Sie den Wecker hinzu und lassen Sie den Tab geöffnet."
      ],
      [
        "Messen Sie drei Minuten und 30 Sekunden für Tee. ",
        "Geben Sie Minuten und Sekunden ein, starten Sie und pausieren oder setzen Sie bei Bedarf zurück."
      ],
      [
        "Vergleichen Sie drei Runden mit der Rundenfunktion. ",
        "Starten Sie die Stoppuhr und markieren Sie jede Runde. Prüfen Sie die Werte vor dem Zurücksetzen."
      ],
      [
        "Vergleichen Sie die aktuelle Uhrzeit in Seoul und New York. ",
        "Wählen Sie eine Stadt, fügen Sie sie hinzu und lesen Sie Datum und Uhrzeit der Karten."
      ],
      [
        "9 Uhr in Seoul kann in New York auf den Vorabend fallen. ",
        "Geben Sie Datum und Uhrzeit am Ausgangsort ein, wählen Sie beide Städte und rechnen Sie um. Die Sommerzeit ändert den Abstand."
      ],
      [
        "Teilen Sie zwei Stunden Lernen in 25 Minuten Fokus und 5 Minuten Pause. ",
        "Prüfen Sie die Zeiten und starten Sie. Vier Runden ergeben 100 Minuten Fokus und 20 Minuten Pause."
      ],
      [
        "Ermitteln Sie die Tage bis zum Urlaub. ",
        "Wählen Sie das Zieldatum und berechnen Sie. Vom 10. bis 15. Juni sind es fünf Tage."
      ]
    ],
    "hi": [
      [
        "काम करते समय मेज पर वर्तमान समय दिखाई दे सकता है।",
        "डिजिटल, एनालॉग या फ्लिप घड़ी चुनें और पूर्ण स्क्रीन खोलें। बाहर आने के लिए Esc दबाएँ।"
      ],
      [
        "बड़े अंक प्रस्तुति का समय पढ़ने में मदद करते हैं।",
        "डिजिटल घड़ी पूर्ण स्क्रीन में खोलें और डिवाइस का समय क्षेत्र जाँचें।"
      ],
      [
        "10:20 से 11:00 की बैठक में मिनट की सुई को 12 की ओर जाते देखें।",
        "एनालॉग घड़ी खोलकर घंटे और मिनट की सुइयाँ पहचानें।"
      ],
      [
        "फ्लिप घड़ी मेज पर बदलते अंक दिखाती है।",
        "इसे पूर्ण स्क्रीन में खोलें और गलत समय पर डिवाइस का समय क्षेत्र जाँचें।"
      ],
      [
        "उदाहरण के लिए 15:10 पर विश्राम का अलार्म लगाएँ।",
        "समय और वैकल्पिक नाम डालकर अलार्म जोड़ें। टैब खुला रखें और आवाज़ जाँचें।"
      ],
      [
        "चाय के लिए 3 मिनट 30 सेकंड का समय रखें।",
        "मिनट और सेकंड डालकर शुरू करें। जरूरत पर रोकें या रीसेट करें।"
      ],
      [
        "तीन चक्करों की तुलना लैप से करें।",
        "स्टॉपवॉच शुरू करें और हर चक्कर पर लैप दबाएँ। रीसेट से पहले रिकॉर्ड देखें।"
      ],
      [
        "सियोल और न्यूयॉर्क का वर्तमान समय तुलना करें।",
        "शहर चुनकर जोड़ें और प्रत्येक कार्ड की तारीख और समय देखें।"
      ],
      [
        "सियोल में सुबह 9 बजे न्यूयॉर्क में पिछली शाम हो सकती है।",
        "मूल तारीख और समय डालें, दोनों शहर चुनें और बदलें। डेलाइट सेविंग से अंतर बदलता है।"
      ],
      [
        "दो घंटे की पढ़ाई में 25 मिनट ध्यान और 5 मिनट विश्राम रखें।",
        "समय जाँचकर शुरू करें। चार चक्र में 100 मिनट पढ़ाई और 20 मिनट विश्राम होता है।"
      ],
      [
        "छुट्टी तक बचे दिनों की गणना करें।",
        "लक्ष्य तारीख चुनकर गणना करें। 10 से 15 जून तक पाँच दिन हैं।"
      ]
    ],
    "ru": [
      [
        "Оставьте текущее время на экране рядом с рабочим местом. ",
        "Выберите цифровые, стрелочные или перекидные часы и полный экран. Для выхода нажмите Esc."
      ],
      [
        "Крупные цифры помогут увидеть время начала презентации. ",
        "Откройте цифровые часы в полном экране и проверьте часовой пояс устройства."
      ],
      [
        "На встрече с 10:20 до 11:00 удобно наблюдать за минутной стрелкой у отметки 12. ",
        "Откройте стрелочные часы и найдите часовую и минутную стрелки."
      ],
      [
        "Перекидные часы показывают смену цифр на рабочем столе. ",
        "Откройте их в полном экране и проверьте часовой пояс устройства при расхождении."
      ],
      [
        "Например, назначьте перерыв на 15:10. ",
        "Введите 15:10, при желании укажите название и добавьте будильник. Оставьте вкладку открытой и проверьте звук."
      ],
      [
        "Отмерьте 3 минуты 30 секунд для заваривания чая. ",
        "Введите минуты и секунды, запустите отсчёт и при необходимости поставьте на паузу или сбросьте."
      ],
      [
        "Сравните три круга с помощью отметок кругов. ",
        "Запустите секундомер и отмечайте конец каждого круга. Просмотрите значения до сброса."
      ],
      [
        "Сравните текущее время в Сеуле и Нью-Йорке. ",
        "Выберите и добавьте город, затем прочитайте дату и время на каждой карточке."
      ],
      [
        "В 9 утра в Сеуле в Нью-Йорке может быть предыдущий вечер. ",
        "Введите дату и время отправления, выберите города и преобразуйте. Летнее время меняет разницу."
      ],
      [
        "Разделите два часа занятий на 25 минут работы и 5 минут отдыха. ",
        "Проверьте длительность и запустите таймер. Четыре цикла дают 100 минут работы и 20 минут отдыха."
      ],
      [
        "Узнайте число дней до отпуска. ",
        "Выберите дату и рассчитайте. С 10 до 15 июня остаётся пять дней."
      ]
    ],
    "cs": [
      [
        "Nechte si aktuální čas zobrazený vedle práce na stole. ",
        "Vyberte digitální, analogové nebo překlopné hodiny a zapněte celou obrazovku. Zpět se vrátíte klávesou Esc."
      ],
      [
        "Velké číslice usnadní čtení času při prezentaci. ",
        "Otevřete digitální hodiny na celou obrazovku a zkontrolujte pásmo zařízení."
      ],
      [
        "Při schůzce od 10:20 do 11:00 sledujte minutovou ručičku směřující k 12. ",
        "Otevřete analogové hodiny a najděte hodinovou a minutovou ručičku."
      ],
      [
        "Překlopné hodiny zobrazují změny číslic na pracovním stole. ",
        "Otevřete je na celou obrazovku a při nesprávném čase zkontrolujte pásmo zařízení."
      ],
      [
        "Například nastavte přestávku na 15:10. ",
        "Zadejte 15:10, případně název, a přidejte budík. Nechte kartu otevřenou a zkontrolujte hlasitost."
      ],
      [
        "Odpočítejte 3 minuty a 30 sekund při louhování čaje. ",
        "Zadejte minuty a sekundy, spusťte odpočet a podle potřeby jej pozastavte nebo vynulujte."
      ],
      [
        "Porovnejte tři kola pomocí mezičasů. ",
        "Spusťte stopky a na konci každého kola zaznamenejte mezičas. Před vynulováním si údaje přečtěte."
      ],
      [
        "Porovnejte aktuální čas v Soulu a New Yorku. ",
        "Vyberte a přidejte město, potom přečtěte datum a čas na kartách."
      ],
      [
        "V 9 ráno v Soulu může být v New Yorku předchozí večer. ",
        "Zadejte datum a čas výchozího města, vyberte obě města a převeďte čas. Letní čas mění rozdíl."
      ],
      [
        "Rozdělte dvě hodiny studia na 25 minut soustředění a 5 minut přestávky. ",
        "Zkontrolujte délky a spusťte časovač. Čtyři kola dají 100 minut práce a 20 minut přestávek."
      ],
      [
        "Zjistěte počet dnů do dovolené. ",
        "Vyberte cílové datum a vypočítejte rozdíl. Od 10. do 15. června je to pět dnů."
      ]
    ]
  },
  "alarmWarnings": {
    "ja": "タブを閉じたり端末がスリープしたりすると、鳴らないことがあります。重要な予定は端末のアラームにも登録してください。",
    "zh": "关闭标签页或设备休眠可能导致闹钟不响。重要事项请同时设置设备闹钟。",
    "es": "Si cierras la pestaña o el dispositivo se suspende, la alarma puede no sonar. Añade un aviso del dispositivo para eventos importantes.",
    "fr": "Un onglet fermé ou un appareil en veille peut empêcher l’alarme de sonner. Ajoutez une alarme sur l’appareil pour les événements importants.",
    "pt-br": "Se a aba for fechada ou o dispositivo dormir, o alarme pode não tocar. Use também um alarme do dispositivo para eventos importantes.",
    "de": "Bei geschlossenem Tab oder ruhendem Gerät kann der Wecker ausbleiben. Richten Sie für wichtige Termine auch einen Gerätealarm ein.",
    "hi": "टैब बंद होने या डिवाइस के स्लीप में जाने पर अलार्म नहीं बज सकता। ज़रूरी काम के लिए डिवाइस का अलार्म भी लगाएँ।",
    "ru": "При закрытой вкладке или спящем устройстве будильник может не сработать. Для важных событий добавьте системный будильник.",
    "cs": "Při zavřené kartě nebo uspání zařízení nemusí budík zaznít. Pro důležité události nastavte také budík zařízení."
  }
};
