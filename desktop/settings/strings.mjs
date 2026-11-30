import { translator } from "../shared/i18n.mjs";
/** Settings text (NS-1, NS-5), one table per locale. "Blinkling" is never translated. */
export const strings = {
  en: {
    title: "Settings",
    close: "Close",
    hotkey: "Capture hotkey",
    hotkeyHint: "Works from any app. Needs a modifier such as Alt or Ctrl.",
    hotkeyChange: "Change",
    hotkeyListening: "Press the new keys. Esc cancels.",
    hotkeySaved: "Saved",
    hotkeyInvalid: "That combination can't be used. Add a modifier key.",
    hotkeyClash: "Another app or the system already uses that. Try another.",
    hotkeyUnavailable: "Couldn't register that key. The old one still works.",
    pickKey: "Pick key",
    pickKeyHint: "Hold it and click to take what is under the pointer",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "Quit hotkey",
    quitKeyHint: "Closes Blink at once, even if it is stuck.",
    startWithClaude: "Start with Claude Code",
    startWithClaudeHint: "Open Blink when a Claude Code session starts",
    costumeEffects: "Costume effects",
    costumeEffectsHint:
      "Blink wears a piece for the chosen model and plays a short scene when it changes",
    idleGrumble: "Idle chatter",
    idleGrumbleHint:
      "After a quiet minute Blink says a short line from the edge. Off, it stays quiet",
    sayInbox: "Lines from other apps",
    sayInboxHint:
      "Other programs on this computer can hand Blink a short line to say, with up to three buttons. Shown as plain text and never sent to Claude",
    language: "Language",
    languageHint:
      "Every Blink window changes to the language you choose at once",
    languageSystem: "Same as the computer",
    help: "Help",
    helpWelcome: "Welcome tour",
    helpGuide: "Companion guide",
    helpAbout: "About",
    syncTitle: "Terminal sync",
    syncLine:
      "The flag lets Blink's chat and this terminal session see each other. Claude Code asks you to confirm it once. Without the flag Blink still works and answers from its own session.",
    hotkeyNone: "Not set",
    quitKeyOff:
      "The quit key could not be registered. Another app may hold it. Press Change and pick another key.",
    quitHelp:
      "Press {key} anywhere to close Blink at once, even if it is stuck.",
    version: "Version {version}",
  },
  "zh-TW": {
    title: "設定",
    close: "關閉",
    hotkey: "擷取快速鍵",
    hotkeyHint: "在任何程式都能用，需要 Alt 或 Ctrl 等修飾鍵。",
    hotkeyChange: "變更",
    hotkeyListening: "請按下新的按鍵，Esc 取消。",
    hotkeySaved: "已儲存",
    hotkeyInvalid: "這個組合不能用，請加上修飾鍵。",
    hotkeyClash: "其他程式或系統已經在用，請換一組。",
    hotkeyUnavailable: "無法註冊這組按鍵，原本的仍然有效。",
    pickKey: "選取鍵",
    pickKeyHint: "按住它再點一下，就能取用指標下的內容",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "結束快速鍵",
    quitKeyHint: "立刻關閉 Blink，就算它卡住也一樣。",
    startWithClaude: "隨 Claude Code 啟動",
    startWithClaudeHint: "Claude Code 開始工作階段時自動開啟 Blink",
    costumeEffects: "服裝特效",
    costumeEffectsHint:
      "依所選模型讓 Blink 穿上一件配件，切換時播放短短的變身動畫",
    idleGrumble: "閒置碎念",
    idleGrumbleHint: "安靜一分鐘後，Blink 會在邊緣說一句話。關閉後就不再說",
    sayInbox: "讓其他程式透過 Blink 說話",
    sayInboxHint:
      "這台電腦上的其他程式可以交給 Blink 一句話和最多三個按鈕。只當純文字顯示，不會傳給 Claude",
    language: "語言",
    languageHint: "選擇後所有 Blink 視窗會立刻改用該語言",
    languageSystem: "跟隨電腦",
    help: "說明",
    helpWelcome: "歡迎導覽",
    helpGuide: "夥伴指南",
    helpAbout: "關於",
    syncTitle: "終端機同步",
    syncLine:
      "這個旗標讓Blink的聊天和這個終端機工作階段能互相看到，Claude Code會請你確認一次，沒有旗標的話Blink照常運作，只是改由自己的工作階段回答。",
    hotkeyNone: "未設定",
    quitKeyOff:
      "結束快捷鍵註冊失敗，可能被其他程式佔用。按「變更」換一組按鍵。",
    quitHelp: "在任何地方按 {key}，就能立刻關閉 Blink，就算它卡住也一樣。",
    version: "版本 {version}",
  },
  "zh-CN": {
    title: "设置",
    close: "关闭",
    hotkey: "截取快捷键",
    hotkeyHint: "在任何程序都能用，需要 Alt 或 Ctrl 等修饰键。",
    hotkeyChange: "更改",
    hotkeyListening: "请按下新的按键，Esc 取消。",
    hotkeySaved: "已保存",
    hotkeyInvalid: "这个组合不能用，请加上修饰键。",
    hotkeyClash: "其他程序或系统已经在用，请换一组。",
    hotkeyUnavailable: "无法注册这组按键，原来的仍然有效。",
    pickKey: "选取键",
    pickKeyHint: "按住它再点一下，就能取用指针下的内容",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "退出快捷键",
    quitKeyHint: "立即关闭 Blink，即使它卡住了也一样。",
    startWithClaude: "随 Claude Code 启动",
    startWithClaudeHint: "Claude Code 开始会话时自动打开 Blink",
    costumeEffects: "服装特效",
    costumeEffectsHint:
      "按所选模型让 Blink 穿上一件配饰，切换时播放简短的变身动画",
    idleGrumble: "空闲碎碎念",
    idleGrumbleHint: "安静一分钟后，Blink 会在边缘说一句话。关闭后就不再说",
    sayInbox: "让其他程序通过 Blink 说话",
    sayInboxHint:
      "这台电脑上的其他程序可以交给 Blink 一句话和最多三个按钮。只作为纯文本显示，不会发给 Claude",
    language: "语言",
    languageHint: "选择后所有 Blink 窗口会立刻改用该语言",
    languageSystem: "跟随电脑",
    help: "帮助",
    helpWelcome: "欢迎导览",
    helpGuide: "伙伴指南",
    helpAbout: "关于",
    syncTitle: "终端同步",
    syncLine:
      "这个标志让Blink的聊天和这个终端会话能互相看到，Claude Code会请你确认一次，没有标志的话Blink照常运行，只是改由自己的会话回答。",
    hotkeyNone: "未设置",
    quitKeyOff: "结束快捷键注册失败，可能被其他程序占用。点“更改”换一组按键。",
    quitHelp: "在任何地方按 {key}，就能立即关闭 Blink，即使它卡住了也一样。",
    version: "版本 {version}",
  },
  ja: {
    title: "設定",
    close: "閉じる",
    hotkey: "キャプチャのショートカット",
    hotkeyHint:
      "どのアプリからでも使えます。Alt や Ctrl などの修飾キーが必要です。",
    hotkeyChange: "変更",
    hotkeyListening: "新しいキーを押してください。Esc で中止。",
    hotkeySaved: "保存しました",
    hotkeyInvalid: "この組み合わせは使えません。修飾キーを加えてください。",
    hotkeyClash:
      "ほかのアプリやシステムが使っています。別の組み合わせにしてください。",
    hotkeyUnavailable: "このキーを登録できませんでした。元のキーは使えます。",
    pickKey: "選択キー",
    pickKeyHint: "押したままクリックすると、ポインタの下のものを取り込みます",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "終了ショートカット",
    quitKeyHint: "固まっていても、すぐに Blink を閉じます。",
    startWithClaude: "Claude Code と一緒に起動",
    startWithClaudeHint: "Claude Code のセッション開始時に Blink を開きます",
    costumeEffects: "コスチューム演出",
    costumeEffectsHint:
      "選んだモデルに合わせて Blink が小物を身につけ、切り替え時に短い変身シーンを流します",
    idleGrumble: "ひとりごと",
    idleGrumbleHint:
      "1 分ほど静かだと Blink が端でひとこと話します。オフにすると話しません",
    sayInbox: "ほかのアプリのひとこと",
    sayInboxHint:
      "このコンピューターのほかのプログラムが、短いひとことと最大 3 つのボタンを Blink に渡せます。プレーンテキストとして表示し、Claude には送りません",
    language: "言語",
    languageHint: "選ぶと Blink のすべてのウィンドウがすぐにその言語になります",
    languageSystem: "コンピューターに合わせる",
    help: "ヘルプ",
    helpWelcome: "ウェルカムツアー",
    helpGuide: "コンパニオンガイド",
    helpAbout: "このアプリについて",
    syncTitle: "ターミナルとの同期",
    syncLine:
      "このフラグで、Blink のチャットとこのターミナルのセッションがお互いを見られるようになります。Claude Code が一度だけ確認を求めます。フラグなしでも Blink は動き、自分のセッションから答えます。",
    hotkeyNone: "未設定",
    quitKeyOff:
      "終了キーを登録できませんでした。ほかのアプリが使っているかもしれません。「変更」を押して別のキーを選んでください。",
    quitHelp:
      "どこでも {key} を押すと、固まっていてもすぐに Blink を閉じます。",
    version: "バージョン {version}",
  },
  ko: {
    title: "설정",
    close: "닫기",
    hotkey: "캡처 단축키",
    hotkeyHint:
      "어떤 앱에서든 작동합니다. Alt나 Ctrl 같은 보조 키가 필요합니다.",
    hotkeyChange: "변경",
    hotkeyListening: "새 키를 누르세요. Esc로 취소합니다.",
    hotkeySaved: "저장됨",
    hotkeyInvalid: "이 조합은 쓸 수 없습니다. 보조 키를 추가하세요.",
    hotkeyClash:
      "다른 앱이나 시스템이 이미 쓰고 있습니다. 다른 조합을 고르세요.",
    hotkeyUnavailable:
      "이 키를 등록하지 못했습니다. 기존 키는 그대로 작동합니다.",
    pickKey: "선택 키",
    pickKeyHint: "누른 채 클릭하면 포인터 아래의 내용을 가져옵니다",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "종료 단축키",
    quitKeyHint: "멈춰 있어도 Blink를 바로 닫습니다.",
    startWithClaude: "Claude Code와 함께 시작",
    startWithClaudeHint: "Claude Code 세션이 시작되면 Blink를 엽니다",
    costumeEffects: "의상 효과",
    costumeEffectsHint:
      "선택한 모델에 맞는 소품을 Blink가 착용하고, 바꿀 때 짧은 변신 장면을 보여 줍니다",
    idleGrumble: "혼잣말",
    idleGrumbleHint:
      "1분쯤 조용하면 Blink가 가장자리에서 한마디 합니다. 끄면 말하지 않습니다",
    sayInbox: "다른 앱의 한마디",
    sayInboxHint:
      "이 컴퓨터의 다른 프로그램이 짧은 한마디와 버튼을 최대 세 개까지 Blink에게 건넬 수 있습니다. 일반 텍스트로만 보여 주고 Claude에게 보내지 않습니다",
    language: "언어",
    languageHint: "선택하면 Blink의 모든 창이 바로 그 언어로 바뀝니다",
    languageSystem: "컴퓨터와 같게",
    help: "도움말",
    helpWelcome: "환영 둘러보기",
    helpGuide: "컴패니언 가이드",
    helpAbout: "정보",
    syncTitle: "터미널 동기화",
    syncLine:
      "이 플래그는 Blink의 채팅과 이 터미널 세션이 서로를 볼 수 있게 합니다. Claude Code가 한 번 확인을 요청합니다. 플래그가 없어도 Blink는 동작하고 자기 세션에서 답합니다.",
    hotkeyNone: "설정 안 됨",
    quitKeyOff:
      "종료 키를 등록하지 못했습니다. 다른 앱이 쓰고 있을 수 있습니다. 변경을 눌러 다른 키를 고르세요.",
    quitHelp: "어디서든 {key}을(를) 누르면 멈춰 있어도 Blink가 바로 닫힙니다.",
    version: "버전 {version}",
  },
  de: {
    title: "Einstellungen",
    close: "Schließen",
    hotkey: "Tastenkürzel für die Aufnahme",
    hotkeyHint:
      "Funktioniert in jeder App. Braucht eine Zusatztaste wie Alt oder Strg.",
    hotkeyChange: "Ändern",
    hotkeyListening: "Neue Tasten drücken. Esc bricht ab.",
    hotkeySaved: "Gespeichert",
    hotkeyInvalid: "Diese Kombination geht nicht. Füge eine Zusatztaste hinzu.",
    hotkeyClash:
      "Eine andere App oder das System nutzt das schon. Nimm eine andere.",
    hotkeyUnavailable:
      "Die Taste ließ sich nicht registrieren. Die alte gilt weiter.",
    pickKey: "Auswahltaste",
    pickKeyHint: "Halten und klicken, um zu nehmen, was unter dem Zeiger liegt",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "Beenden-Kürzel",
    quitKeyHint: "Schließt Blink sofort, auch wenn es hängt.",
    startWithClaude: "Mit Claude Code starten",
    startWithClaudeHint: "Blink öffnen, wenn eine Claude-Code-Sitzung beginnt",
    costumeEffects: "Kostümeffekte",
    costumeEffectsHint:
      "Blink trägt ein Teil zum gewählten Modell und spielt beim Wechsel eine kurze Szene",
    idleGrumble: "Selbstgespräche",
    idleGrumbleHint:
      "Nach einer ruhigen Minute sagt Blink am Rand einen kurzen Satz. Aus bleibt es still",
    sayInbox: "Sätze von anderen Apps",
    sayInboxHint:
      "Andere Programme auf diesem Computer können Blink einen kurzen Satz mit bis zu drei Schaltflächen übergeben. Er wird als reiner Text gezeigt und nie an Claude gesendet",
    language: "Sprache",
    languageHint: "Alle Blink-Fenster wechseln sofort in die gewählte Sprache",
    languageSystem: "Wie der Computer",
    help: "Hilfe",
    helpWelcome: "Willkommenstour",
    helpGuide: "Begleiter-Anleitung",
    helpAbout: "Über",
    syncTitle: "Terminal-Sync",
    syncLine:
      "Das Flag lässt Blinks Chat und diese Terminal-Sitzung einander sehen. Claude Code bittet dich einmal um Bestätigung. Ohne das Flag funktioniert Blink weiter und antwortet aus seiner eigenen Sitzung.",
    hotkeyNone: "Nicht gesetzt",
    quitKeyOff:
      "Die Beenden-Taste konnte nicht registriert werden. Vielleicht belegt sie eine andere App. Wähle mit „Ändern“ eine andere Taste.",
    quitHelp:
      "Drücke überall {key}, um Blink sofort zu schließen, auch wenn es hängt.",
    version: "Version {version}",
  },
  es: {
    title: "Ajustes",
    close: "Cerrar",
    hotkey: "Atajo de captura",
    hotkeyHint:
      "Funciona desde cualquier app. Necesita una tecla como Alt o Ctrl.",
    hotkeyChange: "Cambiar",
    hotkeyListening: "Pulsa las teclas nuevas. Esc cancela.",
    hotkeySaved: "Guardado",
    hotkeyInvalid: "Esa combinación no sirve. Añade una tecla modificadora.",
    hotkeyClash: "Otra app o el sistema ya la usa. Prueba otra.",
    hotkeyUnavailable:
      "No se pudo registrar esa tecla. La anterior sigue activa.",
    pickKey: "Tecla de selección",
    pickKeyHint: "Mantenla y haz clic para tomar lo que hay bajo el puntero",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "Atajo para salir",
    quitKeyHint: "Cierra Blink al instante, aunque esté bloqueado.",
    startWithClaude: "Iniciar con Claude Code",
    startWithClaudeHint: "Abrir Blink cuando empiece una sesión de Claude Code",
    costumeEffects: "Efectos de disfraz",
    costumeEffectsHint:
      "Blink lleva una pieza del modelo elegido y muestra una escena corta al cambiar",
    idleGrumble: "Comentarios en reposo",
    idleGrumbleHint:
      "Tras un minuto de calma, Blink dice una frase corta desde el borde. Apagado, se queda callado",
    sayInbox: "Frases de otras apps",
    sayInboxHint:
      "Otros programas de este equipo pueden pasarle a Blink una frase corta con hasta tres botones. Se muestra como texto sin formato y nunca se envía a Claude",
    language: "Idioma",
    languageHint:
      "Todas las ventanas de Blink cambian al instante al idioma que elijas",
    languageSystem: "Igual que el equipo",
    help: "Ayuda",
    helpWelcome: "Recorrido de bienvenida",
    helpGuide: "Guía del compañero",
    helpAbout: "Acerca de",
    syncTitle: "Sincronizar con la terminal",
    syncLine:
      "La opción permite que el chat de Blink y esta sesión de la terminal se vean entre sí. Claude Code te pide confirmarla una vez. Sin ella Blink sigue funcionando y responde desde su propia sesión.",
    hotkeyNone: "Sin definir",
    quitKeyOff:
      "No se pudo registrar la tecla de salida. Puede que otra app la use. Pulsa Cambiar y elige otra tecla.",
    quitHelp:
      "Pulsa {key} en cualquier lugar para cerrar Blink al instante, aunque esté bloqueado.",
    version: "Versión {version}",
  },
  fr: {
    title: "Réglages",
    close: "Fermer",
    hotkey: "Raccourci de capture",
    hotkeyHint:
      "Fonctionne depuis n'importe quelle app. Il faut une touche comme Alt ou Ctrl.",
    hotkeyChange: "Modifier",
    hotkeyListening: "Appuyez sur les nouvelles touches. Échap annule.",
    hotkeySaved: "Enregistré",
    hotkeyInvalid:
      "Cette combinaison ne convient pas. Ajoutez une touche modificatrice.",
    hotkeyClash:
      "Une autre app ou le système l'utilise déjà. Essayez-en une autre.",
    hotkeyUnavailable:
      "Impossible d'enregistrer cette touche. L'ancienne reste active.",
    pickKey: "Touche de sélection",
    pickKeyHint:
      "Maintenez-la et cliquez pour prendre ce qui est sous le pointeur",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "Raccourci pour quitter",
    quitKeyHint: "Ferme Blink aussitôt, même s'il est bloqué.",
    startWithClaude: "Démarrer avec Claude Code",
    startWithClaudeHint: "Ouvrir Blink au début d'une session Claude Code",
    costumeEffects: "Effets de costume",
    costumeEffectsHint:
      "Blink porte une pièce du modèle choisi et joue une courte scène au changement",
    idleGrumble: "Petites phrases au repos",
    idleGrumbleHint:
      "Après une minute de calme, Blink dit une courte phrase depuis le bord. Désactivé, il reste silencieux",
    sayInbox: "Phrases d'autres apps",
    sayInboxHint:
      "D'autres programmes de cet ordinateur peuvent confier à Blink une courte phrase avec jusqu'à trois boutons. Elle s'affiche en texte brut et n'est jamais envoyée à Claude",
    language: "Langue",
    languageHint:
      "Toutes les fenêtres de Blink passent aussitôt à la langue choisie",
    languageSystem: "Comme l'ordinateur",
    help: "Aide",
    helpWelcome: "Visite de bienvenue",
    helpGuide: "Guide du compagnon",
    helpAbout: "À propos",
    syncTitle: "Synchronisation du terminal",
    syncLine:
      "L'option permet au chat de Blink et à cette session de terminal de se voir. Claude Code vous demande de la confirmer une fois. Sans elle, Blink fonctionne quand même et répond depuis sa propre session.",
    hotkeyNone: "Non définie",
    quitKeyOff:
      "La touche pour quitter n'a pas pu être enregistrée. Une autre app l'utilise peut-être. Appuyez sur Modifier et choisissez-en une autre.",
    quitHelp:
      "Appuyez sur {key} n'importe où pour fermer Blink aussitôt, même s'il est bloqué.",
    version: "Version {version}",
  },
  "pt-BR": {
    title: "Ajustes",
    close: "Fechar",
    hotkey: "Atalho de captura",
    hotkeyHint:
      "Funciona em qualquer app. Precisa de uma tecla como Alt ou Ctrl.",
    hotkeyChange: "Mudar",
    hotkeyListening: "Aperte as novas teclas. Esc cancela.",
    hotkeySaved: "Salvo",
    hotkeyInvalid:
      "Essa combinação não serve. Adicione uma tecla modificadora.",
    hotkeyClash: "Outro app ou o sistema já usa. Tente outra.",
    hotkeyUnavailable:
      "Não foi possível registrar essa tecla. A antiga continua valendo.",
    pickKey: "Tecla de seleção",
    pickKeyHint: "Segure e clique para pegar o que está sob o ponteiro",
    pickKeyControl: "Control",
    pickKeyOption: "Option",
    quitKey: "Atalho para sair",
    quitKeyHint: "Fecha o Blink na hora, mesmo que ele esteja travado.",
    startWithClaude: "Iniciar com o Claude Code",
    startWithClaudeHint:
      "Abrir o Blink quando uma sessão do Claude Code começar",
    costumeEffects: "Efeitos de fantasia",
    costumeEffectsHint:
      "O Blink usa uma peça do modelo escolhido e mostra uma cena curta ao trocar",
    idleGrumble: "Comentários em repouso",
    idleGrumbleHint:
      "Depois de um minuto de calma, o Blink diz uma frase curta na borda. Desligado, ele fica quieto",
    sayInbox: "Frases de outros apps",
    sayInboxHint:
      "Outros programas deste computador podem passar ao Blink uma frase curta com até três botões. Ela aparece como texto simples e nunca é enviada ao Claude",
    language: "Idioma",
    languageHint:
      "Todas as janelas do Blink mudam na hora para o idioma escolhido",
    languageSystem: "Igual ao computador",
    help: "Ajuda",
    helpWelcome: "Tour de boas-vindas",
    helpGuide: "Guia do companheiro",
    helpAbout: "Sobre",
    syncTitle: "Sincronização com o terminal",
    syncLine:
      "A opção deixa o chat do Blink e esta sessão do terminal enxergarem um ao outro. O Claude Code pede para você confirmar uma vez. Sem ela o Blink continua funcionando e responde pela sessão dele.",
    hotkeyNone: "Não definida",
    quitKeyOff:
      "Não foi possível registrar a tecla de saída. Outro app pode estar usando. Toque em Mudar e escolha outra tecla.",
    quitHelp:
      "Pressione {key} em qualquer lugar para fechar o Blink na hora, mesmo que esteja travado.",
    version: "Versão {version}",
  },
};
/** The locale comes from main (shared/i18n.mjs asks the system once). */
export const settingsText = (locale = "en") => translator(strings, locale);
