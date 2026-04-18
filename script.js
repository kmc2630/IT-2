const defaultTopicsByCategory = {
  学校: [
    "好きな教科は？",
    "苦手な教科は？",
    "印象に残ってる先生は？",
    "学校で一番楽しい時間は？",
    "テスト前どうやって勉強する？",
    "授業中に眠くなる？",
    "学校のルールどう思う？",
    "制服あるのってどう？",
    "部活入ってる？",
    "学校での思い出は？",
    "修学旅行で一番楽しかったことは？",
    "学校の好きな場所は？",
    "昼休み何してる？",
    "宿題はすぐやる派？後回し？",
    "クラスの雰囲気どう？",
    "体育の授業好き？",
    "文化祭でやりたいことは？",
    "先生との距離感どう思う？",
    "席替えって好き？",
    "学校に持っていきがちなものは？",
    "朝起きるのつらい？",
    "学校で流行ってることは？",
    "一番好きな行事は？",
    "学校での黒歴史ある？",
    "グループワーク好き？",
    "学校やめたいって思ったことある？",
    "授業サボったことある？",
    "理想の学校ってどんな感じ？",
    "オンライン授業どう思う？",
    "卒業したらやりたいことは？"
  ],

  友だち: [
    "友達ってどんな存在？",
    "友達に求めることは？",
    "親友って何人くらいいる？",
    "初対面の人とすぐ仲良くなれる？",
    "友達とよく何して遊ぶ？",
    "長く続く友達の特徴は？",
    "友達とケンカしたことある？",
    "仲直りどうやってする？",
    "友達の好きなところは？",
    "苦手なタイプの人は？",
    "友達と価値観違ったらどうする？",
    "広く浅く派？狭く深く派？",
    "友達と毎日連絡とる？",
    "友達と旅行行ったことある？",
    "昔からの友達と今の友達どっちが大事？",
    "友達に裏切られたことある？",
    "信頼ってどうやって築く？",
    "友達に秘密話せる？",
    "友達に影響されたことは？",
    "友達といるときの自分好き？",
    "友達の誕生日どう祝う？",
    "友達と距離置きたいときどうする？",
    "同性と異性どっちが話しやすい？",
    "友達の数って大事？",
    "一番思い出に残ってる友達との出来事は？",
    "友達と沈黙って気まずい？",
    "友達に嫉妬したことある？",
    "友達を作るコツは？",
    "理想の友達関係は？",
    "一生付き合いたい友達ってどんな人？"
  ],

  趣味: [
    "最近ハマってる趣味は？",
    "これから始めたい趣味は？",
    "休日は何して過ごす？",
    "インドア派？アウトドア派？",
    "好きなゲームは？",
    "おすすめのアニメは？",
    "好きな映画ジャンルは？",
    "音楽は何聴く？",
    "スポーツやる？見る派？",
    "旅行好き？",
    "行ってみたい場所は？",
    "一人でできる趣味ある？",
    "コレクションしてるものは？",
    "長く続いてる趣味は？",
    "趣味にいくらくらい使う？",
    "新しい趣味見つけるには？",
    "趣味が合う人って大事？",
    "暇なとき何する？",
    "好きなYouTuberは？",
    "ゲーム何時間くらいやる？",
    "映画館行く派？家派？",
    "音楽聴くタイミングは？",
    "スポーツ観戦好き？",
    "クリエイティブな趣味ある？",
    "趣味でストレス発散できる？",
    "おすすめの漫画は？",
    "昔ハマってた趣味は？",
    "趣味が仕事になるのはあり？",
    "一番お金かけた趣味は？",
    "趣味ない人ってどう思う？"
  ],

  人生: [
    "人生で一番大事だと思うことは？",
    "後悔していることはある？",
    "これまでで一番頑張ったことは？",
    "人生の目標は？",
    "幸せって何だと思う？",
    "人生でやりたいことリストある？",
    "人生の転機はいつ？",
    "今の自分に満足してる？",
    "将来どんな人になりたい？",
    "人生やり直せるならどうする？",
    "一番大切にしてるものは？",
    "今までで一番嬉しかったことは？",
    "人生で一番辛かったことは？",
    "成功って何だと思う？",
    "挑戦することって大事？",
    "自分の強みは何だと思う？",
    "人生で影響を受けた人は？",
    "夢と現実どっちを優先する？",
    "努力と才能どっちが大事？",
    "人生で一番怖いことは？",
    "時間とお金どっちが大事？",
    "人生でやっておきたいことは？",
    "自分を一言で表すと？",
    "どんな大人になりたい？",
    "今の生活に満足してる？",
    "人生で一番の学びは？",
    "未来に不安ある？",
    "どんな時に幸せを感じる？",
    "自分の人生に点数つけるなら？",
    "これからの人生で一番楽しみなことは？"
  ],

  恋愛: [
    "好きなタイプは？",
    "一目惚れってあると思う？",
    "告白する派？されたい派？",
    "理想のデートは？",
    "恋愛で一番大事なことは？",
    "束縛ってあり？なし？",
    "好きな人にどうアピールする？",
    "遠距離恋愛できる？",
    "友達から恋愛に発展するのはあり？",
    "恋人に求める条件は？",
    "記念日って大事？",
    "嫉妬するタイプ？",
    "好きになるきっかけは？",
    "付き合う前と後で変わる？",
    "恋愛と友情どっちが大事？",
    "年上と年下どっちがいい？",
    "恋愛での失敗談ある？",
    "告白されるならどんなシチュがいい？",
    "理想のプロポーズは？",
    "LINEの頻度どれくらいがいい？",
    "恋人に嘘つかれたらどうする？",
    "元恋人と友達に戻れる？",
    "恋愛で妥協できることは？",
    "好きな人ができたらすぐ気づく？",
    "恋愛で一番嬉しかったことは？",
    "浮気ってどこからアウト？",
    "恋人にするなら性格と見た目どっち重視？",
    "恋愛って面倒だと思う？",
    "理想の結婚年齢は？",
    "恋愛において一番大切な価値観は？"
  ],

  真面目: [
    "努力は必ず報われると思う？",
    "ルールは守るべき？",
    "正義って何だと思う？",
    "個性と協調性どっちが大事？",
    "SNSの影響って大きいと思う？",
    "学歴は重要？",
    "自由と責任どっちが重い？",
    "嘘はついてもいいと思う？",
    "平等と公平の違いって何？",
    "成功する人の共通点は？",
    "働く意味って何？",
    "AIは人間を超えると思う？",
    "お金で幸せは買える？",
    "環境問題についてどう思う？",
    "教育って変わるべき？",
    "日本の良いところは？",
    "日本の課題は？",
    "グローバル化って必要？",
    "リーダーに必要な資質は？",
    "失敗は必要だと思う？",
    "競争社会ってどう思う？",
    "人は変われると思う？",
    "多様性って何だと思う？",
    "情報社会の問題点は？",
    "ネットと現実どっちが大事？",
    "人間関係で大切なことは？",
    "自分らしさって何？",
    "成功と幸せは同じ？",
    "社会に貢献するって何？",
    "責任感ってどうやって育つ？"
  ],

  もしも: [
    "もしも1日だけ透明人間になれたら何する？",
    "もしも100万円もらえたら何に使う?",
    "もしもタイムスリップできるなら過去と未来どっち？",
    "もしも空を飛べたらどこ行く？",
    "もしも一つだけ願いが叶うなら？",
    "もしも無人島に行くなら何持っていく？",
    "もしも動物になれるなら何になる？",
    "もしも別の国に住むならどこ？",
    "もしも一日だけ有名人になれるなら誰？",
    "もしも学校がなくなったら何する？",
    "もしも永遠に同じ年齢なら何歳がいい？",
    "もしも1億円当たったら?",
    "もしも魔法が使えたら何する？",
    "もしもゲームの世界に入れるならどのゲーム？",
    "もしも一日だけ性別が変わったら？",
    "もしも未来が見えたら見る？",
    "もしも好きな仕事だけして生きれるなら？",
    "もしも時間を止められたら？",
    "もしも一つだけ才能をもらえるなら？",
    "もしも宇宙に行けるなら行く？",
    "もしも過去の自分に会えたら何言う？",
    "もしも人生やり直せるならどこから？",
    "もしも一生同じ食べ物しか食べられないなら？",
    "もしも一日中自由に過ごせるなら何する？",
    "もしも記憶を消せるなら消したい？",
    "もしも一瞬でどこでも行けるなら？",
    "もしも映画の主人公になれるならどれ？",
    "もしも世界に自分一人だったら？",
    "もしも完璧な人間になれるならなる？",
    "もしも未来の自分に会えたら聞きたいことは？"
  ]
};

const STORAGE_KEYS = {
  topics: "talk_shuffle_topics_by_category",
  history: "talk_shuffle_history",
  darkMode: "talk_shuffle_dark_mode"
};

const categoryScreen = document.getElementById("categoryScreen");
const shuffleScreen = document.getElementById("shuffleScreen");
const categoryButtons = document.getElementById("categoryButtons");
const selectedCategoryName = document.getElementById("selectedCategoryName");
const backButton = document.getElementById("backButton");

const editCategorySelect = document.getElementById("editCategorySelect");
const topicBox = document.getElementById("topicBox");
const slotReel = document.getElementById("slotReel");
const shuffleButton = document.getElementById("shuffleButton");
const settingsToggle = document.getElementById("settingsToggle");
const settingsBox = document.getElementById("settingsBox");
const resetTopicsButton = document.getElementById("resetTopicsButton");
const clearHistoryButton = document.getElementById("clearHistoryButton");
const historyList = document.getElementById("historyList");
const emptyHistory = document.getElementById("emptyHistory");
const darkModeToggle = document.getElementById("darkModeToggle");

const newCategoryInput = document.getElementById("newCategoryInput");
const addCategoryButton = document.getElementById("addCategoryButton");
const deleteCategoryButton = document.getElementById("deleteCategoryButton");

const singleTopicInput = document.getElementById("singleTopicInput");
const addSingleTopicButton = document.getElementById("addSingleTopicButton");
const topicItemsList = document.getElementById("topicItemsList");
const emptyTopics = document.getElementById("emptyTopics");
const topicCount = document.getElementById("topicCount");
const clearTopicsButton = document.getElementById("clearTopicsButton");

const SLOT_ITEM_HEIGHT = 63;
const CENTER_INDEX = 1;

let spinInterval = null;
let isSpinning = false;
let currentTopic = "";
let currentCategory = "";
let reelIndex = 0;

function cloneDefaultTopics() {
  return JSON.parse(JSON.stringify(defaultTopicsByCategory));
}

function getStoredTopicsByCategory() {
  const saved = localStorage.getItem(STORAGE_KEYS.topics);

  if (!saved) {
    return cloneDefaultTopics();
  }

  try {
    const parsed = JSON.parse(saved);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
  } catch (error) {
    console.error("カテゴリ話題の読み込みに失敗:", error);
  }

  return cloneDefaultTopics();
}

function saveTopicsByCategory(topicsByCategory) {
  localStorage.setItem(STORAGE_KEYS.topics, JSON.stringify(topicsByCategory));
}

function getHistory() {
  const saved = localStorage.getItem(STORAGE_KEYS.history);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("履歴の読み込みに失敗:", error);
    return [];
  }
}

function saveHistory(history) {
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
}

function renderHistory() {
  const history = getHistory();
  historyList.innerHTML = "";

  if (history.length === 0) {
    emptyHistory.style.display = "block";
    return;
  }

  emptyHistory.style.display = "none";

  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.category}：${item.topic}`;
    historyList.appendChild(li);
  });
}

function getCategoryNames() {
  const topicsByCategory = getStoredTopicsByCategory();
  return Object.keys(topicsByCategory);
}

function renderCategoryButtons() {
  const topicsByCategory = getStoredTopicsByCategory();
  const categoryNames = Object.keys(topicsByCategory);

  categoryButtons.innerHTML = "";

  categoryNames.forEach((categoryName) => {
    const topics = topicsByCategory[categoryName] || [];
    const button = document.createElement("button");
    button.className = "category-button";
    button.type = "button";

    button.innerHTML = `
      <span class="category-title">${categoryName}</span>
      <span class="category-count">${topics.length}個の話題</span>
    `;

    button.addEventListener("click", () => {
      openShuffleScreen(categoryName);
    });

    categoryButtons.appendChild(button);
  });
}

function renderEditCategorySelect() {
  const categoryNames = getCategoryNames();
  const selectedEdit = editCategorySelect.value || categoryNames[0] || "";

  editCategorySelect.innerHTML = "";

  categoryNames.forEach((categoryName) => {
    const option = document.createElement("option");
    option.value = categoryName;
    option.textContent = categoryName;
    editCategorySelect.appendChild(option);
  });

  if ([...editCategorySelect.options].some((option) => option.value === selectedEdit)) {
    editCategorySelect.value = selectedEdit;
  } else if (categoryNames.length > 0) {
    editCategorySelect.value = categoryNames[0];
  }

  renderTopicEditor();
}

function renderTopicEditor() {
  const topicsByCategory = getStoredTopicsByCategory();
  const selectedCategory = editCategorySelect.value;
  const topics = topicsByCategory[selectedCategory] || [];

  topicItemsList.innerHTML = "";
  topicCount.textContent = `話題 ${topics.length}個`;

  if (topics.length === 0) {
    emptyTopics.style.display = "block";
    return;
  }

  emptyTopics.style.display = "none";

  topics.forEach((topic, index) => {
    const li = document.createElement("li");

    const text = document.createElement("div");
    text.className = "topic-item-text";
    text.textContent = topic;

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn btn-danger";
    deleteButton.type = "button";
    deleteButton.textContent = "削除";
    deleteButton.addEventListener("click", () => {
      deleteTopicAt(index);
    });

    li.appendChild(text);
    li.appendChild(deleteButton);
    topicItemsList.appendChild(li);
  });
}

function addSingleTopic() {
  const selectedCategory = editCategorySelect.value;
  const topic = singleTopicInput.value.trim();

  if (!selectedCategory) {
    alert("先にカテゴリを選んでな。");
    return;
  }

  if (!topic) {
    alert("話題を入れてな。");
    return;
  }

  const topicsByCategory = getStoredTopicsByCategory();
  const topics = topicsByCategory[selectedCategory] || [];

  if (topics.includes(topic)) {
    alert("その話題はもう入ってるで。");
    return;
  }

  topics.push(topic);
  topicsByCategory[selectedCategory] = topics;
  saveTopicsByCategory(topicsByCategory);

  singleTopicInput.value = "";
  renderTopicEditor();
  renderCategoryButtons();
}

function deleteTopicAt(index) {
  const selectedCategory = editCategorySelect.value;
  const topicsByCategory = getStoredTopicsByCategory();
  const topics = topicsByCategory[selectedCategory] || [];

  topics.splice(index, 1);
  topicsByCategory[selectedCategory] = topics;
  saveTopicsByCategory(topicsByCategory);

  renderTopicEditor();
  renderCategoryButtons();
}

function clearAllTopicsInCategory() {
  const selectedCategory = editCategorySelect.value;

  if (!selectedCategory) {
    return;
  }

  const confirmed = confirm(`「${selectedCategory}」の話題を全部消してええ？`);
  if (!confirmed) {
    return;
  }

  const topicsByCategory = getStoredTopicsByCategory();
  topicsByCategory[selectedCategory] = [];
  saveTopicsByCategory(topicsByCategory);

  renderTopicEditor();
  renderCategoryButtons();
}

function getTopicsForCurrentCategory() {
  const topicsByCategory = getStoredTopicsByCategory();

  if (!currentCategory) {
    return [];
  }

  return topicsByCategory[currentCategory] || [];
}

function buildSlotItems(topics, centerTopic) {
  if (topics.length === 0) {
    return [
      "このカテゴリに話題がないで",
      "このカテゴリに話題がないで",
      "このカテゴリに話題がないで"
    ];
  }

  const beforeTopic = topics[Math.floor(Math.random() * topics.length)];
  const afterTopic = topics[Math.floor(Math.random() * topics.length)];

  return [beforeTopic, centerTopic, afterTopic];
}

function renderSlot(items) {
  slotReel.innerHTML = "";

  items.forEach((text, index) => {
    const item = document.createElement("div");
    item.className = "slot-item";

    if (index === CENTER_INDEX) {
      item.classList.add("active");
    }

    item.textContent = text;
    slotReel.appendChild(item);
  });
}

function resetSlotMessage(text) {
  renderSlot([text, text, text]);
  slotReel.style.transition = "none";
  slotReel.style.transform = `translateY(-${CENTER_INDEX * SLOT_ITEM_HEIGHT}px)`;
}

function openShuffleScreen(categoryName) {
  stopShuffleWithoutHistory();

  currentCategory = categoryName;
  currentTopic = "";
  selectedCategoryName.textContent = categoryName;
  shuffleButton.textContent = "話題をシャッフル";
  resetSlotMessage("シャッフルを押して話題を出そう");

  categoryScreen.classList.add("hidden");
  shuffleScreen.classList.remove("hidden");
}

function openCategoryScreen() {
  stopShuffleWithoutHistory();

  shuffleScreen.classList.add("hidden");
  categoryScreen.classList.remove("hidden");

  currentTopic = "";
  currentCategory = "";
  shuffleButton.textContent = "話題をシャッフル";
  resetSlotMessage("シャッフルを押して話題を出そう");
}

function spinOneStep() {
  const topics = getTopicsForCurrentCategory();

  if (topics.length === 0) {
    resetSlotMessage("このカテゴリに話題がないで");
    return;
  }

  const nextTopic = topics[reelIndex % topics.length];
  const items = buildSlotItems(topics, nextTopic);

  slotReel.style.transition = "none";
  renderSlot(items);
  slotReel.style.transform = "translateY(0px)";

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      slotReel.style.transition = "transform 0.06s linear";
      slotReel.style.transform = `translateY(-${CENTER_INDEX * SLOT_ITEM_HEIGHT}px)`;
    });
  });

  currentTopic = nextTopic;
  reelIndex += 1;
}

function startShuffle() {
  const topics = getTopicsForCurrentCategory();

  if (topics.length === 0) {
    resetSlotMessage("このカテゴリに話題がないで");
    return;
  }

  isSpinning = true;
  shuffleButton.textContent = "ストップ";
  reelIndex = Math.floor(Math.random() * topics.length);

  spinOneStep();
  spinInterval = setInterval(spinOneStep, 70);
}

function stopShuffle() {
  if (!isSpinning) {
    return;
  }

  clearInterval(spinInterval);
  spinInterval = null;
  isSpinning = false;
  shuffleButton.textContent = "話題をシャッフル";

  const topics = getTopicsForCurrentCategory();

  if (topics.length === 0 || !currentTopic) {
    return;
  }

  const finalItems = buildSlotItems(topics, currentTopic);
  slotReel.style.transition = "transform 0.12s ease-out";
  renderSlot(finalItems);
  slotReel.style.transform = `translateY(-${CENTER_INDEX * SLOT_ITEM_HEIGHT}px)`;

  const history = getHistory();
  history.unshift({
    category: currentCategory,
    topic: currentTopic
  });

  saveHistory(history.slice(0, 20));
  renderHistory();
}

function stopShuffleWithoutHistory() {
  if (spinInterval) {
    clearInterval(spinInterval);
  }

  spinInterval = null;
  isSpinning = false;
  slotReel.style.transition = "none";
  shuffleButton.textContent = "話題をシャッフル";
}

function toggleShuffle() {
  if (isSpinning) {
    stopShuffle();
  } else {
    startShuffle();
  }
}

function addCategory() {
  const categoryName = newCategoryInput.value.trim();

  if (!categoryName) {
    alert("カテゴリ名を入れてな。");
    return;
  }

  const topicsByCategory = getStoredTopicsByCategory();

  if (topicsByCategory[categoryName]) {
    alert("そのカテゴリはもうあるで。");
    return;
  }

  topicsByCategory[categoryName] = [];
  saveTopicsByCategory(topicsByCategory);

  newCategoryInput.value = "";
  renderCategoryButtons();
  renderEditCategorySelect();
  editCategorySelect.value = categoryName;
  renderTopicEditor();
}

function deleteCategory() {
  const selectedCategory = editCategorySelect.value;
  const topicsByCategory = getStoredTopicsByCategory();
  const categoryNames = Object.keys(topicsByCategory);

  if (categoryNames.length <= 1) {
    alert("最後の1つは削除できへんで。");
    return;
  }

  if (!selectedCategory || !topicsByCategory[selectedCategory]) {
    alert("削除するカテゴリが見つからへん。");
    return;
  }

  const confirmed = confirm(`「${selectedCategory}」を削除してええ？`);
  if (!confirmed) {
    return;
  }

  delete topicsByCategory[selectedCategory];
  saveTopicsByCategory(topicsByCategory);

  if (currentCategory === selectedCategory) {
    openCategoryScreen();
  }

  renderCategoryButtons();
  renderEditCategorySelect();
}

function applyDarkMode(enabled) {
  document.body.classList.toggle("dark", enabled);
  darkModeToggle.checked = enabled;
  localStorage.setItem(STORAGE_KEYS.darkMode, JSON.stringify(enabled));
}

function initializeDarkMode() {
  const saved = localStorage.getItem(STORAGE_KEYS.darkMode);

  if (saved === null) {
    applyDarkMode(false);
    return;
  }

  try {
    const isDarkMode = JSON.parse(saved);
    applyDarkMode(isDarkMode);
  } catch (error) {
    console.error("ダークモード設定の読み込みに失敗:", error);
    applyDarkMode(false);
  }
}

settingsToggle.addEventListener("click", () => {
  settingsBox.classList.toggle("open");

  if (settingsBox.classList.contains("open")) {
    settingsToggle.textContent = "設定を閉じる";
  } else {
    settingsToggle.textContent = "設定";
  }
});

backButton.addEventListener("click", openCategoryScreen);
shuffleButton.addEventListener("click", toggleShuffle);
editCategorySelect.addEventListener("change", renderTopicEditor);

addCategoryButton.addEventListener("click", addCategory);

newCategoryInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addCategory();
  }
});

addSingleTopicButton.addEventListener("click", addSingleTopic);

singleTopicInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addSingleTopic();
  }
});

clearTopicsButton.addEventListener("click", clearAllTopicsInCategory);
deleteCategoryButton.addEventListener("click", deleteCategory);

resetTopicsButton.addEventListener("click", () => {
  saveTopicsByCategory(cloneDefaultTopics());

  if (currentCategory && !cloneDefaultTopics()[currentCategory]) {
    openCategoryScreen();
  }

  renderCategoryButtons();
  renderEditCategorySelect();
  alert("初期話題に戻したで。");
});

clearHistoryButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.history);
  renderHistory();
  alert("履歴を消したで。");
});

darkModeToggle.addEventListener("change", (event) => {
  applyDarkMode(event.target.checked);
});

window.addEventListener("beforeunload", () => {
  if (spinInterval) {
    clearInterval(spinInterval);
  }
});

renderCategoryButtons();
renderEditCategorySelect();
renderHistory();
initializeDarkMode();
resetSlotMessage("シャッフルを押して話題を出そう");