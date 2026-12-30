(function() {
    'use strict';

    /* =========================================================================
       1. GLOBAL MULTI-LANGUAGE I18N (EN, ES, FR, HI, JA, DE)
       ========================================================================= */
    const I18N = {
      en: {
        nav_play: 'Quick match', nav_features: 'Why ChessDesk', nav_research: 'How it’s built',
        cta_play_now: 'Play now',
        hero_badge: 'Instant browser 3D chess — no sign-up, no downloads',
        hero_title: 'Real 3D chess that opens in one click on any browser.',
        hero_subtitle: 'Play full-rules chess against an opening-book AI, challenge a friend on the same desk, or solve tactical mates. Built with sculpted Staunton pieces, seated OTB perspective, and one-tap camera lock.',
        btn_play_ai: 'Play vs AI', btn_play_2p: 'Pass & Play', btn_puzzles: 'Tactical puzzles',
        trust_browsers: 'Chrome, Firefox & Safari',
        trust_school: 'Runs locally — school PC & Chromebook friendly',
        trust_langs: '6 languages built in',
        hero_drag_hint: 'Drag the board to orbit',
        cfg_title: 'Set up a match in seconds',
        cfg_desc: 'Pick your opponent, clock, side, and 3D board finish, then jump straight into play.',
        lbl_mode: 'Game mode', lbl_difficulty: 'AI strength', lbl_side: 'Play as', lbl_time: 'Time control', lbl_theme: 'Board finish',
        mode_ai: 'Play vs AI', mode_pvp: 'Pass & Play', mode_puzzle: 'Tactical puzzles',
        btn_launch_match: 'Start match',
        feat_title: 'Designed around how people actually play 3D chess.',
        res_desc: 'Most browser 3D boards suffer from flat orthographic angles, accidental camera swiveling on touchpads, repetitive bots, and unreadable novelty pieces. ChessDesk fixes each of those directly in the board controls.',
        btn_enter_arena: 'Open the 3D board',
        f1_title: 'Seated OTB angle & Camera Lock', f1_desc: 'Switch with keys 1–3 between seated over-the-board perspective, low cinematic view, and top-down tactical view. Lock the camera so taps never accidentally spin the board.',
        f2_title: '3D capture shards & Fast Blitz toggle', f2_desc: 'Captured pieces shatter into 3D shards with synthesized Web Audio impact. Playing 1+0 bullet? Flip Fast mode on for instant, zero-delay moves.',
        f3_title: 'Opening-book AI & live eval bar', f3_desc: 'The client-side alpha-beta engine mixes classic openings so games stay fresh, tracks live advantage, and highlights 3D hints whenever you ask.',
        f4_title: 'Readable sculpted Staunton pieces', f4_desc: 'Classic tournament silhouettes built with 3D lathe geometry keep Knights, Bishops, and Queens unmistakable from every angle.',
        f6_title: 'Lightweight single-context WebGL', f6_desc: 'Zero external textures or audio files, capped pixel ratio for Safari memory safety, and automatic WebGL context recovery across Chrome, Firefox, and Safari.',
        hud_home: 'Home', hud_lock: 'Lock cam', hud_new: 'New', hud_ai_thinking: 'AI thinking…',
        lbl_eval: 'Position eval', lbl_moves: 'Move history', moves_empty: 'Tap any piece on the board to make your opening move.',
        act_undo: 'Undo', act_hint: 'Hint', act_resign: 'Resign', promo_title: 'Promote pawn', modal_new_title: 'Start new match',
        white_turn: 'White to move', black_turn: 'Black to move', check_msg: 'Check!',
        checkmate_w: 'Checkmate — White wins', checkmate_b: 'Checkmate — Black wins', stalemate: 'Draw by stalemate', draw: 'Game drawn'
      },
      es: {
        nav_play: 'Partida rápida', nav_features: 'Por qué ChessDesk', nav_research: 'Tecnología',
        cta_play_now: 'Jugar ahora',
        hero_badge: 'Ajedrez 3D instantáneo — sin registro ni descargas',
        hero_title: 'Ajedrez 3D real en un clic desde cualquier navegador.',
        hero_subtitle: 'Juega contra una IA con libro de aperturas, reta a un amigo en el mismo equipo o resuelve mates tácticos con piezas Staunton y bloqueo de cámara.',
        btn_play_ai: 'Jugar vs IA', btn_play_2p: '2 jugadores', btn_puzzles: 'Puzzles tácticos',
        trust_browsers: 'Chrome, Firefox y Safari',
        trust_school: 'Funciona en local — ideal para PC escolar',
        trust_langs: '6 idiomas incluidos',
        hero_drag_hint: 'Arrastra el tablero para girar',
        cfg_title: 'Configura tu partida en segundos',
        cfg_desc: 'Elige rival, reloj, bando y material del tablero 3D para empezar al instante.',
        lbl_mode: 'Modo de juego', lbl_difficulty: 'Nivel de IA', lbl_side: 'Jugar como', lbl_time: 'Reloj', lbl_theme: 'Acabado 3D',
        mode_ai: 'Jugar vs IA', mode_pvp: '2 jugadores', mode_puzzle: 'Puzzles tácticos',
        btn_launch_match: 'Iniciar partida',
        feat_title: 'Diseñado para cómo se juega de verdad al ajedrez 3D.',
        res_desc: 'Corregimos los fallos clásicos de los tableros 3D: ángulos planos, giros accidentales de cámara, bots repetitivos y piezas difíciles de leer.',
        btn_enter_arena: 'Abrir tablero 3D',
        f1_title: 'Perspectiva real y bloqueo de cámara', f1_desc: 'Alterna entre vista real, cinematográfica o cenital y bloquea la cámara con un toque.',
        f2_title: 'Capturas en fragmentos 3D y modo rápido', f2_desc: 'Cada captura estalla en fragmentos 3D con audio sintetizado. Activa el modo rápido para blitz.',
        f3_title: 'IA con aperturas y barra de evaluación', f3_desc: 'Variedad real de aperturas, evaluación en vivo y pistas 3D cuando quieras.',
        f4_title: 'Piezas Staunton legibles', f4_desc: 'Siluetas clásicas de torneo en 3D claras desde cualquier ángulo.',
        f6_title: 'WebGL ligero de contexto único', f6_desc: 'Sin descargas externas y con recuperación automática en Chrome, Firefox y Safari.',
        hud_home: 'Inicio', hud_lock: 'Bloquear', hud_new: 'Nueva', hud_ai_thinking: 'IA pensando…',
        lbl_eval: 'Evaluación', lbl_moves: 'Historial', moves_empty: 'Toca una pieza para hacer tu primera jugada.',
        act_undo: 'Deshacer', act_hint: 'Pista', act_resign: 'Rendirse', promo_title: 'Promocionar peón', modal_new_title: 'Nueva partida',
        white_turn: 'Turno blancas', black_turn: 'Turno negras', check_msg: '¡Jaque!',
        checkmate_w: 'Jaque mate — Ganan blancas', checkmate_b: 'Jaque mate — Ganan negras', stalemate: 'Tablas por ahogado', draw: 'Empate'
      },
      fr: {
        nav_play: 'Partie rapide', nav_features: 'Pourquoi ChessDesk', nav_research: 'Conception',
        cta_play_now: 'Jouer',
        hero_badge: 'Échecs 3D instantanés — sans compte ni téléchargement',
        hero_title: 'De vrais échecs 3D en un clic dans votre navigateur.',
        hero_subtitle: 'Affrontez une IA à ouvertures variées, jouez à deux sur le même écran ou résolvez des mats tactiques avec verrouillage caméra.',
        btn_play_ai: 'Jouer vs IA', btn_play_2p: '2 joueurs', btn_puzzles: 'Puzzles tactiques',
        trust_browsers: 'Chrome, Firefox et Safari',
        trust_school: 'Fonctionne en local — idéal sur PC d’école',
        trust_langs: '6 langues intégrées',
        hero_drag_hint: 'Glisser pour faire pivoter',
        cfg_title: 'Préparez une partie en quelques secondes',
        cfg_desc: 'Choisissez adversaire, cadence, camp et finition 3D puis lancez la partie.',
        lbl_mode: 'Mode', lbl_difficulty: 'Niveau IA', lbl_side: 'Camp', lbl_time: 'Cadence', lbl_theme: 'Finition 3D',
        mode_ai: 'Jouer vs IA', mode_pvp: '2 joueurs', mode_puzzle: 'Puzzles tactiques',
        btn_launch_match: 'Lancer la partie',
        feat_title: 'Pensé pour la vraie pratique des échecs 3D.',
        res_desc: 'Fini les angles plats, la caméra qui glisse par erreur, les bots répétitifs et les pièces illisibles.',
        btn_enter_arena: 'Ouvrir le plateau 3D',
        f1_title: 'Vue assise OTB et verrou caméra', f1_desc: 'Basculez entre vue assise, angle bas ou vue du dessus et verrouillez la caméra en un clic.',
        f2_title: 'Éclats 3D et mode Blitz rapide', f2_desc: 'Les pièces capturées éclatent en 3D avec son synthétisé. Activez le mode rapide pour le blitz.',
        f3_title: 'IA à ouvertures et barre d’évaluation', f3_desc: 'Ouvertures variées, évaluation en direct et indices 3D à la demande.',
        f4_title: 'Pièces Staunton lisibles', f4_desc: 'Silhouettes classiques de tournoi nettes sous tous les angles.',
        f6_title: 'WebGL léger à contexte unique', f6_desc: 'Sans fichiers externes, fluide sur Chrome, Firefox et Safari.',
        hud_home: 'Accueil', hud_lock: 'Verrou', hud_new: 'Nouveau', hud_ai_thinking: 'IA réfléchit…',
        lbl_eval: 'Évaluation', lbl_moves: 'Coups', moves_empty: 'Cliquez sur une pièce pour jouer votre premier coup.',
        act_undo: 'Annuler', act_hint: 'Indice', act_resign: 'Abandon', promo_title: 'Promotion', modal_new_title: 'Nouvelle partie',
        white_turn: 'Trait aux Blancs', black_turn: 'Trait aux Noirs', check_msg: 'Échec !',
        checkmate_w: 'Échec et mat — Blancs gagnent', checkmate_b: 'Échec et mat — Noirs gagnent', stalemate: 'Pat (nulle)', draw: 'Partie nulle'
      },
      hi: {
        nav_play: 'क्विक मैच', nav_features: 'क्यों ChessDesk', nav_research: 'तकनीक',
        cta_play_now: 'अभी खेलें',
        hero_badge: 'तुरंत ब्राउज़र 3D शतरंज — बिना लॉगिन, बिना डाउनलोड',
        hero_title: 'एक क्लिक में किसी भी ब्राउज़र पर असली 3D शतरंज।',
        hero_subtitle: 'स्मार्ट ओपनिंग-बुक AI के खिलाफ खेलें, दोस्त के साथ एक ही स्क्रीन पर मुकाबला करें, या टैक्टिकल पज़ल हल करें — कैमरा लॉक के साथ।',
        btn_play_ai: 'AI के साथ खेलें', btn_play_2p: '2 खिलाड़ी', btn_puzzles: 'टैक्टिकल पज़ल',
        trust_browsers: 'Chrome, Firefox और Safari',
        trust_school: 'स्कूल PC और Chromebook पर स्मूथ',
        trust_langs: '6 भाषाएं उपलब्ध',
        hero_drag_hint: 'बोर्ड घुमाने के लिए ड्रैग करें',
        cfg_title: 'सेकंडों में मैच सेट करें',
        cfg_desc: 'मोड, समय, रंग और 3D बोर्ड थीम चुनें और तुरंत खेलना शुरू करें।',
        lbl_mode: 'गेम मोड', lbl_difficulty: 'AI स्तर', lbl_side: 'आपका रंग', lbl_time: 'समय', lbl_theme: 'बोर्ड थीम',
        mode_ai: 'AI के साथ खेलें', mode_pvp: '2 खिलाड़ी', mode_puzzle: 'टैक्टिकल पज़ल',
        btn_launch_match: 'मैच शुरू करें',
        feat_title: 'असली शतरंज खिलाड़ियों के अनुभव के लिए बनाया गया।',
        res_desc: 'गलत कैमरा एंगल, टचपैड पर अचानक घूमना और बार-बार एक ही चाल चलने वाले बॉट्स जैसी समस्याएं यहाँ पूरी तरह हल हैं।',
        btn_enter_arena: '3D बोर्ड खोलें',
        f1_title: 'असली OTB व्यू और कैमरा लॉक', f1_desc: '1–3 बटन से OTB, लो या टॉप व्यू बदलें और एक क्लिक में कैमरा लॉक करें।',
        f2_title: '3D कैप्चर शार्ड्स और फास्ट मोड', f2_desc: 'हर कैप्चर पर शानदार 3D इफेक्ट और साउंड। ब्लिट्ज़ के लिए फास्ट मोड उपलब्ध।',
        f3_title: 'ओपनिंग-बुक AI और इवैल बार', f3_desc: 'हर बार नई ओपनिंग, लाइव एडवांटेज बार और 3D हिंट सिस्टम।',
        f4_title: 'स्पष्ट Staunton 3D मोहरे', f4_desc: 'हर एंगल से साफ दिखने वाले क्लासिक टूर्नामेंट स्टाइल मोहरे।',
        f6_title: 'हल्का और तेज़ WebGL इंजन', f6_desc: 'बिना किसी एक्सटर्नल फाइल के Chrome, Firefox और Safari में स्मूथ चलता है।',
        hud_home: 'होम', hud_lock: 'लॉक कैमरा', hud_new: 'नया', hud_ai_thinking: 'AI सोच रहा है…',
        lbl_eval: 'पोजीशन इवैल', lbl_moves: 'चालों का इतिहास', moves_empty: 'पहली चाल चलने के लिए किसी मोहरे पर क्लिक करें।',
        act_undo: 'वापस', act_hint: 'हिंट', act_resign: 'हार मानें', promo_title: 'प्यादा प्रमोट करें', modal_new_title: 'नया मैच शुरू करें',
        white_turn: 'सफेद की चाल', black_turn: 'काले की चाल', check_msg: 'शह!',
        checkmate_w: 'शह और मात — सफेद जीता', checkmate_b: 'शह और मात — काला जीता', stalemate: 'स्टेलमेट (ड्रॉ)', draw: 'मैच ड्रॉ'
      },
      ja: {
        nav_play: 'クイック対戦', nav_features: '特徴', nav_research: '設計',
        cta_play_now: '今すぐプレイ',
        hero_badge: 'ログイン不要・ダウンロード不要のブラウザ3Dチェス',
        hero_title: 'どのブラウザでもワンクリックで遊べる本格3Dチェス。',
        hero_subtitle: '定跡AIとの対戦、同じPCでの2人対戦、タクティクスパズルに対応。見やすいスタントン駒とワンタップのカメラロックを搭載。',
        btn_play_ai: 'AIと対戦', btn_play_2p: '2人対戦', btn_puzzles: 'パズル',
        trust_browsers: 'Chrome・Firefox・Safari対応',
        trust_school: '学校のPCやChromebookでも軽快動作',
        trust_langs: '6言語に対応',
        hero_drag_hint: 'ドラッグして盤面を回転',
        cfg_title: '数秒で対局をスタート',
        cfg_desc: '対戦相手、持ち時間、手番、ボード素材を選んで今すぐ開始。',
        lbl_mode: 'モード', lbl_difficulty: 'AIレベル', lbl_side: '手番', lbl_time: '持ち時間', lbl_theme: 'ボード素材',
        mode_ai: 'AIと対戦', mode_pvp: '2人対戦', mode_puzzle: 'パズル',
        btn_launch_match: '対局を開始',
        feat_title: '本当に遊びやすい3Dチェスを追求しました。',
        res_desc: '見づらい視点、意図しないカメラ回転、単調なAIなど既存の3Dチェスの不満をすべて解消しています。',
        btn_enter_arena: '3D盤面を開く',
        f1_title: '着席OTB視点とカメラロック', f1_desc: '1〜3キーで視点を即切替。カメラロックで誤操作を防ぎます。',
        f2_title: '3D撃破エフェクト＆高速モード', f2_desc: '駒を取ると3D破片が飛び散る演出。早指し用の高速モードも搭載。',
        f3_title: '定跡AIとリアルタイム評価バー', f3_desc: '多彩なオープニング、形勢評価、3Dヒントで上達をサポート。',
        f4_title: '見やすいスタントン3D駒', f4_desc: 'どの角度からでも判別しやすい大会シルエット。',
        f6_title: '軽量WebGL設計', f6_desc: '外部ファイル不要でChrome・Firefox・Safariにて安定動作。',
        hud_home: 'ホーム', hud_lock: 'カメラ固定', hud_new: '新規', hud_ai_thinking: 'AI思考中…',
        lbl_eval: '形勢評価', lbl_moves: '棋譜', moves_empty: '盤面の駒をクリックして最初の一手を指してください。',
        act_undo: '待った', act_hint: 'ヒント', act_resign: '投了', promo_title: 'プロモーション', modal_new_title: '新規対局',
        white_turn: '白の手番', black_turn: '黒の手番', check_msg: 'チェック！',
        checkmate_w: 'チェックメイト — 白の勝利', checkmate_b: 'チェックメイト — 黒の勝利', stalemate: 'ステイルメイト', draw: '引き分け'
      },
      de: {
        nav_play: 'Schnellstart', nav_features: 'Warum ChessDesk', nav_research: 'Technik',
        cta_play_now: 'Jetzt spielen',
        hero_badge: 'Sofortiges 3D-Schach — ohne Login, ohne Download',
        hero_title: 'Echtes 3D-Schach mit einem Klick in jedem Browser.',
        hero_subtitle: 'Spiele gegen eine Eröffnungsbuch-KI, lokal zu zweit am selben Rechner oder löse Taktik-Puzzles — mit klaren Staunton-Figuren und Kamera-Sperre.',
        btn_play_ai: 'Gegen KI', btn_play_2p: '2 Spieler', btn_puzzles: 'Taktik-Puzzles',
        trust_browsers: 'Chrome, Firefox & Safari',
        trust_school: 'Läuft lokal — ideal für Schul-PC & Chromebook',
        trust_langs: '6 Sprachen integriert',
        hero_drag_hint: 'Brett zum Drehen ziehen',
        cfg_title: 'In Sekunden startklar',
        cfg_desc: 'Wähle Gegner, Uhr, Farbe und 3D-Brettmaterial und leg direkt los.',
        lbl_mode: 'Modus', lbl_difficulty: 'KI-Stärke', lbl_side: 'Farbe', lbl_time: 'Zeit', lbl_theme: 'Brett-Finish',
        mode_ai: 'Gegen KI', mode_pvp: '2 Spieler', mode_puzzle: 'Taktik-Puzzles',
        btn_launch_match: 'Partie starten',
        feat_title: 'Gebaut dafür, wie man wirklich 3D-Schach spielt.',
        res_desc: 'Schluss mit flachen Winkeln, versehentlichem Kameradrehen auf Trackpads, eintönigen Bots und unlesbaren Figuren.',
        btn_enter_arena: '3D-Brett öffnen',
        f1_title: 'OTB-Perspektive & Kamera-Sperre', f1_desc: 'Wechsle per 1–3 zwischen Sitz-, Kino- und Draufsicht und sperre die Kamera per Klick.',
        f2_title: '3D-Splitter & Fast-Blitz-Modus', f2_desc: 'Geschlagene Figuren zersplittern in 3D. Im Fast-Modus ohne Verzögerung blitzen.',
        f3_title: 'Eröffnungs-KI & Live-Bewertung', f3_desc: 'Abwechslungsreiche Eröffnungen, Bewertungsbalken und 3D-Zughinweise.',
        f4_title: 'Klare Staunton-3D-Figuren', f4_desc: 'Klassische Turnier-Silhouetten aus jedem Winkel sofort erkennbar.',
        f6_title: 'Schlankes WebGL', f6_desc: 'Ohne externe Texturen oder Audiodateien — flüssig in Chrome, Firefox und Safari.',
        hud_home: 'Start', hud_lock: 'Sperren', hud_new: 'Neu', hud_ai_thinking: 'KI rechnet…',
        lbl_eval: 'Bewertung', lbl_moves: 'Zugliste', moves_empty: 'Klicke eine Figur an, um deinen ersten Zug zu machen.',
        act_undo: 'Zurück', act_hint: 'Hinweis', act_resign: 'Aufgeben', promo_title: 'Bauernumwandlung', modal_new_title: 'Neue Partie',
        white_turn: 'Weiß am Zug', black_turn: 'Schwarz am Zug', check_msg: 'Schach!',
        checkmate_w: 'Schachmatt — Weiß gewinnt', checkmate_b: 'Schachmatt — Schwarz gewinnt', stalemate: 'Patt (Remis)', draw: 'Unentschieden'
      }
    };

    let currentLang = 'en';
    function t(key) {
      return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
    }
    function applyTranslations() {
      document.documentElement.lang = currentLang;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (I18N[currentLang] && I18N[currentLang][k]) {
          el.textContent = I18N[currentLang][k];
        }
      });
      updateGameHUD();
    }

    /* =========================================================================
       2. SYNTHESIZED WEB AUDIO SOUND ENGINE (Chrome / Firefox / Safari safe)
       ========================================================================= */
    const SoundFX = (() => {
      let ctx = null;
      let muted = false;

      function ensureCtx() {
        if (muted) return null;
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
        }
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        return ctx;
      }

      function playTone(freq, endFreq, duration, type, gainVal) {
        const c = ensureCtx();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
        gain.gain.setValueAtTime(gainVal || 0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + duration);
      }

      function playNoise(duration, gainVal) {
        const c = ensureCtx();
        if (!c) return;
        const bufferSize = Math.floor(c.sampleRate * duration);
        const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
        const src = c.createBufferSource();
        src.buffer = buffer;
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 900;
        const gain = c.createGain();
        gain.gain.value = gainVal || 0.22;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(c.destination);
        src.start();
      }

      return {
        isMuted: () => muted,
        toggleMute: () => { muted = !muted; return muted; },
        unlock: () => { ensureCtx(); },
        move: () => { playTone(220, 110, 0.09, 'triangle', 0.14); playTone(460, 290, 0.05, 'sine', 0.05); },
        capture: () => { playNoise(0.18, 0.25); playTone(180, 55, 0.16, 'sawtooth', 0.16); },
        castle: () => { playTone(260, 180, 0.08, 'triangle', 0.12); setTimeout(() => playTone(320, 210, 0.09, 'triangle', 0.12), 95); },
        check: () => { playTone(660, 520, 0.14, 'square', 0.1); setTimeout(() => playTone(880, 740, 0.18, 'square', 0.1), 110); },
        win: () => {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
            setTimeout(() => playTone(f, f * 1.01, 0.26, 'triangle', 0.14), idx * 95);
          });
        },
        select: () => { playTone(520, 620, 0.045, 'sine', 0.06); },
        fortressCollapse: () => {
          playNoise(0.55, 0.34);
          playTone(130, 34, 0.52, 'sawtooth', 0.22);
          setTimeout(() => { playNoise(0.32, 0.24); playTone(92, 28, 0.35, 'triangle', 0.18); }, 150);
          setTimeout(() => { playNoise(0.24, 0.16); }, 340);
        },
        heavenAscend: () => {
          [392.0, 493.88, 587.33, 739.99, 880.0, 1174.66].forEach((f, idx) => {
            setTimeout(() => playTone(f, f * 1.03, 0.65, 'sine', 0.11), idx * 140);
          });
        },
        hellfireClaim: () => {
          playNoise(0.75, 0.26);
          playTone(110, 42, 0.72, 'sawtooth', 0.20);
          setTimeout(() => playTone(155, 58, 0.65, 'sawtooth', 0.16), 190);
          setTimeout(() => { playNoise(0.45, 0.22); playTone(88, 32, 0.55, 'square', 0.14); }, 420);
        },
        brilliantMove: () => {
          [587.33, 739.99, 880.0, 1174.66].forEach((f, idx) => {
            setTimeout(() => playTone(f, f * 1.02, 0.22, 'triangle', 0.15), idx * 65);
          });
          setTimeout(() => playTone(1567.98, 1760.0, 0.28, 'sine', 0.10), 220);
        },
        interestingMove: () => {
          playTone(392.0, 440.0, 0.16, 'triangle', 0.14);
          setTimeout(() => playTone(523.25, 493.88, 0.24, 'sine', 0.13), 110);
        },
        theRook: () => {
          if (muted) return;
          try {
            if (!SoundFX._rookAudio) {
              SoundFX._rookAudio = new Audio('./public/assets/audio/the-rook.mp3');
              SoundFX._rookAudio.preload = 'auto';
            }
            SoundFX._rookAudio.currentTime = 0;
            SoundFX._rookAudio.volume = 1.0;
            const p = SoundFX._rookAudio.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (e) {}
        }
      };
    })();

    /* =========================================================================
       3. COMPLETE FIDE CHESS ENGINE + ALPHA-BETA AI + OPENING BOOK + PUZZLES
       ========================================================================= */
    const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
    const PIECE_UNICODE = {
      w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
      b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
    };

    const PST = {
      p: [
        [0,0,0,0,0,0,0,0],
        [50,50,50,50,50,50,50,50],
        [10,10,20,30,30,20,10,10],
        [5,5,10,27,27,10,5,5],
        [0,0,0,24,24,0,0,0],
        [5,-5,-10,0,0,-10,-5,5],
        [5,10,10,-22,-22,10,10,5],
        [0,0,0,0,0,0,0,0]
      ],
      n: [
        [-50,-40,-30,-30,-30,-30,-40,-50],
        [-40,-20,0,0,0,0,-20,-40],
        [-30,0,12,16,16,12,0,-30],
        [-30,6,16,22,22,16,6,-30],
        [-30,0,16,22,22,16,0,-30],
        [-30,6,12,16,16,12,6,-30],
        [-40,-20,0,6,6,0,-20,-40],
        [-50,-40,-30,-30,-30,-30,-40,-50]
      ],
      b: [
        [-20,-10,-10,-10,-10,-10,-10,-20],
        [-10,0,0,0,0,0,0,-10],
        [-10,0,8,12,12,8,0,-10],
        [-10,6,6,12,12,6,6,-10],
        [-10,0,12,12,12,12,0,-10],
        [-10,10,10,10,10,10,10,-10],
        [-10,6,0,0,0,0,6,-10],
        [-20,-10,-10,-10,-10,-10,-10,-20]
      ],
      r: [
        [0,0,0,0,0,0,0,0],
        [5,10,10,10,10,10,10,5],
        [-5,0,0,0,0,0,0,-5],
        [-5,0,0,0,0,0,0,-5],
        [-5,0,0,0,0,0,0,-5],
        [-5,0,0,0,0,0,0,-5],
        [-5,0,0,0,0,0,0,-5],
        [0,0,0,6,6,0,0,0]
      ],
      q: [
        [-20,-10,-10,-5,-5,-10,-10,-20],
        [-10,0,0,0,0,0,0,-10],
        [-10,0,5,5,5,5,0,-10],
        [-5,0,5,5,5,5,0,-5],
        [0,0,5,5,5,5,0,-5],
        [-10,5,5,5,5,5,0,-10],
        [-10,0,5,0,0,0,0,-10],
        [-20,-10,-10,-5,-5,-10,-10,-20]
      ],
      k: [
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-20,-30,-30,-40,-40,-30,-30,-20],
        [-10,-20,-20,-20,-20,-20,-20,-10],
        [20,20,0,0,0,0,20,20],
        [20,32,12,0,0,12,32,20]
      ]
    };

    const OPENING_BOOK = {
      '': ['e2e4', 'd2d4', 'c2c4', 'g1f3'],
      'e2e4': ['e7e5', 'c7c5', 'e7e6', 'c7c6'],
      'd2d4': ['d7d5', 'g8f6', 'e7e6'],
      'c2c4': ['e7e5', 'g8f6', 'c7c5'],
      'g1f3': ['d7d5', 'g8f6', 'c7c5'],
      'e2e4 e7e5': ['g1f3', 'f1c4', 'b1c3'],
      'e2e4 e7e5 g1f3': ['b8c6', 'g8f6'],
      'e2e4 e7e5 g1f3 b8c6': ['f1b5', 'f1c4', 'd2d4'],
      'e2e4 c7c5': ['g1f3', 'b1c3'],
      'e2e4 c7c5 g1f3': ['d7d6', 'b8c6', 'e7e6'],
      'd2d4 d7d5': ['c2c4', 'g1f3'],
      'd2d4 d7d5 c2c4': ['e7e6', 'c7c6', 'd5c4'],
      'd2d4 g8f6': ['c2c4', 'g1f3'],
      'd2d4 g8f6 c2c4': ['g7g6', 'e7e6']
    };

    const PUZZLES = [
      {
        title: 'Puzzle 1 — Back-Rank Strike',
        desc: 'White to move. Deliver checkmate in 1.',
        turn: 'w',
        fen: '6k1/5ppp/8/8/8/8/8/3R2K1',
        solution: ['d1d8']
      },
      {
        title: 'Puzzle 2 — Queen & Bishop Battery',
        desc: 'White to move. Coordinate your battery for mate in 1.',
        turn: 'w',
        fen: '5rk1/5p1p/7Q/8/8/2B5/8/6K1',
        solution: ['h6g7']
      },
      {
        title: 'Puzzle 3 — Smothered Knight Mate',
        desc: 'White to move. Trap the cornered King in 1 move.',
        turn: 'w',
        fen: '6rk/6pp/8/4N3/8/8/8/6K1',
        solution: ['e5f7']
      },
      {
        title: 'Puzzle 4 — Royal Fork',
        desc: 'White to move. Fork the Black King and Queen.',
        turn: 'w',
        fen: 'q3k3/5ppp/8/1N6/8/8/8/6K1',
        solution: ['b5c7']
      },
      {
        title: 'Puzzle 5 — Anastasia’s Corridor',
        desc: 'White to move. Capture h7 for checkmate in 1.',
        turn: 'w',
        fen: '7k/4N1pp/8/8/7R/8/2B5/6K1',
        solution: ['h4h7']
      },
      {
        title: 'Puzzle 6 — Arabian Checkmate',
        desc: 'White to move. Classic Rook + Knight mate in 1.',
        turn: 'w',
        fen: '7k/R5p1/5N2/8/8/8/8/6K1',
        solution: ['a7h7']
      }
    ];

    function sqToAlgebraic(r, c) { return 'abcdefgh'[c] + (8 - r); }
    function algebraicToSq(alg) { return { r: 8 - parseInt(alg[1], 10), c: 'abcdefgh'.indexOf(alg[0]) }; }

    class ChessGame {
      constructor() { this.reset(); }

      reset() {
        this.board = Array.from({ length: 8 }, () => Array(8).fill(null));
        const back = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
        for (let c = 0; c < 8; c++) {
          this.board[0][c] = { type: back[c], color: 'b' };
          this.board[1][c] = { type: 'p', color: 'b' };
          this.board[6][c] = { type: 'p', color: 'w' };
          this.board[7][c] = { type: back[c], color: 'w' };
        }
        this.turn = 'w';
        this.castling = { wK: true, wQ: true, bK: true, bQ: true };
        this.enPassant = null;
        this.halfmoveClock = 0;
        this.fullmoveNumber = 1;
        this.history = [];
        this.uciMoves = [];
        this.positionCounts = {};
        this.recordPosition();
      }

      loadFen(piecePlacement, turn) {
        this.board = Array.from({ length: 8 }, () => Array(8).fill(null));
        const rows = piecePlacement.split('/');
        for (let r = 0; r < 8; r++) {
          let c = 0;
          for (const ch of rows[r]) {
            if (/[1-8]/.test(ch)) { c += parseInt(ch, 10); }
            else {
              const color = ch === ch.toUpperCase() ? 'w' : 'b';
              this.board[r][c] = { type: ch.toLowerCase(), color };
              c++;
            }
          }
        }
        this.turn = turn || 'w';
        this.castling = { wK: false, wQ: false, bK: false, bQ: false };
        this.enPassant = null;
        this.halfmoveClock = 0;
        this.fullmoveNumber = 1;
        this.history = [];
        this.uciMoves = [];
        this.positionCounts = {};
        this.recordPosition();
      }

      positionKey() {
        let s = '';
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            s += p ? (p.color === 'w' ? p.type.toUpperCase() : p.type) : '.';
          }
        }
        return s + this.turn + (this.castling.wK ? 'K' : '') + (this.castling.wQ ? 'Q' : '') + (this.castling.bK ? 'k' : '') + (this.castling.bQ ? 'q' : '');
      }

      recordPosition() {
        const k = this.positionKey();
        this.positionCounts[k] = (this.positionCounts[k] || 0) + 1;
      }

      inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

      findKing(color) {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (p && p.color === color && p.type === 'k') return { r, c };
          }
        }
        return null;
      }

      isSquareAttacked(r, c, byColor) {
        const pawnDir = byColor === 'w' ? 1 : -1;
        for (const dc of [-1, 1]) {
          const pr = r + pawnDir, pc = c + dc;
          if (this.inBounds(pr, pc)) {
            const p = this.board[pr][pc];
            if (p && p.color === byColor && p.type === 'p') return true;
          }
        }
        const kn = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
        for (const [dr, dc] of kn) {
          const nr = r + dr, nc = c + dc;
          if (this.inBounds(nr, nc)) {
            const p = this.board[nr][nc];
            if (p && p.color === byColor && p.type === 'n') return true;
          }
        }
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const kr = r + dr, kc = c + dc;
            if (this.inBounds(kr, kc)) {
              const p = this.board[kr][kc];
              if (p && p.color === byColor && p.type === 'k') return true;
            }
          }
        }
        const diag = [[-1,-1],[-1,1],[1,-1],[1,1]];
        for (const [dr, dc] of diag) {
          let nr = r + dr, nc = c + dc;
          while (this.inBounds(nr, nc)) {
            const p = this.board[nr][nc];
            if (p) { if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true; break; }
            nr += dr; nc += dc;
          }
        }
        const orth = [[-1,0],[1,0],[0,-1],[0,1]];
        for (const [dr, dc] of orth) {
          let nr = r + dr, nc = c + dc;
          while (this.inBounds(nr, nc)) {
            const p = this.board[nr][nc];
            if (p) { if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true; break; }
            nr += dr; nc += dc;
          }
        }
        return false;
      }

      isInCheck(color) {
        const k = this.findKing(color);
        return k ? this.isSquareAttacked(k.r, k.c, color === 'w' ? 'b' : 'w') : false;
      }

      generatePseudoMoves(color) {
        const moves = [];
        const opp = color === 'w' ? 'b' : 'w';
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (!p || p.color !== color) continue;
            if (p.type === 'p') {
              const dir = color === 'w' ? -1 : 1;
              const startRow = color === 'w' ? 6 : 1;
              const promoRow = color === 'w' ? 0 : 7;
              const r1 = r + dir;
              if (this.inBounds(r1, c) && !this.board[r1][c]) {
                if (r1 === promoRow) {
                  for (const pr of ['q', 'r', 'b', 'n']) moves.push({ fr: r, fc: c, tr: r1, tc: c, promo: pr });
                } else {
                  moves.push({ fr: r, fc: c, tr: r1, tc: c });
                  const r2 = r + dir * 2;
                  if (r === startRow && !this.board[r2][c]) moves.push({ fr: r, fc: c, tr: r2, tc: c, doublePawn: true });
                }
              }
              for (const dc of [-1, 1]) {
                const tc = c + dc;
                if (!this.inBounds(r1, tc)) continue;
                const target = this.board[r1][tc];
                if (target && target.color === opp) {
                  if (r1 === promoRow) {
                    for (const pr of ['q', 'r', 'b', 'n']) moves.push({ fr: r, fc: c, tr: r1, tc, capture: true, promo: pr });
                  } else {
                    moves.push({ fr: r, fc: c, tr: r1, tc, capture: true });
                  }
                } else if (this.enPassant && this.enPassant.r === r1 && this.enPassant.c === tc) {
                  moves.push({ fr: r, fc: c, tr: r1, tc, capture: true, enPassant: true });
                }
              }
            } else if (p.type === 'n') {
              const kn = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
              for (const [dr, dc] of kn) {
                const tr = r + dr, tc = c + dc;
                if (!this.inBounds(tr, tc)) continue;
                const target = this.board[tr][tc];
                if (!target || target.color === opp) moves.push({ fr: r, fc: c, tr, tc, capture: !!target });
              }
            } else if (p.type === 'b' || p.type === 'r' || p.type === 'q') {
              const dirs = [];
              if (p.type !== 'r') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
              if (p.type !== 'b') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
              for (const [dr, dc] of dirs) {
                let tr = r + dr, tc = c + dc;
                while (this.inBounds(tr, tc)) {
                  const target = this.board[tr][tc];
                  if (!target) moves.push({ fr: r, fc: c, tr, tc });
                  else { if (target.color === opp) moves.push({ fr: r, fc: c, tr, tc, capture: true }); break; }
                  tr += dr; tc += dc;
                }
              }
            } else if (p.type === 'k') {
              for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                  if (!dr && !dc) continue;
                  const tr = r + dr, tc = c + dc;
                  if (!this.inBounds(tr, tc)) continue;
                  const target = this.board[tr][tc];
                  if (!target || target.color === opp) moves.push({ fr: r, fc: c, tr, tc, capture: !!target });
                }
              }
              const homeRow = color === 'w' ? 7 : 0;
              if (r === homeRow && c === 4 && !this.isSquareAttacked(homeRow, 4, opp)) {
                const canK = color === 'w' ? this.castling.wK : this.castling.bK;
                const canQ = color === 'w' ? this.castling.wQ : this.castling.bQ;
                if (canK && !this.board[homeRow][5] && !this.board[homeRow][6] &&
                    this.board[homeRow][7] && this.board[homeRow][7].type === 'r' && this.board[homeRow][7].color === color &&
                    !this.isSquareAttacked(homeRow, 5, opp) && !this.isSquareAttacked(homeRow, 6, opp)) {
                  moves.push({ fr: homeRow, fc: 4, tr: homeRow, tc: 6, castle: 'K' });
                }
                if (canQ && !this.board[homeRow][3] && !this.board[homeRow][2] && !this.board[homeRow][1] &&
                    this.board[homeRow][0] && this.board[homeRow][0].type === 'r' && this.board[homeRow][0].color === color &&
                    !this.isSquareAttacked(homeRow, 3, opp) && !this.isSquareAttacked(homeRow, 2, opp)) {
                  moves.push({ fr: homeRow, fc: 4, tr: homeRow, tc: 2, castle: 'Q' });
                }
              }
            }
          }
        }
        return moves;
      }

      makeMoveRaw(m) {
        const prev = {
          move: m,
          piece: this.board[m.fr][m.fc],
          captured: m.enPassant ? this.board[m.fr][m.tc] : this.board[m.tr][m.tc],
          castling: { ...this.castling },
          enPassant: this.enPassant ? { ...this.enPassant } : null,
          halfmoveClock: this.halfmoveClock,
          fullmoveNumber: this.fullmoveNumber,
          turn: this.turn
        };
        const p = this.board[m.fr][m.fc];
        this.board[m.fr][m.fc] = null;
        if (m.enPassant) this.board[m.fr][m.tc] = null;
        this.board[m.tr][m.tc] = m.promo ? { type: m.promo, color: p.color } : p;

        if (m.castle === 'K') { this.board[m.tr][5] = this.board[m.tr][7]; this.board[m.tr][7] = null; }
        else if (m.castle === 'Q') { this.board[m.tr][3] = this.board[m.tr][0]; this.board[m.tr][0] = null; }

        if (p.type === 'k') {
          if (p.color === 'w') { this.castling.wK = false; this.castling.wQ = false; }
          else { this.castling.bK = false; this.castling.bQ = false; }
        }
        if ((m.fr === 7 && m.fc === 0) || (m.tr === 7 && m.tc === 0)) this.castling.wQ = false;
        if ((m.fr === 7 && m.fc === 7) || (m.tr === 7 && m.tc === 7)) this.castling.wK = false;
        if ((m.fr === 0 && m.fc === 0) || (m.tr === 0 && m.tc === 0)) this.castling.bQ = false;
        if ((m.fr === 0 && m.fc === 7) || (m.tr === 0 && m.tc === 7)) this.castling.bK = false;

        this.enPassant = m.doublePawn ? { r: (m.fr + m.tr) / 2, c: m.fc } : null;
        this.halfmoveClock = (p.type === 'p' || prev.captured) ? 0 : this.halfmoveClock + 1;
        if (this.turn === 'b') this.fullmoveNumber++;
        this.turn = this.turn === 'w' ? 'b' : 'w';
        return prev;
      }

      undoMoveRaw(prev) {
        const m = prev.move;
        this.turn = prev.turn;
        this.castling = prev.castling;
        this.enPassant = prev.enPassant;
        this.halfmoveClock = prev.halfmoveClock;
        this.fullmoveNumber = prev.fullmoveNumber;

        this.board[m.fr][m.fc] = prev.piece;
        if (m.enPassant) { this.board[m.tr][m.tc] = null; this.board[m.fr][m.tc] = prev.captured; }
        else { this.board[m.tr][m.tc] = prev.captured; }
        if (m.castle === 'K') { this.board[m.tr][7] = this.board[m.tr][5]; this.board[m.tr][5] = null; }
        else if (m.castle === 'Q') { this.board[m.tr][0] = this.board[m.tr][3]; this.board[m.tr][3] = null; }
      }

      getLegalMoves(color) {
        const c = color || this.turn;
        const pseudo = this.generatePseudoMoves(c);
        const legal = [];
        for (const m of pseudo) {
          const prev = this.makeMoveRaw(m);
          if (!this.isInCheck(c)) legal.push(m);
          this.undoMoveRaw(prev);
        }
        return legal;
      }

      commitMove(m) {
        const legalBefore = this.getLegalMoves(this.turn);
        const piece = this.board[m.fr][m.fc];
        const prev = this.makeMoveRaw(m);
        const inCheckAfter = this.isInCheck(this.turn);
        const oppLegal = this.getLegalMoves(this.turn);

        let san = '';
        if (m.castle === 'K') san = 'O-O';
        else if (m.castle === 'Q') san = 'O-O-O';
        else {
          if (piece.type !== 'p') {
            san += piece.type.toUpperCase();
            const sameTypeOther = legalBefore.filter(om => {
              if (om.fr === m.fr && om.fc === m.fc) return false;
              if (om.tr !== m.tr || om.tc !== m.tc) return false;
              const op = this.board[om.fr][om.fc];
              return op && op.type === piece.type && op.color === piece.color;
            });
            if (sameTypeOther.length > 0) {
              const sameFile = sameTypeOther.some(om => om.fc === m.fc);
              const sameRank = sameTypeOther.some(om => om.fr === m.fr);
              if (!sameFile) san += 'abcdefgh'[m.fc];
              else if (!sameRank) san += (8 - m.fr);
              else san += sqToAlgebraic(m.fr, m.fc);
            }
          } else if (prev.captured) {
            san += 'abcdefgh'[m.fc];
          }
          if (prev.captured) san += 'x';
          san += sqToAlgebraic(m.tr, m.tc);
          if (m.promo) san += '=' + m.promo.toUpperCase();
        }
        if (oppLegal.length === 0 && inCheckAfter) san += '#';
        else if (inCheckAfter) san += '+';

        prev.san = san;
        prev.uci = sqToAlgebraic(m.fr, m.fc) + sqToAlgebraic(m.tr, m.tc) + (m.promo || '');
        this.history.push(prev);
        this.uciMoves.push(prev.uci);
        this.recordPosition();
        return prev;
      }

      undoLast() {
        if (this.history.length === 0) return null;
        const k = this.positionKey();
        if (this.positionCounts[k]) this.positionCounts[k]--;
        const prev = this.history.pop();
        this.uciMoves.pop();
        this.undoMoveRaw(prev);
        return prev;
      }

      getGameState() {
        const legal = this.getLegalMoves(this.turn);
        const inCheck = this.isInCheck(this.turn);
        if (legal.length === 0) {
          if (inCheck) return { over: true, type: 'checkmate', winner: this.turn === 'w' ? 'b' : 'w' };
          return { over: true, type: 'stalemate', winner: null };
        }
        if (this.halfmoveClock >= 100) return { over: true, type: 'draw50', winner: null };
        if ((this.positionCounts[this.positionKey()] || 0) >= 3) return { over: true, type: 'repetition', winner: null };
        if (this.isInsufficientMaterial()) return { over: true, type: 'insufficient', winner: null };
        return { over: false, inCheck };
      }

      isInsufficientMaterial() {
        const pieces = [];
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (p && p.type !== 'k') pieces.push(p);
          }
        }
        if (pieces.length === 0) return true;
        if (pieces.length === 1 && (pieces[0].type === 'b' || pieces[0].type === 'n')) return true;
        return false;
      }

      evaluate() {
        let score = 0;
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (!p) continue;
            const val = PIECE_VALUES[p.type];
            const pstRow = p.color === 'w' ? r : 7 - r;
            const pstBonus = PST[p.type][pstRow][c];
            if (p.color === 'w') score += val + pstBonus;
            else score -= val + pstBonus;
          }
        }
        return score;
      }

      orderMoves(moves) {
        return moves.sort((a, b) => {
          const scoreA = (a.capture ? 1000 : 0) + (a.promo ? 800 : 0) + (a.castle ? 60 : 0);
          const scoreB = (b.capture ? 1000 : 0) + (b.promo ? 800 : 0) + (b.castle ? 60 : 0);
          return scoreB - scoreA;
        });
      }

      minimax(depth, alpha, beta, maximizing) {
        const legal = this.getLegalMoves(this.turn);
        if (legal.length === 0) {
          if (this.isInCheck(this.turn)) return maximizing ? (-100000 - depth * 100) : (100000 + depth * 100);
          return 0;
        }
        if (depth === 0) return this.evaluate();

        this.orderMoves(legal);
        if (maximizing) {
          let maxEval = -Infinity;
          for (const m of legal) {
            const prev = this.makeMoveRaw(m);
            const ev = this.minimax(depth - 1, alpha, beta, false);
            this.undoMoveRaw(prev);
            if (ev > maxEval) maxEval = ev;
            if (ev > alpha) alpha = ev;
            if (beta <= alpha) break;
          }
          return maxEval;
        } else {
          let minEval = Infinity;
          for (const m of legal) {
            const prev = this.makeMoveRaw(m);
            const ev = this.minimax(depth - 1, alpha, beta, true);
            this.undoMoveRaw(prev);
            if (ev < minEval) minEval = ev;
            if (ev < beta) beta = ev;
            if (beta <= alpha) break;
          }
          return minEval;
        }
      }

      findBestMove(difficulty) {
        const legal = this.getLegalMoves(this.turn);
        if (legal.length === 0) return null;

        if (difficulty >= 2) {
          const bookKey = this.uciMoves.join(' ');
          const bookList = OPENING_BOOK[bookKey];
          if (bookList && bookList.length > 0) {
            const shuffled = bookList.slice().sort(() => Math.random() - 0.5);
            for (const uci of shuffled) {
              const from = algebraicToSq(uci.slice(0, 2));
              const to = algebraicToSq(uci.slice(2, 4));
              const match = legal.find(m => m.fr === from.r && m.fc === from.c && m.tr === to.r && m.tc === to.c);
              if (match) return match;
            }
          }
        }

        const depth = difficulty === 1 ? 1 : (difficulty === 2 ? 2 : 3);
        const maximizing = this.turn === 'w';
        this.orderMoves(legal);

        let bestMove = legal[0];
        let bestScore = maximizing ? -Infinity : Infinity;

        for (const m of legal) {
          const prev = this.makeMoveRaw(m);
          let sc = this.minimax(depth - 1, -Infinity, Infinity, !maximizing);
          this.undoMoveRaw(prev);
          if (difficulty === 1) sc += (Math.random() - 0.5) * 140;
          else if (difficulty === 2) sc += (Math.random() - 0.5) * 28;
          else if (difficulty === 3) sc += (Math.random() - 0.5) * 10;

          if (maximizing ? sc > bestScore : sc < bestScore) {
            bestScore = sc;
            bestMove = m;
          }
        }
        return bestMove;
      }

      getCapturedAndAdvantage() {
        const capW = [], capB = [];
        let matW = 0, matB = 0;
        for (const h of this.history) {
          if (h.captured) {
            if (h.captured.color === 'b') capW.push(h.captured.type);
            else capB.push(h.captured.type);
          }
        }
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (!p || p.type === 'k') continue;
            const v = Math.round(PIECE_VALUES[p.type] / 100);
            if (p.color === 'w') matW += v; else matB += v;
          }
        }
        const order = { q: 1, r: 2, b: 3, n: 4, p: 5 };
        capW.sort((a, b) => order[a] - order[b]);
        capB.sort((a, b) => order[a] - order[b]);
        return { capW, capB, diff: matW - matB };
      }

      getPGN() {
        let out = [];
        for (let i = 0; i < this.history.length; i += 2) {
          const num = Math.floor(i / 2) + 1;
          const w = this.history[i].san;
          const b = this.history[i + 1] ? ' ' + this.history[i + 1].san : '';
          out.push(num + '. ' + w + b);
        }
        return out.join(' ');
      }
    }

    /* =========================================================================
       4. THREE.JS 3D CHESS RENDERER (Sculpted Staunton + Themes + Shatter FX)
       ========================================================================= */
    const THEMES = {
      obsidian: {
        bg: 0x0b132b, fog: 0x0f1a38,
        skyTop: '#070b1e', skyMid: '#15254d', skyHorizon: '#2a4365', aurora1: '#38bdf8', aurora2: '#fbbf24',
        lightSq: '#cbd5e1', darkSq: '#1e293b', frame: 0x0f172a, trim: 0xeab308,
        whitePiece: 0xf8f3e6, blackPiece: 0x1e2433,
        whiteMetal: 0.22, whiteRough: 0.24, blackMetal: 0.55, blackRough: 0.22,
        keyLight: 0xfff3d6, rimLight: 0x38bdf8, accent: 0xeab308
      },
      walnut: {
        bg: 0x1b1320, fog: 0x261a26,
        skyTop: '#160f24', skyMid: '#3b2440', skyHorizon: '#9c5a3c', aurora1: '#f59e0b', aurora2: '#f472b6',
        lightSq: '#ebd7b7', darkSq: '#6b4226', frame: 0x3a2112, trim: 0xd4a359,
        whitePiece: 0xf7ecd8, blackPiece: 0x2c1a12,
        whiteMetal: 0.08, whiteRough: 0.34, blackMetal: 0.12, blackRough: 0.30,
        keyLight: 0xffe8c2, rimLight: 0xf59e0b, accent: 0xfbbf24
      },
      marble: {
        bg: 0x0e1f33, fog: 0x17314d,
        skyTop: '#0b192c', skyMid: '#1e4268', skyHorizon: '#67a3c7', aurora1: '#7dd3fc', aurora2: '#c4b5fd',
        lightSq: '#f1f5f9', darkSq: '#335c81', frame: 0x1e293b, trim: 0x94a3b8,
        whitePiece: 0xffffff, blackPiece: 0x1d3557,
        whiteMetal: 0.15, whiteRough: 0.16, blackMetal: 0.30, blackRough: 0.18,
        keyLight: 0xffffff, rimLight: 0x7dd3fc, accent: 0x38bdf8
      },
      neon: {
        bg: 0x110726, fog: 0x1b0b38,
        skyTop: '#09041a', skyMid: '#24104a', skyHorizon: '#4c1d6e', aurora1: '#2dd4bf', aurora2: '#f472b6',
        lightSq: '#222845', darkSq: '#0d1021', frame: 0x090b1a, trim: 0x00f5d4,
        whitePiece: 0x38f2ff, blackPiece: 0xff2e93,
        whiteMetal: 0.6, whiteRough: 0.18, blackMetal: 0.6, blackRough: 0.18,
        keyLight: 0xe0f2fe, rimLight: 0xf43f5e, accent: 0x00f5d4
      }
    };

    const MATERIAL_ATMOSPHERE_TINTS = {
      used_wood:    { tint: '#f59e0b', haloColor: 0xfbbf24, moteColor: 0xfde68a },
      rusted_metal: { tint: '#ea580c', haloColor: 0xfb923c, moteColor: 0xfdba74 },
      glass:        { tint: '#7dd3fc', haloColor: 0x7dd3fc, moteColor: 0xe0f2fe },
      porcelain:    { tint: '#e9d5ff', haloColor: 0xe9d5ff, moteColor: 0xfef9c3 },
      classic:      { tint: '#38bdf8', haloColor: 0x94a3b8, moteColor: 0xfef08a }
    };

    function createMagicalSkyTexture(themeName, matStyle) {
      const th = THEMES[themeName] || THEMES.obsidian;
      const mt = MATERIAL_ATMOSPHERE_TINTS[matStyle] || MATERIAL_ATMOSPHERE_TINTS.classic;
      const canvas = document.createElement('canvas');
      canvas.width = 1024; canvas.height = 512;
      const ctx = canvas.getContext('2d');

      const isLightUI = uiTheme === 'light';
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      if (isLightUI) {
        grad.addColorStop(0.0, '#7dd3fc');
        grad.addColorStop(0.42, '#bae6fd');
        grad.addColorStop(0.72, '#fef3c7');
        grad.addColorStop(0.88, '#e2e8f0');
        grad.addColorStop(1.0, '#cbd5e1');
      } else {
        grad.addColorStop(0.0, th.skyTop);
        grad.addColorStop(0.45, th.skyMid);
        grad.addColorStop(0.74, th.skyHorizon);
        grad.addColorStop(0.86, th.skyMid);
        grad.addColorStop(1.0, th.skyTop);
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);

      // Soft dreamy aurora / nebula ribbons
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let r = 0; r < 4; r++) {
        const yBase = 120 + r * 48;
        const aGrad = ctx.createLinearGradient(0, yBase - 40, 1024, yBase + 40);
        aGrad.addColorStop(0, 'rgba(0,0,0,0)');
        aGrad.addColorStop(0.28, r % 2 === 0 ? th.aurora1 + '55' : mt.tint + '44');
        aGrad.addColorStop(0.62, th.aurora2 + '48');
        aGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aGrad;
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let x = 0; x <= 1024; x += 64) {
          ctx.lineTo(x, yBase + Math.sin(x * 0.008 + r * 1.4) * 32);
        }
        ctx.lineTo(1024, yBase + 72);
        ctx.lineTo(0, yBase + 72);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Gentle glowing moon / sanctuary sun orb in upper sky
      const orbGrad = ctx.createRadialGradient(740, 140, 8, 740, 140, 110);
      orbGrad.addColorStop(0, 'rgba(255, 252, 240, 0.85)');
      orbGrad.addColorStop(0.22, mt.tint + '55');
      orbGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = orbGrad;
      ctx.fillRect(620, 20, 240, 240);

      // Soft twinkling starfield in upper dome
      for (let i = 0; i < 240; i++) {
        const sx = Math.random() * 1024;
        const sy = Math.random() * 290;
        const sr = Math.random() * 1.6 + 0.4;
        ctx.fillStyle = 'rgba(255, 252, 245, ' + (0.25 + Math.random() * 0.7) + ')';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant serene misty mountain silhouettes along horizon
      ctx.fillStyle = 'rgba(9, 14, 28, 0.42)';
      ctx.beginPath();
      ctx.moveTo(0, 385);
      for (let x = 0; x <= 1024; x += 32) {
        const peak = 345 - Math.abs(Math.sin(x * 0.0075)) * 34 - Math.cos(x * 0.019) * 14;
        ctx.lineTo(x, peak);
      }
      ctx.lineTo(1024, 512);
      ctx.lineTo(0, 512);
      ctx.closePath();
      ctx.fill();

      const tex = new THREE.CanvasTexture(canvas);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      return tex;
    }

    function createPieceTexturePack(matStyle, side) {
      const colCanvas = document.createElement('canvas');
      const bumpCanvas = document.createElement('canvas');
      colCanvas.width = bumpCanvas.width = 256;
      colCanvas.height = bumpCanvas.height = 256;
      const c = colCanvas.getContext('2d');
      const b = bumpCanvas.getContext('2d');

      if (matStyle === 'used_wood') {
        const base = side === 'w' ? '#dfc196' : '#3a2216';
        c.fillStyle = base; c.fillRect(0, 0, 256, 256);
        b.fillStyle = '#808080'; b.fillRect(0, 0, 256, 256);

        // Lathe-turned wood grain & growth rings
        for (let y = 0; y < 256; y += 2) {
          const wave = Math.sin(y * 0.09) * 10 + Math.cos(y * 0.035) * 6;
          c.strokeStyle = side === 'w'
            ? (y % 6 === 0 ? 'rgba(130,82,36,0.28)' : 'rgba(166,115,62,0.16)')
            : (y % 6 === 0 ? 'rgba(12,6,3,0.45)' : 'rgba(92,54,32,0.22)');
          c.lineWidth = 1.6;
          c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(85, y + wave, 170, y - wave, 256, y); c.stroke();
          b.strokeStyle = y % 4 === 0 ? 'rgba(200,200,200,0.35)' : 'rgba(60,60,60,0.35)';
          b.beginPath(); b.moveTo(0, y); b.lineTo(256, y); b.stroke();
        }
        // Subtle antique worn scuff marks & patina
        for (let i = 0; i < 45; i++) {
          const x = Math.random() * 256, y = Math.random() * 256;
          c.fillStyle = side === 'w' ? 'rgba(95,62,28,0.16)' : 'rgba(195,148,104,0.15)';
          c.fillRect(x, y, 8 + Math.random() * 18, 1.5);
          b.fillStyle = 'rgba(40,40,40,0.45)';
          b.fillRect(x, y, 10, 2);
        }
      } else if (matStyle === 'rusted_metal') {
        const base = side === 'w' ? '#aeb6bf' : '#2e343d';
        c.fillStyle = base; c.fillRect(0, 0, 256, 256);
        b.fillStyle = '#888888'; b.fillRect(0, 0, 256, 256);

        // Brushed forged metal scratches
        for (let i = 0; i < 180; i++) {
          const y = Math.random() * 256;
          c.fillStyle = side === 'w' ? 'rgba(255,255,255,0.14)' : 'rgba(200,215,235,0.09)';
          c.fillRect(0, y, 256, 1);
        }
        // Organic semi-rusted iron oxide patches
        for (let i = 0; i < 34; i++) {
          const rx = Math.random() * 256, ry = Math.random() * 256, rad = 10 + Math.random() * 28;
          const rg = c.createRadialGradient(rx, ry, 2, rx, ry, rad);
          rg.addColorStop(0, side === 'w' ? 'rgba(180, 83, 9, 0.72)' : 'rgba(154, 52, 18, 0.80)');
          rg.addColorStop(0.6, 'rgba(124, 45, 18, 0.42)');
          rg.addColorStop(1, 'rgba(124, 45, 18, 0)');
          c.fillStyle = rg;
          c.beginPath(); c.arc(rx, ry, rad, 0, Math.PI * 2); c.fill();

          b.fillStyle = 'rgba(30,30,30,0.55)';
          b.beginPath(); b.arc(rx, ry, rad * 0.65, 0, Math.PI * 2); b.fill();
        }
      } else if (matStyle === 'porcelain') {
        const base = side === 'w' ? '#fbfaf7' : '#182438';
        c.fillStyle = base; c.fillRect(0, 0, 256, 256);
        b.fillStyle = '#808080'; b.fillRect(0, 0, 256, 256);
        // Delicate gold-leaf filigree veins
        c.strokeStyle = side === 'w' ? 'rgba(212, 175, 55, 0.45)' : 'rgba(234, 179, 8, 0.55)';
        c.lineWidth = 1.6;
        for (let i = 0; i < 12; i++) {
          c.beginPath();
          c.moveTo(Math.random() * 256, 0);
          c.bezierCurveTo(Math.random() * 256, 90, Math.random() * 256, 170, Math.random() * 256, 256);
          c.stroke();
        }
      } else {
        // Carved Stone / Classic veined marble
        const base = side === 'w' ? '#f5efe4' : '#212938';
        c.fillStyle = base; c.fillRect(0, 0, 256, 256);
        b.fillStyle = '#808080'; b.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 20; i++) {
          c.strokeStyle = side === 'w' ? 'rgba(148,136,120,0.18)' : 'rgba(148,163,184,0.14)';
          c.lineWidth = 1.4;
          c.beginPath();
          c.moveTo(Math.random() * 256, 0);
          c.quadraticCurveTo(Math.random() * 256, 128, Math.random() * 256, 256);
          c.stroke();
        }
      }

      const map = new THREE.CanvasTexture(colCanvas);
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.anisotropy = 4;
      const bumpMap = new THREE.CanvasTexture(bumpCanvas);
      bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
      return { map, bumpMap };
    }

    function createProceduralSquareTexture(hexColor, isDark, themeName) {
      const canvas = document.createElement('canvas');
      canvas.width = 256; canvas.height = 256;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = hexColor;
      ctx.fillRect(0, 0, 256, 256);

      if (themeName === 'walnut') {
        ctx.strokeStyle = isDark ? 'rgba(30,14,6,0.22)' : 'rgba(130,85,40,0.12)';
        for (let i = 0; i < 40; i++) {
          ctx.beginPath();
          const y = (i / 40) * 256;
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(85, y + Math.sin(i) * 8, 170, y - Math.cos(i) * 8, 256, y);
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else if (themeName === 'marble') {
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(100,116,139,0.12)';
        for (let i = 0; i < 14; i++) {
          ctx.beginPath();
          ctx.moveTo(Math.random() * 256, 0);
          ctx.quadraticCurveTo(Math.random() * 256, 128, Math.random() * 256, 256);
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      } else if (themeName === 'neon') {
        ctx.strokeStyle = isDark ? 'rgba(0,245,212,0.18)' : 'rgba(255,46,147,0.22)';
        ctx.lineWidth = 3;
        ctx.strokeRect(4, 4, 248, 248);
      } else {
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.025)' : 'rgba(15,23,42,0.04)';
        for (let i = 0; i < 90; i++) ctx.fillRect(Math.random() * 256, Math.random() * 256, 24, 1.5);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      return tex;
    }

    function createCoordinateStripTexture(labels) {
      const canvas = document.createElement('canvas');
      canvas.width = 1024; canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 1024, 64);
      ctx.fillStyle = '#eab308';
      ctx.font = 'bold 30px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < 8; i++) ctx.fillText(labels[i], (i + 0.5) * 128, 34);
      return new THREE.CanvasTexture(canvas);
    }

    function buildPieceMesh(type, color, materials) {
      const mat = color === 'w' ? materials.white : materials.black;
      const group = new THREE.Group();
      const segs = 24;

      function addLathe(points) {
        const vecs = points.map(([x, y]) => new THREE.Vector2(x, y));
        const mesh = new THREE.Mesh(new THREE.LatheGeometry(vecs, segs), mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
      }

      if (type === 'p') {
        addLathe([[0,0],[0.30,0],[0.30,0.08],[0.24,0.14],[0.19,0.22],[0.13,0.42],[0.16,0.50],[0.11,0.55],[0.17,0.66],[0.14,0.77],[0,0.82]]);
      } else if (type === 'r') {
        addLathe([[0,0],[0.33,0],[0.33,0.10],[0.26,0.17],[0.20,0.26],[0.17,0.64],[0.24,0.72],[0.25,0.92],[0.16,0.92],[0.16,0.84],[0,0.84]]);
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2;
          const b = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.12, 0.08), mat);
          b.position.set(Math.cos(ang) * 0.20, 0.96, Math.sin(ang) * 0.20);
          b.rotation.y = -ang;
          b.castShadow = true;
          group.add(b);
        }
      } else if (type === 'b') {
        addLathe([[0,0],[0.33,0],[0.33,0.10],[0.26,0.17],[0.19,0.28],[0.14,0.62],[0.20,0.68],[0.14,0.74],[0.21,0.90],[0.15,1.08],[0.06,1.16],[0.09,1.22],[0,1.26]]);
      } else if (type === 'q') {
        addLathe([[0,0],[0.36,0],[0.36,0.11],[0.29,0.18],[0.21,0.30],[0.15,0.76],[0.24,0.84],[0.17,0.92],[0.26,1.12],[0.19,1.22],[0.09,1.32],[0,1.36]]);
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), mat);
          pearl.position.set(Math.cos(ang) * 0.23, 1.18, Math.sin(ang) * 0.23);
          group.add(pearl);
        }
        const topOrb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), mat);
        topOrb.position.y = 1.40;
        group.add(topOrb);
      } else if (type === 'k') {
        addLathe([[0,0],[0.37,0],[0.37,0.12],[0.30,0.20],[0.22,0.32],[0.16,0.84],[0.26,0.92],[0.18,1.00],[0.25,1.22],[0.16,1.32],[0,1.34]]);
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.28, 0.075), mat);
        crossV.position.y = 1.48; crossV.castShadow = true;
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.075, 0.075), mat);
        crossH.position.y = 1.52; crossH.castShadow = true;
        group.add(crossV, crossH);
      } else if (type === 'n') {
        addLathe([[0,0],[0.33,0],[0.33,0.10],[0.26,0.18],[0.21,0.30],[0,0.30]]);
        const shape = new THREE.Shape();
        shape.moveTo(-0.16, 0.26);
        shape.lineTo(0.16, 0.26);
        shape.quadraticCurveTo(0.22, 0.52, 0.14, 0.72);
        shape.lineTo(0.26, 0.80);
        shape.lineTo(0.22, 0.94);
        shape.lineTo(0.04, 1.06);
        shape.lineTo(-0.04, 1.15);
        shape.lineTo(-0.12, 1.04);
        shape.quadraticCurveTo(-0.26, 0.86, -0.22, 0.56);
        shape.closePath();
        const extrude = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3 });
        extrude.center();
        const horse = new THREE.Mesh(extrude, mat);
        horse.position.set(0, 0.70, 0);
        horse.rotation.y = color === 'w' ? Math.PI / 2 : -Math.PI / 2;
        horse.castShadow = true;
        horse.receiveShadow = true;
        group.add(horse);
      }

      const isGlassMat = (typeof config !== 'undefined' && config.material === 'glass');
      const felt = new THREE.Mesh(
        new THREE.CylinderGeometry(isGlassMat ? 0.28 : 0.31, isGlassMat ? 0.29 : 0.32, isGlassMat ? 0.014 : 0.025, 20),
        new THREE.MeshStandardMaterial({
          color: isGlassMat ? (color === 'w' ? 0xcbd5e1 : 0x1e293b) : (color === 'w' ? 0x1e3a2f : 0x451a1a),
          metalness: isGlassMat ? 0.85 : 0.05,
          roughness: isGlassMat ? 0.2 : 0.9
        })
      );
      felt.position.y = isGlassMat ? 0.007 : 0.012;
      group.add(felt);
      return group;
    }

    /* =========================================================================
       5. APP STATE & 3D SCENE CONTROLLER
       ========================================================================= */
    const config = { mode: 'ai', difficulty: 2, time: 300, side: 'w', theme: 'obsidian', material: 'used_wood' };
    let uiTheme = 'dark';
    try {
      const savedUI = localStorage.getItem('chessdesk_ui_theme');
      if (savedUI === 'light' || savedUI === 'dark') uiTheme = savedUI;
    } catch (e) {}

    function applyUITheme(mode) {
      uiTheme = mode === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-ui-theme', uiTheme);
      try { localStorage.setItem('chessdesk_ui_theme', uiTheme); } catch (e) {}
      const sunSvg = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>';
      const moonSvg = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
      document.querySelectorAll('.theme-icon-svg').forEach(svg => {
        svg.innerHTML = uiTheme === 'light' ? moonSvg : sunSvg;
      });
      if (scene) applyTheme(config.theme, config.material);
    }
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let activeView = 'landing';
    let playerColor = 'w';
    let flipped = false;
    let cameraLocked = false;
    let fastFX = prefersReducedMotion;
    let gameOver = false;
    let aiThinking = false;
    let currentPuzzleIdx = 0;
    let pendingPromotion = null;
    let selectedSq = null;
    let legalMovesForSelected = [];
    let hintMove = null;
    let lastMove = null;

    let clocks = { w: 300, b: 300 };
    let incrementSec = 0;
    let clockInterval = null;

    const chess = new ChessGame();

    let renderer, scene, camera, raycaster, pointer;
    let boardGroup, piecesGroup, markersGroup, fxGroup;
    let squareMeshes = [];
    let pieceMeshes = new Map();
    let pieceMaterials = {};
    let dirLight, rimLight, ambientLight, hemiLight, skyDome, magicHalo, currentEnvTex;
    let activeAnimations = [];
    let activeShards = [];
    let dustPoints = null;
    let cameraShake = 0;
    let animFrameId = null;

    const CHESS_HANDLES = ['KnightRider', 'RookSniper', 'CheckmateFox', 'PawnStorm', 'CastleKing', 'BishopBlade', 'EndgameAce', 'QueenGambit', 'ForkMaster', 'GambitZero'];
    let playerUsername = 'KnightRider';
    let player2Username = 'RookMaster';
    try {
      const savedName = localStorage.getItem('chessdesk_username');
      if (savedName) playerUsername = savedName;
    } catch (e) {}

    let awaitingMatchStart = false;
    let activeCinematic = null;

    const camState = {
      theta: 0.22, phi: 0.78, radius: 11.6,
      targetTheta: 0.22, targetPhi: 0.78, targetRadius: 11.6,
      lookX: 0, lookY: 0.25, lookZ: 0,
      targetLookX: 0, targetLookY: 0.25, targetLookZ: 0,
      dragging: false, moved: false,
      lastX: 0, lastY: 0, downX: 0, downY: 0
    };

    function boardToWorld(r, c) { return new THREE.Vector3(c - 3.5, 0, r - 3.5); }

    function initThree() {
      const container = document.getElementById('three-canvas-wrapper');
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 120);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      renderer.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        document.getElementById('webgl-lost-banner').classList.remove('hidden');
      }, false);
      renderer.domElement.addEventListener('webglcontextrestored', () => {
        document.getElementById('webgl-lost-banner').classList.add('hidden');
        applyTheme(config.theme);
      }, false);

      raycaster = new THREE.Raycaster();
      pointer = new THREE.Vector2();

      ambientLight = new THREE.AmbientLight(0xffffff, 0.48);
      scene.add(ambientLight);
      hemiLight = new THREE.HemisphereLight(0xcce8ff, 0x1e293b, 0.65);
      scene.add(hemiLight);

      // Majestic Soothing Sky Dome
      skyDome = new THREE.Mesh(
        new THREE.SphereGeometry(52, 32, 24),
        new THREE.MeshBasicMaterial({ side: THREE.BackSide, depthWrite: false })
      );
      scene.add(skyDome);

      // Subtle Celestial Floating Halo around the Chess Pedestal
      magicHalo = new THREE.Mesh(
        new THREE.RingGeometry(6.8, 7.05, 64),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      magicHalo.rotation.x = -Math.PI / 2;
      magicHalo.position.y = -0.32;
      scene.add(magicHalo);

      dirLight = new THREE.DirectionalLight(0xfff3d6, 1.35);
      dirLight.position.set(7, 15, 9);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.camera.near = 2;
      dirLight.shadow.camera.far = 36;
      dirLight.shadow.camera.left = -7;
      dirLight.shadow.camera.right = 7;
      dirLight.shadow.camera.top = 7;
      dirLight.shadow.camera.bottom = -7;
      dirLight.shadow.bias = -0.0005;
      scene.add(dirLight);

      rimLight = new THREE.PointLight(0x38bdf8, 1.1, 26);
      rimLight.position.set(-7, 6, -7);
      scene.add(rimLight);

      boardGroup = new THREE.Group();
      piecesGroup = new THREE.Group();
      markersGroup = new THREE.Group();
      fxGroup = new THREE.Group();
      scene.add(boardGroup, piecesGroup, markersGroup, fxGroup);

      const dustGeo = new THREE.BufferGeometry();
      const dustPos = new Float32Array(90 * 3);
      for (let i = 0; i < 90; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 18;
        dustPos[i * 3 + 1] = Math.random() * 6 + 0.6;
        dustPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      }
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dustMat = new THREE.PointsMaterial({ color: 0xfef08a, size: 0.055, transparent: true, opacity: 0.35 });
      dustPoints = new THREE.Points(dustGeo, dustMat);
      scene.add(dustPoints);

      applyTheme(config.theme);
      syncPiecesFromBoard();
      bindCanvasEvents(renderer.domElement);
      startRenderLoop();
    }

    let crystalEnvTex = null;

    function createCrystalEnvTexture(themeName) {
      const th = THEMES[themeName] || THEMES.obsidian;
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 256;
      const ctx = c.getContext('2d');

      // Rich high-contrast studio gradient so glass bends sharp light & dark bands
      const sky = ctx.createLinearGradient(0, 0, 0, 256);
      if (uiTheme === 'light') {
        sky.addColorStop(0.0, '#1e3a5f');
        sky.addColorStop(0.35, '#93c5fd');
        sky.addColorStop(0.50, '#ffffff');
        sky.addColorStop(0.53, '#334155');
        sky.addColorStop(1.0, '#0f172a');
      } else {
        sky.addColorStop(0.0, '#050914');
        sky.addColorStop(0.30, th.aurora1 || '#1e3a8a');
        sky.addColorStop(0.49, '#cbd5e1');
        sky.addColorStop(0.52, '#1e293b');
        sky.addColorStop(1.0, '#020617');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 512, 256);

      // Crisp bright overhead studio softbox panels (creates real glass specular ribbons!)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fillRect(48, 22, 118, 42);
      ctx.fillRect(280, 18, 136, 46);
      ctx.fillStyle = 'rgba(255, 248, 220, 0.92)';
      ctx.fillRect(195, 58, 62, 54);

      // Tall side rim-light strips for vertical crystal reflections on Staunton stems
      ctx.fillStyle = themeName === 'neon' ? 'rgba(34, 211, 238, 0.95)' : 'rgba(224, 242, 254, 0.92)';
      ctx.fillRect(18, 72, 24, 96);
      ctx.fillRect(442, 68, 28, 102);

      // Warm accent strip
      ctx.fillStyle = themeName === 'neon' ? 'rgba(244, 63, 94, 0.85)' : 'rgba(253, 224, 71, 0.72)';
      ctx.fillRect(356, 86, 22, 74);

      // Subtle horizon glow line
      const hGrad = ctx.createLinearGradient(0, 118, 0, 138);
      hGrad.addColorStop(0, 'rgba(255,255,255,0)');
      hGrad.addColorStop(0.5, 'rgba(255,255,255,0.65)');
      hGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hGrad;
      ctx.fillRect(0, 118, 512, 20);

      const tex = new THREE.CanvasTexture(c);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      tex.needsUpdate = true;
      return tex;
    }

    function createRefractiveGlassMaterial(opts) {
      return new THREE.ShaderMaterial({
        uniforms: {
          uEnvMap: { value: opts.envMap },
          uTint: { value: new THREE.Color(opts.tint) },
          uDeepTint: { value: new THREE.Color(opts.deepTint) },
          uBoardLight: { value: new THREE.Color(opts.boardLight) },
          uBoardDark: { value: new THREE.Color(opts.boardDark) },
          uKeyDir: { value: new THREE.Vector3(7, 15, 9).normalize() },
          uRimDir: { value: new THREE.Vector3(-7, 6, -7).normalize() },
          uKeyColor: { value: new THREE.Color(opts.keyColor) },
          uRimColor: { value: new THREE.Color(opts.rimColor) },
          uAbsorb: { value: opts.absorb },
          uClarity: { value: opts.clarity }
        },
        vertexShader: `
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          varying vec3 vViewDir;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPosition.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - worldPosition.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: `
          uniform sampler2D uEnvMap;
          uniform vec3 uTint;
          uniform vec3 uDeepTint;
          uniform vec3 uBoardLight;
          uniform vec3 uBoardDark;
          uniform vec3 uKeyDir;
          uniform vec3 uRimDir;
          uniform vec3 uKeyColor;
          uniform vec3 uRimColor;
          uniform float uAbsorb;
          uniform float uClarity;

          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          varying vec3 vViewDir;

          vec2 dirToUV(vec3 d) {
            vec3 n = normalize(d);
            float u = atan(n.z, n.x) / 6.2831853 + 0.5;
            float v = asin(clamp(n.y, -1.0, 1.0)) / 3.14159265 + 0.5;
            return vec2(u, v);
          }

          vec3 sampleRefractedScene(vec3 rayDir, vec3 origin) {
            vec3 envCol = texture2D(uEnvMap, dirToUV(rayDir)).rgb;
            if (rayDir.y < -0.04) {
              float t = -origin.y / rayDir.y;
              vec3 hit = origin + rayDir * clamp(t, 0.0, 6.0);
              if (abs(hit.x) < 4.35 && abs(hit.z) < 4.35) {
                float cx = floor(hit.x + 4.0);
                float cz = floor(hit.z + 4.0);
                float checker = mod(cx + cz, 2.0);
                vec3 sqCol = mix(uBoardLight, uBoardDark, checker);
                return mix(envCol, sqCol * 1.18, 0.78);
              }
            }
            return envCol;
          }

          void main() {
            vec3 N = normalize(vWorldNormal);
            vec3 V = normalize(vViewDir);
            vec3 I = -V;

            float NdotV = max(dot(N, V), 0.0);

            // Snell's Law Refraction with RGB Chromatic Dispersion (Crystal IOR ~1.52)
            vec3 refR = refract(I, N, 1.0 / 1.46);
            vec3 refG = refract(I, N, 1.0 / 1.52);
            vec3 refB = refract(I, N, 1.0 / 1.58);
            if (length(refR) < 0.01) refR = reflect(I, N);
            if (length(refG) < 0.01) refG = reflect(I, N);
            if (length(refB) < 0.01) refB = reflect(I, N);

            vec3 refracted;
            refracted.r = sampleRefractedScene(refR, vWorldPos).r;
            refracted.g = sampleRefractedScene(refG, vWorldPos).g;
            refracted.b = sampleRefractedScene(refB, vWorldPos).b;

            // Internal secondary bounce caustic glow through solid crystal core
            float thickness = pow(1.0 - NdotV, 1.35);
            vec3 bodyColor = mix(uTint, uDeepTint, clamp(thickness * uAbsorb, 0.0, 1.0));
            vec3 transmitted = refracted * bodyColor * uClarity;

            // Crisp environment reflection + Schlick Fresnel rim
            vec3 reflDir = reflect(I, N);
            vec3 reflected = texture2D(uEnvMap, dirToUV(reflDir)).rgb;
            float fresnel = 0.08 + 0.92 * pow(1.0 - NdotV, 3.0);

            // Subtle internal caustic bright band near lower curve of piece
            float caustic = pow(max(dot(reflect(-uKeyDir, N), V), 0.0), 10.0) * 0.28;
            vec3 color = mix(transmitted, reflected * mix(vec3(1.0), uTint, 0.22), fresnel);
            color += uTint * caustic;

            // Razor-sharp dual optical specular highlights (Key + Rim)
            vec3 H1 = normalize(uKeyDir + V);
            float specSharp = pow(max(dot(N, H1), 0.0), 180.0) * 1.65;
            float specBroad = pow(max(dot(N, H1), 0.0), 32.0) * 0.28;

            vec3 H2 = normalize(uRimDir + V);
            float specRim = pow(max(dot(N, H2), 0.0), 96.0) * 0.85;

            color += uKeyColor * (specSharp + specBroad) + uRimColor * specRim;

            // Rim edge crystal sparkle
            color += mix(vec3(1.0), uRimColor, 0.45) * pow(1.0 - NdotV, 4.5) * 0.45;

            gl_FragColor = vec4(color, 1.0);
          }
        `,
        transparent: false,
        depthWrite: true,
        side: THREE.FrontSide
      });
    }

    function buildPieceMaterials(themeName, matStyle) {
      const th = THEMES[themeName] || THEMES.obsidian;
      if (matStyle === 'glass') {
        if (crystalEnvTex) crystalEnvTex.dispose();
        crystalEnvTex = createCrystalEnvTexture(themeName);

        pieceMaterials.white = createRefractiveGlassMaterial({
          envMap: crystalEnvTex,
          tint: themeName === 'neon' ? 0xbef8ff : 0xeaf8ff,
          deepTint: themeName === 'neon' ? 0x22d3ee : 0x7dd3fc,
          boardLight: th.lightSq,
          boardDark: th.darkSq,
          keyColor: 0xffffff,
          rimColor: themeName === 'neon' ? 0x67e8f9 : 0xbae6fd,
          absorb: 0.72,
          clarity: 1.24
        });
        pieceMaterials.black = createRefractiveGlassMaterial({
          envMap: crystalEnvTex,
          tint: themeName === 'neon' ? 0xfb7185 : 0x6366f1,
          deepTint: themeName === 'neon' ? 0x4c0519 : 0x0f172a,
          boardLight: th.lightSq,
          boardDark: th.darkSq,
          keyColor: 0xffffff,
          rimColor: themeName === 'neon' ? 0xf43f5e : 0x818cf8,
          absorb: 1.15,
          clarity: 0.92
        });
        return;
      }

      const wTex = createPieceTexturePack(matStyle, 'w');
      const bTex = createPieceTexturePack(matStyle, 'b');

      if (matStyle === 'used_wood') {
        pieceMaterials.white = new THREE.MeshStandardMaterial({
          map: wTex.map, bumpMap: wTex.bumpMap, bumpScale: 0.025,
          metalness: 0.06, roughness: 0.44, envMap: currentEnvTex, envMapIntensity: 0.45
        });
        pieceMaterials.black = new THREE.MeshStandardMaterial({
          map: bTex.map, bumpMap: bTex.bumpMap, bumpScale: 0.03,
          metalness: 0.08, roughness: 0.42, envMap: currentEnvTex, envMapIntensity: 0.45
        });
      } else if (matStyle === 'rusted_metal') {
        pieceMaterials.white = new THREE.MeshStandardMaterial({
          map: wTex.map, bumpMap: wTex.bumpMap, bumpScale: 0.045,
          metalness: 0.76, roughness: 0.36, envMap: currentEnvTex, envMapIntensity: 1.25
        });
        pieceMaterials.black = new THREE.MeshStandardMaterial({
          map: bTex.map, bumpMap: bTex.bumpMap, bumpScale: 0.05,
          metalness: 0.72, roughness: 0.42, envMap: currentEnvTex, envMapIntensity: 1.15
        });
      } else if (matStyle === 'porcelain') {
        pieceMaterials.white = new THREE.MeshPhysicalMaterial({
          map: wTex.map, metalness: 0.05, roughness: 0.12,
          clearcoat: 1.0, clearcoatRoughness: 0.06, envMap: currentEnvTex, envMapIntensity: 1.1
        });
        pieceMaterials.black = new THREE.MeshPhysicalMaterial({
          map: bTex.map, metalness: 0.10, roughness: 0.14,
          clearcoat: 1.0, clearcoatRoughness: 0.06, envMap: currentEnvTex, envMapIntensity: 1.1
        });
      } else {
        pieceMaterials.white = new THREE.MeshStandardMaterial({
          color: th.whitePiece, map: wTex.map, bumpMap: wTex.bumpMap, bumpScale: 0.015,
          metalness: th.whiteMetal, roughness: th.whiteRough, envMap: currentEnvTex, envMapIntensity: 0.75
        });
        pieceMaterials.black = new THREE.MeshStandardMaterial({
          color: th.blackPiece, map: bTex.map, bumpMap: bTex.bumpMap, bumpScale: 0.015,
          metalness: th.blackMetal, roughness: th.blackRough, envMap: currentEnvTex, envMapIntensity: 0.75
        });
      }
    }

    function applyTheme(themeName, matStyle) {
      config.theme = themeName || config.theme;
      if (matStyle) config.material = matStyle;
      const th = THEMES[config.theme] || THEMES.obsidian;
      const mt = MATERIAL_ATMOSPHERE_TINTS[config.material] || MATERIAL_ATMOSPHERE_TINTS.classic;

      // Update Magical Soothing Sky Dome + Environment Reflections
      if (currentEnvTex) currentEnvTex.dispose();
      currentEnvTex = createMagicalSkyTexture(config.theme, config.material);
      if (skyDome) {
        skyDome.material.map = currentEnvTex;
        skyDome.material.needsUpdate = true;
      }
      if (magicHalo) magicHalo.material.color.setHex(mt.haloColor);
      if (dustPoints) dustPoints.material.color.setHex(mt.moteColor);

      scene.background = new THREE.Color(th.bg);
      scene.fog = new THREE.FogExp2(th.fog, 0.013);
      dirLight.color.setHex(th.keyLight);
      rimLight.color.setHex(th.rimLight);
      if (hemiLight) hemiLight.color.set(th.aurora1);

      buildPieceMaterials(config.theme, config.material);

      while (boardGroup.children.length) boardGroup.remove(boardGroup.children[0]);
      squareMeshes = Array.from({ length: 8 }, () => Array(8).fill(null));

      const frameMesh = new THREE.Mesh(
        new THREE.BoxGeometry(9.0, 0.48, 9.0),
        new THREE.MeshStandardMaterial({ color: th.frame, metalness: 0.35, roughness: 0.4 })
      );
      frameMesh.position.y = -0.26; frameMesh.receiveShadow = true;
      boardGroup.add(frameMesh);

      const trimMesh = new THREE.Mesh(
        new THREE.BoxGeometry(9.12, 0.09, 9.12),
        new THREE.MeshStandardMaterial({ color: th.trim, metalness: 0.75, roughness: 0.22 })
      );
      trimMesh.position.y = -0.05;
      boardGroup.add(trimMesh);

      const fileTex = createCoordinateStripTexture(['a','b','c','d','e','f','g','h']);
      const rankTex = createCoordinateStripTexture(['8','7','6','5','4','3','2','1']);
      const coordMatF = new THREE.MeshBasicMaterial({ map: fileTex, transparent: true });
      const coordMatR = new THREE.MeshBasicMaterial({ map: rankTex, transparent: true });

      const southStrip = new THREE.Mesh(new THREE.PlaneGeometry(8, 0.42), coordMatF);
      southStrip.rotation.x = -Math.PI / 2; southStrip.position.set(0, 0.015, 4.24);
      boardGroup.add(southStrip);

      const northStrip = new THREE.Mesh(new THREE.PlaneGeometry(8, 0.42), coordMatF);
      northStrip.rotation.x = -Math.PI / 2; northStrip.rotation.z = Math.PI; northStrip.position.set(0, 0.015, -4.24);
      boardGroup.add(northStrip);

      const westStrip = new THREE.Mesh(new THREE.PlaneGeometry(8, 0.42), coordMatR);
      westStrip.rotation.x = -Math.PI / 2; westStrip.rotation.z = Math.PI / 2; westStrip.position.set(-4.24, 0.015, 0);
      boardGroup.add(westStrip);

      const lightTex = createProceduralSquareTexture(th.lightSq, false, themeName);
      const darkTex = createProceduralSquareTexture(th.darkSq, true, themeName);
      const lightMat = new THREE.MeshStandardMaterial({ map: lightTex, metalness: 0.12, roughness: 0.35 });
      const darkMat = new THREE.MeshStandardMaterial({ map: darkTex, metalness: 0.18, roughness: 0.32 });
      const sqGeo = new THREE.BoxGeometry(1, 0.08, 1);

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const isDark = (r + c) % 2 === 1;
          const sq = new THREE.Mesh(sqGeo, isDark ? darkMat : lightMat);
          sq.position.set(c - 3.5, -0.04, r - 3.5);
          sq.receiveShadow = true;
          sq.userData = { isSquare: true, r, c };
          boardGroup.add(sq);
          squareMeshes[r][c] = sq;
        }
      }

      syncPiecesFromBoard();
      renderBoardMarkers();
    }

    function syncPiecesFromBoard(customBoard) {
      const boardRef = customBoard || chess.board;
      while (piecesGroup.children.length) piecesGroup.remove(piecesGroup.children[0]);
      pieceMeshes.clear();
      activeAnimations = [];

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = boardRef[r][c];
          if (!p) continue;
          const mesh = buildPieceMesh(p.type, p.color, pieceMaterials);
          mesh.position.copy(boardToWorld(r, c));
          mesh.userData = { r, c, type: p.type, color: p.color };
          piecesGroup.add(mesh);
          pieceMeshes.set(r + ',' + c, mesh);
        }
      }
    }

    function replayToPly(targetPly) {
      if (activeBrilliant) return;
      const total = chess.history.length;
      if (total === 0) return;
      const clamped = Math.max(0, Math.min(total, targetPly));

      if (activeCinematic) clearCinematic();
      inspectPly = (clamped === total && !gameOver) ? null : clamped;

      const sim = new ChessGame();
      if (config.mode === 'puzzle') {
        const puz = PUZZLES[currentPuzzleIdx];
        sim.loadFen(puz.fen, puz.turn);
      } else {
        sim.reset();
      }
      for (let i = 0; i < clamped; i++) {
        sim.makeMoveRaw(chess.history[i].move);
      }

      lastMove = clamped > 0 ? chess.history[clamped - 1].move : null;
      selectedSq = null; legalMovesForSelected = []; hintMove = null;
      syncPiecesFromBoard(sim.board);
      renderBoardMarkers();
      updateGameHUD();

      const lbl = document.getElementById('inspect-banner-label');
      const banner = document.getElementById('inspect-banner');
      if (lbl) lbl.textContent = 'Move ' + clamped + ' / ' + total;
      if (banner && (gameOver || clamped < total)) banner.classList.remove('hidden');
      else if (banner && !gameOver && clamped === total) banner.classList.add('hidden');
    }

    function enterInspectBoardMode() {
      document.getElementById('modal-gameover').classList.add('hidden');
      clearCinematic();
      inspectPly = chess.history.length;
      lastMove = chess.history.length > 0 ? chess.history[chess.history.length - 1].move : null;
      syncPiecesFromBoard();
      renderBoardMarkers();
      updateGameHUD();
      const banner = document.getElementById('inspect-banner');
      const lbl = document.getElementById('inspect-banner-label');
      if (lbl) lbl.textContent = 'Inspecting (' + chess.history.length + ' moves)';
      if (banner) banner.classList.remove('hidden');
      const histSec = document.getElementById('move-history-section');
      if (histSec && window.innerWidth < 1024) {
        histSec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function spawnCaptureShards(worldPos, capturedColor) {
      if (fastFX) return;
      const mat = capturedColor === 'w' ? pieceMaterials.white : pieceMaterials.black;
      const shardGeo = new THREE.TetrahedronGeometry(0.11, 0);
      for (let i = 0; i < 18; i++) {
        const shard = new THREE.Mesh(shardGeo, mat);
        shard.position.set(worldPos.x + (Math.random() - 0.5) * 0.35, 0.35 + Math.random() * 0.55, worldPos.z + (Math.random() - 0.5) * 0.35);
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.6 + Math.random() * 2.8;
        fxGroup.add(shard);
        activeShards.push({
          mesh: shard,
          vx: Math.cos(angle) * speed, vy: 2.8 + Math.random() * 3.2, vz: Math.sin(angle) * speed,
          rx: (Math.random() - 0.5) * 12, ry: (Math.random() - 0.5) * 12,
          life: 0, maxLife: 0.72 + Math.random() * 0.25
        });
      }
      cameraShake = 0.12;
    }

    /* ---------- BRILLIANT / INTERESTING / PROMOTION / EN PASSANT CUT-SCENE ENGINE ---------- */
    let activeBrilliant = null;
    let pinnedMoveBadge = null; // { mesh, symbol: '!!' | '!?', cls: 'eval-brilliant' | 'eval-interesting' }
    let matchStats = { w: { brilliant: 0, interesting: 0 }, b: { brilliant: 0, interesting: 0 } };
    let inspectPly = null;

    const BRILLIANT_QUIPS = {
      n: ['Forking out of nowhere!', 'You peasant, Hold My Beer', 'Didn’t see the L-jump?'],
      q: ['You peasant, Hold My Beer', 'Bow before the Queen!', 'Calculated. Every line.'],
      r: ['AND HE SACRIFICES... THE ROOOOKKK!!', 'THE ROOOOKKK!!', 'Open file — coming through!'],
      b: ['Sniped across the diagonal!', 'Out of the shadows!', 'You peasant, Hold My Beer'],
      p: ['Never underestimate a pawn!', 'Giant slayer!', 'You peasant, Hold My Beer'],
      k: ['You peasant, Hold My Beer', 'I’ll handle this myself!', 'Royal takedown!']
    };

    const EN_PASSANT_QUIPS = [
      'Google En Passant! Holy hell!',
      'Passing by? Slaughtered in style!',
      'Drive-by pawn takedown!'
    ];

    const PROMOTION_QUIPS = {
      q: ['Glow-up complete! Bow to the new Queen!', 'You peasant, Hold My Beer — Queen mode!'],
      r: ['THE ROOOOKKK has entered the chat!', 'Straight files only — THE ROOOOK is born!'],
      b: ['Sniper unlocked! Diagonal dominance!', 'Promoted to long-range laser!'],
      n: ['Underpromotion flex! Neigh-sayers beware!', 'Plot twist — I chose the Knight!']
    };

    function classifySpecialMove(prevRecord) {
      if (fastFX || !prevRecord || prefersReducedMotion) return null;
      const m = prevRecord.move;
      const pieceType = prevRecord.piece.type;
      const attackerVal = PIECE_VALUES[pieceType] || 100;
      const victimVal = prevRecord.captured ? (PIECE_VALUES[prevRecord.captured.type] || 100) : 0;
      const inCheckNow = chess.isInCheck(chess.turn);
      const isTargetAttacked = chess.isSquareAttacked(m.tr, m.tc, chess.turn);

      // 1. En Passant Pawn Slaughter
      if (m.enPassant) {
        return {
          kind: 'en_passant',
          symbol: '!!',
          badgeText: '!! En Passant',
          badgeCls: '',
          quip: EN_PASSANT_QUIPS[Math.floor(Math.random() * EN_PASSANT_QUIPS.length)],
          isRookHype: false,
          opponentPov: false
        };
      }

      // 2. Pawn Promotion (unique per piece: Q, R, B, N)
      if (m.promo) {
        const pList = PROMOTION_QUIPS[m.promo] || PROMOTION_QUIPS.q;
        const promoLabels = { q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight' };
        return {
          kind: 'promotion',
          symbol: '!!',
          badgeText: '!! Promoted to ' + (promoLabels[m.promo] || 'Queen'),
          badgeCls: m.promo === 'r' ? 'badge-rook-pill' : '',
          quip: pList[Math.floor(Math.random() * pList.length)],
          isRookHype: m.promo === 'r',
          opponentPov: false
        };
      }

      // 3. Brilliant Capture (!!) — includes Rook taking important piece or Rook sacrifice
      const isRookImportantCapture = pieceType === 'r' && victimVal >= 300;
      const isRookSacrifice = (pieceType === 'r' && isTargetAttacked) || (prevRecord.captured && prevRecord.captured.type === 'r' && inCheckNow);

      if (prevRecord.captured && (inCheckNow || attackerVal < victimVal || victimVal >= 500 || isRookImportantCapture || config.mode === 'puzzle')) {
        const qList = BRILLIANT_QUIPS[pieceType] || BRILLIANT_QUIPS.q;
        return {
          kind: 'brilliant',
          symbol: '!!',
          badgeText: isRookImportantCapture || pieceType === 'r' ? '!! THE ROOOOK' : '!! Brilliant Move',
          badgeCls: pieceType === 'r' ? 'badge-rook-pill' : '',
          quip: qList[Math.floor(Math.random() * qList.length)],
          isRookHype: pieceType === 'r' || isRookSacrifice,
          opponentPov: false
        };
      }

      // 4. Interesting / Wild / Sacrifice Move (!?) — Could be Brilliant or a Blunder!
      // Zooms from the OTHER player's perspective saying "Let me cook."
      if ((isTargetAttacked && attackerVal >= 300) || (inCheckNow && !prevRecord.captured)) {
        return {
          kind: 'interesting',
          symbol: '!?',
          badgeText: pieceType === 'r' ? '!? THE ROOOOK' : '!? Interesting Move',
          badgeCls: pieceType === 'r' ? 'badge-rook-pill' : 'badge-interesting-pill',
          quip: pieceType === 'r' && isTargetAttacked ? 'THE ROOOOKKK!! Let me cook.' : 'Let me cook.',
          isRookHype: pieceType === 'r',
          opponentPov: true
        };
      }

      return null;
    }

    function hideComicBubble() {
      const bubble = document.getElementById('brilliant-comic-bubble');
      if (bubble) bubble.classList.remove('comic-show');
    }

    function hideMoveEvalBadge() {
      pinnedMoveBadge = null;
      const badge = document.getElementById('move-eval-badge');
      if (badge) badge.classList.remove('eval-show');
    }

    function clearBrilliantCutscene() {
      if (activeBrilliant) {
        if (activeBrilliant.auraRing) fxGroup.remove(activeBrilliant.auraRing);
        if (activeBrilliant.savedCam) {
          camState.targetTheta = activeBrilliant.savedCam.targetTheta;
          camState.targetLookX = activeBrilliant.savedCam.targetLookX;
          camState.targetLookY = activeBrilliant.savedCam.targetLookY;
          camState.targetLookZ = activeBrilliant.savedCam.targetLookZ;
          camState.targetRadius = activeBrilliant.savedCam.targetRadius;
          camState.targetPhi = activeBrilliant.savedCam.targetPhi;
        }
        activeBrilliant = null;
      }
      hideComicBubble();
      hideMoveEvalBadge();
    }

    function projectWorldToViewport(worldPos, yOffset) {
      const host = document.getElementById('game-canvas-host');
      if (!host || !camera) return null;
      const proj = worldPos.clone();
      proj.y += yOffset;
      proj.project(camera);
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || 400;
      return {
        px: (proj.x * 0.5 + 0.5) * w,
        py: (-proj.y * 0.5 + 0.5) * h,
        w, h,
        behind: proj.z > 1
      };
    }

    function positionComicBubbleAtWorld(worldPos) {
      const bubble = document.getElementById('brilliant-comic-bubble');
      const p = projectWorldToViewport(worldPos, 1.98);
      if (!bubble || !p) return;
      const px = Math.max(132, Math.min(p.w - 132, p.px));
      const py = Math.max(105, Math.min(p.h - 45, p.py));
      bubble.style.left = px + 'px';
      bubble.style.top = py + 'px';
    }

    function updatePinnedMoveBadge() {
      const badge = document.getElementById('move-eval-badge');
      if (!badge) return;
      if (!pinnedMoveBadge || !pinnedMoveBadge.mesh || activeView !== 'game') {
        badge.classList.remove('eval-show');
        return;
      }
      const p = projectWorldToViewport(pinnedMoveBadge.mesh.position, 1.38);
      if (!p || p.behind) {
        badge.classList.remove('eval-show');
        return;
      }
      badge.textContent = pinnedMoveBadge.symbol;
      badge.className = 'eval-show ' + pinnedMoveBadge.cls;
      badge.style.left = Math.max(24, Math.min(p.w - 24, p.px + 22)) + 'px';
      badge.style.top = Math.max(24, Math.min(p.h - 24, p.py - 8)) + 'px';
    }

    function spawnBrilliantImpactFX(worldPos, capturedColor) {
      spawnCaptureShards(worldPos, capturedColor);
      const sparkColors = [0x22d3ee, 0xfacc15, 0x38bdf8, 0xffffff];
      const sparkGeo = new THREE.OctahedronGeometry(0.09, 0);
      for (let i = 0; i < 20; i++) {
        const spark = new THREE.Mesh(
          sparkGeo,
          new THREE.MeshBasicMaterial({ color: sparkColors[i % sparkColors.length], transparent: true, opacity: 0.95 })
        );
        spark.position.set(worldPos.x, 0.55, worldPos.z);
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.4 + Math.random() * 3.8;
        fxGroup.add(spark);
        activeShards.push({
          mesh: spark,
          vx: Math.cos(ang) * spd, vy: 3.4 + Math.random() * 3.6, vz: Math.sin(ang) * spd,
          rx: (Math.random() - 0.5) * 14, ry: (Math.random() - 0.5) * 14,
          life: 0, maxLife: 0.68 + Math.random() * 0.25
        });
      }
      cameraShake = 0.24;
    }

    function updateBrilliantCutscene(dt) {
      updatePinnedMoveBadge();
      const b = activeBrilliant;
      if (!b) return;
      b.elapsed += dt;

      if (b.elapsed < 1.1) {
        // Phase A: Piece Hero Action + Comic Speech Cloud + !! / !? Sign
        const p = b.elapsed / 1.1;
        const m = b.movingMesh;
        const type = b.pieceType;
        if (type === 'n') {
          m.position.y = Math.sin(p * Math.PI) * 0.95;
          m.rotation.y = b.baseRotY + p * Math.PI * 2;
          m.rotation.x = -Math.sin(p * Math.PI) * 0.34;
        } else if (type === 'q') {
          m.position.y = Math.sin(p * Math.PI) * 0.72;
          m.rotation.y = b.baseRotY + p * Math.PI * 4;
          m.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.14);
        } else if (type === 'r') {
          m.position.x = b.startPos.x + (Math.random() - 0.5) * 0.09 * (1 - p * 0.4);
          m.position.z = b.startPos.z + (Math.random() - 0.5) * 0.09 * (1 - p * 0.4);
          m.position.y = Math.sin(p * Math.PI) * 0.54;
          m.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.15);
        } else if (type === 'b') {
          m.position.y = Math.sin(p * Math.PI) * 0.55;
          m.rotation.y = b.baseRotY + p * Math.PI * 2;
          m.rotation.z = Math.sin(p * Math.PI * 2) * 0.22;
        } else if (type === 'p') {
          m.position.y = Math.abs(Math.sin(p * Math.PI * 2)) * 0.54;
          m.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.22);
        } else {
          m.position.y = Math.sin(p * Math.PI) * 0.48;
          m.rotation.y = b.baseRotY + Math.sin(p * Math.PI * 2) * 0.5;
          m.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.14);
        }

        if (b.auraRing) {
          const rs = 1 + p * 1.4;
          b.auraRing.scale.set(rs, rs, 1);
          b.auraRing.rotation.z += dt * 4.5;
          b.auraRing.material.opacity = 0.85 * (1 - p * 0.35);
        }
        positionComicBubbleAtWorld(m.position);
      } else {
        // Phase B: Takedown Lunge & Capture / Arrival!
        if (!b.lungeStarted) {
          b.lungeStarted = true;
          b.movingMesh.rotation.set(0, b.baseRotY, 0);
          b.movingMesh.scale.setScalar(1);
          if (b.auraRing) { fxGroup.remove(b.auraRing); b.auraRing = null; }
        }
        const lp = Math.min(1, (b.elapsed - 1.1) / 0.34);
        const ease = lp * lp * (3 - 2 * lp);
        b.movingMesh.position.lerpVectors(b.startPos, b.endPos, ease);
        b.movingMesh.position.y = Math.sin(lp * Math.PI) * (b.pieceType === 'n' ? 1.4 : 0.72);
        positionComicBubbleAtWorld(b.movingMesh.position);

        if (lp >= 1) {
          b.movingMesh.position.copy(b.endPos);
          b.movingMesh.rotation.set(0, b.baseRotY, 0);
          b.movingMesh.scale.setScalar(1);

          if (b.capMesh) {
            spawnBrilliantImpactFX(b.capPos, b.capturedColor);
            SoundFX.capture();
            if (b.capMesh.parent) b.capMesh.parent.remove(b.capMesh);
            piecesGroup.remove(b.capMesh);
            // Only delete capKey from pieceMeshes if it still points to the captured mesh (e.g. en passant),
            // NEVER delete the newly arrived movingMesh!
            if (pieceMeshes.get(b.capKey) === b.capMesh) {
              pieceMeshes.delete(b.capKey);
            }
          }

          let finalMesh = b.movingMesh;
          if (b.promo) {
            piecesGroup.remove(b.movingMesh);
            const newMesh = buildPieceMesh(b.promo, b.pieceColor, pieceMaterials);
            newMesh.position.copy(b.endPos);
            newMesh.userData = { r: b.tr, c: b.tc, type: b.promo, color: b.pieceColor };
            piecesGroup.add(newMesh);
            pieceMeshes.set(b.tr + ',' + b.tc, newMesh);
            finalMesh = newMesh;
          } else {
            pieceMeshes.set(b.tr + ',' + b.tc, b.movingMesh);
          }

          // Safety sweep: remove any orphaned meshes in piecesGroup not tracked in pieceMeshes
          const tracked = new Set(pieceMeshes.values());
          for (let i = piecesGroup.children.length - 1; i >= 0; i--) {
            if (!tracked.has(piecesGroup.children[i])) {
              piecesGroup.remove(piecesGroup.children[i]);
            }
          }

          // Keep the !! / !? badge pinned on the piece after cut-scene!
          if (pinnedMoveBadge) pinnedMoveBadge.mesh = finalMesh;

          // Restore camera smoothly (including targetTheta if opponent POV was used)
          if (b.savedCam) {
            camState.targetTheta = b.savedCam.targetTheta;
            camState.targetLookX = b.savedCam.targetLookX;
            camState.targetLookY = b.savedCam.targetLookY;
            camState.targetLookZ = b.savedCam.targetLookZ;
            camState.targetRadius = b.savedCam.targetRadius;
            camState.targetPhi = b.savedCam.targetPhi;
          }
          hideComicBubble();
          const cb = b.onDone;
          activeBrilliant = null;
          if (cb) cb();
        }
      }
    }

    function animateMoveIn3D(prevRecord, onDone) {
      const m = prevRecord.move;
      const movingMesh = pieceMeshes.get(m.fr + ',' + m.fc);
      const dur = fastFX ? 0.08 : 0.26;

      // Clear any previous pinned !! / !? sign on new move
      hideMoveEvalBadge();

      if (!movingMesh) { syncPiecesFromBoard(); if (onDone) onDone(); return; }

      const startPos = boardToWorld(m.fr, m.fc);
      const endPos = boardToWorld(m.tr, m.tc);

      // Check for Special Cut-Scene (En Passant / Promotion / Brilliant !! / Interesting !?)
      const special = classifySpecialMove(prevRecord);
      if (special) {
        const capR = m.enPassant ? m.fr : m.tr;
        const capC = m.tc;
        const capKey = capR + ',' + capC;
        const capMesh = prevRecord.captured ? pieceMeshes.get(capKey) : null;
        const capPos = boardToWorld(capR, capC);

        pieceMeshes.delete(m.fr + ',' + m.fc);
        pieceMeshes.set(m.tr + ',' + m.tc, movingMesh);
        movingMesh.userData.r = m.tr;
        movingMesh.userData.c = m.tc;

        const savedCam = {
          targetTheta: camState.targetTheta,
          targetLookX: camState.targetLookX,
          targetLookY: camState.targetLookY,
          targetLookZ: camState.targetLookZ,
          targetRadius: camState.targetRadius,
          targetPhi: camState.targetPhi
        };

        const midX = (startPos.x + endPos.x) * 0.5;
        const midZ = (startPos.z + endPos.z) * 0.5;
        camState.targetLookX = special.opponentPov ? startPos.x : midX;
        camState.targetLookY = 0.80;
        camState.targetLookZ = special.opponentPov ? startPos.z : midZ;
        camState.targetRadius = special.opponentPov ? 5.8 : 6.4;
        camState.targetPhi = special.opponentPov ? 0.94 : 0.96;
        if (special.opponentPov) {
          // Zoom to the piece from the OTHER player's perspective!
          camState.targetTheta = savedCam.targetTheta + Math.PI;
        }

        const ringColor = special.isRookHype ? 0xf97316 : (special.symbol === '!?' ? 0x6366f1 : 0x1baca6);
        const auraRing = new THREE.Mesh(
          new THREE.RingGeometry(0.35, 0.56, 28),
          new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.88, side: THREE.DoubleSide })
        );
        auraRing.rotation.x = -Math.PI / 2;
        auraRing.position.set(startPos.x, 0.04, startPos.z);
        fxGroup.add(auraRing);

        // Update Comic Speech Cloud + Floating !! / !? Sign
        const badgePillEl = document.getElementById('brilliant-comic-badge');
        const textEl = document.getElementById('brilliant-comic-text');
        const bubbleEl = document.getElementById('brilliant-comic-bubble');
        if (badgePillEl) {
          badgePillEl.textContent = special.badgeText;
          badgePillEl.className = 'comic-cloud-badge ' + special.badgeCls;
        }
        if (textEl) textEl.textContent = special.quip;
        positionComicBubbleAtWorld(startPos);
        if (bubbleEl) bubbleEl.classList.add('comic-show');

        const moverCol = prevRecord.piece.color;
        if (matchStats[moverCol]) {
          if (special.symbol === '!!') matchStats[moverCol].brilliant += 1;
          else if (special.symbol === '!?') matchStats[moverCol].interesting += 1;
        }
        pinnedMoveBadge = {
          mesh: movingMesh,
          symbol: special.symbol,
          cls: special.symbol === '!?' ? 'eval-interesting' : 'eval-brilliant'
        };
        updatePinnedMoveBadge();

        if (special.isRookHype) SoundFX.theRook();
        else if (special.symbol === '!?') SoundFX.interestingMove();
        else SoundFX.brilliantMove();

        activeBrilliant = {
          movingMesh,
          pieceType: prevRecord.piece.type,
          pieceColor: prevRecord.piece.color,
          baseRotY: movingMesh.rotation.y,
          startPos, endPos,
          capKey, capMesh, capPos,
          capturedColor: prevRecord.captured ? prevRecord.captured.color : null,
          promo: m.promo,
          tr: m.tr, tc: m.tc,
          auraRing, savedCam,
          elapsed: 0,
          lungeStarted: false,
          onDone
        };
        return;
      }

      // Even on normal capture of a Rook, trigger the iconic THE ROOOOK sound!
      if (prevRecord.captured && prevRecord.captured.type === 'r' && !fastFX) {
        SoundFX.theRook();
      }

      if (prevRecord.captured) {
        const capR = m.enPassant ? m.fr : m.tr;
        const capC = m.tc;
        const capKey = capR + ',' + capC;
        const capMesh = pieceMeshes.get(capKey);
        if (capMesh && capMesh !== movingMesh) {
          spawnCaptureShards(boardToWorld(capR, capC), prevRecord.captured.color);
          if (capMesh.parent) capMesh.parent.remove(capMesh);
          piecesGroup.remove(capMesh);
          pieceMeshes.delete(capKey);
        }
      }

      pieceMeshes.delete(m.fr + ',' + m.fc);
      pieceMeshes.set(m.tr + ',' + m.tc, movingMesh);
      movingMesh.userData.r = m.tr;
      movingMesh.userData.c = m.tc;

      const hopHeight = prevRecord.piece.type === 'n' ? 1.15 : (fastFX ? 0.12 : 0.34);

      activeAnimations.push({
        mesh: movingMesh, startPos, endPos, hopHeight, t: 0, dur,
        onComplete: () => {
          if (m.promo) {
            piecesGroup.remove(movingMesh);
            const newMesh = buildPieceMesh(m.promo, prevRecord.piece.color, pieceMaterials);
            newMesh.position.copy(endPos);
            newMesh.userData = { r: m.tr, c: m.tc, type: m.promo, color: prevRecord.piece.color };
            piecesGroup.add(newMesh);
            pieceMeshes.set(m.tr + ',' + m.tc, newMesh);
          }
          if (onDone) onDone();
        }
      });

      if (m.castle) {
        const rFromC = m.castle === 'K' ? 7 : 0;
        const rToC = m.castle === 'K' ? 5 : 3;
        const rookMesh = pieceMeshes.get(m.tr + ',' + rFromC);
        if (rookMesh) {
          pieceMeshes.delete(m.tr + ',' + rFromC);
          pieceMeshes.set(m.tr + ',' + rToC, rookMesh);
          rookMesh.userData.c = rToC;
          activeAnimations.push({ mesh: rookMesh, startPos: boardToWorld(m.tr, rFromC), endPos: boardToWorld(m.tr, rToC), hopHeight: 0.24, t: 0, dur });
        }
      }
    }

    function renderBoardMarkers() {
      while (markersGroup.children.length) markersGroup.remove(markersGroup.children[0]);
      if (activeView !== 'game') return;

      const planeGeo = new THREE.PlaneGeometry(0.94, 0.94);
      function addSquareGlow(r, c, hex, opacity) {
        const m = new THREE.Mesh(planeGeo, new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity, depthWrite: false }));
        m.rotation.x = -Math.PI / 2;
        m.position.set(c - 3.5, 0.012, r - 3.5);
        markersGroup.add(m);
      }

      if (lastMove) { addSquareGlow(lastMove.fr, lastMove.fc, 0xeab308, 0.26); addSquareGlow(lastMove.tr, lastMove.tc, 0xeab308, 0.40); }
      if (hintMove) { addSquareGlow(hintMove.fr, hintMove.fc, 0x38bdf8, 0.48); addSquareGlow(hintMove.tr, hintMove.tc, 0x38bdf8, 0.64); }
      if (chess.isInCheck(chess.turn)) {
        const k = chess.findKing(chess.turn);
        if (k) addSquareGlow(k.r, k.c, 0xf43f5e, 0.62);
      }

      if (selectedSq) {
        addSquareGlow(selectedSq.r, selectedSq.c, 0xfde047, 0.46);
        const dotGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.03, 18);
        const ringGeo = new THREE.RingGeometry(0.32, 0.43, 24);
        const seen = new Set();

        for (const m of legalMovesForSelected) {
          const key = m.tr + ',' + m.tc;
          if (seen.has(key)) continue;
          seen.add(key);
          if (m.capture) {
            const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
            ring.rotation.x = -Math.PI / 2;
            ring.position.set(m.tc - 3.5, 0.025, m.tr - 3.5);
            markersGroup.add(ring);
          } else {
            const dot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.82 }));
            dot.position.set(m.tc - 3.5, 0.025, m.tr - 3.5);
            markersGroup.add(dot);
          }
        }
      }
    }

    function setCameraPreset(preset) {
      resetCameraLook();
      const baseTheta = flipped ? Math.PI : 0;
      if (preset === 'otb') { camState.targetTheta = baseTheta; camState.targetPhi = 0.78; camState.targetRadius = 11.4; }
      else if (preset === 'low') { camState.targetTheta = baseTheta + 0.24; camState.targetPhi = 1.08; camState.targetRadius = 10.6; }
      else if (preset === 'top') { camState.targetTheta = baseTheta; camState.targetPhi = 0.12; camState.targetRadius = 12.6; }
      document.querySelectorAll('.cam-preset-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.camPreset === preset));
    }

    function resetCameraLook() {
      camState.targetLookX = 0;
      camState.targetLookY = 0.25;
      camState.targetLookZ = 0;
    }

    function updateCameraPosition() {
      camState.theta += (camState.targetTheta - camState.theta) * 0.10;
      camState.phi += (camState.targetPhi - camState.phi) * 0.10;
      camState.radius += (camState.targetRadius - camState.radius) * 0.10;
      camState.lookX += (camState.targetLookX - camState.lookX) * 0.10;
      camState.lookY += (camState.targetLookY - camState.lookY) * 0.10;
      camState.lookZ += (camState.targetLookZ - camState.lookZ) * 0.10;

      const sinPhi = Math.sin(camState.phi);
      let x = camState.lookX + camState.radius * sinPhi * Math.sin(camState.theta);
      let y = camState.lookY + camState.radius * Math.cos(camState.phi);
      let z = camState.lookZ + camState.radius * sinPhi * Math.cos(camState.theta);

      if (cameraShake > 0.002) {
        x += (Math.random() - 0.5) * cameraShake;
        y += (Math.random() - 0.5) * cameraShake;
        cameraShake *= 0.86;
      } else { cameraShake = 0; }

      camera.position.set(x, Math.max(0.6, y), z);
      camera.lookAt(camState.lookX, camState.lookY, camState.lookZ);
    }

    /* ---------- CINEMATIC DEFEAT ENGINE (Fortress Collapse + Heaven Souls / Hellfire Hands) ---------- */
    function clearCinematic() {
      clearBrilliantCutscene();
      if (activeCinematic && activeCinematic.group) {
        scene.remove(activeCinematic.group);
      }
      activeCinematic = null;
      resetCameraLook();
    }

    function buildHellfireHandMesh() {
      const hand = new THREE.Group();
      const skinMat = new THREE.MeshStandardMaterial({
        color: 0x1b0806,
        emissive: 0x6b1408,
        emissiveIntensity: 0.85,
        roughness: 0.52,
        metalness: 0.42
      });
      const magmaMat = new THREE.MeshStandardMaterial({
        color: 0xff6b00,
        emissive: 0xff3b00,
        emissiveIntensity: 1.65,
        roughness: 0.25,
        metalness: 0.1
      });

      // Solid muscular forearm extending into fiery abyss
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.30, 2.8, 12), skinMat);
      arm.rotation.z = Math.PI / 2;
      arm.position.set(-1.55, 0, 0);
      arm.castShadow = true;
      hand.add(arm);

      // Glowing magma vein rings embedded along forearm
      for (let v = 0; v < 3; v++) {
        const vein = new THREE.Mesh(new THREE.TorusGeometry(0.21 + v * 0.025, 0.026, 8, 16), magmaMat);
        vein.rotation.y = Math.PI / 2;
        vein.position.set(-0.55 - v * 0.55, 0, 0);
        hand.add(vein);
      }

      // Solid wrist joint
      const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), skinMat);
      wrist.scale.set(1.1, 0.85, 1.15);
      wrist.position.set(-0.24, 0, 0);
      hand.add(wrist);

      // Solid sculpted palm + back-of-hand magma plate
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.22, 0.52), skinMat);
      palm.position.set(0.04, 0, 0);
      palm.castShadow = true;
      hand.add(palm);

      const palmCore = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), magmaMat);
      palmCore.scale.set(1.2, 0.45, 1.25);
      palmCore.position.set(0.02, 0.09, 0);
      hand.add(palmCore);

      // 5 Solid Articulated Clawed Fingers (can open & clench!)
      const fingers = [];
      const fingerSpecs = [
        { x: 0.28, y: 0.03, z: -0.20, len: 0.30, isThumb: false },
        { x: 0.30, y: 0.04, z: -0.07, len: 0.34, isThumb: false },
        { x: 0.30, y: 0.04, z:  0.07, len: 0.33, isThumb: false },
        { x: 0.27, y: 0.03, z:  0.20, len: 0.27, isThumb: false },
        { x: 0.08, y: -0.04, z: 0.28, len: 0.26, isThumb: true }
      ];

      fingerSpecs.forEach((sp) => {
        const pivot = new THREE.Group();
        pivot.position.set(sp.x, sp.y, sp.z);
        if (sp.isThumb) pivot.rotation.y = -0.68;

        const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), skinMat);
        pivot.add(knuckle);

        const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.060, sp.len, 9), skinMat);
        seg1.rotation.z = -Math.PI / 2;
        seg1.position.set(sp.len * 0.5, 0, 0);
        pivot.add(seg1);

        const midJoint = new THREE.Group();
        midJoint.position.set(sp.len, 0, 0);
        const midKnob = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), skinMat);
        midJoint.add(midKnob);

        const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.046, sp.len * 0.78, 8), skinMat);
        seg2.rotation.z = -Math.PI / 2;
        seg2.position.set(sp.len * 0.39, 0, 0);
        midJoint.add(seg2);

        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.24, 8), magmaMat);
        claw.rotation.z = -Math.PI / 2;
        claw.position.set(sp.len * 0.78 + 0.10, -0.01, 0);
        midJoint.add(claw);

        pivot.add(midJoint);
        hand.add(pivot);
        fingers.push({ pivot, midJoint, isThumb: sp.isThumb });
      });

      hand.userData.fingers = fingers;
      return hand;
    }

    function setHandCurl(hand, curl) {
      const fingers = hand.userData && hand.userData.fingers;
      if (!fingers) return;
      for (const f of fingers) {
        if (f.isThumb) {
          f.pivot.rotation.z = 0.25 - curl * 0.72;
          f.midJoint.rotation.z = -0.18 - curl * 0.65;
        } else {
          f.pivot.rotation.z = 0.28 - curl * 1.02;
          f.midJoint.rotation.z = -0.15 - curl * 0.92;
        }
      }
    }

    function buildPieceSoulMesh(pieceType, isHeaven) {
      const soul = new THREE.Group();
      const ghostMat = new THREE.MeshStandardMaterial({
        color: isHeaven ? 0xfef9c3 : 0xf43f5e,
        emissive: isHeaven ? 0x7dd3fc : 0xc026d3,
        emissiveIntensity: isHeaven ? 1.35 : 1.45,
        transparent: true,
        opacity: 0.76,
        roughness: 0.15,
        metalness: 0.1,
        depthWrite: false
      });
      const ghostPiece = buildPieceMesh(pieceType || 'p', isHeaven ? 'w' : 'b', { white: ghostMat, black: ghostMat });
      ghostPiece.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = false;
          child.receiveShadow = false;
        }
      });
      soul.add(ghostPiece);

      if (isHeaven) {
        const halo = new THREE.Mesh(
          new THREE.TorusGeometry(0.28, 0.032, 10, 24),
          new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 })
        );
        halo.rotation.x = Math.PI / 2;
        halo.position.y = pieceType === 'q' || pieceType === 'k' ? 1.56 : (pieceType === 'b' || pieceType === 'n' ? 1.35 : 1.10);
        soul.add(halo);
      } else {
        const aura = new THREE.Mesh(
          new THREE.SphereGeometry(0.36, 14, 14),
          new THREE.MeshBasicMaterial({ color: 0xff3b00, transparent: true, opacity: 0.34, depthWrite: false })
        );
        aura.position.y = 0.55;
        soul.add(aura);
      }
      return soul;
    }

    function playDefeatCinematic(losingColor, title, subtitle, meta) {
      clearCinematic();
      const kingSq = chess.findKing(losingColor);
      const kingWorld = kingSq ? boardToWorld(kingSq.r, kingSq.c) : new THREE.Vector3(0, 0, 0);
      const kingKey = kingSq ? (kingSq.r + ',' + kingSq.c) : null;
      const kingMesh = kingKey ? pieceMeshes.get(kingKey) : null;

      const cGroup = new THREE.Group();
      scene.add(cGroup);

      // Fracture ring beneath losing King
      const crackRing = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.52, 28),
        new THREE.MeshBasicMaterial({
          color: losingColor === 'w' ? 0xfef08a : 0xff4500,
          transparent: true, opacity: 0.85, side: THREE.DoubleSide
        })
      );
      crackRing.rotation.x = -Math.PI / 2;
      crackRing.position.set(kingWorld.x, 0.03, kingWorld.z);
      cGroup.add(crackRing);

      // Focus camera tightly onto the losing King
      camState.targetLookX = kingWorld.x;
      camState.targetLookY = 0.85;
      camState.targetLookZ = kingWorld.z;
      camState.targetRadius = 5.4;
      camState.targetPhi = 1.02;

      activeCinematic = {
        losingColor, title, subtitle, meta: meta || null,
        kingWorld, kingKey, kingMesh, crackRing,
        group: cGroup,
        elapsed: 0,
        phase2Done: false,
        phase3Done: false,
        finished: false,
        rubble: [],
        shockRing: null,
        souls: [],
        hands: [],
        beams: [],
        particles: []
      };
    }

    function updateDefeatCinematic(dt) {
      const c = activeCinematic;
      if (!c || c.finished) return;
      c.elapsed += dt;

      // Phase 1 (0 - 0.95s): Trembling King & glowing fracture ring
      if (c.elapsed < 0.95) {
        const intensity = (c.elapsed / 0.95) * 0.12;
        if (c.kingMesh) {
          c.kingMesh.position.x = c.kingWorld.x + (Math.random() - 0.5) * intensity;
          c.kingMesh.position.z = c.kingWorld.z + (Math.random() - 0.5) * intensity;
          c.kingMesh.rotation.z = (Math.random() - 0.5) * intensity * 1.6;
        }
        const s = 1 + c.elapsed * 1.1;
        c.crackRing.scale.set(s, s, 1);
      }

      // Phase 2 trigger (0.95s): Fallen Fortress Explosion!
      if (c.elapsed >= 0.95 && !c.phase2Done) {
        c.phase2Done = true;
        SoundFX.fortressCollapse();
        cameraShake = 0.30;
        c.crackRing.visible = false;

        if (c.kingMesh) {
          piecesGroup.remove(c.kingMesh);
          if (c.kingKey) pieceMeshes.delete(c.kingKey);
        }

        const baseMat = c.losingColor === 'w' ? pieceMaterials.white : pieceMaterials.black;
        const stoneMat = new THREE.MeshStandardMaterial({
          color: c.losingColor === 'w' ? 0xd6d3d1 : 0x27272a, roughness: 0.78, metalness: 0.15
        });

        // 40 heavy fortress masonry blocks & broken turret chunks
        for (let i = 0; i < 40; i++) {
          const w = 0.10 + Math.random() * 0.18;
          const h = 0.08 + Math.random() * 0.16;
          const d = 0.10 + Math.random() * 0.18;
          const chunk = new THREE.Mesh(
            new THREE.BoxGeometry(w, h, d),
            i % 3 === 0 ? stoneMat : baseMat
          );
          chunk.position.set(
            c.kingWorld.x + (Math.random() - 0.5) * 0.42,
            0.20 + Math.random() * 1.25,
            c.kingWorld.z + (Math.random() - 0.5) * 0.42
          );
          chunk.castShadow = true;
          const ang = Math.random() * Math.PI * 2;
          const spd = 1.4 + Math.random() * 3.4;
          c.group.add(chunk);
          c.rubble.push({
            mesh: chunk,
            vx: Math.cos(ang) * spd,
            vy: 2.2 + Math.random() * 4.4,
            vz: Math.sin(ang) * spd,
            rx: (Math.random() - 0.5) * 10,
            ry: (Math.random() - 0.5) * 10,
            rz: (Math.random() - 0.5) * 10
          });
        }

        // Expanding fortress collapse shockwave ring
        const shock = new THREE.Mesh(
          new THREE.RingGeometry(0.25, 0.48, 32),
          new THREE.MeshBasicMaterial({
            color: c.losingColor === 'w' ? 0xfde68a : 0xff4500,
            transparent: true, opacity: 0.9, side: THREE.DoubleSide
          })
        );
        shock.rotation.x = -Math.PI / 2;
        shock.position.set(c.kingWorld.x, 0.04, c.kingWorld.z);
        c.group.add(shock);
        c.shockRing = shock;
      }

      // Animate fortress rubble physics with bounce
      for (const r of c.rubble) {
        r.vy -= 13.5 * dt;
        r.mesh.position.x += r.vx * dt;
        r.mesh.position.y += r.vy * dt;
        r.mesh.position.z += r.vz * dt;
        if (r.mesh.position.y < 0.06) {
          r.mesh.position.y = 0.06;
          r.vy = -r.vy * 0.36;
          r.vx *= 0.72;
          r.vz *= 0.72;
          r.rx *= 0.7; r.ry *= 0.7; r.rz *= 0.7;
        }
        r.mesh.rotation.x += r.rx * dt;
        r.mesh.rotation.y += r.ry * dt;
        r.mesh.rotation.z += r.rz * dt;
      }
      if (c.shockRing) {
        c.shockRing.scale.x += dt * 7.5;
        c.shockRing.scale.y += dt * 7.5;
        c.shockRing.material.opacity = Math.max(0, c.shockRing.material.opacity - dt * 1.1);
      }

      // Phase 3 trigger (2.1s): Remaining losing pieces' souls (Heaven Ascension vs Hellfire Hands)
      if (c.elapsed >= 2.1 && !c.phase3Done) {
        c.phase3Done = true;
        // Pull camera back to frame whole board
        camState.targetLookX = 0;
        camState.targetLookY = 1.0;
        camState.targetLookZ = 0;
        camState.targetRadius = 11.8;
        camState.targetPhi = 0.86;

        const remaining = [];
        pieceMeshes.forEach((mesh) => {
          if (mesh.userData && mesh.userData.color === c.losingColor) {
            remaining.push(mesh);
          }
        });

        if (c.losingColor === 'w') {
          // WHITE LOSES -> Exact-Count, Exact-Position Piece Souls Ascend to Heaven
          SoundFX.heavenAscend();

          // Heavenly portal ring high above the board
          const portal = new THREE.Mesh(
            new THREE.TorusGeometry(2.6, 0.09, 12, 48),
            new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.72 })
          );
          portal.rotation.x = Math.PI / 2;
          portal.position.set(0, 7.6, 0);
          c.group.add(portal);
          c.beams.push(portal);

          // Sort surviving White pieces outward from the fallen King's square
          remaining.sort((a, b) => a.position.distanceTo(c.kingWorld) - b.position.distanceTo(c.kingWorld));

          const targets = remaining.length > 0
            ? remaining.map(m => ({ mesh: m, x: m.position.x, z: m.position.z, type: m.userData.type || 'p' }))
            : [{ mesh: null, x: c.kingWorld.x, z: c.kingWorld.z, type: 'k' }];

          const fadedStoneMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9, metalness: 0.05 });

          targets.forEach((item, idx) => {
            // Individual celestial light beam directly on this piece's exact square
            const beam = new THREE.Mesh(
              new THREE.CylinderGeometry(0.28, 0.44, 8.6, 16, 1, true),
              new THREE.MeshBasicMaterial({ color: 0xfef9c3, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
            );
            beam.position.set(item.x, 4.3, item.z);
            c.group.add(beam);
            c.beams.push(beam);

            // Exact piece-shaped luminous soul emerging from the piece's body
            const soul = buildPieceSoulMesh(item.type, true);
            soul.position.set(item.x, 0.05, item.z);
            c.group.add(soul);

            c.souls.push({
              mesh: soul,
              bodyMesh: item.mesh,
              beam,
              fadedMat: fadedStoneMat,
              fadedApplied: false,
              originX: item.x,
              originZ: item.z,
              delay: idx * Math.min(0.11, 0.85 / Math.max(1, targets.length)),
              phase: idx * 0.9
            });
          });
        } else {
          // BLACK LOSES -> Solid Sculpted Hellfire Hands emerge from nearest edges and seize EVERY exact Black piece!
          SoundFX.hellfireClaim();

          // Sort surviving Black pieces from outer files inward so hands sweep in cleanly
          remaining.sort((a, b) => Math.abs(b.position.x) - Math.abs(a.position.x));

          const targets = remaining.length > 0
            ? remaining.map(m => ({ mesh: m, x: m.position.x, z: m.position.z, type: m.userData.type || 'p' }))
            : [{ mesh: null, x: c.kingWorld.x, z: c.kingWorld.z, type: 'k' }];

          targets.forEach((item, idx) => {
            const side = item.x >= 0 ? 1 : -1;
            const startX = side * 6.2;

            // Glowing fiery fissure at board edge where the hand breaks through
            const fissure = new THREE.Mesh(
              new THREE.RingGeometry(0.18, 0.48, 18),
              new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
            );
            fissure.rotation.x = -Math.PI / 2;
            fissure.position.set(side * 4.55, 0.05, item.z);
            c.group.add(fissure);
            c.beams.push(fissure);

            const hand = buildHellfireHandMesh();
            hand.position.set(startX, 0.55, item.z);
            hand.rotation.y = side > 0 ? Math.PI : 0;
            setHandCurl(hand, 0.0);
            c.group.add(hand);

            const soul = buildPieceSoulMesh(item.type, false);
            soul.position.set(item.x, 0.05, item.z);
            soul.visible = false;
            c.group.add(soul);

            c.hands.push({
              hand,
              soul,
              bodyMesh: item.mesh,
              side,
              startX,
              targetX: item.x,
              targetZ: item.z,
              delay: idx * Math.min(0.12, 0.90 / Math.max(1, targets.length)),
              grabbed: false
            });
          });
        }
      }

      // Animate Phase 3 Souls & Hellfire Hands
      if (c.phase3Done) {
        const p3t = c.elapsed - 2.1;

        if (c.losingColor === 'w') {
          for (const s of c.souls) {
            const lt = Math.max(0, p3t - s.delay);
            if (lt <= 0) continue;

            // Turn physical piece to lifeless stone as soul detaches
            if (!s.fadedApplied && lt > 0.12 && s.bodyMesh) {
              s.fadedApplied = true;
              s.bodyMesh.traverse((ch) => { if (ch.isMesh) ch.material = s.fadedMat; });
            }

            // Smoothly spiral upward from exact square toward heavenly portal
            const rise = Math.pow(lt, 1.18) * 2.55;
            const pullToCenter = Math.min(0.55, lt * 0.18);
            const swirl = Math.min(0.24, lt * 0.15);
            s.mesh.position.y = 0.08 + rise;
            s.mesh.position.x = s.originX * (1 - pullToCenter) + Math.sin(lt * 3.4 + s.phase) * swirl;
            s.mesh.position.z = s.originZ * (1 - pullToCenter) + Math.cos(lt * 3.4 + s.phase) * swirl;
            s.mesh.rotation.y += dt * 2.2;
            if (s.beam) s.beam.material.opacity = Math.max(0, 0.18 - lt * 0.055);
          }

          // Spawn golden ascending heaven sparkles directly from each ascending soul
          if (Math.random() < 0.85 && c.souls.length > 0) {
            const src = c.souls[Math.floor(Math.random() * c.souls.length)];
            const sp = new THREE.Mesh(
              new THREE.OctahedronGeometry(0.065, 0),
              new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.92 })
            );
            sp.position.set(
              src.mesh.position.x + (Math.random() - 0.5) * 0.25,
              src.mesh.position.y + 0.4,
              src.mesh.position.z + (Math.random() - 0.5) * 0.25
            );
            c.group.add(sp);
            c.particles.push({ mesh: sp, vx: (Math.random() - 0.5) * 0.5, vy: 1.5 + Math.random() * 1.4, vz: (Math.random() - 0.5) * 0.5, life: 0, maxLife: 0.85 });
          }
        } else {
          for (const h of c.hands) {
            const lt = Math.max(0, p3t - h.delay);
            if (lt <= 0) continue;

            if (lt < 0.72) {
              // Stage 1: Reach cleanly to the exact Black piece's position with claws open
              const k = Math.min(1, lt / 0.72);
              const ease = 1 - Math.pow(1 - k, 3);
              const reachTargetX = h.targetX + h.side * 0.18;
              h.hand.position.x = h.startX + (reachTargetX - h.startX) * ease;
              h.hand.position.y = 0.52 + Math.sin(k * Math.PI) * 0.35;
              setHandCurl(h.hand, k * 0.22);
            } else if (lt < 0.96) {
              // Stage 2: Clench solid fingers tightly around the piece & rip soul free!
              const clenchK = (lt - 0.72) / 0.24;
              setHandCurl(h.hand, 0.22 + clenchK * 0.78);
              if (!h.grabbed) {
                h.grabbed = true;
                h.soul.visible = true;
                cameraShake = Math.max(cameraShake, 0.10);
              }
              h.soul.position.set(h.targetX, 0.12 + clenchK * 0.38, h.targetZ);
              if (h.bodyMesh) {
                h.bodyMesh.rotation.z = h.side * clenchK * 0.35;
              }
            } else {
              // Stage 3: Drag the seized piece & its crimson soul off the board into the fiery abyss!
              setHandCurl(h.hand, 1.0);
              const pullK = Math.min(1, (lt - 0.96) / 1.10);
              const easePull = pullK * pullK;
              const startPullX = h.targetX + h.side * 0.18;
              const curX = startPullX + (h.side * 7.6 - startPullX) * easePull;
              const curY = 0.55 - easePull * 3.1;
              h.hand.position.x = curX;
              h.hand.position.y = curY;
              h.soul.position.set(curX - h.side * 0.22, curY - 0.25, h.targetZ);
              h.soul.rotation.z = h.side * easePull * 0.85;
              if (h.bodyMesh) {
                h.bodyMesh.position.y = -easePull * 1.4;
                h.bodyMesh.scale.setScalar(Math.max(0.01, 1 - easePull * 0.95));
              }
            }
          }

          // Spawn blazing hellfire ember particles around active hands
          if (Math.random() < 0.92 && c.hands.length > 0) {
            const src = c.hands[Math.floor(Math.random() * c.hands.length)];
            const fireColor = Math.random() < 0.5 ? 0xff4500 : (Math.random() < 0.5 ? 0xf97316 : 0xfacc15);
            const fl = new THREE.Mesh(
              new THREE.TetrahedronGeometry(0.09, 0),
              new THREE.MeshBasicMaterial({ color: fireColor, transparent: true, opacity: 0.92 })
            );
            fl.position.set(
              src.hand.position.x + (Math.random() - 0.5) * 0.55,
              src.hand.position.y + (Math.random() - 0.5) * 0.3,
              src.hand.position.z + (Math.random() - 0.5) * 0.55
            );
            c.group.add(fl);
            c.particles.push({ mesh: fl, vx: (Math.random() - 0.5) * 1.2, vy: 2.0 + Math.random() * 2.2, vz: (Math.random() - 0.5) * 1.2, life: 0, maxLife: 0.55 });
          }
        }

        // Update particles
        for (let i = c.particles.length - 1; i >= 0; i--) {
          const p = c.particles[i];
          p.life += dt;
          p.mesh.position.x += p.vx * dt;
          p.mesh.position.y += p.vy * dt;
          p.mesh.position.z += p.vz * dt;
          p.mesh.scale.setScalar(Math.max(0.01, 1 - p.life / p.maxLife));
          if (p.life >= p.maxLife) { c.group.remove(p.mesh); c.particles.splice(i, 1); }
        }
      }

      // Phase 4 (5.15s): Present Game Over Pop-up
      if (c.elapsed >= 5.15) {
        c.finished = true;
        showGameOverModal(c.title, c.subtitle, c.meta);
      }
    }

    function startRenderLoop() {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      let lastTime = performance.now();

      function tick(now) {
        animFrameId = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (activeView === 'landing' && !camState.dragging && !prefersReducedMotion) {
          camState.targetTheta += dt * 0.22;
        }
        if (dustPoints && !prefersReducedMotion) dustPoints.rotation.y += dt * 0.03;
        if (skyDome && !prefersReducedMotion) skyDome.rotation.y += dt * 0.012;
        if (magicHalo && !prefersReducedMotion) magicHalo.rotation.z -= dt * 0.05;

        for (let i = activeAnimations.length - 1; i >= 0; i--) {
          const a = activeAnimations[i];
          a.t += dt;
          const p = Math.min(1, a.t / a.dur);
          const ease = 1 - Math.pow(1 - p, 3);
          a.mesh.position.lerpVectors(a.startPos, a.endPos, ease);
          a.mesh.position.y = Math.sin(p * Math.PI) * a.hopHeight;
          if (p >= 1) {
            a.mesh.position.copy(a.endPos);
            activeAnimations.splice(i, 1);
            if (a.onComplete) a.onComplete();
          }
        }

        for (let i = activeShards.length - 1; i >= 0; i--) {
          const s = activeShards[i];
          s.life += dt;
          s.vy -= 11.5 * dt;
          s.mesh.position.x += s.vx * dt;
          s.mesh.position.y = Math.max(0.05, s.mesh.position.y + s.vy * dt);
          s.mesh.position.z += s.vz * dt;
          s.mesh.rotation.x += s.rx * dt;
          s.mesh.rotation.y += s.ry * dt;
          s.mesh.scale.setScalar(Math.max(0.01, 1 - s.life / s.maxLife));
          if (s.life >= s.maxLife) { fxGroup.remove(s.mesh); activeShards.splice(i, 1); }
        }

        updateBrilliantCutscene(dt);
        updateDefeatCinematic(dt);
        updateCameraPosition();
        renderer.render(scene, camera);
      }
      animFrameId = requestAnimationFrame(tick);
    }

    function resizeRenderer() {
      const container = document.getElementById('three-canvas-wrapper');
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 400;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    /* =========================================================================
       6. POINTER / TOUCH / RAYCAST INTERACTION
       ========================================================================= */
    function bindCanvasEvents(dom) {
      dom.addEventListener('pointerdown', (e) => {
        SoundFX.unlock();
        camState.dragging = true;
        camState.moved = false;
        camState.lastX = e.clientX; camState.lastY = e.clientY;
        camState.downX = e.clientX; camState.downY = e.clientY;
      });

      window.addEventListener('pointermove', (e) => {
        if (!camState.dragging) return;
        const dx = e.clientX - camState.lastX;
        const dy = e.clientY - camState.lastY;
        if (Math.hypot(e.clientX - camState.downX, e.clientY - camState.downY) > 6) camState.moved = true;
        camState.lastX = e.clientX; camState.lastY = e.clientY;

        if (!cameraLocked || activeView === 'landing') {
          camState.targetTheta -= dx * 0.0075;
          camState.targetPhi = Math.max(0.12, Math.min(1.32, camState.targetPhi - dy * 0.006));
        }
      });

      window.addEventListener('pointerup', (e) => {
        if (!camState.dragging) return;
        camState.dragging = false;
        if (!camState.moved && activeView === 'game') handleBoardClick(e);
      });

      dom.addEventListener('wheel', (e) => {
        if (activeView !== 'game' || cameraLocked) return;
        e.preventDefault();
        camState.targetRadius = Math.max(7.2, Math.min(17.5, camState.targetRadius + e.deltaY * 0.008));
      }, { passive: false });
    }

    function handleBoardClick(e) {
      if (gameOver || aiThinking || pendingPromotion || awaitingMatchStart || activeBrilliant) return;
      if (inspectPly !== null && inspectPly < chess.history.length) {
        replayToPly(chess.history.length);
        return;
      }
      if (config.mode === 'ai' && chess.turn !== playerColor) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(boardGroup.children, false);
      const sqHit = hits.find(h => h.object.userData && h.object.userData.isSquare);
      if (!sqHit) { selectedSq = null; legalMovesForSelected = []; renderBoardMarkers(); return; }

      const { r, c } = sqHit.object.userData;
      const clickedPiece = chess.board[r][c];

      if (selectedSq) {
        const matchingMoves = legalMovesForSelected.filter(m => m.tr === r && m.tc === c);
        if (matchingMoves.length > 0) {
          if (matchingMoves.length > 1 && matchingMoves[0].promo) {
            pendingPromotion = matchingMoves;
            document.getElementById('modal-promotion').classList.remove('hidden');
            return;
          }
          executePlayerMove(matchingMoves[0]);
          return;
        }
      }

      if (clickedPiece && clickedPiece.color === chess.turn) {
        selectedSq = { r, c };
        legalMovesForSelected = chess.getLegalMoves(chess.turn).filter(m => m.fr === r && m.fc === c);
        SoundFX.select();
      } else {
        selectedSq = null;
        legalMovesForSelected = [];
      }
      renderBoardMarkers();
    }

    /* =========================================================================
       7. GAMEPLAY FLOW, AI TURN, PUZZLE CHECK, CLOCKS & HUD
       ========================================================================= */
    function showToast(msg) {
      const el = document.getElementById('arena-toast');
      el.textContent = msg;
      el.style.opacity = '1';
      clearTimeout(el._timer);
      el._timer = setTimeout(() => { el.style.opacity = '0'; }, 2400);
    }

    function executePlayerMove(move) {
      if (config.mode === 'puzzle') {
        const puz = PUZZLES[currentPuzzleIdx];
        const uci = sqToAlgebraic(move.fr, move.fc) + sqToAlgebraic(move.tr, move.tc);
        if (!puz.solution.includes(uci)) {
          showToast('Not the winning tactic — try again or tap Hint.');
          selectedSq = null; legalMovesForSelected = []; renderBoardMarkers();
          return;
        }
      }

      if (config.time > 0 && config.mode !== 'puzzle') clocks[chess.turn] += incrementSec;

      selectedSq = null; legalMovesForSelected = []; hintMove = null; lastMove = move;
      const prev = chess.commitMove(move);
      if (move.castle) SoundFX.castle();
      else if (prev.captured) SoundFX.capture();
      else SoundFX.move();

      renderBoardMarkers();
      animateMoveIn3D(prev, () => postMoveCheck());
    }

    function postMoveCheck() {
      updateGameHUD();
      const st = chess.getGameState();

      if (config.mode === 'puzzle') {
        SoundFX.win();
        showToast('Puzzle solved!');
        if (typeof confetti === 'function' && !prefersReducedMotion) confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
        gameOver = true;
        setTimeout(() => showGameOverModal('Puzzle solved', 'Tap Rematch to load the next tactical challenge.', { outcome: 'puzzle', winner: playerColor }), 500);
        return;
      }

      if (st.over) {
        gameOver = true;
        stopClocks();
        if (st.type === 'checkmate' && chess.isInCheck(chess.turn) && chess.getLegalMoves(chess.turn).length === 0) {
          const losingColor = st.winner === 'w' ? 'b' : 'w';
          const winTitle = st.winner === 'w' ? t('checkmate_w') : t('checkmate_b');
          playDefeatCinematic(losingColor, winTitle, 'Finished in ' + chess.history.length + ' half-moves.', { outcome: 'checkmate', winner: st.winner });
        } else {
          showGameOverModal(
            st.type === 'stalemate' ? t('stalemate') : t('draw'),
            st.type === 'stalemate' ? 'No legal moves remaining — match drawn by stalemate.' : 'Game ended in a draw.',
            { outcome: st.type === 'stalemate' ? 'stalemate' : 'draw', winner: null }
          );
        }
        return;
      }

      if (st.inCheck) { SoundFX.check(); showToast(t('check_msg')); }
      if (config.mode === 'ai' && chess.turn !== playerColor) triggerAIMove();
    }

    function triggerAIMove() {
      aiThinking = true;
      document.getElementById('ai-thinking-pill').classList.remove('hidden');
      setTimeout(() => {
        const best = chess.findBestMove(config.difficulty);
        aiThinking = false;
        document.getElementById('ai-thinking-pill').classList.add('hidden');
        if (!best || gameOver) return;

        if (config.time > 0) clocks[chess.turn] += incrementSec;
        lastMove = best;
        const prev = chess.commitMove(best);
        if (best.castle) SoundFX.castle();
        else if (prev.captured) SoundFX.capture();
        else SoundFX.move();

        renderBoardMarkers();
        animateMoveIn3D(prev, () => postMoveCheck());
      }, fastFX ? 150 : 340);
    }

    function getBoardMaterial(color) {
      let total = 0;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = chess.board[r][c];
          if (p && p.color === color && p.type !== 'k') total += PIECE_VALUES[p.type] || 0;
        }
      }
      return total;
    }

    function buildSituationalGameOverMessage(meta) {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      const m = meta || { outcome: 'draw', winner: null };
      const outcome = m.outcome;
      const winner = m.winner;

      const whiteName = (config.mode === 'pvp') ? (playerUsername || 'White') : (playerColor === 'w' ? (playerUsername || 'You') : 'ChessDesk AI');
      const blackName = (config.mode === 'pvp') ? (player2Username || 'Black') : (playerColor === 'b' ? (playerUsername || 'You') : 'ChessDesk AI');
      const nameOf = (col) => col === 'w' ? whiteName : blackName;

      // 1. Stalemate: Trash-talk whoever messed up vs "Close call!" for the survivor
      if (outcome === 'stalemate') {
        const matW = getBoardMaterial('w');
        const matB = getBoardMaterial('b');
        const lastMover = chess.turn === 'w' ? 'b' : 'w';
        let blunderer = lastMover;
        if (matW - matB >= 200) blunderer = 'w';
        else if (matB - matW >= 200) blunderer = 'b';
        const survivor = blunderer === 'w' ? 'b' : 'w';

        const trashTalk = [
          'How can you mess that up?!',
          'You had the whole board and still stalemated. Pain.',
          'All that advantage and you forgot to leave a legal square!',
          'Certified stalemate throw — run it back immediately.',
          'Your opponent is laughing all the way to a draw.'
        ];
        const closeCall = [
          'Close call! You escaped checkmate by a hair!',
          'Houdini mode activated — somehow that’s a draw!',
          'They fumbled the mate and handed you a miracle!',
          'Survive and advance — what a clutch stalemate!'
        ];

        if (config.mode === 'pvp') {
          return {
            text: nameOf(blunderer) + ': “' + pick(trashTalk) + '”  •  ' + nameOf(survivor) + ': “' + pick(closeCall) + '”',
            tone: 'amber'
          };
        }
        if (playerColor === blunderer) {
          return { text: pick(trashTalk), tone: 'rose' };
        }
        return { text: pick(closeCall), tone: 'emerald' };
      }

      // 2. Puzzle Solved
      if (outcome === 'puzzle') {
        return {
          text: pick([
            'Sharp eyes! You spotted the winning tactic immediately.',
            'Tactical sniper! Ready for the next puzzle?',
            'Clean calculation — on to the next one!'
          ]),
          tone: 'cyan'
        };
      }

      // 3. Other Draws
      if (outcome === 'draw' || !winner) {
        return {
          text: pick([
            'Dead even battle — nobody blinked!',
            'Respectable draw. Settle the score in a rematch!',
            'Close call on both sides — one more round?'
          ]),
          tone: 'amber'
        };
      }

      // 4. Victory or Loss (check Brilliant Move counts for "extraordinary" praise!)
      const focusColor = (config.mode === 'ai') ? playerColor : winner;
      const brilCount = (matchStats[focusColor] && matchStats[focusColor].brilliant) || 0;
      const playerWon = (config.mode === 'pvp') ? true : (winner === playerColor);

      if (playerWon) {
        if (brilCount >= 2) {
          return {
            text: pick([
              'You played extraordinary — pure Grandmaster vision! (' + brilCount + ' brilliant moves!!)',
              'Absolutely cooking! ' + brilCount + ' brilliant moves in one match!',
              'Stockfish is taking notes after that performance.',
              'Cinema. Pure tactical masterpiece!'
            ]),
            tone: 'cyan'
          };
        }
        if (chess.history.length <= 20) {
          return {
            text: pick([
              'Speedrun checkmate! They barely left the opening.',
              'Blink and you missed it — dominant victory!'
            ]),
            tone: 'emerald'
          };
        }
        return {
          text: pick([
            'Clean victory! The board is yours.',
            'Checkmate delivered — total desk dominance.',
            'Too sharp, too fast. Who’s next?',
            'Textbook finish. Ready for another?'
          ]),
          tone: 'emerald'
        };
      } else {
        if (brilCount >= 2) {
          return {
            text: pick([
              'You played extraordinary (' + brilCount + ' brilliant moves!!), just missed the final blow — rematch!',
              'Wild tactics (' + brilCount + ' brilliant moves) — better luck next time, run it back!'
            ]),
            tone: 'cyan'
          };
        }
        return {
          text: pick([
            'Better luck next time — run it back and get your revenge!',
            'Tough break! Every Grandmaster loses before they dominate.',
            'Shake it off and hit Rematch — you’ve got them next game.',
            'That one stung, didn’t it? Rematch is right there.'
          ]),
          tone: 'rose'
        };
      }
    }

    function showGameOverModal(title, sub, meta) {
      document.getElementById('gameover-title').textContent = title;
      document.getElementById('gameover-subtitle').textContent = sub;
      const quipBox = document.getElementById('gameover-quip-box');
      if (quipBox) {
        const msg = buildSituationalGameOverMessage(meta);
        quipBox.textContent = msg.text;
        const toneClasses = {
          emerald: 'px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-sm font-semibold text-emerald-200 leading-snug',
          cyan:    'px-4 py-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-sm font-semibold text-cyan-200 leading-snug',
          rose:    'px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-sm font-semibold text-rose-200 leading-snug',
          amber:   'px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-sm font-semibold text-amber-200 leading-snug'
        };
        quipBox.className = toneClasses[msg.tone] || toneClasses.amber;
      }
      document.getElementById('modal-gameover').classList.remove('hidden');
    }

    function formatClock(sec) {
      if (config.time === 0 || config.mode === 'puzzle') return '∞';
      const s = Math.max(0, Math.floor(sec));
      return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }

    function startClocks() {
      stopClocks();
      if (config.time === 0 || config.mode === 'puzzle') return;
      clockInterval = setInterval(() => {
        if (gameOver || activeView !== 'game' || awaitingMatchStart || activeBrilliant) return;
        clocks[chess.turn] -= 1;
        updateClockDisplay();
        if (clocks[chess.turn] <= 0) {
          gameOver = true;
          stopClocks();
          const losingColor = chess.turn;
          const winCol = losingColor === 'w' ? 'b' : 'w';
          const winner = winCol === 'w' ? 'White' : 'Black';
          showGameOverModal('Time out', winner + ' wins on time.', { outcome: 'timeout', winner: winCol });
        }
      }, 1000);
    }

    function stopClocks() {
      if (clockInterval) { clearInterval(clockInterval); clockInterval = null; }
    }

    function updateClockDisplay() {
      document.getElementById('clock-white').textContent = formatClock(clocks.w);
      document.getElementById('clock-black').textContent = formatClock(clocks.b);
    }

    function updateGameHUD() {
      const statusPill = document.getElementById('status-pill');
      const st = chess.getGameState();
      if (st.over) {
        statusPill.textContent = st.type === 'checkmate'
          ? (st.winner === 'w' ? t('checkmate_w') : t('checkmate_b'))
          : t('draw');
        statusPill.classList.remove('pulse-check');
      } else {
        const turnTxt = chess.turn === 'w' ? t('white_turn') : t('black_turn');
        statusPill.textContent = st.inCheck ? (turnTxt + ' — ' + t('check_msg')) : turnTxt;
        statusPill.classList.toggle('pulse-check', !!st.inCheck);
      }

      document.getElementById('card-white').style.borderColor = chess.turn === 'w' ? 'rgba(234,179,8,0.55)' : 'rgba(255,255,255,0.09)';
      document.getElementById('card-black').style.borderColor = chess.turn === 'b' ? 'rgba(234,179,8,0.55)' : 'rgba(255,255,255,0.09)';

      const { capW, capB, diff } = chess.getCapturedAndAdvantage();
      document.getElementById('cap-white').textContent = capW.map(p => PIECE_UNICODE.b[p]).join('');
      document.getElementById('cap-black').textContent = capB.map(p => PIECE_UNICODE.w[p]).join('');
      document.getElementById('adv-white').textContent = diff > 0 ? ('+' + diff) : '';
      document.getElementById('adv-black').textContent = diff < 0 ? ('+' + Math.abs(diff)) : '';

      const rawEval = chess.evaluate() / 100;
      const clamped = Math.max(-10, Math.min(10, rawEval));
      document.getElementById('eval-bar-white').style.width = Math.round(50 + (clamped / 10) * 46) + '%';
      document.getElementById('eval-score-text').textContent = (rawEval >= 0 ? '+' : '') + rawEval.toFixed(1);

      const list = document.getElementById('move-history-list');
      document.getElementById('move-count-badge').textContent = String(chess.history.length);
      const activePly = inspectPly !== null ? inspectPly : chess.history.length;
      if (chess.history.length === 0) {
        list.innerHTML = '<div class="text-[#7b879e] text-center py-5 font-sans">' + t('moves_empty') + '</div>';
      } else {
        let html = '';
        for (let i = 0; i < chess.history.length; i += 2) {
          const num = Math.floor(i / 2) + 1;
          const wPly = i + 1;
          const bPly = i + 2;
          const wSan = chess.history[i].san;
          const bSan = chess.history[i + 1] ? chess.history[i + 1].san : '';
          const wActive = activePly === wPly ? ' bg-[#eab308]/25 text-[#fef08a] rounded px-1.5 py-0.5' : ' hover:bg-white/10 rounded px-1.5 py-0.5';
          const bActive = activePly === bPly ? ' bg-[#eab308]/25 text-[#fef08a] rounded px-1.5 py-0.5' : ' hover:bg-white/10 rounded px-1.5 py-0.5';
          html += '<div class="grid grid-cols-12 items-center px-2 py-1 rounded-md bg-white/[0.03]">' +
            '<span class="col-span-2 text-[#7b879e]">' + num + '.</span>' +
            '<button type="button" data-inspect-ply="' + wPly + '" class="col-span-5 text-left text-[#f4f6fa] font-semibold cursor-pointer transition' + wActive + '">' + wSan + '</button>' +
            (bSan ? '<button type="button" data-inspect-ply="' + bPly + '" class="col-span-5 text-left text-[#fef08a] font-semibold cursor-pointer transition' + bActive + '">' + bSan + '</button>' : '<span class="col-span-5"></span>') +
            '</div>';
        }
        list.innerHTML = html;
        if (inspectPly === null) list.scrollTop = list.scrollHeight;
      }
      updateClockDisplay();
    }

    function syncMatchNames() {
      const diffNames = { 1: 'Casual', 2: 'Club', 3: 'Master', 4: 'GM' };
      const u1 = (playerUsername || 'KnightRider').trim() || 'KnightRider';
      const u2 = (player2Username || 'RookMaster').trim() || 'RookMaster';
      let whiteLabel = u1, blackLabel = 'AI (' + diffNames[config.difficulty] + ')';

      if (config.mode === 'puzzle') {
        whiteLabel = u1;
        blackLabel = 'Tactical Puzzle';
      } else if (config.mode === 'ai') {
        const aiLabel = 'AI (' + diffNames[config.difficulty] + ')';
        whiteLabel = playerColor === 'w' ? u1 : aiLabel;
        blackLabel = playerColor === 'b' ? u1 : aiLabel;
      } else {
        whiteLabel = u1;
        blackLabel = u2;
      }

      document.getElementById('name-white').textContent = whiteLabel;
      document.getElementById('name-black').textContent = blackLabel;
      document.getElementById('start-white-name').textContent = whiteLabel;
      document.getElementById('start-black-name').textContent = blackLabel;
    }

    function syncStartPopupUI() {
      const timeLabels = { 0: 'Unlimited', 60: '1+0 Bullet', 180: '3+2 Blitz', 300: '5+0 Blitz', 600: '10+0 Rapid' };
      const headingMap = { ai: 'Play vs AI', pvp: 'Pass & Play', puzzle: 'Tactical Puzzles' };
      const hEl = document.getElementById('start-modal-heading');
      if (hEl) hEl.textContent = headingMap[config.mode] || 'Set up match';

      const meta = config.mode === 'puzzle' ? PUZZLES[currentPuzzleIdx].title : (timeLabels[config.time] || '5+0 Blitz');
      document.getElementById('start-meta-pill').textContent = meta;

      document.getElementById('start-setup-ai').classList.toggle('hidden', config.mode !== 'ai');
      document.getElementById('start-setup-pvp').classList.toggle('hidden', config.mode !== 'pvp');
      document.getElementById('start-setup-puzzle').classList.toggle('hidden', config.mode !== 'puzzle');
      document.getElementById('p2-username-wrap').classList.toggle('hidden', config.mode !== 'pvp');

      document.querySelectorAll('.start-diff-btn').forEach(b => {
        b.classList.toggle('chip-active', parseInt(b.dataset.startDiff, 10) === config.difficulty);
      });

      document.querySelectorAll('.start-side-btn').forEach(b => {
        b.classList.toggle('chip-active', b.dataset.startSide === config.side);
      });
      const wIcon = document.getElementById('vs-white-icon');
      const bIcon = document.getElementById('vs-black-icon');
      if (wIcon && bIcon) {
        const whiteHighlight = config.mode !== 'ai' || playerColor === 'w';
        wIcon.style.borderColor = whiteHighlight ? '#eab308' : 'rgba(255,255,255,0.18)';
        bIcon.style.borderColor = (!whiteHighlight) ? '#eab308' : 'rgba(255,255,255,0.18)';
      }

      const aiTimeSel = document.getElementById('start-time-select');
      const pvpTimeSel = document.getElementById('start-pvp-time-select');
      if (aiTimeSel) aiTimeSel.value = String(config.time);
      if (pvpTimeSel) pvpTimeSel.value = String(config.time);

      const puzSel = document.getElementById('start-puzzle-select');
      if (puzSel) {
        if (puzSel.options.length !== PUZZLES.length) {
          puzSel.innerHTML = PUZZLES.map((p, idx) => '<option value="' + idx + '">' + p.title + '</option>').join('');
        }
        puzSel.value = String(currentPuzzleIdx);
      }
      const puzPrev = document.getElementById('start-puzzle-preview');
      if (puzPrev && PUZZLES[currentPuzzleIdx]) puzPrev.textContent = PUZZLES[currentPuzzleIdx].desc;

      syncMatchNames();
    }

    function applyStartSideChoice(sideChoice) {
      config.side = sideChoice;
      playerColor = sideChoice === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : sideChoice;
      flipped = playerColor === 'b';
      setCameraPreset('otb');
      syncStartPopupUI();
    }

    function applyStartPuzzleChoice(idx) {
      currentPuzzleIdx = idx;
      const puz = PUZZLES[currentPuzzleIdx];
      chess.loadFen(puz.fen, puz.turn);
      playerColor = puz.turn;
      flipped = playerColor === 'b';
      document.getElementById('puzzle-title').textContent = puz.title;
      document.getElementById('puzzle-desc').textContent = puz.desc;
      syncPiecesFromBoard();
      renderBoardMarkers();
      setCameraPreset('otb');
      updateGameHUD();
      syncStartPopupUI();
    }

    function openMatchStartPopup() {
      awaitingMatchStart = true;
      document.getElementById('input-player-username').value = playerUsername;
      document.getElementById('input-p2-username').value = player2Username;
      syncStartPopupUI();
      document.getElementById('modal-match-start').classList.remove('hidden');
    }

    function beginMatchAfterPopup() {
      if (!awaitingMatchStart) return;
      const raw1 = document.getElementById('input-player-username').value.trim();
      const raw2 = document.getElementById('input-p2-username').value.trim();
      if (raw1) {
        playerUsername = raw1;
        try { localStorage.setItem('chessdesk_username', playerUsername); } catch (e) {}
      }
      if (raw2) player2Username = raw2;

      incrementSec = config.time === 180 ? 2 : 0;
      clocks = { w: config.time, b: config.time };
      updateClockDisplay();

      syncMatchNames();
      awaitingMatchStart = false;
      document.getElementById('modal-match-start').classList.add('hidden');
      SoundFX.unlock();
      SoundFX.select();
      startClocks();
      if (config.mode === 'ai' && playerColor === 'b') triggerAIMove();
    }

    function startNewMatch() {
      clearCinematic();
      gameOver = false; aiThinking = false; pendingPromotion = null;
      matchStats = { w: { brilliant: 0, interesting: 0 }, b: { brilliant: 0, interesting: 0 } };
      inspectPly = null;
      const ib = document.getElementById('inspect-banner');
      if (ib) ib.classList.add('hidden');
      selectedSq = null; legalMovesForSelected = []; hintMove = null; lastMove = null;
      document.getElementById('modal-gameover').classList.add('hidden');
      document.getElementById('modal-promotion').classList.add('hidden');
      document.getElementById('modal-newgame').classList.add('hidden');
      document.getElementById('ai-thinking-pill').classList.add('hidden');

      incrementSec = config.time === 180 ? 2 : 0;
      clocks = { w: config.time, b: config.time };

      if (config.mode === 'puzzle') {
        const puz = PUZZLES[currentPuzzleIdx];
        chess.loadFen(puz.fen, puz.turn);
        playerColor = puz.turn;
        flipped = playerColor === 'b';
        document.getElementById('puzzle-banner').classList.remove('hidden');
        document.getElementById('puzzle-title').textContent = puz.title;
        document.getElementById('puzzle-desc').textContent = puz.desc;
      } else {
        chess.reset();
        document.getElementById('puzzle-banner').classList.add('hidden');
        if (config.mode === 'ai') {
          playerColor = config.side === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : config.side;
          flipped = playerColor === 'b';
        } else {
          playerColor = 'w'; flipped = false;
        }
      }

      document.getElementById('game-theme-select').value = config.theme;
      document.getElementById('game-material-select').value = config.material;
      applyTheme(config.theme);
      setCameraPreset('otb');
      syncMatchNames();
      updateGameHUD();
      stopClocks();
      openMatchStartPopup();
    }

    function startRandomMatch() {
      const modes = ['ai', 'ai', 'puzzle'];
      const diffs = [1, 2, 3, 4];
      const times = [0, 60, 180, 300, 600];
      const themes = ['obsidian', 'walnut', 'marble', 'neon'];
      const sides = ['w', 'b'];
      config.mode = modes[Math.floor(Math.random() * modes.length)];
      config.difficulty = diffs[Math.floor(Math.random() * diffs.length)];
      config.time = times[Math.floor(Math.random() * times.length)];
      config.theme = themes[Math.floor(Math.random() * themes.length)];
      const mats = ['used_wood', 'rusted_metal', 'glass', 'porcelain', 'classic'];
      config.material = mats[Math.floor(Math.random() * mats.length)];
      config.side = sides[Math.floor(Math.random() * sides.length)];
      if (config.mode === 'puzzle') currentPuzzleIdx = Math.floor(Math.random() * PUZZLES.length);
      startNewMatch();
    }

    function switchView(target) {
      activeView = target;
      const landingEl = document.getElementById('view-landing');
      const gameEl = document.getElementById('view-game');
      const canvasWrapper = document.getElementById('three-canvas-wrapper');

      if (target === 'game') {
        landingEl.classList.add('view-hidden');
        gameEl.classList.remove('view-hidden');
        document.getElementById('game-canvas-host').appendChild(canvasWrapper);
        setTimeout(() => { resizeRenderer(); startNewMatch(); }, 20);
      } else {
        clearCinematic();
        awaitingMatchStart = false;
        document.getElementById('modal-match-start').classList.add('hidden');
        document.getElementById('modal-gameover').classList.add('hidden');
        stopClocks();
        gameEl.classList.add('view-hidden');
        landingEl.classList.remove('view-hidden');
        document.getElementById('hero-canvas-host').appendChild(canvasWrapper);
        chess.reset();
        syncPiecesFromBoard();
        renderBoardMarkers();
        camState.targetPhi = 0.82;
        camState.targetRadius = 11.4;
        setTimeout(resizeRenderer, 20);
      }
    }

    /* =========================================================================
       8. UI EVENT WIRING & KEYBOARD SHORTCUTS
       ========================================================================= */
    function bindUI() {
      document.getElementById('landing-lang-select').addEventListener('change', (e) => {
        currentLang = e.target.value;
        applyTranslations();
      });

      const toggleUITheme = () => applyUITheme(uiTheme === 'dark' ? 'light' : 'dark');
      document.getElementById('btn-ui-theme-landing').addEventListener('click', toggleUITheme);
      document.getElementById('btn-ui-theme-game').addEventListener('click', toggleUITheme);

      document.getElementById('nav-play-btn').addEventListener('click', () => { SoundFX.unlock(); switchView('game'); });
      document.getElementById('footer-play-btn').addEventListener('click', () => { SoundFX.unlock(); switchView('game'); });
      document.getElementById('cfg-launch-btn').addEventListener('click', () => { SoundFX.unlock(); switchView('game'); });

      document.getElementById('hero-play-ai-btn').addEventListener('click', () => { SoundFX.unlock(); config.mode = 'ai'; switchView('game'); });
      document.getElementById('hero-play-2p-btn').addEventListener('click', () => { SoundFX.unlock(); config.mode = 'pvp'; switchView('game'); });
      document.getElementById('hero-play-puzzle-btn').addEventListener('click', () => { SoundFX.unlock(); config.mode = 'puzzle'; switchView('game'); });

      function syncMaterialUI(matVal) {
        document.querySelectorAll('.preview-material-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.previewMaterial === matVal));
        document.querySelectorAll('[data-cfg="material"]').forEach(b => b.classList.toggle('chip-active', b.dataset.val === matVal));
        const matSel = document.getElementById('game-material-select');
        if (matSel) matSel.value = matVal;
      }

      document.querySelectorAll('.preview-theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const th = btn.dataset.previewTheme;
          applyTheme(th, config.material);
          document.querySelectorAll('.preview-theme-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.previewTheme === th));
          document.querySelectorAll('[data-cfg="theme"]').forEach(b => b.classList.toggle('chip-active', b.dataset.val === th));
          const thSel = document.getElementById('game-theme-select');
          if (thSel) thSel.value = th;
        });
      });

      document.querySelectorAll('.preview-material-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const mat = btn.dataset.previewMaterial;
          applyTheme(config.theme, mat);
          syncMaterialUI(mat);
        });
      });

      document.querySelectorAll('.cfg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.cfg, val = btn.dataset.val;
          config[key] = (key === 'difficulty' || key === 'time') ? parseInt(val, 10) : val;
          document.querySelectorAll('[data-cfg="' + key + '"]').forEach(b => b.classList.toggle('chip-active', b === btn));
          if (key === 'theme') {
            applyTheme(val, config.material);
            document.querySelectorAll('.preview-theme-btn').forEach(b => b.classList.toggle('chip-active', b.dataset.previewTheme === val));
          } else if (key === 'material') {
            applyTheme(config.theme, val);
            syncMaterialUI(val);
          }
        });
      });

      document.querySelectorAll('.mcfg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.mcfg, val = btn.dataset.val;
          config[key] = (key === 'difficulty' || key === 'time') ? parseInt(val, 10) : val;
          document.querySelectorAll('[data-mcfg="' + key + '"]').forEach(b => b.classList.toggle('chip-active', b === btn));
        });
      });

      document.getElementById('btn-back-home').addEventListener('click', () => switchView('landing'));
      document.getElementById('game-theme-select').addEventListener('change', (e) => applyTheme(e.target.value, config.material));
      document.getElementById('game-material-select').addEventListener('change', (e) => { applyTheme(config.theme, e.target.value); syncMaterialUI(e.target.value); });

      document.getElementById('btn-cam-lock').addEventListener('click', () => {
        cameraLocked = !cameraLocked;
        document.getElementById('btn-cam-lock').classList.toggle('chip-active', cameraLocked);
        document.getElementById('cam-lock-svg').innerHTML = cameraLocked
          ? '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
          : '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>';
        showToast(cameraLocked ? 'Camera locked' : 'Camera unlocked');
      });

      document.getElementById('btn-fast-fx').addEventListener('click', () => {
        fastFX = !fastFX;
        document.getElementById('fast-fx-label').textContent = fastFX ? 'Fast' : '3D FX';
        document.getElementById('btn-fast-fx').classList.toggle('chip-active', fastFX);
        showToast(fastFX ? 'Fast Blitz mode on' : '3D shatter FX on');
      });

      document.getElementById('btn-mute').addEventListener('click', () => {
        const m = SoundFX.toggleMute();
        document.getElementById('mute-svg').innerHTML = m
          ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>'
          : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';
      });

      document.getElementById('btn-new-game-modal').addEventListener('click', () => document.getElementById('modal-newgame').classList.remove('hidden'));
      document.getElementById('btn-close-newgame').addEventListener('click', () => document.getElementById('modal-newgame').classList.add('hidden'));
      document.getElementById('btn-confirm-newgame').addEventListener('click', () => startNewMatch());

      document.querySelectorAll('.cam-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => setCameraPreset(btn.dataset.camPreset));
      });
      document.getElementById('btn-flip-board').addEventListener('click', () => { flipped = !flipped; camState.targetTheta += Math.PI; });

      document.getElementById('btn-undo').addEventListener('click', () => {
        if (aiThinking || chess.history.length === 0) return;
        clearCinematic();
        gameOver = false;
        document.getElementById('modal-gameover').classList.add('hidden');
        chess.undoLast();
        if (config.mode === 'ai' && chess.turn !== playerColor && chess.history.length > 0) chess.undoLast();
        lastMove = chess.history.length ? chess.history[chess.history.length - 1].move : null;
        selectedSq = null; legalMovesForSelected = []; hintMove = null;
        syncPiecesFromBoard(); renderBoardMarkers(); updateGameHUD(); SoundFX.select();
      });

      document.getElementById('btn-hint').addEventListener('click', () => {
        if (gameOver || aiThinking) return;
        if (config.mode === 'puzzle') {
          const sol = PUZZLES[currentPuzzleIdx].solution[0];
          const f = algebraicToSq(sol.slice(0, 2)), to = algebraicToSq(sol.slice(2, 4));
          hintMove = { fr: f.r, fc: f.c, tr: to.r, tc: to.c };
        } else {
          hintMove = chess.findBestMove(3);
        }
        if (hintMove) {
          renderBoardMarkers();
          showToast('Hint: ' + sqToAlgebraic(hintMove.fr, hintMove.fc) + ' to ' + sqToAlgebraic(hintMove.tr, hintMove.tc));
        }
      });

      document.getElementById('btn-copy-pgn').addEventListener('click', () => {
        const pgn = chess.getPGN() || '(No moves yet)';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pgn).then(() => showToast('PGN copied')).catch(() => fallbackCopy(pgn));
        } else { fallbackCopy(pgn); }
      });

      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); showToast('PGN copied'); } catch (e) {}
        document.body.removeChild(ta);
      }

      document.getElementById('btn-resign').addEventListener('click', () => {
        if (gameOver) { startNewMatch(); return; }
        gameOver = true; stopClocks();
        const losingColor = chess.turn;
        const winCol = losingColor === 'w' ? 'b' : 'w';
        const winner = winCol === 'w' ? 'White' : 'Black';
        playDefeatCinematic(losingColor, 'Match resigned', winner + ' wins by resignation.', { outcome: 'resign', winner: winCol });
      });

      document.querySelectorAll('.promo-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!pendingPromotion) return;
          const choice = btn.dataset.promo;
          const chosenMove = pendingPromotion.find(m => m.promo === choice) || pendingPromotion[0];
          pendingPromotion = null;
          document.getElementById('modal-promotion').classList.add('hidden');
          executePlayerMove(chosenMove);
        });
      });

      document.getElementById('btn-gameover-rematch').addEventListener('click', () => {
        if (config.mode === 'puzzle') currentPuzzleIdx = (currentPuzzleIdx + 1) % PUZZLES.length;
        startNewMatch();
      });
      document.getElementById('btn-gameover-random').addEventListener('click', () => startRandomMatch());
      document.getElementById('btn-gameover-close').addEventListener('click', () => enterInspectBoardMode());
      document.getElementById('btn-gameover-home').addEventListener('click', () => switchView('landing'));
      document.getElementById('btn-close-gameover-x').addEventListener('click', () => enterInspectBoardMode());
      document.getElementById('btn-reopen-gameover').addEventListener('click', () => {
        if (gameOver) document.getElementById('modal-gameover').classList.remove('hidden');
        else replayToPly(chess.history.length);
      });

      document.getElementById('move-history-list').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-inspect-ply]');
        if (!btn) return;
        const ply = parseInt(btn.dataset.inspectPly, 10);
        if (!isNaN(ply)) replayToPly(ply);
      });
      document.getElementById('btn-hist-first').addEventListener('click', () => replayToPly(0));
      document.getElementById('btn-hist-prev').addEventListener('click', () => {
        const cur = inspectPly !== null ? inspectPly : chess.history.length;
        replayToPly(cur - 1);
      });
      document.getElementById('btn-hist-next').addEventListener('click', () => {
        const cur = inspectPly !== null ? inspectPly : chess.history.length;
        replayToPly(cur + 1);
      });
      document.getElementById('btn-hist-last').addEventListener('click', () => replayToPly(chess.history.length));
      document.getElementById('btn-close-match-start').addEventListener('click', () => beginMatchAfterPopup());
      document.getElementById('btn-close-promotion').addEventListener('click', () => {
        pendingPromotion = null;
        document.getElementById('modal-promotion').classList.add('hidden');
      });

      document.getElementById('btn-begin-match').addEventListener('click', () => beginMatchAfterPopup());
      document.getElementById('input-player-username').addEventListener('input', (e) => {
        playerUsername = e.target.value.trim() || 'KnightRider';
        syncMatchNames();
      });
      document.getElementById('input-p2-username').addEventListener('input', (e) => {
        player2Username = e.target.value.trim() || 'RookMaster';
        syncMatchNames();
      });
      document.getElementById('btn-roll-username').addEventListener('click', () => {
        const pick = CHESS_HANDLES[Math.floor(Math.random() * CHESS_HANDLES.length)];
        playerUsername = pick;
        document.getElementById('input-player-username').value = pick;
        syncMatchNames();
      });

      // Mode-adaptive Quick Setup listeners inside Match Start Pop-up
      document.querySelectorAll('.start-diff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          config.difficulty = parseInt(btn.dataset.startDiff, 10);
          document.querySelectorAll('[data-cfg="difficulty"]').forEach(b => b.classList.toggle('chip-active', parseInt(b.dataset.val, 10) === config.difficulty));
          syncStartPopupUI();
        });
      });

      document.querySelectorAll('.start-side-btn').forEach(btn => {
        btn.addEventListener('click', () => applyStartSideChoice(btn.dataset.startSide));
      });

      document.getElementById('btn-vs-pick-white').addEventListener('click', () => {
        if (config.mode === 'ai') applyStartSideChoice('w');
      });
      document.getElementById('btn-vs-pick-black').addEventListener('click', () => {
        if (config.mode === 'ai') applyStartSideChoice('b');
      });

      document.getElementById('start-time-select').addEventListener('change', (e) => {
        config.time = parseInt(e.target.value, 10);
        syncStartPopupUI();
      });
      document.getElementById('start-pvp-time-select').addEventListener('change', (e) => {
        config.time = parseInt(e.target.value, 10);
        syncStartPopupUI();
      });

      document.getElementById('btn-start-swap-pvp').addEventListener('click', () => {
        const tmp = playerUsername;
        playerUsername = player2Username;
        player2Username = tmp;
        document.getElementById('input-player-username').value = playerUsername;
        document.getElementById('input-p2-username').value = player2Username;
        syncMatchNames();
      });

      document.getElementById('start-puzzle-select').addEventListener('change', (e) => {
        applyStartPuzzleChoice(parseInt(e.target.value, 10));
      });
      document.getElementById('btn-start-random-puzzle').addEventListener('click', () => {
        const nextIdx = (currentPuzzleIdx + 1 + Math.floor(Math.random() * (PUZZLES.length - 1))) % PUZZLES.length;
        applyStartPuzzleChoice(nextIdx);
      });
      document.getElementById('input-player-username').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') beginMatchAfterPopup();
      });
      document.getElementById('input-p2-username').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') beginMatchAfterPopup();
      });

      document.getElementById('btn-puzzle-prev').addEventListener('click', () => {
        currentPuzzleIdx = (currentPuzzleIdx - 1 + PUZZLES.length) % PUZZLES.length; startNewMatch();
      });
      document.getElementById('btn-puzzle-next').addEventListener('click', () => {
        currentPuzzleIdx = (currentPuzzleIdx + 1) % PUZZLES.length; startNewMatch();
      });

      document.getElementById('btn-webgl-reload').addEventListener('click', () => {
        document.getElementById('webgl-lost-banner').classList.add('hidden'); initThree();
      });

      window.addEventListener('keydown', (e) => {
        if (activeView !== 'game' || awaitingMatchStart) return;
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        const k = e.key.toLowerCase();
        if (k === '1') setCameraPreset('otb');
        else if (k === '2') setCameraPreset('low');
        else if (k === '3') setCameraPreset('top');
        else if (k === 'f') document.getElementById('btn-flip-board').click();
        else if (k === 'l') document.getElementById('btn-cam-lock').click();
        else if (k === 'z') document.getElementById('btn-undo').click();
        else if (k === 'h') document.getElementById('btn-hint').click();
      });

      window.addEventListener('resize', resizeRenderer);
    }

    window.onload = function() {
      applyUITheme(uiTheme);
      initThree();
      bindUI();
      applyTranslations();
    };
  })();
