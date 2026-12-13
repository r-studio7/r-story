/* =========================================================
   Films のデータ（YouTube動画）
   ---------------------------------------------------------
   ■ 動画を設定する
     youtube: "" の中に、YouTube動画のURLをそのまま貼り付けます。
       例: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
           "https://youtu.be/XXXXXXXXXXX" でもOK
     ・サムネイル画像はYouTubeから自動で表示されます（APIキー不要）。
     ・いちばん上の動画が Films ページで大きく表示されます。

   ■ URLが空欄の動画について
     ・config.js の showSetupHints が true の間は「動画のURLが未設定です」と表示されます。
     ・false にすると、未設定の動画はサイトに表示されません（偽のリンクは出ません）。

   ■ ここに並べた順番が、そのままサイトの表示順になります（好きな位置に追加してOK）。
     ホームのカルーセル（index.html の Films）は別に書かれているので、そちらも同じ順に並べてください。
   ========================================================= */

window.FILMS_DATA = [
  {
    id: "paris-part1",         // Travel Journal や Little Joys から参照する名前（半角英小文字）
    youtube: "https://youtu.be/LU_PG7aXiSc",   // ★ いちばん上 ＝ Films で大きく表示
    title: {
      en: "Paris Travel Vlog Part 1 — La Galerie Dior, Ritz Breakfast, Merci, Fondation Cartier, Notre-Dame",
      ja: "パリ旅行Vlog Part 1 — ラ・ギャラリー・ディオール、リッツの朝食、Merci、カルティエ財団、ノートルダム"
    },
    description: {
      en: "La Galerie Dior, breakfast at the Ritz, the Merci concept store, Fondation Cartier and Notre-Dame.",
      ja: "ラ・ギャラリー・ディオール、リッツでの朝食、セレクトショップ Merci、カルティエ財団、そしてノートルダム大聖堂。"
    },
    journal: ""                    // 関連する Travel Journal の都市 id（なければ ""）
  },
  {
    id: "paris-part2",
    youtube: "https://youtu.be/-PoE2P81cVU",
    title: {
      en: "Paris Travel Vlog Part 2 — Eiffel Tower Fireworks, Monet’s Garden & the Water Lilies at the Orangerie",
      ja: "パリ旅行Vlog Part 2 — エッフェル塔の花火、モネの庭、オランジュリー美術館の睡蓮"
    },
    description: {
      en: "Fireworks at the Eiffel Tower, Monet’s garden and the Water Lilies at the Musée de l’Orangerie.",
      ja: "エッフェル塔の花火、モネの庭、そしてオランジュリー美術館の睡蓮。"
    },
    journal: ""
  },
  {
    id: "copenhagen-museums",
    youtube: "https://youtu.be/jUdUummmonA",
    title: {
      en: "Copenhagen Travel Vlog — Museum, Coffee, Food, New Hotel, Noma Projects Shop, Ny Carlsberg, Aamanns",
      ja: "コペンハーゲン旅行Vlog — ミュージアム、コーヒー、食、新しいホテル、Noma Projects Shop、Ny Carlsberg、Aamanns"
    },
    description: {
      en: "Museums, coffee and good food — a new hotel, the Noma Projects shop, Ny Carlsberg and Aamanns.",
      ja: "ミュージアム、コーヒー、おいしい食事。新しいホテル、Noma Projects のショップ、Ny Carlsberg、Aamanns へ。"
    },
    journal: "copenhagen"
  },
  {
    id: "copenhagen",
    youtube: "https://youtu.be/ZhzrqosA1ms",
    title: {
      en: "Copenhagen Travel Vlog — Café, Design, Michelin Smørrebrød, Canal Cruise, Tivoli, Nyhavn",
      ja: "コペンハーゲン旅行Vlog — カフェ、デザイン、ミシュランのスモーブロー、運河クルーズ、チボリ公園、ニューハウン"
    },
    description: {
      en: "Cafés, Danish design, a Michelin smørrebrød lunch, a canal cruise, Tivoli Gardens and Nyhavn.",
      ja: "カフェ、デンマークデザイン、ミシュランのスモーブローのランチ、運河クルーズ、チボリ公園、そしてニューハウン。"
    },
    journal: "copenhagen"
  },
  {
    id: "copenhagen-design-day",
    youtube: "https://youtu.be/tMUZtCO81IM",
    title: {
      en: "Copenhagen Travel Vlog — A Design Lover’s Day: Arne Jacobsen, Finn Juhl, Louisiana Museum & Cafés",
      ja: "コペンハーゲン旅行Vlog — デザイン好きの1日：アルネ・ヤコブセン、フィン・ユール、ルイジアナ美術館とカフェ"
    },
    description: {
      en: "A day for design lovers: Arne Jacobsen, Finn Juhl, the Louisiana Museum of Modern Art and cafés along the way.",
      ja: "デザイン好きのための1日。アルネ・ヤコブセン、フィン・ユール、ルイジアナ近代美術館、そして道中のカフェ。"
    },
    journal: "copenhagen"
  },
  {
    id: "copenhagen-day4",
    youtube: "https://youtu.be/UkC7dm9h0-M",
    title: {
      en: "Copenhagen Travel Vlog Day 4 — Why I Fell in Love with Copenhagen: Bakeries, Michelin & Design",
      ja: "コペンハーゲン旅行Vlog 4日目 — コペンハーゲンに恋した理由：ベーカリー、ミシュラン、デザイン"
    },
    description: {
      en: "Day 4 in Copenhagen — bakeries, a Michelin meal and Danish design, and why this city stole my heart.",
      ja: "コペンハーゲン4日目。ベーカリー、ミシュランの食事、デンマークデザイン。この街に心をつかまれた理由。"
    },
    journal: "copenhagen"
  },
  {
    id: "tokyo-christmas",
    youtube: "https://youtu.be/T94hU2I7BRk",
    title: {
      en: "Tokyo Christmas Illuminations — Harry Potter × Marunouchi, Omotesando & Tokyo Station, Jazz",
      ja: "東京クリスマスイルミネーション — ハリー・ポッター×丸の内、表参道と東京駅、ジャズ"
    },
    description: {
      en: "Christmas lights in Tokyo — the Harry Potter × Marunouchi illuminations, Omotesando and Tokyo Station, set to jazz.",
      ja: "東京のクリスマスイルミネーション。ハリー・ポッター×丸の内、表参道、東京駅をジャズとともに。"
    },
    journal: ""
  }
];
