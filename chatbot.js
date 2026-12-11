document.addEventListener("DOMContentLoaded", () => {
  const widgetHTML = `
    <div id="ai-chatbot">
      <button id="chat-toggle" aria-label="Asistanı Aç">
        <span>💬 Veri Asistanı</span>
      </button>
      <div id="chat-window" class="chat-hidden">
        <div class="chat-header">
          <div>
            <strong>VeriNotları Asistanı</strong>
            <small>Veri Analitiği &amp; ML Rehberi</small>
          </div>
          <button id="chat-close" aria-label="Kapat">✕</button>
        </div>
        <div id="chat-messages" class="chat-messages">
          <div class="msg bot">
            Merhaba! Veri analitiği, makine öğrenmesi dilleri (Python, SQL, R, C++) veya iş akışı hakkında soru sorabilirsin.
          </div>
        </div>
        <div class="chat-quick">
          <button data-q="Makine öğrenmesi için hangi diller gerekli?">ML Dilleri</button>
          <button data-q="Veri temizleme nedir?">Veri Temizleme</button>
          <button data-q="EDA nedir?">Keşifsel Analiz</button>
        </div>
        <form id="chat-form" class="chat-form">
          <input id="chat-input" type="text" placeholder="Bir soru yazın..." autocomplete="off" required />
          <button type="submit">Gönder</button>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const toggleBtn = document.getElementById("chat-toggle");
  const closeBtn = document.getElementById("chat-close");
  const chatWindow = document.getElementById("chat-window");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const messagesBox = document.getElementById("chat-messages");
  const quickBtns = document.querySelectorAll(".chat-quick button");

  const knowledgeBase = [
    {
      keywords: ["dil", "diller", "python", "sql", "r ", "c++", "programlama"],
      answer:
        "Makine öğrenmesi için temel dil <strong>Python</strong>'dır (NumPy, Pandas, Scikit-learn, PyTorch). Veritabanından veri çekmek için <strong>SQL</strong>, istatistiksel analiz için <strong>R</strong> ve yüksek performanslı sistemler için <strong>C++</strong> kullanılır."
    },
    {
      keywords: ["temizleme", "eksik", "aykırı", "null", "veri hazırlama"],
      answer:
        "<strong>Veri Temizleme</strong>; eksik (null) hücrelerin doldurulması, hatalı tarih/sayı formatlarının düzeltilmesi ve tekrarlayan kayıtların elenmesi adımıdır."
    },
    {
      keywords: ["eda", "keşifsel", "dağılım", "korelasyon", "ortalama"],
      answer:
        "<strong>Keşifsel Veri Analizi (EDA)</strong>; model kurmadan önce verinin ortalamasını, medyanını, dağılımını ve değişkenler arasındaki ilişkileri grafik ve özet tablolarla inceleme sürecidir."
    },
    {
      keywords: ["makine öğrenmesi", "ml", "denetimli", "denetimsiz", "derin"],
      answer:
        "Makine öğrenmesi üç ana başlıkta incelenir: etiketli verilerle tahmin yapan <strong>Denetimli Öğrenme</strong>, gizli grupları bulan <strong>Denetimsiz Öğrenme</strong> ve yapay sinir ağları kullanan <strong>Derin Öğrenme</strong>."
    },
    {
      keywords: ["akış", "adım", "süreç", "nasıl başlanır"],
      answer:
        "Tipik bir analiz akışı 4 adımdan oluşur: 1) Veri Toplama ve Kontrol, 2) Dönüştürme ve Özellik Üretimi, 3) Özetleme ve Görselleştirme, 4) Bulguların Sunumu."
    },
    {
      keywords: ["merhaba", "selam", "kimsin", "ne yapabilirsin"],
      answer:
        "Merhaba! Ben bu sitenin statik veri bilimi asistanıyım. Sitedeki kavramlar, makine öğrenmesi dilleri ve analiz adımları hakkında hızlı özetler verebilirim."
    }
  ];

  function getReply(text) {
    const q = text.toLowerCase();
    for (const item of knowledgeBase) {
      if (item.keywords.some((key) => q.includes(key))) {
        return item.answer;
      }
    }
    return "Bu konuda net bir not bulamadım. <strong>'ML dilleri'</strong>, <strong>'veri temizleme'</strong>, <strong>'EDA'</strong> veya <strong>'analiz akışı'</strong> gibi anahtar kelimelerle tekrar sorabilirsin.";
  }

  function addMessage(html, sender) {
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.innerHTML = html;
    messagesBox.appendChild(div);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function handleQuestion(text) {
    const clean = text.trim();
    if (!clean) return;
    addMessage(clean, "user");
    setTimeout(() => {
      addMessage(getReply(clean), "bot");
    }, 280);
  }

  toggleBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("chat-hidden");
    if (!chatWindow.classList.contains("chat-hidden")) {
      chatInput.focus();
    }
  });

  closeBtn.addEventListener("click", () => {
    chatWindow.classList.add("chat-hidden");
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuestion(chatInput.value);
    chatInput.value = "";
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      handleQuestion(btn.getAttribute("data-q"));
    });
  });
});