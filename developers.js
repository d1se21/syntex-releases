window.developerGuide = [
  {
    "key": "start",
    "title": [
      "Первый аддон",
      "Your first add-on"
    ],
    "blocks": [
      [
        "p",
        "Создайте команду, которая показывает приветствие на языке интерфейса. Она работает в изолированном режиме без доступа к заметкам.",
        "Build a command that greets the user in their interface language. It runs in isolation without access to notes."
      ],
      [
        "h",
        "1. Подготовьте папку",
        "1. Create a folder"
      ],
      [
        "p",
        "В отдельном тестовом хранилище создайте папку `.syntex/plugins/community-my-example/`. Сохраните в ней два файла в UTF-8. Включите показ скрытых папок, если папка `.syntex` не видна.",
        "Create `.syntex/plugins/community-my-example/` inside a separate test vault. Save the two files below as UTF-8. Enable hidden folders if you cannot see `.syntex`."
      ],
      [
        "file",
        "manifest.json",
        "{\n  \"id\": \"community-my-example\",\n  \"version\": \"1.0.0\",\n  \"name\": {\n    \"ru\": \"Мой пример\",\n    \"en\": \"My example\"\n  },\n  \"description\": {\n    \"ru\": \"Добавляет команду приветствия.\",\n    \"en\": \"Adds a greeting command.\"\n  },\n  \"runtime\": \"isolated\",\n  \"minApi\": 25,\n  \"permissions\": []\n}"
      ],
      [
        "file",
        "main.js",
        "export default {\n  onload(api) {\n    api.commands.add({\n      id: 'greet',\n      name: { ru: 'Поздороваться', en: 'Say hello' },\n      run: () => api.ui.notice(api.language() === 'ru' ? 'Привет из Syntex!' : 'Hello from Syntex!')\n    })\n  }\n}"
      ],
      [
        "h",
        "2. Запустите команду",
        "2. Run the command"
      ],
      [
        "p",
        "Перезапустите Syntex. В настройках аддонов разрешите сторонние аддоны и включите «Мой пример». Проверьте режим и подтвердите запуск. Откройте палитру команд и выберите «Поздороваться». Появится «Привет из Syntex!».",
        "Restart Syntex. In add-on settings, allow third-party add-ons and enable “My example”. Review the runtime and approve activation. Choose “Say hello” in the command palette. You should see “Hello from Syntex!”."
      ],
      [
        "p",
        "Измените текст в `api.ui.notice`, сохраните файл и перезапустите приложение. Убедитесь, что после отключения аддона команда исчезает.",
        "Change the message in `api.ui.notice`, save the file and restart the app. Disable the add-on and check that its command disappears."
      ],
      [
        "h",
        "Поддерживаемые платформы",
        "Supported platforms"
      ],
      [
        "p",
        "Справочник описывает Syntex Desktop 0.4.10 для Windows и Linux Beta. В Mobile 0.2.1 на Android доступны встроенные функции. Загрузка сторонних модулей из папки, установка из каталога и публикация с телефона пока не поддерживаются.",
        "This guide covers Syntex Desktop 0.4.10 on Windows and Linux Beta. Mobile 0.2.1 on Android includes built-in features. Loading third-party modules from disk, installing from the catalog and publishing from a phone are currently unavailable."
      ]
    ]
  },
  {
    "key": "manifest",
    "title": [
      "Манифест и версии",
      "Manifest and versions"
    ],
    "blocks": [
      [
        "p",
        "Положите `manifest.json` и один самодостаточный ES-модуль `main.js` рядом. Соберите зависимости заранее. В полном режиме можно добавить `styles.css`. Для локальной установки во все хранилища откройте папку аддонов из настроек и создайте там подпапку с именем аддона.",
        "Put `manifest.json` beside a self-contained ES module named `main.js`. Bundle dependencies in advance. Full mode also supports `styles.css`. To install across vaults, open the add-ons folder from settings and create a subfolder for your add-on."
      ],
      [
        "h",
        "Поля manifest.json",
        "Manifest fields"
      ],
      [
        "row",
        "id",
        "Обязательный постоянный идентификатор. До 64 символов, строчные латинские буквы, цифры и дефис. Начните с буквы или цифры. Для публикации используйте префикс community- и уникальное имя.",
        "Required stable identifier. Up to 64 lowercase ASCII letters, digits or hyphens. Start with a letter or digit. Community submissions need the community- prefix followed by a unique name."
      ],
      [
        "row",
        "name · description",
        "Название обязательно, описание рекомендуется. Строка или объект с полями ru и en.",
        "A name is required. A description is recommended. Use a string or an object with ru and en fields."
      ],
      [
        "row",
        "version",
        "Обязательная версия аддона, от одного до четырёх чисел через точку, например 1.2.0. При обновлении увеличьте номер.",
        "Required add-on version. Use one to four numeric parts separated by dots, such as 1.2.0. Increase it for each update."
      ],
      [
        "row",
        "author",
        "Автор. В каталоге сообщества отображается имя аккаунта Syntex, отправившего заявку.",
        "Author. The community catalog displays the submitting Syntex account name."
      ],
      [
        "row",
        "runtime",
        "Явно выберите isolated или full. Режим определяет доступные методы и границы доступа.",
        "Set isolated or full explicitly. This controls which methods and access rules apply."
      ],
      [
        "row",
        "minApi",
        "Минимальная поддерживаемая версия API, целое число от 1. Desktop 0.4.10 предоставляет API 29. Указывайте самую раннюю версию, на которой вы проверили аддон.",
        "Minimum supported API level, a positive integer. Desktop 0.4.10 provides API 29. Choose the earliest level you have tested."
      ],
      [
        "row",
        "permissions · hosts",
        "Запрашивайте только нужные права. Для internet укажите до 16 точных публичных имён серверов без схемы, пути и масок.",
        "Request only what you need. For internet, supply up to 16 exact public hostnames without schemes, paths or wildcards."
      ],
      [
        "row",
        "changes · screenshot",
        "Для каталога укажите описание изменений до 800 символов. Для снимка задайте screenshot равным true и добавьте screenshot.png до 2 МиБ и 4096 пикселей по каждой стороне.",
        "For the catalog, describe the changes in up to 800 characters. Set screenshot to true and include screenshot.png up to 2 MiB and 4096 pixels per side."
      ],
      [
        "h",
        "Совместимость старых аддонов",
        "Legacy compatibility"
      ],
      [
        "p",
        "Если `runtime` пропущен, значения `minApi` от 1 до 23 и от 26 выбирают полный режим. Значения 24 и 25 или отсутствие `minApi` выбирают изоляцию. Перед повышением версии укажите режим явно, чтобы сохранить прежний уровень доступа.",
        "When `runtime` is omitted, `minApi` levels 1–23 and 26 or higher select full mode. Levels 24–25 or an omitted `minApi` select isolation. Set the runtime explicitly before raising the version to preserve the intended access level."
      ],
      [
        "row",
        "API 27",
        "Группы вкладок в workspace, размеры групп в metadata.query и итоги для dataViews.",
        "Workspace tab groups, group sizes in metadata.query and totals for dataViews."
      ],
      [
        "row",
        "API 28",
        "Явная подготовка локальной модели через speech.prepare в полном режиме.",
        "Explicit local model preparation via speech.prepare in full mode."
      ],
      ["row","API 29","Вложения в фоновых заметках, отменяемые задачи и локальная расшифровка из памяти. Передавайте Uint8Array с аудиофайлом или Float32Array с монофоническим PCM 16 кГц. Длинные записи обрабатываются по частям. Отмена действует между операциями модели.","Background attachments, cancellable tasks and in-memory local transcription. Pass an encoded Uint8Array or a mono 16 kHz Float32Array. Long recordings are processed in segments. Cancellation takes effect between model operations."]
    ]
  },
  {
    "key": "access",
    "title": [
      "Режимы и разрешения",
      "Runtimes and permissions"
    ],
    "blocks": [
      [
        "h",
        "isolated · QuickJS",
        "isolated · QuickJS"
      ],
      [
        "p",
        "Код работает в отдельном Worker. Зарегистрируйте команды в `onload(api)`, а заметку читайте при запуске команды. Без прав доступны команды, кнопка редактора, уведомления и язык. DOM, произвольные стили, Node.js и прямой доступ к CodeMirror отсутствуют.",
        "Code runs in a dedicated worker. Register commands in `onload(api)` and read the note when a command runs. Commands, an editor button, notices and interface language need no permissions. DOM, custom CSS, Node.js and direct CodeMirror access are unavailable."
      ],
      [
        "h",
        "Права изолированного аддона",
        "Isolated permissions"
      ],
      [
        "row",
        "editor-read",
        "Путь, выделение и снимок текста активной заметки до 1 048 576 единиц UTF-16.",
        "Path, selection and active note snapshot up to 1,048,576 UTF-16 units."
      ],
      [
        "row",
        "editor-insert",
        "Вставка и шаблоны через /. Вместе с editor-read доступен apply до 256 замен по исходным смещениям UTF-16. До 65 536 единиц вставки.",
        "Insertion and slash templates. With editor-read, apply supports up to 256 edits at original UTF-16 offsets. Up to 65,536 inserted units."
      ],
      [
        "row",
        "editor-extensions",
        "Подсветка буквального совпадения. Подсказки дополнительно требуют editor-insert.",
        "Literal match highlighting. Suggestions also need editor-insert."
      ],
      [
        "row",
        "vault-read",
        "Просмотр файлов по 500 путей, чтение и открытие заметок, чтение вложений по частям в base64.",
        "List files in pages of 500 paths, read and open notes, read attachment chunks as base64."
      ],
      [
        "row",
        "vault-write",
        "Создание заметок и сохранение изображений с подтверждением. Для правки существующей заметки сначала прочитайте её в той же команде с vault-read.",
        "Create notes and save images with confirmation. To edit an existing note, first read it with vault-read in the same command."
      ],
      [
        "row",
        "metadata",
        "Свойства, заголовки, теги, задачи и связи. До 100 результатов на запрос.",
        "Properties, headings, tags, tasks and links. Up to 100 results per query."
      ],
      [
        "row",
        "interface",
        "Панели, меню, настройки и представления. Для меню файлов и вкладок нужен также vault-read.",
        "Panels, menus, settings and views. File and tab menus also require vault-read."
      ],
      [
        "row",
        "graph",
        "Чтение связей и временная окраска узлов. Ручной цвет имеет приоритет.",
        "Read links and temporarily color nodes. Manual colors take precedence."
      ],
      [
        "row",
        "boards",
        "Чтение геометрии выделенных карточек и их перемещение одной отменяемой операцией.",
        "Read selected card geometry and move cards in one undoable operation."
      ],
      [
        "row",
        "storage",
        "Локальные JSON-данные аддона до 65 536 единиц. Данные не синхронизируются. Не сохраняйте пароли.",
        "Local add-on JSON data up to 65,536 units. Data is not synced. Keep passwords out of storage."
      ],
      [
        "row",
        "internet",
        "Подтверждаемые HTTPS-запросы GET и POST к адресам из hosts. До 64 КиБ запроса и 256 КиБ ответа. Без cookies и автоматических перенаправлений.",
        "Confirmed HTTPS GET and POST requests to hosts on the allowlist. Up to 64 KiB request body and 256 KiB response. No cookies or automatic redirects."
      ],
      [
        "h",
        "full · Syntex Desktop",
        "full · Syntex Desktop"
      ],
      [
        "p",
        "Полный код исполняется в окне приложения и может изменять и удалять заметки. Список `permissions` не ограничивает этот доступ. Включайте только проверенный код. Для `api.net.fetch` укажите `internet` и `hosts`. Право `microphone` для записи звука доступно только в полном режиме.",
        "Full code runs inside the app window and can change or delete notes. The `permissions` list does not limit this access. Enable only trusted code. Declare `internet` and `hosts` for `api.net.fetch`. Recording with `microphone` is available only in full mode."
      ],
      [
        "p",
        "Согласие на полный доступ привязано к месту установки и содержимому пакета. После отключения или изменения файлов потребуется новое согласие. Отключение не отменяет уже внесённые правки.",
        "Full access approval is tied to the installation location and package contents. Disabling the add-on or changing its files requires fresh approval. Disabling cannot undo previous edits."
      ]
    ]
  },
  {
    "key": "examples",
    "title": [
      "Примеры кода",
      "Code examples"
    ],
    "blocks": [
      [
        "h",
        "Замена выделения · isolated",
        "Replace selected text · isolated"
      ],
      [
        "p",
        "Создайте папку `community-upper` с двумя файлами ниже. В режиме редактирования выделите «Привет» и запустите команду. Результат должен быть «ПРИВЕТ». Отмените замену и проверьте поведение без выделения.",
        "Create a folder named `community-upper` with the two files below. Select “Hello” in edit mode and run the command. Expect “HELLO”. Undo the change and try again with an empty selection."
      ],
      [
        "file",
        "manifest.json",
        "{\n  \"id\": \"community-upper\",\n  \"name\": \"Uppercase\",\n  \"version\": \"1.0.0\",\n  \"runtime\": \"isolated\",\n  \"minApi\": 25,\n  \"permissions\": [\n    \"editor-read\",\n    \"editor-insert\"\n  ]\n}"
      ],
      [
        "file",
        "main.js",
        "export default {\n  onload(api) {\n    api.commands.add({\n      id: 'upper',\n      name: {ru: 'Выделение в верхний регистр', en: 'Uppercase selection'},\n      run() {\n        const note = api.editor.active()\n        const text = note?.selection?.()\n        if (!text || !note.writable || !api.editor.insert(text.toUpperCase())) {\n          api.ui.notice(api.language() === 'ru'\n            ? 'Выделите текст в режиме редактирования'\n            : 'Select text in an editable note')\n        }\n      }\n    })\n  }\n}"
      ],
      [
        "h",
        "Счётчик в строке состояния · full",
        "Status bar counter · full"
      ],
      [
        "p",
        "Создайте папку `community-count`. Проверьте исходный код перед подтверждением полного доступа. Выделите слово. Под редактором появится количество кодовых точек Unicode. При снятии выделения счётчик исчезнет.",
        "Create a folder named `community-count`. Review the code before granting full access. Select a word to see its Unicode code point count below the editor. Clear the selection to hide the counter."
      ],
      [
        "file",
        "manifest.json",
        "{\n  \"id\": \"community-count\",\n  \"name\": \"Selection count\",\n  \"version\": \"1.0.0\",\n  \"runtime\": \"full\",\n  \"minApi\": 26,\n  \"permissions\": []\n}"
      ],
      [
        "file",
        "main.js",
        "export default {\n  onload(api) {\n    api.statusBar.add(note => {\n      const n = Array.from(note.selection()).length\n      return n ? (api.language() === 'ru' ? 'Выделено ' : 'Selected ') + n : null\n    })\n  }\n}"
      ],
      [
        "h",
        "Расшифровка записи · full, API 28",
        "Transcribe a recording · full, API 28"
      ],
      [
        "p",
        "Вызовите функцию из асинхронной команды и передайте путь к аудио относительно хранилища. Для первой загрузки модели нужна сеть. Обработка записи идёт локально. Обработайте ошибку скачивания или чтения файла в вызывающей команде.",
        "Call this function from an async command with a vault-relative audio path. The first model download needs a connection. Audio processing stays local. Handle download and file errors in the calling command."
      ],
      [
        "file",
        "JavaScript",
        "async function transcript(api, path) {\n  await api.speech.prepare('base')\n  return api.speech.transcribe(path, {model: 'base', language: 'auto'})\n}"
      ],
      [
        "h",
        "Кнопка редактора и меню · full",
        "Editor button and menu · full"
      ],
      [
        "p",
        "Внутри `onload(api)` зарегистрируйте кнопку и пункт контекстного меню. Для меню используйте переданную заметку. Укажите `separatorBefore` для разделителя, `swatch` для цветной метки или `children` для подменю.",
        "Register the button and context menu item inside `onload(api)`. Use the note passed into the menu callback. Set `separatorBefore` for a divider, `swatch` for a color dot or `children` for a submenu."
      ],
      [
        "file",
        "JavaScript",
        "api.editor.addButton({\n  id: 'insert-time',\n  title: {ru: 'Вставить время', en: 'Insert time'},\n  icon: 'time',\n  run: () => api.editor.insert(new Date().toLocaleTimeString())\n})\napi.menus.editor('insert', note => [{\n  label: {ru: 'Сегодня', en: 'Today'},\n  action: () => note.insert(new Date().toLocaleDateString())\n}])"
      ],
      [
        "h",
        "Расширение CodeMirror · full",
        "CodeMirror extension · full"
      ],
      [
        "p",
        "Этот обработчик из `onload(api)` показывает длину документа при изменении. Для собственного элемента, принимающего перетаскиваемые файлы, задайте атрибут `data-drop-files`, чтобы Syntex пропустил стандартную обработку.",
        "This listener registered in `onload(api)` reports document length on edits. For a custom file drop target, set the `data-drop-files` attribute so Syntex skips its default drop handling."
      ],
      [
        "file",
        "JavaScript",
        "const { EditorView } = api.lib.view\napi.editor.addExtension(EditorView.updateListener.of(update => {\n  if (update.docChanged) console.debug(update.state.doc.length)\n}))"
      ]
    ]
  },
  {
    "key": "isolated",
    "title": [
      "API · isolated",
      "API · isolated"
    ],
    "blocks": [
      [
        "p",
        "Сигнатуры TypeScript для Desktop 0.4.10. Знак вопроса обозначает необязательный параметр или поле. Результат Promise получите через await.",
        "TypeScript signatures for Desktop 0.4.10. A question mark marks an optional argument or property. Use await to receive the result of a Promise."
      ],
      [
        "p",
        "Методы зависят от разрешений. Перед обращением к дополнительным службам проверяйте их наличие. Выполняйте запросы последовательно. Для одной команды доступно до 16 обращений к посреднику, включая максимум одну запись в хранилище, один сетевой запрос и одно перемещение карточек.",
        "Methods depend on permissions. Check optional services before use. Await operations in sequence. Each command can make up to 16 bridge calls, including at most one vault write, one network request and one card move."
      ],
      [
        "p",
        "До 12 изолированных аддонов одновременно, до 32 регистраций и 24 МиБ памяти QuickJS на экземпляр.",
        "Up to 12 isolated add-ons can run at once, with 32 registrations and 24 MiB of QuickJS memory per instance."
      ],
      [
        "h",
        "Жизненный цикл",
        "Lifecycle"
      ],
      [
        "sig",
        [
          "api.isolated: true",
          "api.apiVersion: 29",
          "api.language(): string"
        ]
      ],
      [
        "h",
        "Команды",
        "Commands"
      ],
      [
        "p",
        "Полный идентификатор команды образуется из идентификаторов аддона и команды через двоеточие, например `community-my-example:greet`.",
        "The full command ID combines the add-on and command IDs with a colon, for example `community-my-example:greet`."
      ],
      [
        "sig",
        [
          "api.commands.add(item: { id: string; name: Label; run: () => unknown; }): void"
        ]
      ],
      [
        "h",
        "Редактор",
        "Editor"
      ],
      [
        "p",
        "Вызов `insert` ставит одну замену в очередь. Перед применением Syntex проверяет документ и выделение. При переключении заметки или в режиме чтения правка может быть отменена.",
        "A call to `insert` queues a single replacement. Syntex checks the document and selection before applying it. Switching notes or entering reading mode can cancel the edit."
      ],
      [
        "sig",
        [
          "api.editor.addButton(item: Action): void",
          "api.editor.addSlashCommand(item: { id: string; title: Label; insert: string; keywords?: string; block?: boolean; }): void",
          "api.editor.active(): { readonly writable: boolean; readonly path?: string; readonly ranges?: { anchor: number; head: number; }[]; text?(): string; selection?(): string; } | null",
          "api.editor.insert(text: string): boolean",
          "api.editor.apply(edits: { from: number; to: number; insert: string; }[]): boolean",
          "api.editor.addExtension(item: { id: string; match: string; color: string; bold?: boolean; underline?: boolean; }): void",
          "api.editor.addSuggest(item: { id: string; prefix: string; options: string[]; }): void"
        ]
      ],
      [
        "h",
        "Интерфейс",
        "Interface"
      ],
      [
        "sig",
        [
          "api.ui.notice(text: string): void",
          "api.ui.panel(content: Content): Promise<boolean>",
          "api.ui.closePanel(): Promise<boolean>"
        ]
      ],
      [
        "h",
        "Хранилище",
        "Vault"
      ],
      [
        "sig",
        [
          "api.vault.list(offset?: number): Promise<string[]>",
          "api.vault.listFiles(offset?: number): Promise<string[]>",
          "api.vault.read(path: string): Promise<string>",
          "api.vault.readAttachment(path: string, offset?: number): Promise<{ base64: string; size: number; }>",
          "api.vault.saveAttachment(name: string, base64: string): Promise<string | null>",
          "api.vault.open(path: string): Promise<boolean>",
          "api.vault.create(path: string, text: string): Promise<boolean>",
          "api.vault.write(path: string, text: string): Promise<boolean>",
          "api.vault.setProperties(path: string, properties: Record<string, string | number | boolean | string[] | null>): Promise<boolean>"
        ]
      ],
      [
        "h",
        "Метаданные",
        "Metadata"
      ],
      [
        "sig",
        [
          "api.metadata.get(path: string): Promise<Metadata>",
          "api.metadata.backlinks(path: string): Promise<{ from: string; line: number; }[]>",
          "api.metadata.outgoing(path: string): Promise<(Link & { path: string | null; })[]>",
          "api.metadata.query(options?: { tag?: string; folder?: string; limit?: number; offset?: number; }): Promise<{ total: number; items: (Metadata & { path: string; })[]; }>"
        ]
      ],
      [
        "h",
        "Представления",
        "Views"
      ],
      [
        "sig",
        [
          "api.views.add(item: { id: string; title: Label; content?: Content; }): void",
          "api.views.open(id: string, detached?: boolean): Promise<boolean>",
          "api.views.update(id: string, content: Content): Promise<boolean>"
        ]
      ],
      [
        "h",
        "Боковая панель",
        "Side rail"
      ],
      [
        "sig",
        [
          "api.rail.add(item: Action): void"
        ]
      ],
      [
        "h",
        "Меню",
        "Menus"
      ],
      [
        "sig",
        [
          "api.menus.editor(item: Action): void",
          "api.menus.file(item: Action<{ path: string; isFolder: boolean; }>): void",
          "api.menus.tab(item: Action<{ path: string | null; kind: string; }>): void"
        ]
      ],
      [
        "h",
        "Настройки",
        "Settings"
      ],
      [
        "sig",
        [
          "api.settings.add(item: Action | (Action<boolean> & { toggle: true; value?: boolean; })): void"
        ]
      ],
      [
        "h",
        "Граф",
        "Graph"
      ],
      [
        "sig",
        [
          "api.graph.addMenu(item: Action<string>): void",
          "api.graph.connections(offset?: number): Promise<{ path: string; resolved: Count[]; unresolved: Count[]; }[]>",
          "api.graph.colors(rows: { path: string; value: string; }[]): Promise<boolean>"
        ]
      ],
      [
        "h",
        "Доски",
        "Boards"
      ],
      [
        "sig",
        [
          "api.boards.addTool(item: Action<Selection> & { menu?: boolean; }): void",
          "api.boards.active(): Selection | null",
          "api.boards.apply(moves: { id: string; x: number; y: number; }[]): Promise<boolean>"
        ]
      ],
      [
        "h",
        "Данные аддона",
        "Add-on data"
      ],
      [
        "sig",
        [
          "api.data.get<T>(fallback: T): T",
          "api.data.set(value: unknown): void"
        ]
      ],
      [
        "h",
        "Сеть",
        "Network"
      ],
      [
        "sig",
        [
          "api.net.fetch(url: string, init?: { method?: \"GET\" | \"POST\"; body?: string; }): Promise<{ ok: boolean; text: string; status: number; }>"
        ]
      ],
      [
        "h",
        "Вспомогательные типы",
        "Supporting types"
      ],
      [
        "sig",
        [
          "type Label = string | {en?:string;ru?:string}",
          "type Action<T=void>={id:string;title:Label;run:(value:T)=>unknown}",
          "type Content={text?:string;buttons?:{command:string;title:Label}[]}",
          "type Selection={path:string;version:number;cards:{id:string;type:string;x:number;y:number;w:number;h:number;locked:boolean}[]}",
          "type Link={line:number;target:string}",
          "type Metadata={",
          "  anchors:{label:string;fragment:string;line:number;level:number;block:boolean}[]",
          "  properties:Record<string,unknown>|null",
          "  tags:Link[];links:Link[];tasks:{line:number;text:string;done:boolean}[]",
          "}",
          "type Count={target:string;count:number}"
        ]
      ]
    ]
  },
  {
    "key": "full",
    "title": [
      "API · full",
      "API · full"
    ],
    "blocks": [
      [
        "p",
        "Сигнатуры TypeScript для Desktop 0.4.10. Знак вопроса обозначает необязательный параметр или поле. Результат Promise получите через await.",
        "TypeScript signatures for Desktop 0.4.10. A question mark marks an optional argument or property. Use await to receive the result of a Promise."
      ],
      [
        "p",
        "Регистрируйте расширения в `onload(api)`. Освобождайте собственные ресурсы через `api.onDispose` или `onunload()`. Проверяйте `api.signal.aborted` после ожидания. Для расширений CodeMirror используйте модули из `api.lib`.",
        "Register extensions in `onload(api)`. Clean up custom resources with `api.onDispose` or `onunload()`. Check `api.signal.aborted` after awaiting work. Use the CodeMirror modules in `api.lib` for editor extensions."
      ],
      [
        "h",
        "Жизненный цикл",
        "Lifecycle"
      ],
      [
        "sig",
        [
          "api.signal: AbortSignal",
          "api.apiVersion: number",
          "api.id: string",
          "api.language(): \"en\" | \"ru\"",
          "api.lib: CodeMirror (state, view, language)",
          "api.onDispose(fn: () => void): void"
        ]
      ],
      [
        "h",
        "Связь аддонов",
        "Interoperability"
      ],
      [
        "sig",
        [
          "api.plugins.active(id: string): boolean",
          "api.plugins.provide(name: string, handler: (input: unknown) => unknown): () => void",
          "api.plugins.call(owner: string, name: string, input: unknown): Promise<unknown>"
        ]
      ],
      [
        "h",
        "Представления данных",
        "Data views"
      ],
      [
        "sig",
        [
          "api.dataViews.list(): string[]",
          "api.dataViews.register(name: string, render: DataRenderer): () => void"
        ]
      ],
      [
        "h",
        "Формулы",
        "Formulas"
      ],
      [
        "sig",
        [
          "api.formulas.register(name: string, calculate: FormulaFunction): () => void"
        ]
      ],
      [
        "h",
        "Markdown",
        "Markdown"
      ],
      [
        "sig",
        [
          "api.markdown.postProcess(callback: PostProcessor): () => void",
          "api.markdown.registerCodeBlock(language: string, render: RenderBlock, options?: { nested?: boolean; }): () => void",
          "api.markdown.registerSection(kind: SectionKind, prefix: string, render: RenderBlock): () => void",
          "api.markdown.render(source: string, el: HTMLElement, options?: { path?: string; signal?: AbortSignal; }): { close: () => void; ready: Promise<void>; }",
          "api.markdown.exportHtml(text: string, options?: { path?: string; signal?: AbortSignal; }): Promise<string>"
        ]
      ],
      [
        "h",
        "Ресурсы",
        "Resources"
      ],
      [
        "sig",
        [
          "api.resources.listen<T extends Event>(target: EventTarget, event: string, handler: (e: T) => unknown, capture?: boolean): () => void",
          "api.resources.every(ms: number, handler: () => unknown): () => void"
        ]
      ],
      [
        "h",
        "Метаданные",
        "Metadata"
      ],
      [
        "p",
        "У query поле groupSizes показывает размеры групп после фильтрации и ограничения maxRows до разбиения на страницы. Ключи групп сериализованы через JSON.stringify.",
        "The query result includes groupSizes after filtering and maxRows but before paging. Group keys are serialized with JSON.stringify."
      ],
      [
        "sig",
        [
          "api.metadata.parse(text: string, headings?: Parameters<typeof noteAnchors>[1]): { anchors: NoteAnchor[]; properties: Record<string, unknown> | null; tasks: { line: number; done: boolean; text: string; }[]; links: RawLink[]; images: RawLink[]; tags: RawLink[]; }",
          "api.metadata.resolve(link: Pick<RawLink, \"target\" | \"markdown\" | \"explicitNote\">, from: string): string | null",
          "api.metadata.get(path: string): Promise<{ anchors: NoteAnchor[]; properties: Record<string, unknown> | null; tasks: { line: number; done: boolean; text: string; }[]; links: RawLink[]; images: RawLink[]; tags: RawLink[]; }>",
          "api.metadata.query(query?: NoteQuery): Promise<{ total: number; items: NoteRecord[]; summaries: { [x: string]: Result; }; groupTotals: Record<string, Record<string, Result>>; groupSizes: Record<string, number>; }>",
          "api.metadata.properties(): Promise<PropertyInfo[]>",
          "api.metadata.sections(path: string): Promise<{ text: string; parts: { kind: string; from: number; to: number; line: number; }[]; }>",
          "api.metadata.outgoing(path: string): Promise<{ path: string | null; target: string; markdown?: boolean; wikiImage?: boolean; fragment?: string; explicitNote?: boolean; line: number; snippet: string; }[]>",
          "api.metadata.backlinks(path: string, options?: { live?: boolean; }): Promise<{ from: string; line: number; snippet: string; }[]>",
          "api.metadata.connections(options?: { live?: boolean; }): Promise<{ resolved: { target: string; count: number; }[]; unresolved: { target: string; count: number; }[]; path: string; }[]>"
        ]
      ],
      [
        "h",
        "Доски",
        "Boards"
      ],
      [
        "sig",
        [
          "api.boards.active(): Readonly<{ id: string; path: string; version: number; cards: readonly Readonly<{ id: string; type: string; x: number; y: number; w: number; h: number; locked: boolean; }>[]; }> | null",
          "api.boards.addTool(tool: { id: string; title: Text; icon?: string; run: (selection: Selection) => unknown; enabled?: (selection: Selection) => boolean; }): void",
          "api.boards.addShapes(shapes: readonly Shape[]): void",
          "api.boards.onSelectionChange(cb: (s: Selection | null) => unknown): void",
          "api.boards.apply(context: Selection, operations: readonly { id: string; x: number; y: number; }[]): void"
        ]
      ],
      [
        "h",
        "Команды",
        "Commands"
      ],
      [
        "p",
        "Полный идентификатор команды образуется из идентификаторов аддона и команды через двоеточие, например `community-my-example:greet`.",
        "The full command ID combines the add-on and command IDs with a colon, for example `community-my-example:greet`."
      ],
      [
        "sig",
        [
          "api.commands.add(command: { id: string; name: Text; keys?: string; run: () => void; }): void",
          "api.commands.run(id: string): boolean",
          "api.commands.list(): { id: string; name: string; keys: string; }[]"
        ]
      ],
      [
        "h",
        "Строка состояния",
        "Status bar"
      ],
      [
        "sig",
        [
          "api.statusBar.add(render: (note: StatusContext) => string | null): void"
        ]
      ],
      [
        "h",
        "События",
        "Events"
      ],
      [
        "p",
        "Например, note-open передаёт путь или null, note-save передаёт сохранённый путь, path-move передаёт from и to. При удалении в корзину to равен null.",
        "For example, note-open delivers a path or null, note-save delivers the saved path, and path-move delivers from and to. For items moved to trash, the destination is null."
      ],
      [
        "sig",
        [
          "api.events.on<K extends AddonEvent>(event: K, cb: (arg: EventData[K]) => void): () => void"
        ]
      ],
      [
        "h",
        "Редактор",
        "Editor"
      ],
      [
        "p",
        "Объект NoteHandle остаётся связан с исходной заметкой. После асинхронной операции проверяйте результат вставки. Для двух окон одной заметки выбирайте редактор по viewId.",
        "A NoteHandle stays bound to the original note. Check the insertion result after asynchronous work. For two views of one note, target the editor by viewId."
      ],
      [
        "sig",
        [
          "api.editor.active(): NoteHandle | null",
          "api.editor.forPath(path: string): NoteHandle | null",
          "api.editor.views(): readonly EditorViewInfo[]",
          "api.editor.forView(id: string): NoteHandle | null",
          "api.editor.focusView(id: string): boolean",
          "api.editor.addSlashCommand(item: SlashItem): void",
          "api.editor.addButton(item: Omit<RailItem, \"command\">): void",
          "api.editor.insert(text: string): boolean",
          "api.editor.addExtension(extension: cmState.Extension): void",
          "api.editor.addSuggest(prefix: string, suggest: Suggest): () => void"
        ]
      ],
      [
        "h",
        "Меню",
        "Menus"
      ],
      [
        "sig",
        [
          "api.menus.board(tool: { id: string; title: Text; icon?: string; run: (selection: Selection) => unknown; enabled?: (selection: Selection) => boolean; }): void",
          "api.menus.editor(where: \"insert\" | \"end\", items: (note: NoteHandle) => AddonMenuItem[]): void",
          "api.menus.file(items: (path: string, isFolder: boolean) => AddonMenuItem[]): void",
          "api.menus.tab(items: (tab: TabInfo) => AddonMenuItem[]): void"
        ]
      ],
      [
        "h",
        "Вкладки",
        "Tabs"
      ],
      [
        "sig",
        [
          "api.tabs.list(): TabInfo[]",
          "api.tabs.onChange(cb: () => void): void",
          "api.tabs.open(opts?: { path?: string; after?: string; }): string | null",
          "api.tabs.move(id: string, target: string | null, side?: \"after\" | \"before\"): void",
          "api.tabs.activate(id: string): void",
          "api.tabs.close(id: string): void",
          "api.tabs.rectOf(id: string): DOMRect | null",
          "api.tabs.decorate(id: string, decoration: TabDecoration | null): void",
          "api.tabs.onHold(cb: (dragged: string, target: string) => void): void",
          "api.tabs.onDrop(cb: (dragged: string, target: string | null) => void): void"
        ]
      ],
      [
        "h",
        "Настройки",
        "Settings"
      ],
      [
        "sig",
        [
          "api.settings.add(rows: AddonSetting[]): void"
        ]
      ],
      [
        "h",
        "Стартовая страница",
        "Start page"
      ],
      [
        "sig",
        [
          "api.startPage.add(block: StartBlock): void"
        ]
      ],
      [
        "h",
        "Представления",
        "Views"
      ],
      [
        "sig",
        [
          "api.views.add(view: AddonView): void",
          "api.views.open(id: string): void",
          "api.views.openInstance(id: string, options?: { window?: boolean; state?: unknown; }): string | null",
          "api.views.instances(id: string): { id: string; window: boolean; }[]",
          "api.views.setWindow(tabId: string, detached: boolean): boolean"
        ]
      ],
      [
        "h",
        "Боковая панель",
        "Side rail"
      ],
      [
        "sig",
        [
          "api.rail.add(item: RailItem): void"
        ]
      ],
      [
        "h",
        "Хранилище",
        "Vault"
      ],
      [
        "p",
        "Для изменений используйте `process` с синхронным преобразованием актуального текста. Перед массовыми правками протестируйте преобразование на копии.",
        "Use `process` with a synchronous transform of the current text. Test the transform on a copy before bulk changes."
      ],
      [
        "sig",
        [
          "api.vault.process(path: string, update: (text: string) => string): Promise<boolean>",
          "api.vault.processMany(paths: string[], transform: (text: string, path: string) => string): Promise<number>",
          "api.vault.create(path: string, text?: string): Promise<void>",
          "api.vault.setProperty(path: string, key: string, value: string | number | boolean | string[] | null): Promise<boolean>",
          "api.vault.setProperties(path: string, properties: Record<string, string | number | boolean | string[] | null>): Promise<boolean>",
          "api.vault.search(query: string): Promise<{ path: string; line: number; snippet: string; count?: number; total?: number; }[]>",
          "api.vault.list(): string[]",
          "api.vault.read(path: string): Promise<string>",
          "api.vault.write(path: string, text: string, create?: boolean, expected?: string | null): Promise<void>",
          "api.vault.exists(path: string): Promise<boolean>",
          "api.vault.open(path: string, line?: number): void",
          "api.vault.links(): Promise<{ path: string; links: { target: string; line: number; snippet: string; }[]; tags: { target: string; line: number; snippet: string; }[]; }[]>",
          "api.vault.saveAttachment(fileName: string, data: Uint8Array): Promise<string>",
          "api.vault.readAttachment(path: string): Promise<Uint8Array>",
          "api.vault.openFile(path: string): Promise<boolean>",
          "api.vault.reveal(path: string): Promise<void>",
          "api.vault.rename(path: string, newName: string): Promise<string>",
          "api.vault.duplicate(path: string): Promise<string>",
          "api.vault.trash(path: string): Promise<void>",
          "api.vault.createFolder(path: string): Promise<void>",
          "api.vault.listFiles(ext?: string): string[]",
          "api.vault.placeLast(path: string): void"
        ]
      ],
      [
        "h",
        "Файлы",
        "Files"
      ],
      [
        "sig",
        [
          "api.files.handle(ext: string, open: (path: string) => void): void",
          "api.files.view(ext: string, view: { mount: (el: HTMLElement, file: FileTab) => void | (() => void); }): void"
        ]
      ],
      [
        "h",
        "Рабочая область",
        "Workspace"
      ],
      [
        "p",
        "После смены раскладки запросите группы заново. При вызове mergeGroups без аргумента целевой становится текущая группа.",
        "Refresh group IDs after layout changes. Calling mergeGroups without an argument targets the current group."
      ],
      [
        "sig",
        [
          "api.workspace.onReady(cb: () => void): void",
          "api.workspace.activeTab(): TabInfo | null",
          "api.workspace.groups(): { id: string; active: boolean; activeTab: string | null; tabs: string[]; width: number; height: number; }[]",
          "api.workspace.focusGroup(id: string): boolean",
          "api.workspace.moveToGroup(id: string, groupId: string): boolean",
          "api.workspace.mergeGroups(targetId?: string): boolean",
          "api.workspace.splitTab(id: string, side: \"left\" | \"right\" | \"top\" | \"bottom\", reference?: string): boolean",
          "api.workspace.isSidebarOpen(): boolean",
          "api.workspace.setSidebarOpen(open: boolean): void"
        ]
      ],
      ["h","Вложения и фоновые задачи","Attachments and background tasks"],
      ["p","Сохраните ссылку на редактор до начала записи. Вставка в фоновую заметку сохраняет фокус текущей вкладки. Если исходный редактор закрыт, вставка вернёт ошибку EDITOR_UNAVAILABLE. Сам файл останется в хранилище. Задачи сообщают о прогрессе от 0 до 1 и получают сигнал отмены при отключении аддона.","Keep the original editor handle before recording. Inserting into a background note preserves focus. If the editor has closed, insertion throws EDITOR_UNAVAILABLE and the saved file stays in the vault. Tasks report progress from 0 to 1 and receive an abort signal when the add-on is disabled."],
      ["sig",["type TaskInfo = { id: number; label: string; progress: number | null; state: \"queued\" | \"running\" | \"cancelling\" }","api.attachments.read(path: string): Promise<Uint8Array>","api.attachments.save(name: string, data: Uint8Array): Promise<string>","api.attachments.insert(note: NoteHandle, path: string): void","api.tasks.start<T>(label: string, work: (signal: AbortSignal, report: (progress: number) => void) => Promise<T>, parent?: AbortSignal): { id: number; done: Promise<T>; cancel(): void }","api.tasks.list(): TaskInfo[]","api.tasks.cancel(id: number): boolean"]],
      [
        "h",
        "Речь",
        "Speech"
      ],
      [
        "p",
        "Выберите base для скорости или small для точности. Подготовка модели сообщает о загрузке в байтах.",
        "Choose base for speed or small for accuracy. Model preparation reports downloaded bytes."
      ],
      [
        "sig",
        [
          "type SpeechProgress = { share?: number; working?: boolean; bytes?: number; progress?: number; segment?: number }",
          "api.speech.prepare(model: \"base\" | \"small\", onProgress?: (p: SpeechProgress) => void): Promise<void>",
          "api.speech.transcribe(source: string | Uint8Array | Float32Array, options?: { signal?: AbortSignal; timestamps?: boolean; model?: \"base\" | \"small\"; language?: \"auto\" | \"russian\" | \"english\"; }, onProgress?: (p: SpeechProgress) => void): Promise<string>"
        ]
      ],
      [
        "h",
        "Интерфейс",
        "Interface"
      ],
      [
        "sig",
        [
          "api.ui.notice(text: string, ms?: number): void",
          "api.ui.rootClass(name: string, on: boolean): void",
          "api.ui.addStyle(css: string): void",
          "api.ui.panel(panel: AddonPanel): () => void",
          "api.ui.popup(popup: AddonPopup): () => void",
          "api.ui.prompt(title: string, initial?: string): Promise<string | null>",
          "api.ui.confirm(title: string, message: string, confirmLabel?: string): Promise<boolean>",
          "api.ui.copy(text: string): Promise<void>",
          "api.ui.readClipboard(): Promise<{ text: string; image: Uint8Array | null; }>"
        ]
      ],
      [
        "h",
        "Данные аддона",
        "Add-on data"
      ],
      [
        "sig",
        [
          "api.data.get<T>(fallback: T): T",
          "api.data.set(value: unknown): void"
        ]
      ],
      [
        "h",
        "Сеть",
        "Network"
      ],
      [
        "sig",
        [
          "api.net.fetch(url: string, init?: { method?: \"GET\" | \"POST\"; headers?: Record<string, string>; body?: string; }): Promise<{ status: number; ok: boolean; text: string; }>"
        ]
      ],
      [
        "h",
        "Вспомогательные типы",
        "Supporting types"
      ],
      [
        "sig",
        [
          "type Text = string | { ru?: string, en?: string }",
          "interface NoteHandle {",
          "  path: string",
          "  readonly viewId: string | null",
          "  text(): string",
          "  selection(): string",
          "  insert(text: string): boolean",
          "  insertEmbed(vaultPath: string): boolean",
          "  snapshot(): ReturnType<typeof snapshot>",
          "}"
        ]
      ]
    ]
  },
  {
    "key": "publish",
    "title": [
      "Публикация и обновления",
      "Publish and update"
    ],
    "blocks": [
      [
        "h",
        "1. Подготовьте репозиторий",
        "1. Prepare a repository"
      ],
      [
        "p",
        "Создайте свой публичный репозиторий на GitHub. Поместите файлы аддона прямо в корень основной ветки. Выберите собственный идентификатор с префиксом `community-`. Не оставляйте в репозитории ключи, приватные заметки и данные пользователей. Проверьте права на распространение.",
        "Create a public GitHub repository. Put the add-on files directly in the root of its default branch. Pick your own ID starting with `community-`. Keep keys, private notes and user data out of the repository. Check redistribution rights."
      ],
      [
        "p",
        "Сервера сборки нет. Проверьте готовый модуль на чистом хранилище. Лимит манифеста составляет 32 КиБ. Пакет файлов с учётом JSON-кодирования должен помещаться в 1 МиБ.",
        "There is no build step on the server. Test the final module in a clean vault. The manifest limit is 32 KiB. The file bundle must fit within 1 MiB including JSON encoding."
      ],
      [
        "h",
        "2. Отправьте на проверку",
        "2. Submit for review"
      ],
      [
        "p",
        "Войдите в Syntex. В окне аддонов откройте раздел публикации, вставьте URL вида `https://github.com/owner/repository`. Проверьте выбранный коммит, версию и разрешения. Отправьте заявку и следите за ней в «Моих заявках».",
        "Sign in to Syntex. Open the publishing section in the add-ons window and paste a URL like `https://github.com/owner/repository`. Review the commit, version and permissions. Submit and follow progress in “My submissions”."
      ],
      [
        "h",
        "3. Выпустите обновление",
        "3. Ship an update"
      ],
      [
        "p",
        "Сохраните id, увеличьте version, опишите изменения и отправьте новую заявку из того же аккаунта. Каждая версия проходит проверку отдельно. Проверьте обновление со старой версии и отказ от новых прав. Для официальных аддонов Syntex поддерживает отдельные подписанные обновления.",
        "Keep the ID, increase the version, describe the changes and submit again from the same account. Each version is reviewed separately. Test upgrading from the previous release and declining new permissions. Official Syntex add-ons support independent signed updates."
      ]
    ]
  },
  {
    "key": "debug",
    "title": [
      "Проверка и отладка",
      "Testing and troubleshooting"
    ],
    "blocks": [
      [
        "row",
        "manifest.json",
        "Если аддон не появился, проверьте JSON без комментариев, расширения файлов, вложенность папок и уникальность id. Перезапустите Desktop.",
        "If the add-on is missing, check for valid comment-free JSON, file extensions, nested folders and a unique ID. Restart Desktop."
      ],
      [
        "row",
        "onload",
        "Если команды нет, проверьте export default, имя onload, включение сторонних аддонов и отсутствие внешних импортов. Отключите и включите аддон. Проверьте, что команда одна.",
        "If a command is missing, check export default, the onload name, third-party access and external imports. Disable and re-enable. Check that only one command appears."
      ],
      [
        "row",
        "undefined",
        "Сверьте runtime, minApi и permissions. Проверьте сценарии без открытой заметки, с пустым выделением, в режиме чтения и после закрытия вкладки.",
        "Check runtime, minApi and permissions. Test with no active note, an empty selection, a read-only note and a closed tab."
      ],
      [
        "row",
        "net.fetch",
        "Сравните имя сервера в URL со списком hosts. Обработайте отказ пользователя и отключение сети.",
        "Compare the URL hostname against hosts. Handle a declined request and loss of connectivity."
      ],
      [
        "row",
        "full",
        "При сбое запустите Syntex в безопасном режиме и уберите проблемный аддон. Проверьте, что после отключения не остались таймеры, стили и обработчики.",
        "If the app fails, launch Syntex in safe mode and remove the affected add-on. Check for leftover timers, styles and listeners after disabling it."
      ]
    ]
  }
];
