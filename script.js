const GAME_DATA = {
  undertale: {
    title: "Undertale",
    genre: "고전 도트게임",
    detailImage: "header.jpg",
    description:
      "살아남느냐, 친구가 되느냐. 선택에 따라 모든 전투가 달라지는 인디 RPG의 정석으로, 독특한 유머와 감동적인 서사가 여전히 회자됩니다.",
    playtime: "엔딩까지 6~8시간",
    platform: "PC / Nintendo Switch / PS4",
  },
  witchhouse: {
    title: "마녀의 집",
    genre: "호러 퍼즐",
    detailImage: "B.jpg",
    description:
      "숨 돌릴 틈 없이 덮쳐오는 함정과 반전으로 유명한 프리 호러 게임. 회피와 퍼즐을 반복하며 저택의 비밀을 파헤쳐야 합니다.",
    playtime: "완주 2~3시간",
    platform: "PC",
  },
  doom: {
    title: "DOOM (2016)",
    genre: "FPS 액션",
    detailImage: "둠2016_커버.jpg",
    description:
      "지옥 군단을 모조리 갈아버리는 하이퍼 FPS. 파쿠르와 근접 처형을 섞은 전투 루프로 2010년대 최고의 리부트라 불립니다.",
    playtime: "캠페인 12~14시간",
    platform: "PC / PS4 / Xbox One",
  },
  sannabi: {
    title: "SANABI",
    genre: "사이버 액션",
    detailImage: "산나비_일러스트.jpg",
    description:
      "클로 로프를 활용한 고공 액션과 감성적인 픽셀 아트를 내세운 국산 인디 명작. 도시 음모를 추적하는 스토리가 몰입감을 더합니다.",
    playtime: "러닝타임 6~7시간",
    platform: "PC / Nintendo Switch",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".game-card");
  const detail = document.getElementById("game-detail");
  let activeId = "";

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.game;
      if (!GAME_DATA[id]) return;
      activeId = id;
      setActiveCard();
      renderDetail(GAME_DATA[id]);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
  });

  function setActiveCard() {
    cards.forEach((card) => {
      card.classList.toggle("is-active", card.dataset.game === activeId);
    });
  }

  function renderDetail(game) {
    detail.innerHTML = `
      <div class="game-detail__media">
        <img src="${game.detailImage}" alt="${game.title} 추가 이미지" />
      </div>
      <div class="game-detail__content">
        <p class="game-detail__genre">🎮 ${game.genre}</p>
        <h3 class="game-detail__title">${game.title}</h3>
        <p class="game-detail__desc">${game.description}</p>
        <div class="game-detail__meta">
          <p>${game.playtime}</p>
          <p>플랫폼: ${game.platform}</p>
        </div>
      </div>
    `;
  }
});

