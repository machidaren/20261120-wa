
Vue.createApp({
  data() {
    return {
      // ゲーム開始状態
      gameStarted: false,

      // ペアごとの画像データ
      cardImages: [
        {
          pairId: 1,
          name: "沢城みゆき",
          images: [
            "../images/峰不二子.webp",
            "../images/鬼太郎.png"
          ]
        },
        {
          pairId: 2,
          name: "茶風林",
          images: [
            "../images/永沢.png",
            "../images/波平.jpg"
          ]
        },
        {
          pairId: 3,
          name: "三石琴乃",
          images: [
            "../images/野比玉子.webp",
            "../images/月野うさぎ.jpg"
          ]
        },
        {
          pairId: 4,
          name: "山寺宏一",
          images: [
            "../images/ジャムおじさん.gif",
            "../images/ドナルドダック.jpg"
          ]
        },
        {
          pairId: 5,
          name: "山口勝平",
          images: [
            "../images/工藤新一.webp",
            "../images/ウソップ.jpg"
          ]
        },
        {
          pairId: 6,
          name: "林原めぐみ",
          images: [
            "../images/灰原哀.webp",
            "../images/ハローキティ.png"
          ]
        },
        {
          pairId: 7,
          name: "高木渉",
          images: [
            "../images/高木渉.jpg",
            "../images/小嶋元太.webp"
          ]
        },
        {
          pairId: 8,
          name: "大谷育江",
          images: [
            "../images/ピカチュウ.jpg",
            "../images/光彦.webp"
          ]
        }
      ],

      cards: [],
      flippedCards: [],
      turns: 0,
      matchedPairs: 0,
      lockBoard: false
    };
  },

  computed: {
    // ゲームクリア判定
    isGameClear() {
      return this.matchedPairs === this.cardImages.length;
    }
  },

  methods: {

    // ゲーム開始
    startGame() {
      this.gameStarted = true;
      this.restartGame();
    },

    // カード生成
    createCards() {
      const cards = [];

      this.cardImages.forEach((item) => {

        // それぞれ違う画像を1枚ずつ作る
        item.images.forEach((image) => {
          cards.push({
            id: cards.length,
            pairId: item.pairId,
            name: item.name,
            image: image,
            flipped: false,
            matched: false
          });
        });

      });

      // シャッフル
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [cards[i], cards[j]] = [cards[j], cards[i]];
      }

      this.cards = cards;
    },

    // カードをめくる
    flipCard(card) {

      // 操作制限
      if (
        !this.gameStarted ||
        this.lockBoard ||
        card.flipped ||
        card.matched
      ) {
        return;
      }

      // 表向きにする
      card.flipped = true;

      this.flippedCards.push(card);

      // 2枚めくったら判定
      if (this.flippedCards.length === 2) {
        this.turns++;
        this.checkMatch();
      }
    },

    // ペア判定
    checkMatch() {
      const [card1, card2] = this.flippedCards;

      // ペアIDが一致すれば正解
      if (card1.pairId === card2.pairId) {

        card1.matched = true;
        card2.matched = true;

        this.matchedPairs++;

        this.flippedCards = [];

      } else {

        // 不正解なら操作をロック
        this.lockBoard = true;

        setTimeout(() => {

          card1.flipped = false;
          card2.flipped = false;

          this.flippedCards = [];
          this.lockBoard = false;

        }, 1000);

      }
    },

    // リスタート
    restartGame() {
      this.flippedCards = [];
      this.turns = 0;
      this.matchedPairs = 0;
      this.lockBoard = false;

      this.createCards();
    },

    // タイトル画面に戻る
    backToTitle() {
      this.gameStarted = false;

      this.flippedCards = [];
      this.cards = [];

      this.turns = 0;
      this.matchedPairs = 0;
      this.lockBoard = false;
    },

    // 画像読み込み失敗時
    handleImageError(event) {
      event.target.style.display = "none";
      event.target.parentElement.style.background = "#e5e7eb";
    }
  }

}).mount("#app");
