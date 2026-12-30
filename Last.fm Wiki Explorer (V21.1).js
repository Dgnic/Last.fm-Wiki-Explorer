// ==UserScript==
// @name             Last.fm Wiki Explorer
// @name:zh-CN       Last.fm 维基探索器
// @name:zh-TW       Last.fm 維基探索器
// @name:ja          Last.fm Wiki エクスプローラー
// @name:fr          Explorateur de wikis Last.fm
// @name:de          Last.fm Wiki-Explorer
// @name:it          Esplora i wiki di Last.fm
// @name:es          Explorador de wikis de Last.fm
// @name:pt-BR       Explorador de wikis do Last.fm
// @name:pl          Przeglądarka wiki Last.fm
// @name:ru          Обозреватель вики Last.fm
// @name:sv          Last.fm Wiki-utforskare
// @name:tr          Last.fm Viki Gezgini
// @namespace        http://tampermonkey.net/
// @version          21.1
// @description      Discover, preview and copy artist and album wikis across 12 languages on Last.fm without switching site languages.
// @description:zh-CN 自动查找、预览和复制 Last.fm 上 12 种语言的音乐人及专辑维基，无需手动切换网站语言。
// @description:zh-TW 自動尋找、預覽及複製 Last.fm 上 12 種語言的音樂人及專輯維基，無須手動切換網站語言。
// @description:ja   サイトの言語を切り替えることなく、Last.fm 上のアーティストやアルバムの Wiki を 12 言語で検索・プレビュー・コピーできます。
// @description:fr   Recherchez, prévisualisez et copiez les wikis d’artistes et d’albums en 12 langues sur Last.fm sans changer la langue du site.
// @description:de   Künstler- und Album-Wikis auf Last.fm in 12 Sprachen finden, anzeigen und kopieren, ohne die Sprache der Website zu wechseln.
// @description:it   Cerca, visualizza in anteprima e copia i wiki di artisti e album in 12 lingue su Last.fm senza cambiare la lingua del sito.
// @description:es   Busca, previsualiza y copia wikis de artistas y álbumes en 12 idiomas en Last.fm sin cambiar el idioma del sitio.
// @description:pt-BR Pesquise, visualize e copie wikis de artistas e álbuns em 12 idiomas no Last.fm sem alterar o idioma do site.
// @description:pl   Wyszukuj, przeglądaj i kopiuj wiki wykonawców i albumów w 12 językach na Last.fm bez zmiany języka strony.
// @description:ru   Поиск, просмотр и копирование вики об исполнителях и альбомах на 12 языках без переключения языка сайта Last.fm.
// @description:sv   Sök, förhandsvisa och kopiera wikiartiklar om artister och album på 12 språk på Last.fm utan att byta webbplatsens språk.
// @description:tr   Last.fm'de site dilini değiştirmeden 12 dilde sanatçı ve albüm vikilerini arayın, önizleyin ve kopyalayın.
// @match            https://www.last.fm/music/*
// @match            https://www.last.fm/*/music/*
// @grant            GM_xmlhttpRequest
// @grant            GM_getValue
// @grant            GM_setValue
// @grant            GM_deleteValue
// @grant            GM_listValues
// @grant            GM_setClipboard
// @connect          www.last.fm
// @noframes
// @run-at           document-idle
// @license          MIT
// ==/UserScript==

(() => {
    'use strict';

    // ============================================================
    // 1. Supported Last.fm languages
    // ============================================================

    const names = {
        en: 'English',
        zh: '简体中文',
        ja: '日本語',
        fr: 'Français',
        it: 'Italiano',
        de: 'Deutsch',
        pl: 'Polski',
        pt: 'Português',
        ru: 'Русский',
        sv: 'Svenska',
        tr: 'Türkçe',
        es: 'Español'
    };

    const all = Object.keys(names);

    // ============================================================
    // 2. Internationalization dictionary
    // ============================================================

    const I = {

        // English
        en: {
            settings: 'Settings',
            ui: 'Interface',
            browser: 'Browser',
            style: 'Language names',
            theme: 'Theme',
            auto: 'System',
            light: 'Light',
            dark: 'Dark',
            order: 'Order',
            custom: 'Custom',
            length: 'Length',
            targets: 'Languages',
            save: 'Save',
            reset: 'Reset',
            check: 'Check other languages',
            refresh: 'Refresh',
            retry: 'Retry failed',
            copy: 'Copy',
            everything: 'Copy all',
            some: 'Copy selected',
            source: 'Source',
            preview: 'Preview',
            found: {
                one: '# wiki found',
                other: '# wikis found'
            },
            chars: {
                one: '# character',
                other: '# characters'
            },
            missing: 'Missing',
            failed: 'Failed',
            cache: 'Cache',
            limited: 'Rate limited',
            network: 'Network error or timeout',
            unknown: 'Unrecognized page',
            wrong: 'Wrong language or URL',
            artist: 'Artist',
            album: 'Album',
            ok: 'Copied',
            hide: 'Collapse',
            show: 'Expand'
        },

        // 简体中文
        zh: {
            settings: '设置',
            ui: '界面语言',
            browser: '浏览器',
            style: '语言名称',
            theme: '主题',
            auto: '跟随系统',
            light: '浅色',
            dark: '深色',
            order: '排序',
            custom: '自定义',
            length: '正文长度',
            targets: '检测语言',
            save: '保存',
            reset: '恢复默认',
            check: '检查其他语言',
            refresh: '强制刷新',
            retry: '重试失败项',
            copy: '复制',
            everything: '复制全部',
            some: '复制所选',
            source: '来源',
            preview: '预览',
            found: '找到 # 个维基',
            chars: '# 个字符',
            missing: '无维基',
            failed: '失败',
            cache: '缓存',
            limited: '请求受限',
            network: '网络错误或超时',
            unknown: '无法识别页面',
            wrong: '语言或地址不符',
            artist: '艺术家',
            album: '专辑',
            ok: '已复制',
            hide: '收起',
            show: '展开'
        },

        // 繁體中文
        'zh-Hant': {
            settings: '設定',
            ui: '介面語言',
            browser: '瀏覽器',
            style: '語言名稱',
            theme: '主題',
            auto: '跟隨系統',
            light: '淺色',
            dark: '深色',
            order: '排序',
            custom: '自訂',
            length: '內文長度',
            targets: '查詢語言',
            save: '儲存',
            reset: '還原預設值',
            check: '查詢其他語言',
            refresh: '重新整理',
            retry: '重試失敗項目',
            copy: '複製',
            everything: '全部複製',
            some: '複製所選',
            source: '來源',
            preview: '預覽',
            found: '找到 # 個維基',
            chars: '# 個字元',
            missing: '無維基',
            failed: '失敗',
            cache: '快取',
            limited: '請求受限',
            network: '網路錯誤或逾時',
            unknown: '無法辨識頁面',
            wrong: '語言或網址不符',
            artist: '藝人',
            album: '專輯',
            ok: '已複製',
            hide: '收合',
            show: '展開'
        },

        // 日本語
        ja: {
            settings: '設定',
            ui: '表示言語',
            browser: 'ブラウザー',
            style: '言語名',
            theme: 'テーマ',
            auto: 'システム',
            light: 'ライト',
            dark: 'ダーク',
            order: '並び順',
            custom: 'カスタム',
            length: '本文の長さ',
            targets: '検索言語',
            save: '保存',
            reset: 'リセット',
            check: '他の言語を検索',
            refresh: '再読み込み',
            retry: '失敗分を再試行',
            copy: 'コピー',
            everything: 'すべてコピー',
            some: '選択分をコピー',
            source: '出典',
            preview: 'プレビュー',
            found: '# 件の Wiki が見つかりました',
            chars: '# 文字',
            missing: '該当なし',
            failed: '失敗',
            cache: 'キャッシュ',
            limited: 'アクセス制限',
            network: '通信エラーまたはタイムアウト',
            unknown: 'ページを認識できません',
            wrong: '言語または URL が不一致',
            artist: 'アーティスト',
            album: 'アルバム',
            ok: 'コピーしました',
            hide: '閉じる',
            show: '開く'
        },

        // Français
        fr: {
            settings: 'Paramètres',
            ui: 'Interface',
            browser: 'Navigateur',
            style: 'Noms des langues',
            theme: 'Thème',
            auto: 'Système',
            light: 'Clair',
            dark: 'Sombre',
            order: 'Tri',
            custom: 'Personnalisé',
            length: 'Longueur',
            targets: 'Langues',
            save: 'Enregistrer',
            reset: 'Réinitialiser',
            check: 'Autres langues',
            refresh: 'Actualiser',
            retry: 'Réessayer',
            copy: 'Copier',
            everything: 'Tout copier',
            some: 'Copier la sélection',
            source: 'Source',
            preview: 'Aperçu',
            found: {
                one: '# wiki trouvé',
                other: '# wikis trouvés'
            },
            chars: {
                one: '# caractère',
                other: '# caractères'
            },
            missing: 'Absent',
            failed: 'Échec',
            cache: 'Cache',
            limited: 'Accès limité',
            network: 'Erreur réseau ou délai dépassé',
            unknown: 'Page non reconnue',
            wrong: 'Langue ou URL incorrecte',
            artist: 'Artiste',
            album: 'Album',
            ok: 'Copié',
            hide: 'Réduire',
            show: 'Ouvrir'
        },

        // Italiano
        it: {
            settings: 'Impostazioni',
            ui: 'Interfaccia',
            browser: 'Browser',
            style: 'Nomi delle lingue',
            theme: 'Tema',
            auto: 'Sistema',
            light: 'Chiaro',
            dark: 'Scuro',
            order: 'Ordine',
            custom: 'Personalizzato',
            length: 'Lunghezza',
            targets: 'Lingue',
            save: 'Salva',
            reset: 'Ripristina',
            check: 'Altre lingue',
            refresh: 'Aggiorna',
            retry: 'Riprova',
            copy: 'Copia',
            everything: 'Copia tutto',
            some: 'Copia selezione',
            source: 'Fonte',
            preview: 'Anteprima',
            found: {
                one: '# wiki trovato',
                other: '# wiki trovati'
            },
            chars: {
                one: '# carattere',
                other: '# caratteri'
            },
            missing: 'Assenti',
            failed: 'Errore',
            cache: 'Cache',
            limited: 'Accesso limitato',
            network: 'Errore di rete o timeout',
            unknown: 'Pagina non riconosciuta',
            wrong: 'Lingua o URL errato',
            artist: 'Artista',
            album: 'Album',
            ok: 'Copiato',
            hide: 'Riduci',
            show: 'Apri'
        },

        // Deutsch
        de: {
            settings: 'Einstellungen',
            ui: 'Oberfläche',
            browser: 'Browser',
            style: 'Sprachnamen',
            theme: 'Design',
            auto: 'System',
            light: 'Hell',
            dark: 'Dunkel',
            order: 'Sortierung',
            custom: 'Benutzerdefiniert',
            length: 'Textlänge',
            targets: 'Sprachen',
            save: 'Speichern',
            reset: 'Zurücksetzen',
            check: 'Andere Sprachen prüfen',
            refresh: 'Aktualisieren',
            retry: 'Erneut versuchen',
            copy: 'Kopieren',
            everything: 'Alle kopieren',
            some: 'Auswahl kopieren',
            source: 'Quelle',
            preview: 'Vorschau',
            found: {
                one: '# Wiki gefunden',
                other: '# Wikis gefunden'
            },
            chars: '# Zeichen',
            missing: 'Fehlend',
            failed: 'Fehler',
            cache: 'Cache',
            limited: 'Zugriff begrenzt',
            network: 'Netzwerkfehler oder Zeitüberschreitung',
            unknown: 'Unbekannte Seite',
            wrong: 'Falsche Sprache oder URL',
            artist: 'Künstler',
            album: 'Album',
            ok: 'Kopiert',
            hide: 'Einklappen',
            show: 'Öffnen'
        },

        // Polski
        pl: {
            settings: 'Ustawienia',
            ui: 'Interfejs',
            browser: 'Przeglądarka',
            style: 'Nazwy języków',
            theme: 'Motyw',
            auto: 'System',
            light: 'Jasny',
            dark: 'Ciemny',
            order: 'Kolejność',
            custom: 'Własna',
            length: 'Długość',
            targets: 'Języki',
            save: 'Zapisz',
            reset: 'Przywróć domyślne',
            check: 'Sprawdź inne języki',
            refresh: 'Odśwież',
            retry: 'Ponów',
            copy: 'Kopiuj',
            everything: 'Kopiuj wszystko',
            some: 'Kopiuj wybrane',
            source: 'Źródło',
            preview: 'Podgląd',
            found: {
                one: 'Znaleziono # artykuł',
                few: 'Znaleziono # artykuły',
                other: 'Znaleziono # artykułów'
            },
            chars: {
                one: '# znak',
                few: '# znaki',
                other: '# znaków'
            },
            missing: 'Brak',
            failed: 'Błąd',
            cache: 'Pamięć podręczna',
            limited: 'Limit zapytań',
            network: 'Błąd sieci lub przekroczony czas',
            unknown: 'Nieznana strona',
            wrong: 'Błędny język lub URL',
            artist: 'Wykonawca',
            album: 'Album',
            ok: 'Skopiowano',
            hide: 'Zwiń',
            show: 'Rozwiń'
        },

        // Português
        pt: {
            settings: 'Configurações',
            ui: 'Interface',
            browser: 'Navegador',
            style: 'Nomes dos idiomas',
            theme: 'Tema',
            auto: 'Sistema',
            light: 'Claro',
            dark: 'Escuro',
            order: 'Ordem',
            custom: 'Personalizada',
            length: 'Tamanho',
            targets: 'Idiomas',
            save: 'Salvar',
            reset: 'Restaurar',
            check: 'Ver outros idiomas',
            refresh: 'Atualizar',
            retry: 'Tentar novamente',
            copy: 'Copiar',
            everything: 'Copiar tudo',
            some: 'Copiar seleção',
            source: 'Fonte',
            preview: 'Prévia',
            found: {
                one: '# wiki encontrado',
                other: '# wikis encontrados'
            },
            chars: {
                one: '# caractere',
                other: '# caracteres'
            },
            missing: 'Ausentes',
            failed: 'Falha',
            cache: 'Cache',
            limited: 'Acesso limitado',
            network: 'Erro de rede ou tempo esgotado',
            unknown: 'Página desconhecida',
            wrong: 'Idioma ou URL incorreto',
            artist: 'Artista',
            album: 'Álbum',
            ok: 'Copiado',
            hide: 'Recolher',
            show: 'Abrir'
        },

        // Русский
        ru: {
            settings: 'Настройки',
            ui: 'Интерфейс',
            browser: 'Браузер',
            style: 'Названия языков',
            theme: 'Тема',
            auto: 'Системная',
            light: 'Светлая',
            dark: 'Тёмная',
            order: 'Порядок',
            custom: 'Свой',
            length: 'Длина',
            targets: 'Языки',
            save: 'Сохранить',
            reset: 'Сбросить',
            check: 'Проверить другие языки',
            refresh: 'Обновить',
            retry: 'Повторить',
            copy: 'Копировать',
            everything: 'Копировать всё',
            some: 'Копировать выбранное',
            source: 'Источник',
            preview: 'Просмотр',
            found: {
                one: 'Найдена # статья',
                few: 'Найдено # статьи',
                other: 'Найдено # статей'
            },
            chars: {
                one: '# символ',
                few: '# символа',
                other: '# символов'
            },
            missing: 'Нет статьи',
            failed: 'Ошибка',
            cache: 'Кэш',
            limited: 'Доступ ограничен',
            network: 'Ошибка сети или тайм-аут',
            unknown: 'Неизвестная страница',
            wrong: 'Неверный язык или URL',
            artist: 'Исполнитель',
            album: 'Альбом',
            ok: 'Скопировано',
            hide: 'Свернуть',
            show: 'Открыть'
        },

        // Svenska
        sv: {
            settings: 'Inställningar',
            ui: 'Gränssnitt',
            browser: 'Webbläsare',
            style: 'Språknamn',
            theme: 'Tema',
            auto: 'System',
            light: 'Ljust',
            dark: 'Mörkt',
            order: 'Ordning',
            custom: 'Anpassad',
            length: 'Längd',
            targets: 'Språk',
            save: 'Spara',
            reset: 'Återställ',
            check: 'Kontrollera andra språk',
            refresh: 'Uppdatera',
            retry: 'Försök igen',
            copy: 'Kopiera',
            everything: 'Kopiera alla',
            some: 'Kopiera valda',
            source: 'Källa',
            preview: 'Förhandsvisa',
            found: {
                one: '# artikel hittades',
                other: '# artiklar hittades'
            },
            chars: '# tecken',
            missing: 'Saknas',
            failed: 'Fel',
            cache: 'Cache',
            limited: 'Begränsad åtkomst',
            network: 'Nätverksfel eller tidsgräns',
            unknown: 'Okänd sida',
            wrong: 'Fel språk eller URL',
            artist: 'Artist',
            album: 'Album',
            ok: 'Kopierat',
            hide: 'Minimera',
            show: 'Öppna'
        },

        // Türkçe
        tr: {
            settings: 'Ayarlar',
            ui: 'Arayüz',
            browser: 'Tarayıcı',
            style: 'Dil adları',
            theme: 'Tema',
            auto: 'Sistem',
            light: 'Açık',
            dark: 'Koyu',
            order: 'Sıralama',
            custom: 'Özel',
            length: 'Uzunluk',
            targets: 'Diller',
            save: 'Kaydet',
            reset: 'Sıfırla',
            check: 'Diğer dilleri kontrol et',
            refresh: 'Yenile',
            retry: 'Tekrar dene',
            copy: 'Kopyala',
            everything: 'Tümünü kopyala',
            some: 'Seçimi kopyala',
            source: 'Kaynak',
            preview: 'Önizleme',
            found: '# viki bulundu',
            chars: '# karakter',
            missing: 'Yok',
            failed: 'Hata',
            cache: 'Önbellek',
            limited: 'Erişim sınırlı',
            network: 'Ağ hatası veya zaman aşımı',
            unknown: 'Bilinmeyen sayfa',
            wrong: 'Yanlış dil veya URL',
            artist: 'Sanatçı',
            album: 'Albüm',
            ok: 'Kopyalandı',
            hide: 'Daralt',
            show: 'Aç'
        },

        // Español
        es: {
            settings: 'Ajustes',
            ui: 'Interfaz',
            browser: 'Navegador',
            style: 'Nombres de idiomas',
            theme: 'Tema',
            auto: 'Sistema',
            light: 'Claro',
            dark: 'Oscuro',
            order: 'Orden',
            custom: 'Personalizado',
            length: 'Longitud',
            targets: 'Idiomas',
            save: 'Guardar',
            reset: 'Restablecer',
            check: 'Consultar otros idiomas',
            refresh: 'Actualizar',
            retry: 'Reintentar',
            copy: 'Copiar',
            everything: 'Copiar todo',
            some: 'Copiar selección',
            source: 'Fuente',
            preview: 'Vista previa',
            found: {
                one: '# wiki encontrado',
                other: '# wikis encontrados'
            },
            chars: {
                one: '# carácter',
                other: '# caracteres'
            },
            missing: 'Ausentes',
            failed: 'Error',
            cache: 'Caché',
            limited: 'Acceso limitado',
            network: 'Error de red o tiempo agotado',
            unknown: 'Página desconocida',
            wrong: 'Idioma o URL incorrecto',
            artist: 'Artista',
            album: 'Álbum',
            ok: 'Copiado',
            hide: 'Contraer',
            show: 'Abrir'
        }
    };

    // ============================================================
    // 3. URL parsing
    // ============================================================

    const path = location.pathname.replace(/\/+$/, '');
    const wiki = path.endsWith('/+wiki');

    const m = path
        .replace(/\/\+wiki$/, '')
        .match(/^\/(?:([a-z]{2})\/)?music\/([^/]+)(?:\/([^/]+))?$/);

    if (
        !m ||
        m[2].startsWith('+') ||
        m[3]?.startsWith('+') ||
        m[3] === '_' ||
        document.querySelector('#lfm20,#lfm21,#challenge-form')
    ) return;

    const [, page = 'en', artist, album] = m;

    if (!all.includes(page)) return;

    const base = '/music/' + artist + (album ? '/' + album : '');

    const url = c =>
        location.origin +
        (c === 'en' ? '' : '/' + c) +
        base +
        '/+wiki';

    // ============================================================
    // 4. Browser preferences and persistent settings
    // ============================================================

    const pref = navigator.languages.map(x =>
        /^zh-(Hant|TW|HK|MO)/i.test(x)
            ? 'zh-Hant'
            : x.split('-')[0]
    );

    const defaults = {
        mode: 'compact',
        sizes: false,
        hover: true,
        ui: 'site',
        style: '0',
        order: 'browser',
        theme: 'auto',
        list: all,
        off: [],
        source: true
    };

    const get = k => GM_getValue(k, null);
    const set = (k, v) => GM_setValue(k, v);

    // Keep compatibility with v20 settings.
    const opt = {
        ...defaults,
        ...get('prefs20')
    };

    const ui = opt.ui === 'site'
        ? page
        : opt.ui === 'browser'
            ? pref.find(c => I[c]) || 'en'
            : opt.ui;

    // ============================================================
    // 5. Translation and plural rules
    // ============================================================

    const plural = new Intl.PluralRules(ui);
    const num = n => n.toLocaleString(ui);

    function t(k, n = 0) {
        const v = I[ui]?.[k] || I.en[k] || k;

        return (
            typeof v === 'string'
                ? v
                : v[plural.select(n)] || v.other
        ).replace('#', num(n));
    }

    // ============================================================
    // 6. Localized language names
    // ============================================================

    const cn = {
        zh: '英语 简体中文 日语 法语 意大利语 德语 波兰语 葡萄牙语 俄语 瑞典语 土耳其语 西班牙语',
        'zh-Hant': '英語 簡體中文 日語 法語 義大利語 德語 波蘭語 葡萄牙語 俄語 瑞典語 土耳其語 西班牙語'
    };

    const display = new Intl.DisplayNames(
        [ui],
        {
            type: 'language',
            fallback: 'none'
        }
    );

    const east = /^(zh|ja)/.test(ui);

    const sep = east
        ? '：'
        : ui === 'fr'
            ? ' : '
            : ': ';

    function label(c, s = opt.style) {
        const a =
            cn[ui]?.split(' ')[all.indexOf(c)] ||
            display.of(c === 'zh' ? 'zh-Hans' : c) ||
            names[c];

        const b = names[c];

        const pair = (x, y) =>
            x.toLocaleLowerCase(ui) === y.toLocaleLowerCase(ui)
                ? y
                : east
                    ? x + '（' + y + '）'
                    : x + ' (' + y + ')';

        // 0: Localized name (native name)
        // 1: Native name (localized name)
        // 2: Localized name only
        // 3: Native name only

        return [
            pair(a, b),
            pair(b, a),
            a,
            b
        ][s];
    }

    // ============================================================
    // 7. Language priority and filtering
    // ============================================================

    const priority = [
        ...new Set([
            ...pref.map(c => c === 'zh-Hant' ? 'zh' : c),
            ...all
        ])
    ];

    const targets = (
        opt.order === 'custom'
            ? opt.list
            : opt.order === 'browser'
                ? priority
                : all
    ).filter(c =>
        all.includes(c) &&
        c !== page &&
        !opt.off.includes(c)
    );

    // ============================================================
    // 8. Missing wiki detection
    // ============================================================

    const prompts = {
        en: /^(wedonthaveawiki|doyouknowanybackgroundinfo)/,

        zh: /^(我们.{0,4}没有.{0,18}维基|您知道有关.{0,16}背景信息吗)/,

        ja: /^この(アーティスト|アルバム)(に関するwikiはまだありません|のバックグラウンド情報をご存知)/,

        fr: /^(nousnavonspasdewiki|avezvousquelquesinformationsànousdonner)/,

        de: /^(wirhabennochkeinwiki|hastduhintergrundinfos)/,

        es: /^(notenemosunwiki|sabesalgodelosantecedentes)/,

        it: /^(nonè(ancora)?disponibileunawiki|haiinformazionisulbackground)/,

        pl: /^(niemamyjeszczewiki|czyznaszjakieśpodstawoweinformacje)/,

        pt: /^(nãotemosnenhumawiki|vocêteminformaçõessobrea)/,

        ru: /^(унаспоканетвикистатьи|тычтонибудьзнаешьпро)/,

        sv: /^(viharingenwiki|kännerdutillnågonbakgrundsinformation)/,

        tr: /^bu(sanatçı|albüm)(içinhenüzelimizdebirvikiyok|hakkındaherhangibirarkaplanbilgin)/
    };

    const blocked = d =>
        /rate limited|your request was blocked|just a moment|access denied|verify you are human/i.test(
            d.title
        ) ||
        d.querySelector('#challenge-form');

    if (blocked(document)) return;

    // ============================================================
    // 9. Wiki content extraction
    // ============================================================

    function inspect(d, c, full) {
        const main =
            d.querySelector('main') ||
            d.querySelector('#content,.page-content') ||
            d.body;

        const selector =
            '.wiki-content,.wiki-article,[data-wiki-content],[itemprop="articleBody"]';

        const box =
            main.querySelector(selector) ||
            main.querySelector(
                '.wiki-block,.wiki-section,.catalogue-wiki,.wiki'
            );

        const skip =
            'nav,footer,aside,.shoutbox,.shout,.comments,[data-shout-id],script,style,noscript';

        const empty = e =>
            !e.closest(skip) &&
            e.textContent.length < 650 &&
            prompts[c].test(
                e.textContent
                    .normalize('NFKC')
                    .toLowerCase()
                    .replace(/[\s\p{P}\u200b]+/gu, '')
            );

        const hint = [
            ...main.querySelectorAll(
                'p,.alert,[class*="wiki"],.no-data-message,.no-data,[class*="empty"],div,span'
            )
        ].find(e =>
            (
                !e.childElementCount ||
                e.matches(
                    'p,.alert,[class*="wiki"],.no-data-message,.no-data,[class*="empty"]'
                )
            ) && empty(e)
        );

        if (hint || empty(main)) {
            return {
                missing: true,
                anchor: hint || main
            };
        }

        if (!full || !box) {
            return {
                err: 'unknown',
                anchor: box
            };
        }

        const x = box.cloneNode(true);

        // Remove non-wiki elements.
        x.querySelectorAll(
            skip +
            ',button,form,header,h1,h2,' +
            '.wiki-footer,.wiki-history,.wiki-edit,' +
            '.wiki-metadata,.wiki-controls,.wiki-legal,' +
            '.wiki-license,.wiki-content-footer,.wiki-block-footer,' +
            '[hidden],a[href*="/+wiki/edit"],a[href*="/+wiki/history"]'
        ).forEach(e => e.remove());

        if (
            !box.matches(selector) &&
            !x.querySelector('p,li,blockquote')
        ) {
            return {
                err: 'unknown',
                anchor: box
            };
        }

        // Preserve paragraphs and line breaks.
        x.querySelectorAll('br')
            .forEach(e => e.replaceWith('\n'));

        x.querySelectorAll('p,li,blockquote,div')
            .forEach(e => e.append('\n\n'));

        const text = x.textContent
            .replace(/[^\S\n]+/g, ' ')
            .replace(/ *\n */g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();

        return (
            /[\p{L}\p{N}]/u.test(text) &&
            !/^(service unavailable|access denied|just a moment|internal server error)/i.test(text)
        )
            ? { text, anchor: box }
            : { err: 'unknown', anchor: box };
    }

    const local = inspect(document, page, wiki);

    // ============================================================
    // 10. Local cache
    // ============================================================

    const key = c => 'wiki20:' + base + ':' + c;

    const until = () =>
        Number(get('wiki19-pause')) || 0;

    function save(c, r) {
        if (!r.err && !(r.text?.length > 120000)) {
            set(key(c), {
                text: r.text || '',
                missing: !!r.missing,
                time: Date.now()
            });
        }
    }

    save(page, local);

    // ============================================================
    // 11. HTTP requests
    // ============================================================

    function request(c) {
        return new Promise(resolve => {
            let xhr;

            const end = r => {
                clearTimeout(timer);
                resolve(r);
            };

            const fail = () => end({ status: 0 });

            const timer = setTimeout(() => {
                fail();
                xhr?.abort?.();
            }, 10500);

            try {
                xhr = GM_xmlhttpRequest({
                    url: url(c),
                    method: 'GET',
                    timeout: 10000,
                    nocache: true,
                    onload: end,
                    onabort: fail,
                    onerror: fail,
                    ontimeout: fail
                });
            } catch {
                fail();
            }
        });
    }

    // ============================================================
    // 12. Detection, retry and rate limiting
    // ============================================================

    async function detect(c, mode) {
        const old = get(key(c));

        // Positive cache: 7 days.
        // Negative cache: 1 day.
        if (
            mode === 'normal' &&
            old &&
            Date.now() - old.time <
                (old.text ? 7 : 1) * 86400000
        ) {
            return {
                ...old,
                cache: true
            };
        }

        // Initial request plus two retries.
        for (let i = 0; i < 3; i++) {

            if (i) {
                await new Promise(resolve =>
                    setTimeout(resolve, i === 1 ? 1000 : 3000)
                );
            }

            if (until() > Date.now()) {
                return { err: 'limited' };
            }

            if (
                location.pathname.replace(/\/+$/, '') !== path
            ) {
                return { err: 'wrong' };
            }

            if (!i && mode === 'refresh') {
                GM_deleteValue(key(c));
            }

            const r = await request(c);
            const s = r.status;

            const h = r.responseHeaders
                ?.match(/^retry-after:\s*([^\r\n]+)/im)
                ?.[1]?.trim();

            const d = s === 200
                ? new DOMParser().parseFromString(
                    r.responseText || '',
                    'text/html'
                )
                : null;

            // Respect Last.fm rate limits.
            if (
                [403, 406, 429].includes(s) ||
                (s === 503 && h) ||
                (d && blocked(d))
            ) {
                set(
                    'wiki19-pause',
                    Math.max(
                        until(),
                        Date.now() + 30000,
                        /^\d+$/.test(h)
                            ? Date.now() + Number(h) * 1000
                            : Date.parse(h) || 0
                    )
                );

                return { err: 'limited' };
            }

            if (d) {
                const a = new URL(r.finalUrl || url(c));
                const b = new URL(url(c));

                const actual = d.documentElement.lang
                    .split(/[-_]/)[0]
                    .toLowerCase();

                const clean = p =>
                    decodeURI(
                        p.replace(/\/+$/, '')
                    ).normalize('NFC');

                if (
                    a.origin !== b.origin ||
                    clean(a.pathname) !== clean(b.pathname) ||
                    (actual && actual !== c)
                ) {
                    return { err: 'wrong' };
                }

                const result = inspect(d, c, true);

                delete result.anchor;

                save(c, result);

                return result;
            }

            if (
                i === 2 ||
                (s && s < 500 && s !== 408)
            ) {
                return {
                    err: s ? 'HTTP ' + s : 'network'
                };
            }
        }
    }

       // ============================================================
    // 13. Locate the native Last.fm wiki section
    // ============================================================

    const host = document.createElement('div');

    host.id = 'lfm21';
    host.lang = ui;

    const anchor =
        local.anchor ||
        document.querySelector('.wiki-summary,.wiki-content') ||
        [...document.querySelectorAll('p a[href]')]
            .find(a => a.href === url(page));

    const pos =
        anchor?.closest(
            '.wiki-block,.wiki-section,.catalogue-wiki,section.wiki'
        ) ||
        anchor?.closest('p') ||
        anchor;

    // Place the panel between the entire album information
    // section and the album tags.
    function mount() {

        // Fallback for pages without a recognizable wiki section.
        if (
            !pos ||
            pos.matches('main,body,html,#content')
        ) {
            host.className = 'floating';

            document.body.append(host);

            host.style.cssText = `
                position: fixed;
                bottom: 12px;
                right: 12px;
                max-width: min(450px, 94vw);
                max-height: 80vh;
                overflow: auto;
                z-index: 99999;
            `;

            return;
        }

        let after = pos;

        // Special handling for album overview pages.
        if (album && !wiki) {

            const boundary =
                pos.closest(
                    '.col-main,.main-content,[role="main"],main,#content'
                ) ||
                document.body;

            // Find the album tags below the wiki introduction.
            const tag = [
                ...boundary.querySelectorAll(
                    '.tags-list,.catalogue-tags,.tag-list,' +
                    'a[href*="/tag/"],a[href$="/+tags"]'
                )
            ].find(e =>
                !pos.contains(e) &&
                !e.closest(
                    'aside,nav,footer,.col-sidebar,.sidebar,.wiki-content'
                ) &&
                (
                    pos.compareDocumentPosition(e) &
                    Node.DOCUMENT_POSITION_FOLLOWING
                ) &&
                e.getClientRects().length
            );

            // Walk up the DOM tree to avoid inserting the
            // panel as an additional horizontal column.
            for (
                let node = pos;
                node && node !== boundary;
                node = node.parentElement
            ) {
                const parent = node.parentElement;

                if (
                    !parent ||
                    parent === document.body
                ) {
                    break;
                }

                // The album information and tags share this parent.
                if (tag && parent.contains(tag)) {
                    after = node;
                    break;
                }

                // Avoid entering the sidebar or outer page layout.
                if (
                    parent === boundary ||
                    parent.querySelector(
                        'aside,.col-sidebar,.sidebar'
                    )
                ) {
                    break;
                }

                const css = getComputedStyle(parent);

                // Detect horizontal layouts.
                const horizontal =
                    (
                        css.display.includes('flex') &&
                        css.flexDirection.startsWith('row')
                    ) ||
                    css.display.includes('grid') ||
                    css.display.startsWith('table') ||
                    getComputedStyle(node).cssFloat !== 'none';

                // Find the complete album information row.
                if (
                    horizontal ||
                    parent.querySelector(
                        ':scope > dl,' +
                        ':scope > .date,' +
                        ':scope > .catalogue-metadata,' +
                        ':scope > .album-metadata'
                    ) ||
                    parent.matches(
                        '.album-overview,' +
                        '.album-summary,' +
                        '.catalogue-overview,' +
                        '.album-description,' +
                        '.row'
                    )
                ) {
                    after = parent;

                    if (!tag) break;
                }
            }
        }

        // Keep the panel within the main content column.
        host.style.cssText = `
            display: block;
            box-sizing: border-box;
            position: static;
            float: none;
            clear: both;
            min-width: 0;
            max-width: 100%;
            width: auto;
            grid-column: 1 / -1;
            contain: inline-size;
            overflow-wrap: anywhere;
        `;

        after.after(host);
    }

    mount();

    const root = host.attachShadow({
        mode: 'open'
    });

    // ============================================================
    // 14. DOM helpers
    // ============================================================

    function el(p, tag, text = '', cls = '') {
        const e = document.createElement(tag);

        e.textContent = text;
        e.className = cls;

        p.append(e);

        return e;
    }

    function btn(p, k, f) {
        const b = el(p, 'button', t(k));

        b.type = 'button';
        b.onclick = f;

        return b;
    }

    function box(p, name, value, f) {
        const l = el(p, 'label');
        const x = el(l, 'input');

        x.type = 'checkbox';
        x.checked = value;

        x.onchange = () => f(x.checked);

        l.append(name);

        return x;
    }

    // ============================================================
    // 15. Additional translations for v21 compact mode
    // ============================================================

    const extra = {
        en: {
            more: 'More',
            mode: 'Layout',
            compact: 'Compact',
            detail: 'Detailed',
            advanced: 'Advanced',
            clear: 'Clear cache',
            include: 'Include source links',
            cancel: 'Cancel',
            read: 'Read full wiki',
            other: 'Other languages',
            none: 'No other wikis found',
            search: 'Checking',
            choose: 'Select and copy',
            done: 'Done'
        },

        zh: {
            more: '更多操作',
            mode: '显示模式',
            compact: '简洁模式',
            detail: '详细模式',
            advanced: '高级设置',
            clear: '清除缓存',
            include: '复制时附带来源链接',
            cancel: '取消',
            read: '阅读全文',
            other: '其他语言的维基',
            none: '未找到其他语言的维基',
            search: '正在查找',
            choose: '选择并复制',
            done: '完成'
        },

        'zh-Hant': {
            more: '更多操作',
            mode: '顯示模式',
            compact: '簡潔模式',
            detail: '詳細模式',
            advanced: '進階設定',
            clear: '清除快取',
            include: '複製時附上來源連結',
            cancel: '取消',
            read: '閱讀全文',
            other: '其他語言的維基',
            none: '找不到其他語言的維基',
            search: '正在查詢',
            choose: '選取並複製',
            done: '完成'
        },

        ja: {
            more: 'その他',
            mode: '表示形式',
            compact: 'コンパクト',
            detail: '詳細',
            advanced: '詳細設定',
            clear: 'キャッシュを削除',
            include: '出典リンクを含める',
            cancel: 'キャンセル',
            read: '全文を読む',
            other: '他の言語の Wiki',
            none: '他の言語の Wiki はありません',
            search: '検索中',
            choose: '選んでコピー',
            done: '完了'
        },

        fr: {
            more: 'Plus',
            mode: 'Affichage',
            compact: 'Compact',
            detail: 'Détaillé',
            advanced: 'Options avancées',
            clear: 'Vider le cache',
            include: 'Inclure les liens sources',
            cancel: 'Annuler',
            read: 'Lire la suite',
            other: 'Autres langues',
            none: 'Aucun autre wiki trouvé',
            search: 'Recherche',
            choose: 'Sélectionner et copier',
            done: 'Terminé'
        },

        de: {
            more: 'Mehr',
            mode: 'Ansicht',
            compact: 'Kompakt',
            detail: 'Ausführlich',
            advanced: 'Erweitert',
            clear: 'Cache leeren',
            include: 'Quellenlinks kopieren',
            cancel: 'Abbrechen',
            read: 'Weiterlesen',
            other: 'Andere Sprachen',
            none: 'Keine weiteren Wikis gefunden',
            search: 'Suche',
            choose: 'Auswählen und kopieren',
            done: 'Fertig'
        },

        it: {
            more: 'Altro',
            mode: 'Vista',
            compact: 'Compatta',
            detail: 'Dettagliata',
            advanced: 'Opzioni avanzate',
            clear: 'Svuota cache',
            include: 'Includi link alle fonti',
            cancel: 'Annulla',
            read: 'Leggi tutto',
            other: 'Altre lingue',
            none: 'Nessun altro wiki trovato',
            search: 'Ricerca',
            choose: 'Seleziona e copia',
            done: 'Fatto'
        },

        es: {
            more: 'Más',
            mode: 'Vista',
            compact: 'Compacta',
            detail: 'Detallada',
            advanced: 'Opciones avanzadas',
            clear: 'Borrar caché',
            include: 'Incluir enlaces de origen',
            cancel: 'Cancelar',
            read: 'Leer más',
            other: 'Otros idiomas',
            none: 'No se encontraron otros wikis',
            search: 'Buscando',
            choose: 'Seleccionar y copiar',
            done: 'Listo'
        },

        pt: {
            more: 'Mais',
            mode: 'Exibição',
            compact: 'Compacta',
            detail: 'Detalhada',
            advanced: 'Opções avançadas',
            clear: 'Limpar cache',
            include: 'Incluir links das fontes',
            cancel: 'Cancelar',
            read: 'Ler mais',
            other: 'Outros idiomas',
            none: 'Nenhum outro wiki encontrado',
            search: 'Buscando',
            choose: 'Selecionar e copiar',
            done: 'Concluído'
        },

        pl: {
            more: 'Więcej',
            mode: 'Widok',
            compact: 'Kompaktowy',
            detail: 'Szczegółowy',
            advanced: 'Zaawansowane',
            clear: 'Wyczyść pamięć podręczną',
            include: 'Dołącz linki źródłowe',
            cancel: 'Anuluj',
            read: 'Czytaj całość',
            other: 'Inne języki',
            none: 'Nie znaleziono innych wiki',
            search: 'Wyszukiwanie',
            choose: 'Wybierz i kopiuj',
            done: 'Gotowe'
        },

        ru: {
            more: 'Ещё',
            mode: 'Вид',
            compact: 'Компактный',
            detail: 'Подробный',
            advanced: 'Дополнительно',
            clear: 'Очистить кэш',
            include: 'Добавлять ссылки на источники',
            cancel: 'Отмена',
            read: 'Читать полностью',
            other: 'Другие языки',
            none: 'Вики на других языках не найдены',
            search: 'Поиск',
            choose: 'Выбрать и скопировать',
            done: 'Готово'
        },

        sv: {
            more: 'Mer',
            mode: 'Vy',
            compact: 'Kompakt',
            detail: 'Detaljerad',
            advanced: 'Avancerat',
            clear: 'Rensa cache',
            include: 'Inkludera källänkar',
            cancel: 'Avbryt',
            read: 'Läs mer',
            other: 'Andra språk',
            none: 'Inga andra artiklar hittades',
            search: 'Söker',
            choose: 'Välj och kopiera',
            done: 'Klart'
        },

        tr: {
            more: 'Diğer',
            mode: 'Görünüm',
            compact: 'Kompakt',
            detail: 'Ayrıntılı',
            advanced: 'Gelişmiş',
            clear: 'Önbelleği temizle',
            include: 'Kaynak bağlantılarını ekle',
            cancel: 'İptal',
            read: 'Devamını oku',
            other: 'Diğer diller',
            none: 'Başka viki bulunamadı',
            search: 'Aranıyor',
            choose: 'Seç ve kopyala',
            done: 'Tamam'
        }
    };

    const hoverText = {
        zh: '悬停时自动预览',
        'zh-Hant': '滑鼠停留時自動預覽',
        en: 'Preview on hover',
        ja: 'マウスを合わせてプレビュー',
        fr: 'Aperçu au survol',
        de: 'Vorschau beim Überfahren',
        it: 'Anteprima al passaggio del mouse',
        es: 'Vista previa al pasar el cursor',
        pt: 'Prévia ao passar o mouse',
        pl: 'Podgląd po najechaniu',
        ru: 'Просмотр при наведении',
        sv: 'Förhandsvisa när pekaren hålls över länken',
        tr: 'Üzerine gelince önizle'
    };

    for (const c of Object.keys(extra)) {
        Object.assign(I[c], extra[c]);
    }

    // ============================================================
    // 16. Native-style layout and themes
    // ============================================================

    const dark = `
        color-scheme: dark;
        --bg: #202124;
        --fg: #eee;
        --muted: #bbbec5;
        --line: #494b51;
        --soft: #2b2d31;
        --link: #9ccaff;
        --warn: #ffc183;
    `;

    const nativeLink = document.querySelector(
        'main p a[href],.wiki-content a[href]'
    );

    const color =
        nativeLink &&
        getComputedStyle(nativeLink)
            .color
            .match(/\d+/g)
            ?.slice(0, 3)
            .map(Number)
            .reduce((a, b) => a + b, 0) < 510
            ? getComputedStyle(nativeLink).color
            : '#075da8';

    el(root, 'style', `
        :host {
            display: block;
            margin: 12px 0;
            font: inherit;
            font-size: 14px;
            line-height: 1.55;
            text-align: start;
            color-scheme: light;

            --bg: #fff;
            --fg: #202124;
            --muted: #666970;
            --line: #dedfe2;
            --soft: #f5f6f8;
            --link: ${color};
            --warn: #984509;
        }

        :host([data-theme=dark]) {
            ${dark}
        }

        @media (prefers-color-scheme: dark) {
            :host([data-theme=auto]) {
                ${dark}
            }
        }

        * {
            box-sizing: border-box;
        }

        section,
        dialog {
            color: var(--fg);
            background: var(--bg);
            overflow-wrap: anywhere;
        }

        section {
            border-block-start: 1px solid var(--line);
            padding: 8px 0;
        }

        :host(.floating) section {
            padding: 9px 13px;
            border: 1px solid var(--line);
            border-radius: 9px;
        }

        .row,
        .links,
        .bar,
        .tools {
            display: flex;
            align-items: center;
            gap: 5px 12px;
            flex-wrap: wrap;
        }

        .bar {
            gap: 4px;
        }

        .grow,
        .bar strong,
        .bar > .start {
            flex: 1;
            min-width: 0;
            text-align: start;
        }

        .row {
            padding: 5px 0;
        }

        .item + .item {
            border-top: 1px solid var(--line);
        }

        .tools {
            padding-top: 6px;
        }

        .lang {
            display: inline-flex;
            align-items: center;
            gap: 3px;
            flex-wrap: wrap;
            max-width: 100%;
        }

        .links {
            margin-top: 3px;
            gap: 3px 16px;
        }

        a,
        button,
        select {
            font: inherit;
            cursor: pointer;
            color: var(--link);
            max-width: 100%;
            text-decoration: none;
        }

        button {
            border: none;
            background: none;
            padding: 4px 0;
        }

        a:hover,
        button:hover {
            text-decoration: underline;
        }

        button:disabled {
            opacity: .45;
            cursor: default;
        }

        .icon {
            display: inline-grid;
            place-items: center;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            color: var(--muted);
            padding: 0;
        }

        .icon:hover,
        .icon[aria-expanded=true] {
            background: var(--soft);
            color: var(--fg);
        }

        small,
        .quiet {
            color: var(--muted);
            font-size: 13px;
            font-weight: 400;
        }

        .warn {
            color: var(--warn);
            font-size: 13px;
        }

        .menu,
        aside {
            padding: 9px 12px;
            background: var(--soft);
            border-radius: 6px;
            margin: 6px 0;
        }

        .menu {
            display: flex;
            gap: 3px 17px;
            flex-wrap: wrap;
            align-items: center;
        }

        article {
            white-space: pre-wrap;
            line-height: 1.7;
            max-height: 12em;
            overflow: auto;
        }

        dialog {
            padding: 18px;
            border: 1px solid var(--line);
            border-radius: 12px;
            width: min(430px, 94vw);
            max-height: 85vh;
        }

        dialog::backdrop {
            background: #0005;
        }

        dialog label.row {
            justify-content: space-between;
        }

        select {
            padding: 6px;
            border: 1px solid var(--line);
            background: var(--bg);
            color: var(--fg);
            border-radius: 5px;
        }

        summary {
            cursor: pointer;
            padding: 9px 0;
            color: var(--link);
        }

        details {
            border-top: 1px solid var(--line);
            margin-top: 8px;
        }

        input {
            accent-color: var(--link);
            vertical-align: middle;
        }

        .primary {
            color: var(--bg);
            background: var(--fg);
            border-radius: 6px;
            padding: 6px 14px;
        }

        [hidden] {
            display: none !important;
        }

        :lang(zh) {
            font-family:
                "PingFang SC",
                "Microsoft YaHei",
                sans-serif;
        }

        :lang(zh-Hant) {
            font-family:
                "PingFang TC",
                "Microsoft JhengHei",
                sans-serif;
        }

        :lang(ja) {
            font-family:
                "Yu Gothic",
                "Hiragino Sans",
                sans-serif;
        }

        @media (pointer: coarse) {
            .icon {
                width: 38px;
                height: 38px;
            }

            .links a,
            button {
                padding-block: 8px;
            }
        }
    `);

    host.dataset.theme = opt.theme;

    // ============================================================
    // 17. SVG icons
    // ============================================================

    const icons = {
        more: 'M4 12h.1M12 12h.1M20 12h.1',

        refresh: 'M20 10a8 8 0 1 0-1 7M20 4v6h-6',

        copy: 'M9 9h11v12H9zM15 6V3H4v12h2',

        settings: 'M3 6h7m4 0h7M3 12h2m4 0h12M3 18h11m4 0h3M10 4h4v4h-4zM5 10h4v4H5zM14 16h4v4h-4z',

        cancel: 'M6 6l12 12M18 6L6 18',

        preview: 'M3 12Q12 -1 21 12Q12 25 3 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0'
    };

    function icon(p, k, f) {
        const b = btn(p, k, f);

        b.className = 'icon';
        b.title = t(k);
        b.setAttribute('aria-label', t(k));

        b.innerHTML = `
            <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="${k === 'more' ? 4 : 1.8}"
            >
                <path d="${icons[k]}"/>
            </svg>
        `;

        return b;
    }

    // ============================================================
    // 18. Main panel
    // ============================================================

    const panel = el(root, 'section');

    const row = p => el(p, 'div', '', 'row');

    const bar = el(panel, 'div', '', 'bar');
    const menu = el(panel, 'div', '', 'menu');
    const body = el(panel, 'div');
    const note = el(panel, 'div');

    const settings = el(root, 'dialog');

    settings.setAttribute(
        'aria-label',
        t('settings')
    );

    settings.onclose = () => {
        host.dataset.theme = opt.theme;
        schedule();
    };

    note.setAttribute('role', 'status');

    const results = new Map();
    const chosen = new Set();

    const detail = opt.mode === 'detail';

    let busy = false;
    let started = false;
    let selecting = false;
    let showErrors = false;
    let expanded = true;
    let timer;
    let notice;
    let more;
    let preview;
    let sortLength = opt.order === 'length';
    let hovering;

    // ============================================================
    // 19. Notifications and automatic collapse
    // ============================================================

    function message(s) {
        note.textContent = s;

        clearTimeout(notice);

        notice = setTimeout(
            () => note.textContent = '',
            3200
        );
    }

    function fold(show) {
        expanded = show;
        render();
    }

    function schedule() {
        clearTimeout(timer);

        // Only detailed mode collapses automatically.
        if (
            detail &&
            expanded &&
            started &&
            !busy &&
            !settings.open &&
            !host.matches(':hover') &&
            !root.activeElement &&
            !chosen.size
        ) {
            timer = setTimeout(
                () => fold(false),
                20000
            );
        }
    }

    function hidePreview() {
        clearTimeout(hovering);

        if (preview) {
            preview.hidden = true;
        }
    }

    host.onmouseenter = host.onfocusin =
        () => clearTimeout(timer);

    host.onmouseleave = () => {
        clearTimeout(hovering);

        if (
            !preview?.contains(root.activeElement) &&
            preview?.dataset.auto === 'true'
        ) {
            hidePreview();
        }

        schedule();
    };

    host.onfocusout = () =>
        setTimeout(schedule, 0);

    // ============================================================
    // 20. More menu and keyboard interactions
    // ============================================================

    function openMenu(show) {
        menu.hidden = !show;

        more?.setAttribute(
            'aria-expanded',
            String(show)
        );

        hidePreview();
    }

    // Close menus when clicking outside the panel.
    document.addEventListener('pointerdown', e => {
        if (!e.composedPath().includes(host)) {
            openMenu(false);
            hidePreview();
        }
    });

    // Escape closes menus, previews and selection mode.
    root.addEventListener('keydown', e => {
        if (e.key !== 'Escape' || settings.open) {
            return;
        }

        if (!menu.hidden) {
            openMenu(false);
            more.focus();

        } else if (preview && !preview.hidden) {
            hidePreview();

        } else if (selecting) {
            selecting = false;
            chosen.clear();
            render();
        }
    });

    // ============================================================
    // 21. Settings dialog
    // ============================================================

    function preferences() {
        openMenu(false);
        configure(opt);
        settings.showModal();
    }

    function configure(o) {
        settings.replaceChildren();

        const draft = {
            ...o,
            list: [...o.list]
        };

        const off = new Set(o.off);

        host.dataset.theme = draft.theme;

        const heading = row(settings);

        el(
            heading,
            'strong',
            t('settings'),
            'grow'
        );

        icon(
            heading,
            'cancel',
            () => settings.close()
        );

        // Dropdown helper.
        function select(k, options, parent = settings) {
            const l = el(
                parent,
                'label',
                t(k),
                'row'
            );

            const s = el(l, 'select');

            for (
                const [value, name] of Object.entries(options)
            ) {
                s.add(new Option(name, value));
            }

            s.value = draft[k];

            s.onchange = () => {
                draft[k] = s.value;

                // Live theme preview.
                if (k === 'theme') {
                    host.dataset.theme = s.value;
                }
            };

            return s;
        }

        // --------------------------------------------------------
        // General settings
        // --------------------------------------------------------

        // Interface language.
        select('ui', {
            site: 'Last.fm',
            browser: t('browser'),
            ...names,
            'zh-Hant': '繁體中文'
        });

        // Language name display format.
        const sample = ui === 'ja' ? 'en' : 'ja';

        const style = select(
            'style',
            [0, 1, 2, 3].map(i =>
                label(sample, i)
            )
        );

        // Theme.
        select('theme', {
            auto: t('auto'),
            light: t('light'),
            dark: t('dark')
        });

        // Compact and detailed layouts.
        select('mode', {
            compact: t('compact'),
            detail: t('detail')
        });

        // --------------------------------------------------------
        // Advanced settings
        // --------------------------------------------------------

        const advanced = el(
            settings,
            'details'
        );

        el(
            advanced,
            'summary',
            t('advanced')
        );

        // Language sorting.
        const order = select(
            'order',
            {
                browser: t('browser'),
                custom: t('custom'),
                length: t('length'),
                default: 'EN → ZH → JA'
            },
            advanced
        );

        // Additional options.
        for (
            const [k, name] of [
                ['sizes', 'length'],
                ['source', 'include'],
                ['hover', 'preview']
            ]
        ) {
            box(
                row(advanced),
                k === 'hover'
                    ? hoverText[ui] || hoverText.en
                    : t(name),
                draft[k],
                v => draft[k] = v
            );
        }

        // Language selection.
        const languages = el(
            advanced,
            'details'
        );

        const summary = el(
            languages,
            'summary'
        );

        const rows = el(
            languages,
            'div'
        );

        // Clear cache without removing user preferences.
        const clear = btn(
            row(advanced),
            'clear',
            () => {
                for (const k of GM_listValues()) {
                    if (/^wiki(19|20):/.test(k)) {
                        GM_deleteValue(k);
                    }
                }

                clear.textContent = t('done');
                clear.disabled = true;
            }
        );

        clear.disabled = busy;

        // --------------------------------------------------------
        // Settings actions
        // --------------------------------------------------------

        const actions = row(settings);

        btn(
            actions,
            'reset',
            () => configure(defaults)
        );

        el(actions, 'span', '', 'grow');

        btn(
            actions,
            'cancel',
            () => settings.close()
        );

        const saveBtn = btn(
            actions,
            'save',
            () => {
                set('prefs20', {
                    ...draft,
                    off: [...off]
                });

                location.reload();
            }
        );

        saveBtn.className = 'primary';

        // Update selected language count.
        function counts() {
            summary.textContent =
                t('targets') +
                ' · ' +
                num(all.length - off.size) +
                '/' +
                num(all.length);

            saveBtn.disabled =
                off.size === all.length;
        }

        // Render language selection and custom priority.
        function draw() {
            counts();

            rows.replaceChildren();

            languages.open =
                draft.order === 'custom';

            for (
                const [i, c] of draft.list.entries()
            ) {
                const r = row(rows);

                box(
                    r,
                    label(c, draft.style),
                    !off.has(c),
                    yes => {
                        if (yes) {
                            off.delete(c);
                        } else {
                            off.add(c);
                        }

                        counts();
                    }
                );

                // Show sorting controls only in custom mode.
                if (draft.order !== 'custom') {
                    continue;
                }

                el(
                    r,
                    'span',
                    c.toUpperCase(),
                    'grow'
                );

                for (const delta of [-1, 1]) {
                    const j = i + delta;

                    const move = btn(
                        r,
                        delta < 0 ? '↑' : '↓',
                        () => {
                            [
                                draft.list[i],
                                draft.list[j]
                            ] = [
                                draft.list[j],
                                draft.list[i]
                            ];

                            draw();
                        }
                    );

                    move.disabled = !draft.list[j];

                    move.setAttribute(
                        'aria-label',
                        names[c] + ' ' + move.textContent
                    );
                }
            }
        }

        order.addEventListener('change', draw);
        style.addEventListener('change', draw);

        draw();
    }

    // ============================================================
    // 22. Localized clipboard export
    // ============================================================

    function decode(s) {
        try {
            return decodeURIComponent(
                s.replace(/\+/g, ' ')
            );
        } catch {
            return s;
        }
    }

    function copy(items) {

        // Plain text for a single wiki without source.
        if (!opt.source && items.length === 1) {
            try {
                GM_setClipboard(
                    results.get(items[0]).text,
                    'text'
                );

                message(t('ok') + ' ✓');

            } catch {
                message(t('failed'));
            }

            return;
        }

        const parts = [
            t('artist') + sep + decode(artist)
        ];

        if (album) {
            parts.push(
                t('album') + sep + decode(album)
            );
        }

        for (const c of items) {
            parts.push(
                '',
                '— ' + label(c) + ' —'
            );

            if (opt.source) {
                parts.push(
                    t('source') + sep + url(c)
                );
            }

            parts.push(
                '',
                results.get(c).text
            );
        }

        try {
            GM_setClipboard(
                parts.join('\n'),
                'text'
            );

            message(t('ok') + ' ✓');

        } catch {
            message(
                t('copy') + ' · ' + t('failed')
            );
        }
    }

    const time = () =>
        new Date(until()).toLocaleTimeString(ui);

    // ============================================================
    // 23. Wiki links
    // ============================================================

    function link(p, c, name = label(c)) {
        const a = el(p, 'a', name);

        a.href = url(c);
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        return a;
    }

    // ============================================================
    // 24. Wiki preview
    // ============================================================

    function showPreview(c, auto = false) {
        clearTimeout(hovering);

        // Toggle manually opened preview.
        if (
            !auto &&
            !preview.hidden &&
            preview.dataset.auto === 'false' &&
            preview.dataset.code === c
        ) {
            hidePreview();
            return;
        }

        const v = results.get(c);

        preview.replaceChildren();

        preview.hidden = false;
        preview.dataset.code = c;
        preview.dataset.auto = String(auto);

        const r = row(preview);

        el(r, 'b', label(c));

        el(
            r,
            'small',
            t('chars', v.size),
            'grow'
        );

        icon(
            r,
            'cancel',
            hidePreview
        );

        // Set the target language for appropriate typography.
        const text = el(
            preview,
            'article',
            v.sample
        );

        text.lang = c;
        text.dir = 'auto';

        const tools = row(preview);

        link(
            tools,
            c,
            t('read') + ' ↗'
        );

        btn(
            tools,
            'copy',
            () => copy([c])
        );
    }

    // ============================================================
    // 25. Render compact and detailed layouts
    // ============================================================

    function render() {
        const menuOpen =
            !!more && !menu.hidden;

        const oldPreview =
            preview && !preview.hidden
                ? preview.dataset.code
                : null;

        const auto =
            preview?.dataset.auto === 'true';

        clearTimeout(hovering);

        for (const e of [bar, menu, body]) {
            e.replaceChildren();
        }

        menu.hidden = true;
        body.hidden = !started || !expanded;

        host.dataset.state = busy
            ? 'busy'
            : started
                ? 'done'
                : 'idle';

        // Categorize detection results.
        const filter = k =>
            targets.filter(c =>
                results.get(c)?.[k]
            );

        const found = filter('text');
        const errors = filter('err');
        const missing = filter('missing');

        // Optional content-length sorting.
        if (sortLength) {
            found.sort(
                (a, b) =>
                    results.get(b).size -
                    results.get(a).size
            );
        }

        const editing = detail || selecting;

        // --------------------------------------------------------
        // Header
        // --------------------------------------------------------

        if (!started) {

            // Existing wiki: manual detection only.
            const start = btn(
                bar,
                'check',
                () => run('normal')
            );

            start.className = 'start';
            start.disabled = !targets.length;

        } else {

            const caption = busy
                ? t('search') +
                    ' ' +
                    num(results.size) +
                    '/' +
                    num(targets.length)

                : selecting
                    ? t('choose')

                    : detail
                        ? t('found', found.length)

                        : found.length
                            ? t('other') +
                                ' · ' +
                                num(found.length)

                            : errors.length
                                ? t('other')
                                : t('none');

            const title = el(
                bar,
                'strong',
                caption,
                'grow'
            );

            // Quiet appearance when no wiki is available.
            if (
                !found.length &&
                !busy &&
                !errors.length
            ) {
                title.classList.add('quiet');
            }

            // Cancel multiple selection.
            if (selecting) {
                btn(
                    bar,
                    'cancel',
                    () => {
                        chosen.clear();
                        selecting = false;
                        render();
                    }
                );

            } else if (detail) {
                btn(
                    bar,
                    expanded ? 'hide' : 'show',
                    () => fold(!expanded)
                );
            }

            // Refresh icon.
            if (!busy && !selecting) {
                icon(
                    bar,
                    'refresh',
                    () => run('refresh')
                );
            }
        }

        // --------------------------------------------------------
        // Settings and additional actions
        // --------------------------------------------------------

        if (detail) {
            icon(
                bar,
                'settings',
                preferences
            );

        } else if (!selecting) {

            // Compact mode: additional actions in More menu.
            more = icon(
                bar,
                'more',
                () => openMenu(menu.hidden)
            );

            more.setAttribute(
                'aria-expanded',
                String(!!menuOpen)
            );

            if (found.length && !busy) {

                // Copy all wikis.
                btn(
                    menu,
                    'everything',
                    () => {
                        openMenu(false);
                        copy(found);
                    }
                );

                // Enter selection mode.
                btn(
                    menu,
                    'choose',
                    () => {
                        openMenu(false);
                        selecting = true;
                        render();
                    }
                );

                // Sort by content length.
                if (found.length > 1) {
                    box(
                        menu,
                        t('length') + ' ↓',
                        sortLength,
                        v => {
                            sortLength = v;
                            openMenu(false);
                            render();
                        }
                    );
                }
            }

            // Force refresh.
            if (started && !busy) {
                btn(
                    menu,
                    'refresh',
                    () => {
                        openMenu(false);
                        run('refresh');
                    }
                );
            }

            // Open settings.
            btn(
                menu,
                'settings',
                preferences
            );

            menu.hidden = !menuOpen;
        }

        if (!started || !expanded) return;

        // --------------------------------------------------------
        // Detailed mode statistics
        // --------------------------------------------------------

        if (detail) {
            el(
                body,
                'small',
                t('missing') +
                sep +
                num(missing.length) +
                ' · ' +
                t('cache') +
                sep +
                num(filter('cache').length)
            ).title = missing
                .map(c => label(c))
                .join(', ');
        }

        // --------------------------------------------------------
        // Available languages
        // --------------------------------------------------------

        const list = el(
            body,
            'div',
            '',
            editing ? 'list' : 'links'
        );

        preview = el(body, 'aside');
        preview.hidden = true;

        let selected;

        // Update selected language count.
        function count() {
            selected.disabled = !chosen.size;

            selected.textContent =
                t('some') +
                (
                    chosen.size
                        ? ' (' + num(chosen.size) + ')'
                        : ''
                );
        }

        for (const c of found) {
            const r = el(
                list,
                'div',
                '',
                editing ? 'row item' : 'lang'
            );

            const v = results.get(c);

            // Checkboxes only appear in detailed or selection mode.
            if (editing) {
                box(
                    r,
                    '',
                    chosen.has(c),
                    yes => {
                        if (yes) {
                            chosen.add(c);
                        } else {
                            chosen.delete(c);
                        }

                        count();
                    }
                ).setAttribute(
                    'aria-label',
                    label(c)
                );
            }

            const a = link(r, c);

            // Hover preview with a short delay.
            if (opt.hover && !selecting) {
                a.onpointerenter = e => {
                    if (e.pointerType === 'mouse') {
                        clearTimeout(hovering);

                        hovering = setTimeout(
                            () => showPreview(c, true),
                            210
                        );
                    }
                };

                a.onpointerleave =
                    () => clearTimeout(hovering);

                a.onfocus = () => {
                    if (a.matches(':focus-visible')) {
                        showPreview(c, true);
                    }
                };
            }

            // Character count.
            if (editing || opt.sizes) {
                el(
                    r,
                    'small',
                    ' ' +
                    t('chars', v.size) +
                    (
                        detail && v.cache
                            ? ' · ' + t('cache')
                            : ''
                    ),
                    'grow'
                );
            }

            // Dedicated preview control for touch devices,
            // detailed mode and users who disable hover preview.
            if (
                !selecting &&
                (
                    detail ||
                    !opt.hover ||
                    matchMedia(
                        '(any-pointer: coarse), (hover: none)'
                    ).matches
                )
            ) {
                icon(
                    r,
                    'preview',
                    () => showPreview(c)
                );
            }

            // Direct copy button in detailed mode.
            if (detail) {
                icon(
                    r,
                    'copy',
                    () => copy([c])
                );
            }
        }

        // Preserve an existing preview during detection updates.
        if (
            oldPreview &&
            found.includes(oldPreview) &&
            !selecting
        ) {
            showPreview(oldPreview, auto);
        }

        // --------------------------------------------------------
        // Failed requests
        // --------------------------------------------------------

        if (errors.length) {
            const warning = row(body);

            const warningButton = btn(
                warning,
                'failed',
                () => {
                    showErrors = !showErrors;
                    render();
                }
            );

            warningButton.textContent =
                t('failed') +
                sep +
                num(errors.length) +
                (showErrors ? ' ▴' : ' ▾');

            warningButton.className = 'warn';

            if (detail) {
                warningButton.hidden = true;
            }

            // Retry failed languages only.
            if (!busy) {
                btn(
                    warning,
                    'retry',
                    () => run('retry')
                );
            }

            // Rate limit cooldown time.
            if (until() > Date.now()) {
                el(
                    warning,
                    'small',
                    t('limited') + ' · ' + time()
                );
            }

            // Detailed error information.
            if (showErrors || detail) {
                for (
                    const reason of new Set(
                        errors.map(
                            c => results.get(c).err
                        )
                    )
                ) {
                    const r = row(body);

                    el(
                        r,
                        'small',
                        t(reason),
                        'warn'
                    );

                    errors
                        .filter(
                            c => results.get(c).err === reason
                        )
                        .forEach(
                            c => link(r, c)
                        );
                }
            }
        }

        // --------------------------------------------------------
        // Batch copy controls
        // --------------------------------------------------------

        if (editing && found.length) {
            const actions = el(
                body,
                'div',
                '',
                'tools'
            );

            // Content-length sorting in detailed mode.
            if (detail && found.length > 1) {
                box(
                    actions,
                    t('length') + ' ↓',
                    sortLength,
                    v => {
                        sortLength = v;
                        render();
                    }
                );
            }

            // Include source URLs.
            box(
                actions,
                t('include'),
                opt.source,
                yes => {
                    opt.source = yes;

                    set('prefs20', {
                        ...get('prefs20'),
                        source: yes
                    });
                }
            );

            // Copy all.
            if (detail) {
                btn(
                    actions,
                    'everything',
                    () => copy(found)
                ).disabled = busy;
            }

            // Copy selected languages.
            selected = btn(
                actions,
                'some',
                () => copy(
                    found.filter(
                        c => chosen.has(c)
                    )
                )
            );

            count();
        }
    }

    // ============================================================
    // 26. Concurrent detection queue
    // ============================================================

    async function run(mode) {
        if (busy || !targets.length) return;

        // Preserve current results during rate limiting.
        if (started && until() > Date.now()) {
            return message(
                t('limited') + ' · ' + time()
            );
        }

        started = true;
        busy = true;
        expanded = true;
        selecting = false;

        openMenu(false);

        // normal: use valid cache when available.
        // refresh: ignore existing cache.
        // retry: only retry failed languages.
        const queue = targets.filter(
            c =>
                mode !== 'retry' ||
                results.get(c)?.err
        );

        for (const c of queue) {
            results.delete(c);
            chosen.delete(c);
        }

        render();

        async function worker() {
            while (
                queue.length &&
                host.isConnected
            ) {
                const c = queue.shift();

                try {
                    const v = await detect(c, mode);

                    // Extract character count and preview.
                    if (v.text) {
                        const points = Array.from(v.text);

                        v.size = points.length;

                        v.sample =
                            points.slice(0, 260).join('') +
                            (v.size > 260 ? '…' : '');
                    }

                    results.set(c, v);

                } catch {
                    results.set(c, {
                        err: 'unknown'
                    });
                }

                // Update progress in real time.
                render();
            }
        }

        // Maximum concurrency: 3.
        try {
            await Promise.all([
                worker(),
                worker(),
                worker()
            ]);

        } finally {
            busy = false;

            render();
            schedule();

            // Keep the most recent cache entries.
            const keys = GM_listValues()
                .filter(
                    k => k.startsWith('wiki20:')
                );

            if (keys.length >= 450) {
                keys
                    .map(
                        k => [k, get(k)?.time || 0]
                    )
                    .sort(
                        (a, b) => b[1] - a[1]
                    )
                    .slice(350)
                    .forEach(
                        ([k]) => GM_deleteValue(k)
                    );
            }
        }
    }

    // ============================================================
    // 27. Initialization
    // ============================================================

    render();

    // Automatically check other languages when
    // the current language has no wiki.
    if (local.missing) {
        run('normal');
    }

})();
