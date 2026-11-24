const speakerNotes = {
  1: `「各位師長與研究夥伴好。

當街頭暴力或校園霸凌發生時，為什麼多數人選擇冷眼旁觀？而少數人卻能挺身而出？

今天我們跨越半個世紀的學術脈絡，整合 1968 年 Darley 與 Latané 的開山心理學實驗、2014 年社會學與犯罪學的理論突破，以及臺灣與亞洲在校園霸凌現場的最新實證，共同探討這場『人性自私與社會關懷』的深刻對話。」`,

  2: `「1968 年，Darley 與 Latané 進行了心理學史上最著名的對講機癲癇發作實驗。

當受試者以為只有自己與受害者在線上時，高達 85% 的人在一分鐘內衝出房間求救；但當在場旁觀者增加到 4 人時，通報率暴跌到 31%，反應時間拖長三倍。

這項實驗以鐵證確立了『責任擴散（Diffusion of Responsibility）』：旁觀者人數越多，個人的道德責任感被均攤，造就了結構性的沉默。」`,

  3: `「同年，兩位學者進行了冒煙房間實驗。

當房間冒出濃煙時，單獨一人有 75% 迅速通報；但只要身邊有兩位假裝若無其事的冷淡同夥，通報率瞬間降到 10%！90% 的人選擇揉著眼睛繼續寫問卷。

這證實了『多元無知（Pluralistic Ignorance）』：在危機初期，我們往往透過觀察他人的平靜來欺騙自己『應該沒事』。集體冷漠不是冷酷，而是集體彼此誤導的產物。」`,

  4: `「教科書常引用的 1964 年紐約凱蒂案『38 人冷血不報警』，經現代歷史考證證實是記者的誇大報導與警方吃案，當晚其實有鄰居報警與奔赴安慰。

東華大學盧亭榕教授進一步指出，臺灣民眾面對街頭暴力不願報警，往往不是無情，而是恐懼後續作筆錄與出庭作證的『程序麻煩』。

澄清 110 現場報案免做筆錄的制度常識，是破除冷漠的重要制度鑰匙。」`,

  5: `「古典犯罪學與經濟學總是預設『人皆自私自利』。

2014 年，著名犯罪學家 Robert Agnew 發表歷史性演說，提出『社會關懷理論（Social Concern Theory）』。

他指出人類演化賦予了我們超越自利的親社會本能。特別是『道德直覺』與『同理心』，讓我們在看到他人受苦時會產生內在道德懲罰。這為打破旁觀者冷漠提供了強大的內在心理動力。」`,

  6: `「陳柏勳教授針對高雄市 1,100 名高中職生的實證研究，將 Agnew 的理論在臺灣教育現場進行了完美檢驗。

研究發現高達 76% 的學生目睹言語霸凌。更重要的是，研究發現了精細的分流機制：

當面對重大肢體暴力時，驅動學生冒著危險當場制止的是『道德直覺』；而在面對排擠孤立時，驅動學生事後私下安慰受害者的則是『情感同理心』。」`,

  7: `「張思雨在 2025 年的最新綜述中指出，霸凌現場的旁觀者並非無差別的背景板，而是分為三個陣營：

給予霸凌者權力回饋的『助推者』、讓暴力常態化的『局外者』，以及挺身捍衛的『保護者』。

在網路欺凌時代，匿名性使得責任擴散成倍加劇。我們必須在個體認知、情境安全與文化常模三個層面同步施策。」`,

  8: `「綜合這六篇文獻，我們得出一個清晰的決策博弈模型：

學生的介入行為，取決於『內在社會關懷驅動力』是否大於『外部情境壓制力』。

單靠道德說教無濟於事，學校必須做兩件事：
第一，推動 SEL 與 SEE Learning，強化學生的情緒辨識與道德直覺；
第二，建立真正免於報復恐懼的匿名保護體系，將介入的情境成本降到最低。」`,

  9: `「從 1968 年紐約與哥倫比亞大學實驗室裡的濃煙與對講機，到 2021 年高雄高中職校園裡的霸凌調查，半個世紀的研究告訴我們：

集體冷漠是情境的牢籠，而社會關懷與制度支持是破局的鑰匙。

唯有教育引領每位學生從局外人轉變為守護者，校園才能真正成為免於恐懼的港灣。謝謝大家！」`
};

let currentSlide = 1;
const totalSlides = 9;

const slides = document.querySelectorAll('.slide');
const progressBar = document.getElementById('progress-bar');
const currentSlideEl = document.getElementById('current-slide');
const totalSlidesEl = document.getElementById('total-slides');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const notesPanel = document.getElementById('notes-panel');
const notesContent = document.getElementById('notes-content');
const notesToggle = document.getElementById('notes-toggle');
const notesClose = document.getElementById('notes-close');
const fullscreenBtn = document.getElementById('fullscreen');
const printBtn = document.getElementById('print');

function showSlide(index) {
  if (index < 1) index = 1;
  if (index > totalSlides) index = totalSlides;

  slides.forEach((s, idx) => {
    if (idx + 1 === index) {
      s.hidden = false;
      void s.offsetWidth;
      s.classList.add('active');
    } else {
      s.classList.remove('active');
      s.hidden = true;
    }
  });

  currentSlide = index;
  currentSlideEl.textContent = currentSlide;
  progressBar.style.width = `${(currentSlide / totalSlides) * 100}%`;

  prevBtn.disabled = currentSlide === 1;
  nextBtn.disabled = currentSlide === totalSlides;

  updateNotes();
}

function updateNotes() {
  if (speakerNotes[currentSlide]) {
    notesContent.textContent = speakerNotes[currentSlide];
  } else {
    notesContent.textContent = '此頁暫無額外備註。';
  }
}

function nextSlide() {
  if (currentSlide < totalSlides) {
    showSlide(currentSlide + 1);
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    showSlide(currentSlide - 1);
  }
}

function toggleNotes() {
  const isHidden = notesPanel.hidden;
  notesPanel.hidden = !isHidden;
  notesToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
notesToggle.addEventListener('click', toggleNotes);
notesClose.addEventListener('click', () => {
  notesPanel.hidden = true;
  notesToggle.setAttribute('aria-expanded', 'false');
});
fullscreenBtn.addEventListener('click', toggleFullscreen);
printBtn.addEventListener('click', () => window.print());

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  switch (e.key) {
    case 'ArrowRight':
    case 'PageDown':
    case ' ':
      e.preventDefault();
      nextSlide();
      break;
    case 'ArrowLeft':
    case 'PageUp':
      e.preventDefault();
      prevSlide();
      break;
    case 'Home':
      e.preventDefault();
      showSlide(1);
      break;
    case 'End':
      e.preventDefault();
      showSlide(totalSlides);
      break;
    case 'n':
    case 'N':
      e.preventDefault();
      toggleNotes();
      break;
    case 'f':
    case 'F':
      e.preventDefault();
      toggleFullscreen();
      break;
  }
});

showSlide(1);
