let lang = 'en'
try {
  const saved = localStorage.getItem('syntex-site-language')
  if (['ru','en'].includes(saved)) lang = saved
} catch {}
const requested = new URLSearchParams(location.search).get('lang')
if (['ru','en'].includes(requested)) lang = requested
const t = (ru,en) => lang==='ru' ? ru : en
function guides(){
 return [
 ['start',t('Начало работы','Getting started'),[
 [t('Что такое хранилище?','What is a vault?'),t('Это папка на компьютере. Выберите пустую папку или откройте существующую папку с Markdown-файлами. Для первой пробы можно создать отдельное хранилище.','A vault is a folder on your computer. Choose an empty folder or open a folder with existing Markdown files. You can start with a separate vault to try things out.')],
 [t('Как создать первую заметку?','How do I write a note?'),t('Нажмите Ctrl + N, дайте файлу имя и начните писать. Для заголовка введите # и пробел. Введите / на пустой строке, чтобы выбрать таблицу или блок кода.','Press Ctrl + N, name your file and start writing. Type # and a space for a heading. Type / on an empty line to insert a table or code block.')],
 [t('Нужен ли аккаунт?','Do I need an account?'),t('Локальные заметки, граф и доски работают без входа. Аккаунт нужен для серверной синхронизации и отправки аддонов на проверку.','Local notes, the graph and boards work without signing in. You need an account for server sync and to submit add-ons for review.')],
 [t('Как сменить папку?','How do I switch vaults?'),t('Нажмите название хранилища внизу дерева файлов. Если этой строки нет, включите переключатель хранилищ в общих настройках.','Click the vault name below the file tree. If hidden, enable the vault switcher in General settings.')]]],
 ['write',t('Заметки и ссылки','Notes and links'),[
 [t('Как связать две заметки?','How do I link notes?'),t('Введите [[, выберите заметку и нажмите Enter. Например, [[Маршрут]] откроет файл «Маршрут». Для правки ссылки нажмите на неё с зажатой Alt.','Type [[, choose a note and press Enter. For example, [[Route]] opens the note called Route. Hold Alt and click to edit a link.')],
 [t('Как сделать оглавление?','How do I add a table of contents?'),t('Добавьте заголовки. Нажмите правой кнопкой на пустой строке и выберите «Вставка → Оглавление». Получится обычный список ссылок Markdown. После переименования заголовков его можно создать заново.','Add some headings, then right-click a blank line and choose Insert → Table of contents. You get a plain Markdown list. Recreate it after renaming headings.')],
 [t('Как быстро найти файл или фразу?','How can I find a file or phrase?'),t('Нажмите Ctrl + O для поиска файла по имени. Ctrl + Shift + F ищет текст по всему хранилищу.','Press Ctrl + O to find a file by name. Ctrl + Shift + F searches text across the vault.')],
 [t('Где включить режим чтения?','How do I enter reading mode?'),t('Нажмите значок книги над заметкой. В режиме чтения можно выделять текст и сворачивать разделы. Нажмите ещё раз, чтобы вернуться к редактированию.','Click the book above the note. You can select text and fold sections. Click again to return to editing.')]]],
 ['board',t('Доски и граф','Boards and graph'),[
 [t('Как открыть граф?','How do I open the graph?'),t('Нажмите Ctrl + Shift + G. Линии соединяют заметки со ссылками друг на друга. В настройках графа можно перейти к отображению папок.','Press Ctrl + Shift + G. Lines connect linked notes. Open graph settings to switch to a folder view.')],
 [t('Где фигуры для блок-схем?','Where are flowchart shapes?'),t('Откройте «Настройки → Аддоны» и включите блок-схемы для досок. Уже созданные фигуры видны и при выключенном аддоне.','Open Settings → Add-ons and enable Board flowcharts. Existing shapes stay visible even with the add-on off.')],
 [t('Как увидеть всю доску?','How do I fit the board on screen?'),t('Откройте доску и нажмите Shift + 1. Чтобы вернуться к карточке, наведите на неё указатель и приблизьте доску колёсиком мыши.','Open a board and press Shift + 1. To return to a card, point at it and zoom in with the mouse wheel.')]]],
 ['sync',t('Аккаунт и синхронизация','Accounts and sync'),[
 [t('Что даёт Plus?','What does Plus include?'),t('Plus открывает серверную синхронизацию в бета-режиме. Войдите в один аккаунт на обоих компьютерах. Перед первым объединением сделайте резервную копию хранилища.','Plus enables server sync in beta. Sign in with the same account on both computers. Back up your vault before the first merge.')],
 [t('Почему при регистрации требуется обновление?','Why does signup require an update?'),t('Для новых аккаунтов нужно подтверждение почты. В 0.3.6 нет поля для кода из письма. Вход в существующий аккаунт остаётся доступным. Для работы с файлами вход не нужен.','New accounts require email verification. Version 0.3.6 has no field for the email code. Existing users can still sign in. Local files require no account.')],
 [t('Где изменить пароль?','Where can I change my password?'),t('В приложении Syntex откройте «Настройки → Аккаунт».','In Syntex open Settings → Account.')]]],
 ['extensions',t('Аддоны и обновления','Add-ons and updates'),[
 [t('Как включить аддон?','How do I enable an add-on?'),t('В разделе «Настройки → Аддоны» найдите нужную функцию и включите её. Устанавливайте сторонние аддоны только от авторов, которым доверяете.','Go to Settings → Add-ons, find a feature and switch it on. Only install third-party add-ons from authors you trust.')],
 [t('Как опубликовать свой аддон?','How do I submit an add-on?'),t('Подготовьте публичный репозиторий GitHub по руководству для авторов. Войдите в Syntex и отправьте ссылку на проверку через каталог. Каждая версия проходит модерацию.','Prepare a public GitHub repository using the developer guide. Sign in to Syntex and submit its link through the catalog. Every version is reviewed.')],
 [t('Как обновить Syntex?','How do I update Syntex?'),t('В Windows откройте раздел «О приложении» и проверьте обновления. В Linux скачайте новую версию вручную. Храните заметки отдельно от папки приложения.','On Windows, open About and check for updates. On Linux, download the latest package manually. Keep your vault outside the application folder.')]]]
 ]
}
function summaries(){return {
 '0.3.6': [t('Оглавление и комментарии','Contents and comments'),
 t('Щёлкните правой кнопкой на пустой строке и выберите «Вставка → Оглавление». Syntex соберёт ссылки на заголовки заметки.','Right-click an empty line and choose Insert → Table of contents to build a list of links to your headings.'),
 t('Оставляйте комментарии прямо в тексте. Наведите указатель на значок, чтобы прочитать комментарий, или нажмите на него для правки.','Leave comments in the text. Hover over a speech bubble to read it, or click to edit.'),
 t('Боковые кнопки мыши перемещают по истории открытых файлов. Все 13 фигур для блок-схем доступны в отдельном аддоне.','Use side mouse buttons to navigate file history. All 13 flowchart shapes are available in a separate add-on.'),
 t('При повторном подключении устройства синхронизация распознаёт неизменённые файлы. Независимые правки остаются для проверки.','Sync detects unchanged files when a device reconnects and keeps independent edits for review.')],
 '0.3.5': [t('Чтение и переключение хранилищ','Reading mode and vault switching'),
 t('Переключайтесь между папками внизу дерева файлов. Стрелками над заметкой можно вернуться к предыдущему файлу.','Switch vaults below the file tree. Use the arrows above your note to go back to a previous file.'),
 t('Кнопка книги включает режим чтения. В таблицах можно объединять ячейки по вертикали и горизонтали.','Use the book button for reading mode. Tables now support horizontal and vertical cell merging.')]
}}
