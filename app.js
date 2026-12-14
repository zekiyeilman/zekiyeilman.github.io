/* ==========================================================================
   Zekiye İlman Portfolio — Bilingual Data, Interactive Filtering & UI Logic
   ========================================================================== */

const i18n = {
  en: {
    "meta.title": "Zekiye İlman — Computer Engineering Portfolio",
    "nav.focus": "Focus",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.status": "Seeking 7+1 Industry Placement · 2026–2027",
    "hero.role": "Computer Engineering Student building AI, Cloud-Native & Embedded Systems.",
    "hero.lead":
      "Final-year Computer Engineering student at Bartın University (B.Sc., 2023–2027). I engineer end-to-end systems spanning computer vision, machine learning, Kubernetes/GKE microservices, intelligent network optimization, and STM32/ESP32 embedded software.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaContact": "Get in Touch",
    "dossier.educationKey": "Education",
    "dossier.educationVal": "B.Sc. Computer Engineering · Bartın Univ.",
    "dossier.locationKey": "Location",
    "dossier.leadershipKey": "Leadership",
    "dossier.leadershipVal": "Co-Founder @ AI Club · TEKNOFEST Captain",
    "dossier.englishKey": "English",
    "dossier.englishVal": "Erasmus+ B2 (Score: 78.00)",
    "metrics.projects": "Shipped Projects",
    "metrics.ml": "ML Records · 0.86 Recall",
    "metrics.network": "Node QoS Topologies",
    "metrics.cyberNum": "120h",
    "metrics.cyber": "Siber Vatan Certified",
    "focus.eyebrow": "01 / Engineering Domains",
    "focus.title": "Core Areas of Focus",
    "focus.desc":
      "Bridging applied AI research, cloud-native deployment, and low-level hardware engineering to build reliable, measurable systems.",
    "focus.p1Title": "AI & Computer Vision",
    "focus.p1Desc":
      "Human pose estimation, semantic clothing segmentation, imbalanced-class ML workflows, and predictive modeling with Python, MediaPipe, SegFormer, Scikit-learn, and XGBoost.",
    "focus.p2Title": "Cloud & Network Optimization",
    "focus.p2Desc":
      "Containerized microservices on Google Kubernetes Engine (GKE), automated CI/CD pipelines, and metaheuristic & reinforcement learning QoS routing on large network topologies.",
    "focus.p3Title": "Embedded & Systems Engineering",
    "focus.p3Desc":
      "Real-time autonomous vehicle navigation on Arduino/ESP32, low-level STM32 ARM driver development with HAL and interrupts, ROS 2, and x86/x64 assembler architecture in Java.",
    "focus.p4Title": "Cybersecurity & Leadership",
    "focus.p4Desc":
      "120-hour Siber Vatan training in penetration testing, malware analysis, and reverse engineering—combined with founding-board club leadership and TEKNOFEST team captaincy.",
    "projects.eyebrow": "02 / Selected Engineering Work",
    "projects.title": "Projects & Systems",
    "projects.filterAll": "All",
    "projects.filterAI": "AI & Vision",
    "projects.filterCloud": "Cloud & Networks",
    "projects.filterEmbedded": "Embedded & Systems",
    "projects.filterApps": "Web & Mobile",
    "projects.viewDetails": "Inspect architecture →",
    "exp.eyebrow": "03 / Background & Credentials",
    "exp.title": "Experience, Education & Certifications",
    "exp.badgeEdu": "Education",
    "exp.eduDate": "2023 – 2027 (Expected)",
    "exp.eduTitle": "B.Sc. in Computer Engineering",
    "exp.eduOrg": "Bartın University · Bartın, Türkiye",
    "exp.eduDesc":
      "Building a strong foundation across algorithms, software architecture, artificial intelligence, cloud computing, network optimization, and embedded systems. Preparing for a 7+1 industry placement (one-semester workplace-based engineering training).",
    "exp.clubDate": "Dec 2024 – Present",
    "exp.badgeLead": "Leadership",
    "exp.clubTitle": "Founding Board Member",
    "exp.clubOrg": "Bartın University AI and Data Science Club",
    "exp.clubDesc":
      "Co-founded the student AI & Data Science community on campus; coordinate technical workshops, peer learning initiatives, and collaborative student engineering projects.",
    "exp.badgeCaptain": "Team Captain",
    "exp.teknoTitle": "Team Captain — DeepCare Team",
    "exp.teknoOrg": "TEKNOFEST AI in Healthcare",
    "exp.teknoDesc":
      "Led the DeepCare Team for the TEKNOFEST Artificial Intelligence in Healthcare competition, coordinating AI model development, architecture decisions, and project delivery.",
    "exp.siberDate": "Dec 2024 – Oct 2025",
    "exp.badgeCyber": "Cybersecurity",
    "exp.siberTitle": "Cybersecurity Trainee — Siber Vatan Program",
    "exp.siberOrg": "Siber Vatan / BAKKA · 120 Hours",
    "exp.siberDesc":
      "Completed intensive hands-on cybersecurity training covering penetration testing, malware analysis, reverse engineering, and practical security analysis.",
    "certs.kicker": "Verified Certifications",
    "certs.c1Title": "Siber Vatan (Cyber Homeland) Training Program",
    "certs.c2Title": "Erasmus+ English Proficiency Certificate",
    "certs.c2Org": "B2 Level · Score: 78.00",
    "certs.verify": "Verify Credential (ID: 52203285862155)",
    "langs.kicker": "Languages",
    "langs.tr": "Turkish",
    "langs.trLevel": "Native / Bilingual",
    "langs.en": "English",
    "langs.enLevel": "Professional Working (B2 · 78.00)",
    "skills.eyebrow": "04 / Technical Stack",
    "skills.title": "Tools, Frameworks & Capabilities",
    "skills.g1": "Programming Languages",
    "skills.g2": "AI, Computer Vision & Data Science",
    "skills.g3": "Cloud, DevOps & Network Optimization",
    "skills.g4": "Embedded Systems & Hardware",
    "skills.g5": "Full-Stack, 3D Web & Cybersecurity",
    "contact.eyebrow": "05 / Let's Connect",
    "contact.title": "Open to 7+1 Industry Placements & Engineering Teams",
    "contact.desc":
      "Looking for a proactive final-year Computer Engineering intern for your AI, Cloud/DevOps, Backend, or Embedded team? Reach out directly via email, LinkedIn, or phone.",
    "contact.emailBtn": "Send an Email",
    "contact.copyBtn": "Copy Email Address",
    "contact.printBtn": "Print / Save PDF",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Phone",
    "contact.locLabel": "Location",
    "footer.rights": "Built with precision & clean engineering.",
    "footer.top": "Back to top ↑",
    "modal.highlights": "Key Engineering Highlights",
    "modal.stack": "Technologies Used",
    "modal.github": "View GitHub Profile",
    "modal.close": "Close",
    "toast.copied": "Email copied to clipboard: zekiyeilman004@gmail.com"
  },
  tr: {
    "meta.title": "Zekiye İlman — Bilgisayar Mühendisliği Portfolyosu",
    "nav.focus": "Uzmanlık",
    "nav.projects": "Projeler",
    "nav.experience": "Deneyim",
    "nav.skills": "Yetenekler",
    "nav.contact": "İletişim",
    "hero.status": "7+1 İşletmede Mesleki Eğitim (Staj) Arayışında · 2026–2027",
    "hero.role": "Yapay Zeka, Bulut Tabanlı Sistemler ve Gömülü Yazılım geliştiren Bilgisayar Mühendisliği Öğrencisi.",
    "hero.lead":
      "Bartın Üniversitesi Bilgisayar Mühendisliği son sınıf öğrencisiyim (2023–2027). Bilgisayarlı görü, makine öğrenmesi, Kubernetes/GKE mikroservis mimarileri, akıllı ağ optimizasyonu ve STM32/ESP32 gömülü sistemleri alanında uçtan uca mühendislik projeleri geliştiriyorum.",
    "hero.ctaProjects": "Projeleri İncele",
    "hero.ctaContact": "İletişime Geç",
    "dossier.educationKey": "Eğitim",
    "dossier.educationVal": "Bilgisayar Mühendisliği · Bartın Üni.",
    "dossier.locationKey": "Konum",
    "dossier.leadershipKey": "Liderlik",
    "dossier.leadershipVal": "Yapay Zeka Topluluğu Kurucu · TEKNOFEST Kaptanı",
    "dossier.englishKey": "İngilizce",
    "dossier.englishVal": "Erasmus+ B2 (Puan: 78.00)",
    "metrics.projects": "Tamamlanan Proje",
    "metrics.ml": "ML Kaydı · 0.86 Recall",
    "metrics.network": "Düğümlü QoS Ağ Analizi",
    "metrics.cyberNum": "120s",
    "metrics.cyber": "Siber Vatan Sertifikalı",
    "focus.eyebrow": "01 / Mühendislik Alanları",
    "focus.title": "Odaklandığım Alanlar",
    "focus.desc":
      "Uygulamalı yapay zeka, bulut tabanlı dağıtım ve düşük seviyeli donanım yazılımını birleştirerek ölçülebilir, güvenilir sistemler geliştiriyorum.",
    "focus.p1Title": "Yapay Zeka & Bilgisayarlı Görü",
    "focus.p1Desc":
      "Python, MediaPipe, SegFormer, Scikit-learn ve XGBoost kullanarak insan poz tahmini, kıyafet segmentasyonu, dengesiz veri setlerinde ML iş akışları ve tahmin modelleri geliştiriyorum.",
    "focus.p2Title": "Bulut & Ağ Optimizasyonu",
    "focus.p2Desc":
      "Google Kubernetes Engine (GKE) üzerinde konteynerize mikroservis mimarileri, otomatik CI/CD süreçleri ve büyük ağ topolojilerinde metasezgisel + pekiştirmeli öğrenme tabanlı QoS yönlendirme.",
    "focus.p3Title": "Gömülü & Sistem Mühendisliği",
    "focus.p3Desc":
      "Arduino/ESP32 ile gerçek zamanlı otonom araç navigasyonu, HAL ve donanım kesmeleri ile STM32 ARM sürücü yazılımı, ROS 2 ve Java ile x86/x64 assembler mimarisi.",
    "focus.p4Title": "Siber Güvenlik & Liderlik",
    "focus.p4Desc":
      "120 saatlik Siber Vatan eğitiminde sızma testi, zararlı yazılım analizi ve tersine mühendislik deneyimi; bunun yanında kurucu yönetim kurulu üyeliği ve TEKNOFEST takım kaptanlığı.",
    "projects.eyebrow": "02 / Seçilmiş Mühendislik Çalışmaları",
    "projects.title": "Projeler ve Sistemler",
    "projects.filterAll": "Tümü",
    "projects.filterAI": "Yapay Zeka & Görü",
    "projects.filterCloud": "Bulut & Ağ",
    "projects.filterEmbedded": "Gömülü & Sistem",
    "projects.filterApps": "Web & Mobil",
    "projects.viewDetails": "Detayları incele →",
    "exp.eyebrow": "03 / Özgeçmiş & Yetkinlikler",
    "exp.title": "Deneyim, Eğitim ve Sertifikalar",
    "exp.badgeEdu": "Eğitim",
    "exp.eduDate": "2023 – 2027 (Beklenen)",
    "exp.eduTitle": "Bilgisayar Mühendisliği (Lisans)",
    "exp.eduOrg": "Bartın Üniversitesi · Bartın, Türkiye",
    "exp.eduDesc":
      "Algoritmalar, yazılım mimarisi, yapay zeka, bulut bilişim, ağ optimizasyonu ve gömülü sistemler alanlarında güçlü mühendislik temeli. Bir dönemlik 7+1 işletmede mesleki eğitim sürecine hazırlanıyorum.",
    "exp.clubDate": "Ara 2024 – Devam ediyor",
    "exp.badgeLead": "Liderlik",
    "exp.clubTitle": "Kurucu Yönetim Kurulu Üyesi",
    "exp.clubOrg": "Bartın Üniversitesi Yapay Zeka ve Veri Bilimi Topluluğu",
    "exp.clubDesc":
      "Kampüste yapay zeka ve veri bilimi topluluğunun kuruluşunda yer aldım; teknik atölyeler, akran öğrenme oturumları ve öğrenci proje ekiplerinin organizasyonunu yürütüyorum.",
    "exp.badgeCaptain": "Takım Kaptanı",
    "exp.teknoTitle": "Takım Kaptanı — DeepCare Takımı",
    "exp.teknoOrg": "TEKNOFEST Sağlıkta Yapay Zeka",
    "exp.teknoDesc":
      "TEKNOFEST Sağlıkta Yapay Zeka yarışmasında DeepCare Takımı'na liderlik ederek yapay zeka model geliştirme, sistem tasarımı ve ekip koordinasyon süreçlerini yönettim.",
    "exp.siberDate": "Ara 2024 – Eki 2025",
    "exp.badgeCyber": "Siber Güvenlik",
    "exp.siberTitle": "Siber Güvenlik Kursiyeri — Siber Vatan Programı",
    "exp.siberOrg": "Siber Vatan / BAKKA · 120 Saat",
    "exp.siberDesc":
      "Sızma testi, zararlı yazılım analizi, tersine mühendislik ve güvenlik analizi alanlarında uygulamalı 120 saatlik kapsamlı eğitim programını tamamladım.",
    "certs.kicker": "Doğrulanmış Sertifikalar",
    "certs.c1Title": "Türkiye Siber Vatan Eğitim Programı",
    "certs.c2Title": "Erasmus+ İngilizce Yeterlilik Belgesi",
    "certs.c2Org": "B2 Seviyesi · Puan: 78.00",
    "certs.verify": "Belgeyi Doğrula (No: 52203285862155)",
    "langs.kicker": "Yabancı Diller",
    "langs.tr": "Türkçe",
    "langs.trLevel": "Ana Dil",
    "langs.en": "İngilizce",
    "langs.enLevel": "Profesyonel Çalışma Yetkinliği (B2 · 78.00)",
    "skills.eyebrow": "04 / Teknik Yığın",
    "skills.title": "Teknolojiler, Araçlar ve Yetkinlikler",
    "skills.g1": "Programlama Dilleri",
    "skills.g2": "Yapay Zeka, Bilgisayarlı Görü & Veri Bilimi",
    "skills.g3": "Bulut, DevOps & Ağ Optimizasyonu",
    "skills.g4": "Gömülü Sistemler & Donanım",
    "skills.g5": "Full-Stack, 3B Web & Siber Güvenlik",
    "contact.eyebrow": "05 / İletişim",
    "contact.title": "7+1 İşletmede Mesleki Eğitim ve Mühendislik Ekipleri İçin Açığım",
    "contact.desc":
      "Yapay Zeka, Bulut/DevOps, Backend veya Gömülü Sistemler ekibiniz için üretken bir son sınıf Bilgisayar Mühendisliği stajyeri arıyorsanız e-posta, LinkedIn veya telefon üzerinden doğrudan ulaşabilirsiniz.",
    "contact.emailBtn": "E-posta Gönder",
    "contact.copyBtn": "E-postayı Kopyala",
    "contact.printBtn": "Yazdır / PDF Kaydet",
    "contact.emailLabel": "E-posta",
    "contact.phoneLabel": "Telefon",
    "contact.locLabel": "Konum",
    "footer.rights": "Mühendislik hassasiyetiyle tasarlandı.",
    "footer.top": "Yukarı dön ↑",
    "modal.highlights": "Öne Çıkan Mühendislik Detayları",
    "modal.stack": "Kullanılan Teknolojiler",
    "modal.github": "GitHub Profilini Gör",
    "modal.close": "Kapat",
    "toast.copied": "E-posta panoya kopyalandı: zekiyeilman004@gmail.com"
  }
};

const projects = [
  {
    id: "vton",
    category: "ai",
    featured: true,
    year: "2026",
    tags: ["Python", "PyTorch", "OpenCV", "MediaPipe", "SegFormer", "FastAPI", "React", "Three.js", "Blender"],
    en: {
      catLabel: "AI, Vision & 3D Web",
      title: "Size-Aware & Physics-Aware 360° VTON (Kabin360)",
      summary:
        "End-to-end 360° virtual try-on & 3D mannequin platform integrating pose estimation, semantic clothing segmentation, ANSUR II anatomical scaling, Fit Heatmap analytics, and diffusion rendering.",
      highlight: "SegFormer + CatVTON/IDM-VTON · FastAPI + React/Three.js 360° Viewer",
      bullets: [
        "Engineered a modular CV & generative AI pipeline combining MediaPipe pose estimation, SegFormer & U2Net segmentation, Thin-Plate Spline (TPS) garment warping, and CatVTON/IDM-VTON HD rendering.",
        "Implemented ANSUR II 3D-to-2D anatomical body scaling and tightness/looseness Fit Heatmap analysis for size recommendations.",
        "Built the Kabin360 web app with a FastAPI backend, React/TypeScript/Three.js 360° 3D mannequin viewer, headless Blender mesh remeshing, Gradio UI, and Selenium/BeautifulSoup size-chart scraper."
      ]
    },
    tr: {
      catLabel: "Yapay Zeka, Görü & 3B Web",
      title: "Beden & Fizik Duyarlı 360° Sanal Giydirme (Kabin360)",
      summary:
        "Poz tahmini, kıyafet segmentasyonu, ANSUR II anatomik ölçeklendirme, darlık/bolluk ısı haritası (Fit Heatmap) ve difüzyon render'ı birleştiren uçtan uca 360° sanal giydirme ve 3B manken platformu.",
      highlight: "SegFormer + CatVTON/IDM-VTON · FastAPI + React/Three.js 360° Görüntüleyici",
      bullets: [
        "MediaPipe poz tahmini, SegFormer & U2Net segmentasyonu, Thin-Plate Spline (TPS) kıyafet bükme ve CatVTON/IDM-VTON HD render'ı birleştiren modüler bilgisayarlı görü hattı geliştirildi.",
        "Beden önerisi için ANSUR II 3B-2B anatomik vücut ölçeklendirme ve darlık/bolluk ısı haritası (Fit Heatmap) analizi uygulandı.",
        "FastAPI backend, React/TypeScript/Three.js 360° 3B manken görüntüleyici, başsız Blender ağ temizleme, Gradio arayüzü ve Selenium/BeautifulSoup beden tablosu kazıyıcısı inşa edildi."
      ]
    }
  },
  {
    id: "qos-routing",
    category: "cloud",
    featured: true,
    year: "2025",
    tags: ["Python", "Streamlit", "NetworkX", "Plotly", "Q-Learning", "GA / SA"],
    en: {
      catLabel: "Network Optimization & RL",
      title: "Intelligent QoS Routing & Network Optimization Dashboard",
      summary:
        "Interactive decision support system for data center networks comparing metaheuristic (GA, SA) and reinforcement learning (Q-Learning, SARSA) routing algorithms.",
      highlight: "250-Node Topologies · Dynamic Pareto Analysis · Async Caching",
      bullets: [
        "Co-developed an interactive Streamlit & Plotly decision support platform benchmarking GA, SA, Q-Learning, and SARSA.",
        "Visualized real-time dynamic Pareto trade-offs across speed, security, and cost on complex 250-node network graphs.",
        "Accelerated computation time via edge sampling and asynchronous caching strategies."
      ]
    },
    tr: {
      catLabel: "Ağ Optimizasyonu & RL",
      title: "Akıllı QoS Yönlendirme ve Ağ Optimizasyonu Paneli",
      summary:
        "Veri merkezi ağları için metasezgisel (GA, SA) ve pekiştirmeli öğrenme (Q-Learning, SARSA) yönlendirme algoritmalarını karşılaştıran etkileşimli karar destek sistemi.",
      highlight: "250 Düğümlü Topoloji · Dinamik Pareto Analizi · Asenkron Önbellekleme",
      bullets: [
        "Ekip çalışmasıyla GA, SA, Q-Learning ve SARSA algoritmalarını kıyaslayan etkileşimli Streamlit & Plotly paneli geliştirildi.",
        "250 düğümlü karmaşık ağ topolojilerinde hız, güvenlik ve maliyet odaklı gerçek zamanlı dinamik Pareto analizleri görselleştirildi.",
        "Kenar örneklemesi (edge sampling) ve asenkron önbellekleme ile hesaplama süresi optimize edildi."
      ]
    }
  },
  {
    id: "depression-ml",
    category: "ai",
    featured: true,
    year: "2025",
    tags: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Data Science"],
    en: {
      catLabel: "Machine Learning",
      title: "Student Depression Risk Analysis & Prediction Model",
      summary:
        "Two-stage train/test machine learning workflow trained on 28,000+ student records to identify depression risk and key contributing factors.",
      highlight: "28,000+ Records · 83% Accuracy · ~0.86 Test Recall",
      bullets: [
        "Structured a disciplined two-stage (train/test) preprocessing and evaluation pipeline across 28,000+ records.",
        "Optimized a Random Forest classifier to address class imbalance, reaching 83% accuracy and ~0.86 recall on test data.",
        "Identified history of suicidal thoughts, academic pressure, and financial stress as the most critical risk factors."
      ]
    },
    tr: {
      catLabel: "Makine Öğrenmesi",
      title: "Öğrenci Depresyon Risk Analizi ve Tahmin Modeli",
      summary:
        "28.000+ öğrenci kaydı üzerinde iki aşamalı (eğitim/test) makine öğrenmesi iş akışıyla depresyon riskini tahmin eden model.",
      highlight: "28.000+ Kayıt · %83 Doğruluk · ~0.86 Test Recall",
      bullets: [
        "28.000'den fazla kayıt üzerinde iki aşamalı (train/test) makine öğrenmesi veri ve modelleme hattı kuruldu.",
        "Sınıf dengesizliğini gidermek üzere optimize edilen Random Forest modeli ile test verisinde %83 doğruluk ve ~0.86 recall elde edildi.",
        "İntihar düşüncesi geçmişi, akademik baskı ve finansal stresin en kritik risk faktörleri olduğu tespit edildi."
      ]
    }
  },
  {
    id: "sleep-disorder",
    category: "ai",
    featured: false,
    year: "2025",
    tags: ["Python", "Scikit-learn", "Random Forest", "GridSearchCV", "KNNImputer", "Seaborn"],
    en: {
      catLabel: "Machine Learning",
      title: "Sleep Disorder Prediction & Health Analytics Model",
      summary:
        "End-to-end healthcare ML pipeline classifying sleep disorders from lifestyle and clinical indicators using KNN imputation, IQR clipping, and 5-fold GridSearchCV optimization.",
      highlight: "5-Fold GridSearchCV · KNNImputer · Blood Pressure Feature Engineering",
      bullets: [
        "Engineered systolic/diastolic blood pressure features, MinMaxScaler + KNNImputer missing-value imputation, and IQR-based outlier clipping.",
        "Structured a three-way train/validation/test split and optimized a Random Forest classifier via 5-fold GridSearchCV.",
        "Exported production-ready serialized models with joblib alongside Matplotlib/Seaborn confusion matrix and diagnostic visualizations."
      ]
    },
    tr: {
      catLabel: "Makine Öğrenmesi",
      title: "Uyku Bozukluğu Tahmin ve Sağlık Analitiği Modeli",
      summary:
        "Yaşam tarzı ve klinik verilerden uyku bozukluklarını sınıflandıran; KNNImputer, IQR aykırı değer kırpma ve 5 katlı GridSearchCV optimizasyonu içeren uçtan uca ML hattı.",
      highlight: "5 Katlı GridSearchCV · KNNImputer · Tansiyon Öznitelik Mühendisliği",
      bullets: [
        "Sistolik/diyastolik tansiyon ayrıştırma, MinMaxScaler + KNNImputer ile eksik veri tamamlama ve IQR tabanlı aykırı değer kırpma uygulandı.",
        "Eğitim/doğrulama/test bölünmesi kurularak Random Forest sınıflandırıcısı 5 katlı GridSearchCV ile optimize edildi.",
        "Eğitilen modeller joblib ile serileştirilerek Matplotlib/Seaborn doğruluk ve hata matrisi grafikleriyle raporlandı."
      ]
    }
  },
  {
    id: "autonomous-vehicle",
    category: "embedded",
    featured: false,
    year: "2026",
    tags: ["C/C++", "Arduino", "ESP32", "Sensor Fusion", "Control"],
    en: {
      catLabel: "Embedded & Robotics",
      title: "Autonomous Line-Following & Obstacle-Avoiding Vehicle",
      summary:
        "Real-time embedded navigation controller combining multi-sensor data fusion and autonomous obstacle avoidance on Arduino/ESP32.",
      highlight: "Real-Time Control Algorithms · Sensor Data Fusion",
      bullets: [
        "Programmed the complete autonomous navigation and path-tracking logic in C/C++ on Arduino/ESP32.",
        "Fused multi-sensor inputs for reliable line following and dynamic obstacle detection & avoidance.",
        "Tuned real-time control loops for responsive steering and motor actuation."
      ]
    },
    tr: {
      catLabel: "Gömülü & Robotik",
      title: "Otonom Çizgi İzleyen ve Engelden Kaçan Araç",
      summary:
        "Arduino/ESP32 üzerinde sensör veri füzyonu ve gerçek zamanlı kontrol algoritmaları ile çalışan otonom navigasyon sistemi.",
      highlight: "Gerçek Zamanlı Kontrol · Sensör Veri Füzyonu",
      bullets: [
        "Arduino/ESP32 platformunda C/C++ ile otonom navigasyon ve rota takip yazılımı geliştirildi.",
        "Kararlı çizgi izleme ve engelden kaçış için çoklu sensör verileri birleştirildi.",
        "Hızlı tepki veren motor ve yön kontrolü için gerçek zamanlı kontrol döngüleri ayarlandı."
      ]
    }
  },
  {
    id: "cloud-bootcamp",
    category: "cloud",
    featured: false,
    year: "2025",
    tags: ["Kubernetes", "GKE", "Docker", "CI/CD", "Microservices"],
    en: {
      catLabel: "Cloud & DevOps",
      title: "Cloud-Native Bootcamp Management System",
      summary:
        "Containerized microservices architecture deployed on Google Kubernetes Engine (GKE) with automated CI/CD workflows.",
      highlight: "GKE Microservices · Automated CI/CD Pipelines",
      bullets: [
        "Designed and containerized backend services into a modular microservices architecture.",
        "Orchestrated deployment, scaling, and service networking on Google Kubernetes Engine (GKE).",
        "Automated build, test, and rollout stages through end-to-end CI/CD pipelines."
      ]
    },
    tr: {
      catLabel: "Bulut & DevOps",
      title: "Bulut Tabanlı Bootcamp Yönetim Sistemi",
      summary:
        "Google Kubernetes Engine (GKE) üzerinde çalışan konteynerize mikroservis mimarisi ve otomatik CI/CD süreçleri.",
      highlight: "GKE Mikroservisler · Otomatik CI/CD",
      bullets: [
        "Sistem bileşenleri konteynerize edilerek ölçeklenebilir mikroservis mimarisine dönüştürüldü.",
        "Google Kubernetes Engine (GKE) üzerinde dağıtım ve servis orkestrasyonu kurgulandı.",
        "Otomatik derleme ve dağıtım için uçtan uca CI/CD hatları oluşturuldu."
      ]
    }
  },
  {
    id: "stm32-drivers",
    category: "embedded",
    featured: false,
    year: "2025",
    tags: ["C", "STM32", "ARM", "OpenOCD", "HAL", "ST-Link"],
    en: {
      catLabel: "Embedded Systems",
      title: "Embedded System Hardware Configurations (STM32)",
      summary:
        "Low-level C driver software for STM32 ARM microcontrollers leveraging HAL libraries, hardware interrupts, and OpenOCD debugging.",
      highlight: "STM32 ARM · HAL Libraries & Hardware Interrupts",
      bullets: [
        "Wrote low-level peripheral drivers in C for STM32 ARM Cortex microcontrollers.",
        "Implemented deterministic hardware interrupt routines and HAL-based peripheral configurations.",
        "Debugged and flashed firmware using OpenOCD and ST-Link toolchains."
      ]
    },
    tr: {
      catLabel: "Gömülü Sistemler",
      title: "Gömülü Sistem Donanım Yapılandırmaları (STM32)",
      summary:
        "HAL kütüphaneleri ve donanım kesmeleri kullanarak STM32 ARM mikrodenetleyiciler için geliştirilmiş düşük seviyeli sürücü yazılımları.",
      highlight: "STM32 ARM · HAL & Donanım Kesmeleri",
      bullets: [
        "STM32 ARM mikrodenetleyiciler üzerinde C diliyle düşük seviyeli çevre birimi sürücüleri yazıldı.",
        "HAL kütüphaneleri ve donanım kesmeleri (hardware interrupts) ile zaman kritik işlemler yönetildi.",
        "OpenOCD ve ST-Link araçlarıyla donanım seviyesinde hata ayıklama gerçekleştirildi."
      ]
    }
  },
  {
    id: "oop-assembler",
    category: "embedded",
    featured: false,
    year: "2025",
    tags: ["Java", "x86/x64", "OOP", "Systems Programming"],
    en: {
      catLabel: "Systems Architecture",
      title: "Object-Oriented Assembler (x86/x64)",
      summary:
        "Clean object-oriented assembler in Java translating x86/x64 assembly instructions into binary and hexadecimal machine code.",
      highlight: "x86/x64 Instruction Translation · Binary & Hex Output",
      bullets: [
        "Architected an extensible OOP parser and instruction encoder in Java.",
        "Implemented opcode lookup, operand encoding, and symbol handling for x86/x64 instructions.",
        "Generated verified binary and hexadecimal machine code outputs."
      ]
    },
    tr: {
      catLabel: "Sistem Mimarisi",
      title: "Nesne Yönelimli Assembler (x86/x64)",
      summary:
        "x86/x64 assembly komutlarını ikili (binary) ve onaltılık (hexadecimal) makine koduna çeviren Java tabanlı nesne yönelimli assembler.",
      highlight: "x86/x64 Komut Çevirimi · Binary & Hex Çıktı",
      bullets: [
        "Java ile genişletilebilir nesne yönelimli ayrıştırıcı ve kodlayıcı mimarisi tasarlandı.",
        "x86/x64 komutları için opcode çözümleme ve operand kodlama mekanizmaları geliştirildi.",
        "Doğrulanmış ikili (binary) ve onaltılık (hexadecimal) makine kodu çıktıları üretildi."
      ]
    }
  },
  {
    id: "maui-mobile",
    category: "apps",
    featured: false,
    year: "2025",
    tags: ["C#", ".NET MAUI", "XAML", "Cross-Platform"],
    en: {
      catLabel: "Mobile Engineering",
      title: "Cross-Platform Mobile Application (.NET MAUI)",
      summary:
        "Interactive, multi-device cross-platform mobile UI modules built with C#, .NET MAUI, and responsive XAML layouts.",
      highlight: "Single-Codebase Multi-Device UI · C# & XAML",
      bullets: [
        "Built reusable interactive UI modules targeting multiple device form factors with .NET MAUI.",
        "Structured clean XAML interface layouts paired with C# view logic.",
        "Focused on consistent cross-platform responsiveness and usability."
      ]
    },
    tr: {
      catLabel: "Mobil Geliştirme",
      title: "Çapraz Platform Mobil Uygulama (.NET MAUI)",
      summary:
        "C#, .NET MAUI ve XAML arayüz tasarımlarıyla geliştirilmiş etkileşimli, çoklu cihaz destekli mobil kullanıcı arayüzü modülleri.",
      highlight: "Tek Kod Tabanı · C# & XAML Arayüzler",
      bullets: [
        ".NET MAUI ile farklı cihaz ekranlarına uyumlu etkileşimli mobil arayüz modülleri geliştirildi.",
        "Temiz XAML tasarım hiyerarşisi ile C# iş mantığı entegre edildi.",
        "Çapraz platform tutarlılığı ve akıcı kullanıcı deneyimi hedeflendi."
      ]
    }
  },
  {
    id: "mizahverse",
    category: "apps",
    featured: false,
    year: "2025",
    tags: ["Web Development", "HTML/CSS", "Community Platform"],
    en: {
      catLabel: "Web Platform",
      title: "MizahVerse — Meme Sharing & Voting Platform",
      summary:
        "Community-driven web platform where users create, publish, share, and vote on original memes.",
      highlight: "User-Generated Content · Community Voting Workflow",
      bullets: [
        "Designed an engaging community web platform for creating and publishing original memes.",
        "Implemented user voting and content discovery flows to surface top community posts.",
        "Built clean responsive layouts for smooth browsing across desktop and mobile."
      ]
    },
    tr: {
      catLabel: "Web Platformu",
      title: "MizahVerse — Mizah Paylaşım ve Oylama Platformu",
      summary:
        "Kullanıcıların özgün mizah içerikleri oluşturup paylaşabildiği ve oylayabildiği topluluk tabanlı web platformu.",
      highlight: "Topluluk İçerikleri · Oylama & Keşif Akışı",
      bullets: [
        "Kullanıcıların özgün içerik üretip paylaşabileceği topluluk odaklı web platformu geliştirildi.",
        "Öne çıkan paylaşımları belirleyen etkileşimli oylama ve listeleme akışları kuruldu.",
        "Masaüstü ve mobil cihazlarda akıcı çalışan duyarlı arayüz tasarlandı."
      ]
    }
  }
];

const urlLang = new URLSearchParams(window.location.search).get("lang");
let currentLang = urlLang === "tr" || urlLang === "en" ? urlLang : localStorage.getItem("zi_lang") || "en";
let currentFilter = "all";
let activeModalProjectId = null;
let lastFocusedElement = null;

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const langButtons = document.querySelectorAll(".lang-btn");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalDismiss = document.getElementById("modalDismiss");
const toastEl = document.getElementById("toast");
const printBtn = document.getElementById("printBtn");

/* Theme Initialization (defaults to Luminous Futuristic Light) */
const savedTheme = localStorage.getItem("zi_theme_v2") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("zi_theme_v2", next);
});

/* Mobile Nav */
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* Translations */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("zi_lang", lang);
  document.documentElement.lang = lang;

  langButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const dict = i18n[lang];
  if (dict["meta.title"]) {
    document.title = dict["meta.title"];
  }
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  renderProjects();
  if (activeModalProjectId) {
    populateModal(activeModalProjectId);
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

/* Render Projects */
function renderProjects() {
  const filtered =
    currentFilter === "all"
      ? projects
      : projects.filter((p) => p.category === currentFilter);

  const viewText = i18n[currentLang]["projects.viewDetails"];

  projectsGrid.innerHTML = filtered
    .map((project) => {
      const copy = project[currentLang];
      const tagsHtml = project.tags.map((tag) => `<span>${tag}</span>`).join("");
      return `
        <article class="project-card ${project.featured ? "featured" : ""}" tabindex="0" role="button" data-project-id="${project.id}">
          <div>
            <div class="project-top">
              <span class="project-cat">${copy.catLabel}</span>
              <span class="project-year">${project.year}</span>
            </div>
            <h3 class="project-title">${copy.title}</h3>
            <p class="project-desc">${copy.summary}</p>
            <div class="project-highlight">${copy.highlight}</div>
          </div>
          <div class="project-bottom">
            <div class="project-tags">${tagsHtml}</div>
            <span class="project-cta">${viewText}</span>
          </div>
        </article>
      `;
    })
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.projectId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.projectId);
      }
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderProjects();
  });
});

/* Modal */
function populateModal(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  const copy = project[currentLang];

  document.getElementById("modalCategory").textContent = copy.catLabel;
  document.getElementById("modalYear").textContent = project.year;
  document.getElementById("modalTitle").textContent = copy.title;
  document.getElementById("modalSummary").textContent = copy.summary;
  document.getElementById("modalBullets").innerHTML = copy.bullets
    .map((b) => `<li>${b}</li>`)
    .join("");
  document.getElementById("modalTags").innerHTML = project.tags
    .map((t) => `<span>${t}</span>`)
    .join("");
}

function openModal(projectId) {
  lastFocusedElement = document.activeElement;
  activeModalProjectId = projectId;
  populateModal(projectId);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  if (document.activeElement && modal.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  activeModalProjectId = null;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

modalClose.addEventListener("click", closeModal);
modalDismiss.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

/* Copy Email & Toast */
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(i18n[currentLang]["toast.copied"]);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});

printBtn.addEventListener("click", () => window.print());

/* Scroll Reveal */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* Footer Year & Initial Render */
document.getElementById("year").textContent = new Date().getFullYear();
applyLanguage(currentLang);

