const speakerNotes = {
  1: `「各位師長與同學好，當生成式 AI 與大型語言模型以驚人速度進入課堂，我們往往先看到它的便利性——秒出答案、自動翻譯、生成大綱。

然而，在教學這項以人為核心的本質工作中，LLM 究竟帶來了哪些深層的問題與危機？

今天我們將從認知、評量、知識信任、教育公平與人際心理五大面向進行深度反思。」`,

  2: `「心理學上有個重要概念叫做『合宜的困難（Desirable Difficulties）』。學習本身需要經過理解的摩擦與陣痛。

當學生將閱讀、提煉與論述全數『外包』給 LLM 時，表面上作業寫得極為工整，但大腦的神經迴路根本沒有發生深度學習。這是一種『認知的偽裝』。

此外，傳統對話式 LLM 每次回答皆從零生成，缺乏系統性積累，學生容易陷入碎片化的錯覺中。」`,

  3: `「我們過去幾十年來仰賴的家庭作業體系，一夕之間被推到了牆角。

如果教師出的題目，學生用 ChatGPT 複製貼上就能拿 A，這究竟是學生的問題，還是我們的評量方式早已跟不上時代？

我們測量到的，到底是學生的能力，還是學生使用 AI 工具的熟練度？同時，現有的 AI 偵測器充斥假陽性，反而破壞了師生間的信任。」`,

  4: `「最危險的謊言，是包裝在專業術語裡的謊言。LLM 最大的特色是『永遠自信』。

如果一個剛接觸微積分或社會學理論的學生，把 AI 捏造的錯誤推導背了下來，後續的導正成本將數倍於初次學習。

教學上若無『事實基石（Source of Truth）』的核實機制，AI 會成為製造精緻錯誤的高速工廠。」`,

  5: `「教育原本被視為促進社會流動的階梯。但在 AI 時代，付得起頂級訂閱費（如每月 20 美元以上）、家裡能提供高階設備的學生，擁有的是一個頂級的 24 小時私人家教；

而資源匱乏的學生，可能連穩定的網路都有困難。

科技沒有自然弭平落差，反而可能因為推論預算（Inference Compute Budget）與數位素養的不對等，加速階級固化。」`,

  6: `「正如社會學家 Agnew 和陳柏勳的實證研究告訴我們，學生挺身助人、關懷他人的親社會特質，源自於『人與人真實的情感連結』。

AI 可以告訴你什麼是同理心，但它無法對你產生同理心。

教育如果不只是灌輸知識，而是培養健全的人格，那麼人際互動、同儕協作與面對面情感交流就是不可退讓的底線。」`,

  7: `「面對 LLM，最愚蠢的做法是發布全面禁令，因為那注定失敗。

正確的做法是『重新設計我們的教學與評量』：
1. 走向過程性評量，在課堂看學生的思考與即時論述；
2. 借鑑 Karpathy 的 LLM Wiki 思維，要求學生保留真理原件，建立可驗證的知識庫；
3. 全面落實社會情緒學習（SEL）與倫理教育。」`,

  8: `「最後留給各位一個問題：

科技能以前所未有的速度提供答案，但提出好問題、在複雜世界中辨別真偽、並對身邊的人抱持關懷，依然是人類獨有的力量。

謝謝大家！」`
};

let currentSlide = 1;
const totalSlides = 8;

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
      // Trigger reflow for animation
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

// Event Listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
notesToggle.addEventListener('click', toggleNotes);
notesClose.addEventListener('click', () => {
  notesPanel.hidden = true;
  notesToggle.setAttribute('aria-expanded', 'false');
});
fullscreenBtn.addEventListener('click', toggleFullscreen);
printBtn.addEventListener('click', () => window.print());

// Keyboard Navigation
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

// Initialize
showSlide(1);
