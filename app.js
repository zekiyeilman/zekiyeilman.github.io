/* ==========================================================================
   Zekiye İlman Portfolio — Bilingual Data, Interactive Filtering & UI Logic
   ========================================================================== */

const i18n = {
  en: {
    "meta.title": "Zekiye Ilman — Computer Engineering Portfolio",
    "nav.showcase": "Featured",
    "nav.focus": "Focus",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.cv": "View CV",
    "hero.status": "Seeking 7+1 Industry Placement · 2026–2027",
    "hero.role": "Computer Engineering Student building AI, Cloud-Native & Embedded Systems.",
    "hero.lead":
      "Final-year Computer Engineering student at Bartın University (B.Sc., 2023–2027). I engineer end-to-end systems spanning computer vision, machine learning, Kubernetes/GKE microservices, intelligent network optimization, and STM32/ESP32 embedded software.",
    "hero.ctaProjects": "Explore Interactive Work",
    "hero.ctaContact": "Get in Touch",
    "showcase.eyebrow": "01 / Interactive Case Studies",
    "showcase.title": "Flagship Systems in Motion",
    "showcase.desc":
      "Hover or interact with the live technical simulations below to explore how each system works under the hood.",
    "sim.pause": "Pause",
    "sim.resume": "Resume",
    "showcase.contrib": "Technical contribution",
    "showcase.outcome": "Outcome",
    "showcase.vtonBadge": "sliding rack · thermal fit heatmap",
    "showcase.vtonCaption":
      "Garments glide along the rack and project onto the 3D mannequin with a live thermal tightness/looseness heatmap. Click a garment or switch S / M / L.",
    "showcase.vtonTitle": "Kabin360 — Size-Aware VTON",
    "showcase.vtonSub": "AI-powered 360° virtual try-on & 3D mannequin platform",
    "showcase.vtonIntro":
      "An end-to-end e-commerce fitting prototype combining human pose estimation, semantic garment segmentation, and physics-aware anatomical scaling.",
    "showcase.vtonB1":
      "Built the modular CV & generative pipeline integrating MediaPipe pose landmarks, SegFormer/U2Net clothing masks, TPS garment pre-warping, and CatVTON/IDM-VTON HD rendering.",
    "showcase.vtonB2":
      "Implemented ANSUR II 3D-to-2D body scaling and tightness/looseness Fit Heatmap scoring for size recommendations.",
    "showcase.vtonB3":
      "Architected the Kabin360 web stack using FastAPI, React + TypeScript + Three.js 360° viewer, headless Blender mesh remeshing, and Selenium size-chart scraping.",
    "showcase.vtonOutcome":
      "A complete virtual fitting cabin where users preview garments across sizes with real-time fit diagnostics instead of guessing size charts.",
    "showcase.qosBadge": "live QoS routing & Pareto pathing",
    "showcase.qosCaption":
      "Data packets traverse optimal paths balancing speed, security, and cost across multi-node topologies. Switch algorithms or hover nodes.",
    "showcase.qosTitle": "Intelligent QoS Routing",
    "showcase.qosSub": "Multi-objective network optimization & decision dashboard",
    "showcase.qosIntro":
      "An interactive decision support platform for data center networks comparing metaheuristic and reinforcement learning routing algorithms.",
    "showcase.qosB1":
      "Co-developed the Streamlit & Plotly analytics dashboard benchmarking Genetic Algorithm (GA), Simulated Annealing (SA), Q-Learning, and SARSA.",
    "showcase.qosB2":
      "Modeled complex 250-node network topologies in NetworkX with real-time dynamic Pareto trade-off curves for speed, security, and cost.",
    "showcase.qosB3":
      "Reduced computation latency through edge sampling and asynchronous caching strategies.",
    "showcase.qosOutcome":
      "Enables network engineers to visually compare routing strategies under dynamic traffic constraints in real time.",
    "showcase.roverBadge": "real-time sensor fusion & avoidance",
    "showcase.roverCaption":
      "Autonomous vehicle tracks the line, scans ahead with ultrasonic rays, and smoothly reroutes around obstacles. Move cursor to place an obstacle.",
    "showcase.roverTitle": "Autonomous Navigation Vehicle",
    "showcase.roverSub": "Real-time line following & obstacle avoidance controller",
    "showcase.roverIntro":
      "Embedded autonomous vehicle control firmware fusing IR line-array telemetry with ultrasonic obstacle detection for smooth real-time steering.",
    "showcase.roverB1":
      "Programmed real-time navigation and motor control loops in C/C++ on Arduino/ESP32 microcontrollers.",
    "showcase.roverB2":
      "Combined multi-sensor fusion logic to seamlessly transition between line tracking and dynamic obstacle avoidance.",
    "showcase.roverB3":
      "Complemented with low-level STM32 ARM HAL & hardware-interrupt driver development using OpenOCD and ST-Link.",
    "showcase.roverOutcome":
      "Reliable, responsive autonomous navigation capable of handling curved tracks and unexpected obstacles without stalling.",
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
    "meta.title": "Zekiye Ilman — Bilgisayar Mühendisliği Portfolyosu",
    "nav.showcase": "Öne Çıkanlar",
    "nav.focus": "Uzmanlık",
    "nav.projects": "Projeler",
    "nav.experience": "Deneyim",
    "nav.skills": "Yetenekler",
    "nav.contact": "İletişim",
    "nav.cv": "CV'mi incele",
    "hero.status": "7+1 İşletmede Mesleki Eğitim (Staj) Arayışında · 2026–2027",
    "hero.role": "Yapay Zeka, Bulut Tabanlı Sistemler ve Gömülü Yazılım geliştiren Bilgisayar Mühendisliği Öğrencisi.",
    "hero.lead":
      "Bartın Üniversitesi Bilgisayar Mühendisliği son sınıf öğrencisiyim (2023–2027). Bilgisayarlı görü, makine öğrenmesi, Kubernetes/GKE mikroservis mimarileri, akıllı ağ optimizasyonu ve STM32/ESP32 gömülü sistemleri alanında uçtan uca mühendislik projeleri geliştiriyorum.",
    "hero.ctaProjects": "Etkileşimli Projeleri İncele",
    "hero.ctaContact": "İletişime Geç",
    "showcase.eyebrow": "01 / Etkileşimli Proje Vitrini",
    "showcase.title": "Canlı Mühendislik Simülasyonları",
    "showcase.desc":
      "Her sistemin perde arkasında nasıl çalıştığını görmek için aşağıdaki canlı simülasyonların üzerinde imleci gezdirebilir veya modları değiştirebilirsin.",
    "sim.pause": "Duraklat",
    "sim.resume": "Devam et",
    "showcase.contrib": "Teknik katkım",
    "showcase.outcome": "Ortaya çıkan",
    "showcase.vtonBadge": "kayan askılık · termal beden ısı haritası",
    "showcase.vtonCaption":
      "Askılıktan kayan kıyafet seçilip 3B mankene aktarılır; canlı darlık/bolluk termal ısı haritası hesaplanır. Kıyafete tıkla veya S / M / L değiştir.",
    "showcase.vtonTitle": "Kabin360 — Beden Duyarlı VTON",
    "showcase.vtonSub": "Yapay zeka destekli 360° sanal giydirme ve 3B manken platformu",
    "showcase.vtonIntro":
      "E-ticaret platformları için insan poz tahmini, semantik kıyafet segmentasyonu ve fizik duyarlı anatomik ölçeklendirmeyi birleştiren araştırma prototipi.",
    "showcase.vtonB1":
      "MediaPipe poz noktaları, SegFormer/U2Net kıyafet maskeleri, TPS bükme ve CatVTON/IDM-VTON HD render'ı birleştiren modüler CV hattını geliştirdim.",
    "showcase.vtonB2":
      "Beden önerisi için ANSUR II 3B-2B anatomik ölçeklendirme ve darlık/bolluk ısı haritası (Fit Heatmap) analizini uyguladım.",
    "showcase.vtonB3":
      "FastAPI backend, React + TypeScript + Three.js 360° görüntüleyici, başsız Blender ağ temizleme ve Selenium beden tablosu kazıyıcısını kurguladım.",
    "showcase.vtonOutcome":
      "Kullanıcıların beden tablosu tahmin etmek yerine farklı bedenlerdeki uyumu anlık görselleştirebildiği bütüncül bir sanal deneme kabini.",
    "showcase.qosBadge": "canlı QoS yönlendirme & Pareto analizi",
    "showcase.qosCaption":
      "Veri paketleri çok düğümlü ağ topolojisinde hız, güvenlik ve maliyet dengesine göre en iyi rotayı seçer. Algoritma değiştir veya düğümlerin üzerine gel.",
    "showcase.qosTitle": "Akıllı QoS Ağ Yönlendirme",
    "showcase.qosSub": "Çok amaçlı ağ optimizasyonu ve karar destek paneli",
    "showcase.qosIntro":
      "Veri merkezi ağlarında metasezgisel ve pekiştirmeli öğrenme tabanlı yönlendirme algoritmalarını kıyaslayan etkileşimli karar destek platformu.",
    "showcase.qosB1":
      "Ekip arkadaşlarımla Genetik Algoritma (GA), Benzetimli Tavlama (SA), Q-Learning ve SARSA algoritmalarını karşılaştıran Streamlit & Plotly panelini geliştirdim.",
    "showcase.qosB2":
      "NetworkX üzerinde 250 düğümlü karmaşık ağ topolojilerinde hız, güvenlik ve maliyet odaklı dinamik Pareto analizleri modeledim.",
    "showcase.qosB3":
      "Kenar örneklemesi (edge sampling) ve asenkron önbellekleme ile hesaplama gecikmesini düşürdüm.",
    "showcase.qosOutcome":
      "Ağ mühendislerinin dinamik trafik kısıtları altında yönlendirme stratejilerini gerçek zamanlı görsel olarak kıyaslayabilmesini sağlayan sistem.",
    "showcase.roverBadge": "gerçek zamanlı sensör füzyonu & kaçış",
    "showcase.roverCaption":
      "Otonom araç çizgiyi izler, ultrasonik ışınlarla önünü tarar ve engellerin etrafından akıcı biçimde dolaşır. İmleçle engel yerleştirebilirsin.",
    "showcase.roverTitle": "Otonom Navigasyon Aracı",
    "showcase.roverSub": "Gerçek zamanlı çizgi izleyen ve engelden kaçan gömülü kontrolcü",
    "showcase.roverIntro":
      "Kızılötesi çizgi dizisi verileriyle ultrasonik engel algılamayı birleştirerek akıcı gerçek zamanlı yönlendirme sağlayan gömülü otonom araç yazılımı.",
    "showcase.roverB1":
      "Arduino/ESP32 mikrodenetleyicileri üzerinde C/C++ ile gerçek zamanlı navigasyon ve motor kontrol döngülerini programladım.",
    "showcase.roverB2":
      "Çizgi takibi ile dinamik engelden kaçış arasında kesintisiz geçiş yapan çoklu sensör füzyonu mantığını geliştirdim.",
    "showcase.roverB3":
      "OpenOCD ve ST-Link iş akışıyla STM32 ARM üzerinde HAL kütüphaneleri ve donanım kesmeleriyle düşük seviyeli sürücüler yazdım.",
    "showcase.roverOutcome":
      "Kıvrımlı parkurlarda ve beklenmedik engellerde duraksamadan tepki veren kararlı bir otonom navigasyon mimarisi.",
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

/* Thematic Animated Micro-Visuals for Project Archive Cards */
function getProjectAnimHtml(projectId) {
  const visuals = {
    vton: {
      label: "segformer · 3d mesh",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <rect x="10" y="6" width="38" height="26" rx="5" stroke="var(--accent-bright)" stroke-width="1.4" fill="rgba(6,182,212,0.08)"/>
        <path d="M29 6 V32 M10 19 H48" stroke="var(--border-strong)" stroke-width="0.9" stroke-dasharray="2 2"/>
        <line class="anim-scan" x1="12" y1="19" x2="46" y2="19" stroke="var(--accent-bright)" stroke-width="1.8"/>
        <rect x="58" y="9" width="42" height="20" rx="4" stroke="var(--accent-2)" stroke-width="1.3" stroke-dasharray="3 2" fill="rgba(99,102,241,0.08)"/>
        <circle class="anim-pulse" cx="79" cy="19" r="3.2" fill="var(--accent-bright)"/>
      </svg>`
    },
    "qos-routing": {
      label: "250-node routing",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <path class="anim-dash" d="M12 28 L38 11 L70 25 L98 10" stroke="var(--accent-bright)" stroke-width="1.8"/>
        <path d="M12 28 L44 30 L70 25" stroke="var(--border-strong)" stroke-width="1.2"/>
        <circle class="anim-pulse" cx="12" cy="28" r="4" fill="var(--accent)"/>
        <circle class="anim-pulse" cx="38" cy="11" r="4" fill="var(--accent-bright)"/>
        <circle class="anim-pulse" cx="70" cy="25" r="4" fill="var(--accent-2)"/>
        <circle class="anim-pulse" cx="98" cy="10" r="4" fill="var(--accent-mint)"/>
      </svg>`
    },
    "depression-ml": {
      label: "0.86 recall · rf",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <path class="anim-dash" d="M8 29 Q24 27, 36 19 T68 12 T102 8" stroke="var(--accent-2)" stroke-width="2"/>
        <rect x="14" y="24" width="8" height="10" rx="2" fill="rgba(6,182,212,0.35)"/>
        <rect x="30" y="18" width="8" height="16" rx="2" fill="rgba(6,182,212,0.55)"/>
        <rect x="46" y="12" width="8" height="22" rx="2" fill="rgba(99,102,241,0.65)"/>
        <circle class="anim-pulse" cx="96" cy="9" r="3.5" fill="var(--accent-bright)"/>
      </svg>`
    },
    "sleep-disorder": {
      label: "gridsearch · 5-fold",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <path class="anim-dash" d="M6 21 L24 21 L31 9 L39 30 L47 16 L54 21 L78 21 L85 12 L93 26 L104 21" stroke="var(--accent-mint)" stroke-width="1.8" stroke-linejoin="round"/>
        <circle class="anim-pulse" cx="31" cy="9" r="3" fill="var(--accent-bright)"/>
      </svg>`
    },
    "autonomous-vehicle": {
      label: "sensor · avoidance",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <path class="anim-dash" d="M8 28 C34 28, 42 10, 68 10 C84 10, 92 22, 104 22" stroke="var(--accent-bright)" stroke-width="1.6"/>
        <g class="anim-float">
          <rect x="24" y="14" width="22" height="12" rx="4" stroke="var(--accent)" stroke-width="1.6" fill="rgba(6,182,212,0.16)"/>
          <path d="M46 16 L60 11 M46 20 L62 20 M46 24 L60 29" stroke="var(--accent-mint)" stroke-width="1.2" opacity="0.8"/>
        </g>
      </svg>`
    },
    "cloud-bootcamp": {
      label: "gke · ci/cd pods",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <g class="anim-float">
          <rect x="12" y="11" width="18" height="16" rx="4" stroke="var(--accent)" stroke-width="1.5" fill="rgba(6,182,212,0.12)"/>
          <rect x="44" y="9" width="20" height="18" rx="4" stroke="var(--accent-2)" stroke-width="1.5" fill="rgba(99,102,241,0.12)"/>
          <rect x="78" y="11" width="18" height="16" rx="4" stroke="var(--accent-mint)" stroke-width="1.5" fill="rgba(13,148,136,0.12)"/>
        </g>
        <path class="anim-dash" d="M30 19 L44 19 M64 19 L78 19" stroke="var(--accent-bright)" stroke-width="1.6"/>
      </svg>`
    },
    "stm32-drivers": {
      label: "arm · hal · irq",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <rect x="34" y="9" width="26" height="20" rx="4" stroke="var(--accent)" stroke-width="1.6" fill="rgba(6,182,212,0.12)"/>
        <path d="M26 14 H34 M26 19 H34 M26 24 H34 M60 14 H68 M60 19 H68 M60 24 H68" stroke="var(--accent-2)" stroke-width="1.5"/>
        <circle class="anim-pulse" cx="47" cy="19" r="3.5" fill="var(--accent-bright)"/>
        <path class="anim-dash" d="M74 19 H102" stroke="var(--accent-mint)" stroke-width="1.5"/>
      </svg>`
    },
    "oop-assembler": {
      label: "x86/x64 → hex",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <text x="8" y="23" font-family="monospace" font-size="11" fill="var(--accent)">MOV</text>
        <path class="anim-dash" d="M36 19 H60" stroke="var(--accent-bright)" stroke-width="1.6"/>
        <text x="64" y="23" font-family="monospace" font-size="11" fill="var(--accent-2)">0x89</text>
      </svg>`
    },
    "maui-mobile": {
      label: ".net maui · xaml",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <g class="anim-float">
          <rect x="18" y="6" width="18" height="26" rx="4" stroke="var(--accent)" stroke-width="1.6" fill="rgba(6,182,212,0.1)"/>
          <rect x="46" y="8" width="34" height="22" rx="4" stroke="var(--accent-2)" stroke-width="1.6" fill="rgba(99,102,241,0.1)"/>
        </g>
        <line x1="23" y1="27" x2="31" y2="27" stroke="var(--accent-bright)" stroke-width="1.5"/>
      </svg>`
    },
    mizahverse: {
      label: "community · vote",
      svg: `<svg viewBox="0 0 110 38" fill="none">
        <g class="anim-float">
          <path d="M22 25 L30 13 L38 25 Z" stroke="var(--accent-bright)" stroke-width="1.6" fill="rgba(6,182,212,0.16)"/>
          <rect x="48" y="11" width="44" height="16" rx="4" stroke="var(--accent-2)" stroke-width="1.4" fill="rgba(99,102,241,0.1)"/>
        </g>
      </svg>`
    }
  };
  const v = visuals[projectId] || visuals.vton;
  return `<div class="project-anim-bar" aria-hidden="true">${v.svg}<span class="anim-label">${v.label}</span></div>`;
}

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
            ${getProjectAnimHtml(project.id)}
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

function openResumeForLang() {
  const cvFile = currentLang === "tr" ? "cv-tr.html" : "cv-en.html";
  window.open(cvFile, "_blank", "noopener,noreferrer");
}

printBtn.addEventListener("click", openResumeForLang);
const navCvBtn = document.getElementById("navCvBtn");
if (navCvBtn) {
  navCvBtn.addEventListener("click", openResumeForLang);
}

/* Scroll Progress Bar & Navbar Scroll-Spy */
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("section[id]");
window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    let activeId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) activeId = sec.id;
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  },
  { passive: true }
);

/* ==========================================================================
   Live Interactive Technical Simulations (Kabin360 VTON, QoS Routing, Rover)
   ========================================================================== */
const simPaused = { vton: false, qos: false, rover: false };

document.querySelectorAll(".sim-pause-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.pauseCanvas;
    simPaused[key] = !simPaused[key];
    btn.textContent = simPaused[key] ? i18n[currentLang]["sim.resume"] : i18n[currentLang]["sim.pause"];
  });
});

/* 1) Kabin360 VTON Simulation: Realistic Sliding Boutique Garment Rack + 3D Shaded Mannequin + CLO3D Thermal Fit Heatmap */
(function initVtonSim() {
  const canvas = document.getElementById("canvasVton");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let vtonSize = "M";
  let hover = { x: -1, y: -1 };
  let t = 0;

  // 4 distinct realistic garments on the sliding rack
  const garments = [
    { id: "blazer",   name: "Structured Blazer", baseA: "#1e3a5f", baseB: "#0f213a", trim: "#38bdf8", cut: "tailored", easeOffset: -0.3 },
    { id: "overshirt",name: "Tech Overshirt",    baseA: "#134e4a", baseB: "#0b2e2c", trim: "#2dd4bf", cut: "regular",  easeOffset:  0.4 },
    { id: "knit",     name: "Merino Crewneck",   baseA: "#312e81", baseB: "#1e1b4b", trim: "#818cf8", cut: "slim",     easeOffset: -0.5 },
    { id: "jacket",   name: "Minimal Coat",      baseA: "#334155", baseB: "#1e293b", trim: "#7dd3fc", cut: "relaxed",  easeOffset:  0.8 }
  ];

  let selectedIdx = 0;
  let rackScroll = 0;       // smoothly interpolates toward selectedIdx
  let autoCycleTimer = 0;
  let transitionPulse = 0;  // 0..1 wave when switching garment

  document.querySelectorAll("[data-vton-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      vtonSize = btn.dataset.vtonSize;
      transitionPulse = 1;
      document.querySelectorAll("[data-vton-size]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    hover.x = ((e.clientX - r.left) / r.width) * canvas.width;
    hover.y = ((e.clientY - r.top) / r.height) * canvas.height;
  });
  canvas.addEventListener("mouseleave", () => { hover.x = -1; hover.y = -1; });

  // Clicking on the top rack selects that garment immediately
  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    const cx = ((e.clientX - r.left) / r.width) * canvas.width;
    const cy = ((e.clientY - r.top) / r.height) * canvas.height;
    if (cy >= 65 && cy <= 255) {
      const slotW = 240;
      const offset = Math.round((cx - canvas.width * 0.5) / slotW);
      selectedIdx = (selectedIdx + offset + garments.length * 4) % garments.length;
      autoCycleTimer = 0;
      transitionPulse = 1;
    }
  });

  const sizeHeat = {
    S: {
      scale: 0.94,
      shoulder: { val: "-1.4 cm", level: 0.92, col: "#f43f5e", status: "TIGHT" },
      chest:    { val: "-0.8 cm", level: 0.78, col: "#fb923c", status: "SNUG" },
      waist:    { val: "+0.4 cm", level: 0.45, col: "#2dd4bf", status: "IDEAL" },
      score: 86,
      tag: "SIZE S · HIGH SHOULDER TENSION"
    },
    M: {
      scale: 1.0,
      shoulder: { val: "+0.3 cm", level: 0.48, col: "#10b981", status: "IDEAL" },
      chest:    { val: "+0.6 cm", level: 0.44, col: "#22d3ee", status: "IDEAL" },
      waist:    { val: "+1.1 cm", level: 0.36, col: "#38bdf8", status: "COMFORT" },
      score: 97,
      tag: "SIZE M · OPTIMAL ANSUR II FIT"
    },
    L: {
      scale: 1.08,
      shoulder: { val: "+1.8 cm", level: 0.28, col: "#38bdf8", status: "RELAXED" },
      chest:    { val: "+2.4 cm", level: 0.22, col: "#60a5fa", status: "LOOSE" },
      waist:    { val: "+3.2 cm", level: 0.14, col: "#818cf8", status: "DRAPED" },
      score: 91,
      tag: "SIZE L · RELAXED SILHOUETTE"
    }
  };

  function drawRealisticRackGarment(x, y, g, isSelected, scaleFactor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scaleFactor, scaleFactor);

    // Chrome hanger hook wrapped cleanly over the rail
    ctx.strokeStyle = isSelected ? "#e2e8f0" : "rgba(148,163,184,0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 6, 8, Math.PI * 1.05, Math.PI * 2.15);
    ctx.lineTo(0, 22);
    ctx.stroke();

    // Sculpted wooden/titanium hanger shoulders
    const hGrad = ctx.createLinearGradient(-46, 22, 46, 38);
    hGrad.addColorStop(0, isSelected ? "#cbd5e1" : "#64748b");
    hGrad.addColorStop(0.5, isSelected ? "#f8fafc" : "#94a3b8");
    hGrad.addColorStop(1, isSelected ? "#94a3b8" : "#475569");
    ctx.strokeStyle = hGrad;
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-48, 38);
    ctx.quadraticCurveTo(0, 18, 48, 38);
    ctx.stroke();

    // Realistic draped fabric body with soft studio folds
    const gGrad = ctx.createLinearGradient(-55, 36, 55, 138);
    gGrad.addColorStop(0, g.baseA);
    gGrad.addColorStop(0.55, g.baseB);
    gGrad.addColorStop(1, "#090f1d");

    ctx.beginPath();
    ctx.moveTo(-16, 32);
    ctx.quadraticCurveTo(0, 42, 16, 32);
    ctx.lineTo(50, 42);
    ctx.quadraticCurveTo(64, 52, 66, 98);
    ctx.lineTo(48, 102);
    ctx.lineTo(42, 66);
    ctx.lineTo(44, 134);
    ctx.quadraticCurveTo(0, 141, -44, 134);
    ctx.lineTo(-42, 66);
    ctx.lineTo(-48, 102);
    ctx.lineTo(-66, 98);
    ctx.quadraticCurveTo(-64, 52, -50, 42);
    ctx.closePath();

    ctx.fillStyle = gGrad;
    ctx.shadowColor = isSelected ? g.trim + "66" : "rgba(0,0,0,0.45)";
    ctx.shadowBlur = isSelected ? 22 : 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Subtle fabric crease highlights
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-18, 48); ctx.quadraticCurveTo(-22, 92, -16, 130);
    ctx.moveTo(16, 48);  ctx.quadraticCurveTo(21, 90, 15, 130);
    ctx.stroke();

    // Collar / lapel detail
    ctx.strokeStyle = isSelected ? g.trim : "rgba(148,163,184,0.35)";
    ctx.lineWidth = isSelected ? 2.2 : 1.2;
    ctx.stroke();

    if (isSelected) {
      // Crisp active selection reticle under garment
      ctx.fillStyle = "rgba(8, 16, 32, 0.88)";
      ctx.strokeStyle = g.trim;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(-64, 145, 128, 24, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f1f5f9";
      ctx.font = "500 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(g.name.toUpperCase(), 0, 161);
      ctx.textAlign = "left";
    }
    ctx.restore();
  }

  function traceMannequinTorso(cx, cy, s, yaw) {
    const sh = 148 * s, ch = 124 * s, wa = 96 * s, hp = 116 * s;
    const dx = yaw * 12;
    ctx.beginPath();
    ctx.moveTo(cx - 32 + dx * 0.25, cy - 168);
    ctx.bezierCurveTo(cx - 38, cy - 132, cx - sh * 0.65, cy - 122, cx - sh + dx * 0.35, cy - 102);
    ctx.bezierCurveTo(cx - sh - 34, cy - 78, cx - sh - 46, cy + 5, cx - sh - 36, cy + 90);
    ctx.lineTo(cx - sh + 8, cy + 100);
    ctx.bezierCurveTo(cx - ch, cy - 10, cx - wa, cy + 68, cx - hp - dx * 0.2, cy + 188);
    ctx.bezierCurveTo(cx - hp * 0.45, cy + 210, cx + hp * 0.45, cy + 210, cx + hp - dx * 0.2, cy + 188);
    ctx.bezierCurveTo(cx + wa, cy + 68, cx + ch, cy - 10, cx + sh - 8, cy + 100);
    ctx.lineTo(cx + sh + 36, cy + 90);
    ctx.bezierCurveTo(cx + sh + 46, cy + 5, cx + sh + 34, cy - 78, cx + sh + dx * 0.35, cy - 102);
    ctx.bezierCurveTo(cx + sh * 0.65, cy - 122, cx + 38, cy - 132, cx + 32 + dx * 0.25, cy - 168);
    ctx.bezierCurveTo(cx + 14, cy - 154, cx - 14, cy - 154, cx - 32 + dx * 0.25, cy - 168);
    ctx.closePath();
  }

  function drawCallout(x1, y1, x2, y2, title, detail, color, alignRight) {
    ctx.save();
    // Glowing anchor dot on mannequin
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(x1, y1, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x1, y1, 10, 0, Math.PI * 2); ctx.stroke();

    // Clean elbow leader line
    const midX = x1 + (x2 - x1) * 0.55;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x1 + (alignRight ? 10 : -10), y1);
    ctx.lineTo(midX, y2);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Crisp glass pill label
    ctx.font = "600 15px 'JetBrains Mono', monospace";
    const t1 = `${title}: ${detail}`;
    const tw = ctx.measureText(t1).width + 24;
    const bx = alignRight ? x2 : x2 - tw;
    ctx.fillStyle = "rgba(7, 14, 28, 0.88)";
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(bx, y2 - 17, tw, 34, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText(t1, bx + 12, y2 + 5);
    ctx.restore();
  }

  function draw() {
    if (!simPaused.vton) {
      t += 0.018;
      autoCycleTimer += 0.018;
      if (autoCycleTimer > 4.2) {
        selectedIdx = (selectedIdx + 1) % garments.length;
        autoCycleTimer = 0;
        transitionPulse = 1;
      }
    }
    transitionPulse *= 0.94;

    // Smooth shortest-path interpolation for sliding rack
    let diff = selectedIdx - rackScroll;
    if (diff > garments.length / 2) diff -= garments.length;
    if (diff < -garments.length / 2) diff += garments.length;
    rackScroll = (rackScroll + diff * 0.09 + garments.length) % garments.length;

    const w = canvas.width, h = canvas.height;
    const g = garments[selectedIdx];
    const heat = sizeHeat[vtonSize];

    // Deep studio lighting background
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.62, 60, w * 0.5, h * 0.55, w * 0.72);
    bg.addColorStop(0, "#12213d");
    bg.addColorStop(0.55, "#091224");
    bg.addColorStop(1, "#050914");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle studio grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.055)";
    ctx.lineWidth = 1;
    for (let x = 44; x < w; x += 44) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 44; y < h; y += 44) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    /* ---- TOP ZONE: REALISTIC SLIDING BOUTIQUE GARMENT RACK ---- */
    const railY = 84;
    // Metallic brushed rail bar
    const railGrad = ctx.createLinearGradient(0, railY - 4, 0, railY + 5);
    railGrad.addColorStop(0, "#94a3b8");
    railGrad.addColorStop(0.45, "#f8fafc");
    railGrad.addColorStop(1, "#475569");
    ctx.fillStyle = railGrad;
    ctx.beginPath(); ctx.roundRect(68, railY - 3, w - 136, 7, 4); ctx.fill();

    // Subtle spotlight beam from selected hanger down to mannequin
    const spotGrad = ctx.createLinearGradient(w * 0.5, railY + 145, w * 0.5, 420);
    spotGrad.addColorStop(0, g.trim + "2e");
    spotGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = spotGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 64, railY + 150);
    ctx.lineTo(w * 0.5 + 64, railY + 150);
    ctx.lineTo(w * 0.5 + 175, 420);
    ctx.lineTo(w * 0.5 - 175, 420);
    ctx.closePath();
    ctx.fill();

    // Draw sliding garments across the rack
    const slotW = 245;
    for (let i = 0; i < garments.length; i++) {
      let rel = i - rackScroll;
      if (rel > garments.length / 2) rel -= garments.length;
      if (rel < -garments.length / 2) rel += garments.length;
      const gx = w * 0.5 + rel * slotW;
      const distNorm = Math.min(1, Math.abs(rel));
      const isSel = Math.abs(rel) < 0.28;
      const sc = 0.88 - distNorm * 0.16 + (isSel ? 0.08 : 0);
      ctx.save();
      ctx.globalAlpha = Math.max(0.32, 1 - distNorm * 0.55);
      drawRealisticRackGarment(gx, railY, garments[i], isSel, sc);
      ctx.restore();
    }

    /* ---- BOTTOM ZONE: 3D SCULPTED MANNEQUIN + CLO3D THERMAL FIT HEATMAP ---- */
    const yaw = hover.x > 0 ? ((hover.x / w) - 0.5) * 1.1 : Math.sin(t * 0.65) * 0.35;
    const cx = w * 0.5;
    const cy = 515;

    // 360° platform shadow & ring
    ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(cx, cy + 206, 200, 28, 0, 0, Math.PI * 2); ctx.stroke();

    // Render sculpted 3D garment + true thermal Fit Heatmap inside torso clip
    ctx.save();
    traceMannequinTorso(cx, cy, heat.scale, yaw);

    // Base 3D studio-lit fabric shading (directional key light left -> soft shadow right)
    const fabric3D = ctx.createLinearGradient(cx - 180, cy - 120, cx + 180, cy + 160);
    fabric3D.addColorStop(0, g.baseA);
    fabric3D.addColorStop(0.45, g.baseB);
    fabric3D.addColorStop(1, "#0a1120");
    ctx.fillStyle = fabric3D;
    ctx.fill();
    ctx.clip();

    // CLO3D-style multi-zone thermal heatmap blooms (Shoulders, Chest, Waist)
    function paintHeatBlob(bx, by, radius, hexColor, alpha) {
      const rg = ctx.createRadialGradient(bx, by, 10, bx, by, radius);
      rg.addColorStop(0, hexColor + alpha);
      rg.addColorStop(0.55, hexColor + "44");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(bx - radius, by - radius, radius * 2, radius * 2);
    }

    paintHeatBlob(cx - 95 * heat.scale, cy - 92, 130, heat.shoulder.col, "cc");
    paintHeatBlob(cx + 95 * heat.scale, cy - 92, 130, heat.shoulder.col, "cc");
    paintHeatBlob(cx, cy - 35, 165, heat.chest.col, "aa");
    paintHeatBlob(cx, cy + 95, 155, heat.waist.col, "88");

    // Subtle 3D cloth mesh contour lines (gives true 3D volume!)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.1;
    for (let ry = -135; ry <= 175; ry += 22) {
      ctx.beginPath();
      ctx.moveTo(cx - 210, cy + ry);
      ctx.quadraticCurveTo(cx + yaw * 24, cy + ry + 18, cx + 210, cy + ry);
      ctx.stroke();
    }
    for (let rx = -120; rx <= 120; rx += 30) {
      ctx.beginPath();
      ctx.moveTo(cx + rx * 0.72 + yaw * 10, cy - 175);
      ctx.quadraticCurveTo(cx + rx + yaw * 22, cy + 10, cx + rx * 0.85 - yaw * 8, cy + 205);
      ctx.stroke();
    }

    // Soft specular highlight along left shoulder & chest for 3D realism
    const spec = ctx.createLinearGradient(cx - 150, cy - 140, cx + 20, cy + 60);
    spec.addColorStop(0, "rgba(255,255,255,0.22)");
    spec.addColorStop(0.45, "rgba(255,255,255,0.04)");
    spec.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = spec;
    ctx.fillRect(cx - 220, cy - 180, 440, 400);

    // Smooth transition scan wave when switching garment or size
    const scanY = cy - 165 + ((Math.sin(t * 1.4) + 1) * 0.5) * 355;
    const scanGrad = ctx.createLinearGradient(cx, scanY - 26, cx, scanY + 6);
    scanGrad.addColorStop(0, "rgba(255,255,255,0)");
    scanGrad.addColorStop(0.85, g.trim + "55");
    scanGrad.addColorStop(1, "rgba(255,255,255,0.85)");
    ctx.fillStyle = scanGrad;
    ctx.fillRect(cx - 220, scanY - 26, 440, 32);
    ctx.restore();

    // Crisp rim outline around mannequin
    ctx.save();
    traceMannequinTorso(cx, cy, heat.scale, yaw);
    ctx.strokeStyle = g.trim;
    ctx.lineWidth = 2.2;
    ctx.shadowColor = g.trim;
    ctx.shadowBlur = 12 + transitionPulse * 14;
    ctx.stroke();
    ctx.restore();

    /* ---- CLEAN NON-OVERLAPPING ARCHITECTURAL FIT CALLOUTS ---- */
    drawCallout(cx - 115 * heat.scale, cy - 92, 225, cy - 122, "SHOULDER", `${heat.shoulder.val}`, heat.shoulder.col, false);
    drawCallout(cx + 92 * heat.scale,  cy - 28, w - 245, cy - 58, "CHEST", `${heat.chest.val}`, heat.chest.col, true);
    drawCallout(cx - 86 * heat.scale,  cy + 98, 225, cy + 108, "WAIST", `${heat.waist.val}`, heat.waist.col, false);

    /* ---- RIGHT-SIDE THERMAL COLORBAR SCALE (TIGHT -> IDEAL -> LOOSE) ---- */
    const barX = w - 62, barY = 365, barH = 210, barW = 14;
    const cbGrad = ctx.createLinearGradient(barX, barY, barX, barY + barH);
    cbGrad.addColorStop(0, "#f43f5e");
    cbGrad.addColorStop(0.28, "#fb923c");
    cbGrad.addColorStop(0.55, "#10b981");
    cbGrad.addColorStop(0.78, "#38bdf8");
    cbGrad.addColorStop(1, "#818cf8");
    ctx.fillStyle = cbGrad;
    ctx.beginPath(); ctx.roundRect(barX, barY, barW, barH, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 12px 'JetBrains Mono', monospace";
    ctx.fillText("TIGHT", barX - 12, barY - 12);
    ctx.fillText("IDEAL", barX - 12, barY + barH * 0.53);
    ctx.fillText("LOOSE", barX - 12, barY + barH + 18);

    // Bottom-left telemetry pill
    const summaryText = `${g.name.toUpperCase()} · ${heat.tag} · ${heat.score}%`;
    ctx.font = "500 17px 'JetBrains Mono', monospace";
    const stw = ctx.measureText(summaryText).width;
    ctx.fillStyle = "rgba(6, 13, 28, 0.88)";
    ctx.strokeStyle = g.trim;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(28, h - 98, stw + 36, 44, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText(summaryText, 46, h - 70);

    requestAnimationFrame(draw);
  }
  draw();
})();

/* 2) Intelligent QoS Routing Topology Simulation */
(function initQosSim() {
  const canvas = document.getElementById("canvasQos");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let algo = "qlearning";
  let hover = { x: -1, y: -1 };
  let t = 0;

  document.querySelectorAll("[data-qos-algo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      algo = btn.dataset.qosAlgo;
      document.querySelectorAll("[data-qos-algo]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    hover.x = ((e.clientX - r.left) / r.width) * canvas.width;
    hover.y = ((e.clientY - r.top) / r.height) * canvas.height;
  });
  canvas.addEventListener("mouseleave", () => { hover.x = -1; hover.y = -1; });

  const nodes = [
    { x: 75, y: 210, id: "SRC" }, { x: 175, y: 115, id: "N1" }, { x: 185, y: 295, id: "N2" },
    { x: 285, y: 195, id: "N3" }, { x: 300, y: 95, id: "N4" }, { x: 315, y: 315, id: "N5" },
    { x: 405, y: 145, id: "N6" }, { x: 415, y: 265, id: "N7" }, { x: 495, y: 205, id: "DST" }
  ];
  const edges = [[0,1],[0,2],[0,3],[1,3],[1,4],[2,3],[2,5],[3,4],[3,6],[3,7],[4,6],[5,7],[6,7],[6,8],[7,8]];
  const routes = {
    qlearning: { path: [0, 1, 4, 6, 8], color: "#38bdf8", stats: "Q-LEARN · 14.2ms · SEC 98%" },
    ga:        { path: [0, 3, 6, 8],    color: "#2dd4bf", stats: "GA PARETO · 11.8ms · COST LOW" },
    sarsa:     { path: [0, 2, 5, 7, 8], color: "#a78bfa", stats: "SARSA · 16.4ms · SEC 99%" }
  };

  function draw() {
    if (!simPaused.qos) t += 0.014;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#081020";
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 28; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 28; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // Background edges
    edges.forEach(([a, b]) => {
      ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
    });

    // Active optimal path
    const r = routes[algo];
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 3;
    ctx.shadowColor = r.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    r.path.forEach((ni, i) => {
      if (i === 0) ctx.moveTo(nodes[ni].x, nodes[ni].y);
      else ctx.lineTo(nodes[ni].x, nodes[ni].y);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Animated packets flowing along path
    const segs = r.path.length - 1;
    for (let p = 0; p < 3; p++) {
      const prog = ((t + p / 3) % 1) * segs;
      const idx = Math.floor(prog);
      const frac = prog - idx;
      const nA = nodes[r.path[idx]];
      const nB = nodes[r.path[Math.min(idx + 1, segs)]];
      const px = nA.x + (nB.x - nA.x) * frac;
      const py = nA.y + (nB.y - nA.y) * frac;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.stroke();
    }

    // Nodes
    nodes.forEach((n, idx) => {
      const onPath = r.path.includes(idx);
      const isHover = Math.hypot(hover.x - n.x, hover.y - n.y) < 22;
      ctx.fillStyle = onPath ? r.color : "#334155";
      ctx.beginPath(); ctx.arc(n.x, n.y, isHover ? 11 : onPath ? 8 : 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillText(n.id, n.x - 10, n.y - 14);
    });

    // Live stats badge
    ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(18, 336, 238, 28, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillText(r.stats, 30, 354);

    requestAnimationFrame(draw);
  }
  draw();
})();

/* 3) Autonomous Vehicle Line Following & Obstacle Avoidance Simulation */
(function initRoverSim() {
  const canvas = document.getElementById("canvasRover");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let obstacle = { x: 325, y: 195 };
  let t = 0;

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    obstacle.x = ((e.clientX - r.left) / r.width) * canvas.width;
    obstacle.y = ((e.clientY - r.top) / r.height) * canvas.height;
  });

  function trackPoint(s) {
    const x = 60 + s * 440;
    const baseY = 205 + Math.sin(s * Math.PI * 2) * 58;
    const dist = Math.hypot(x - obstacle.x, baseY - obstacle.y);
    const avoid = dist < 90 ? -Math.cos((dist / 90) * Math.PI * 0.5) * 62 * (baseY >= obstacle.y ? -1 : 1) : 0;
    return { x, y: baseY + avoid, dist };
  }

  function draw() {
    if (!simPaused.rover) t = (t + 0.0045) % 1;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#081020";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(45, 212, 191, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 28; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 28; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // Reference black/slate track line
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.lineWidth = 6;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const s = i / 80;
      const x = 60 + s * 440;
      const y = 205 + Math.sin(s * Math.PI * 2) * 58;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Computed smooth avoidance trajectory
    ctx.strokeStyle = "#2dd4bf";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const pt = trackPoint(i / 80);
      if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Obstacle block
    ctx.fillStyle = "rgba(244, 63, 94, 0.22)";
    ctx.strokeStyle = "#fb7185";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fda4af";
    ctx.font = "9px 'JetBrains Mono', monospace";
    ctx.fillText("OBS", obstacle.x - 9, obstacle.y + 3);

    // Vehicle + ultrasonic sensor cone
    const p1 = trackPoint(t);
    const p2 = trackPoint(Math.min(0.999, t + 0.015));
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);

    ctx.save();
    ctx.translate(p1.x, p1.y);
    ctx.rotate(angle);
    // Ultrasonic radar cone
    const coneGrad = ctx.createRadialGradient(16, 0, 2, 16, 0, 80);
    coneGrad.addColorStop(0, "rgba(45, 212, 191, 0.38)");
    coneGrad.addColorStop(1, "rgba(45, 212, 191, 0)");
    ctx.fillStyle = coneGrad;
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.arc(14, 0, 80, -0.45, 0.45); ctx.closePath(); ctx.fill();

    // Rover chassis
    ctx.fillStyle = "#0ea5e9";
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(-16, -10, 32, 20, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#2dd4bf";
    ctx.beginPath(); ctx.arc(12, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Telemetry badge
    const avoiding = p1.dist < 95;
    ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
    ctx.strokeStyle = avoiding ? "#fb7185" : "#2dd4bf";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(18, 336, 224, 28, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillText(avoiding ? "MODE: OBSTACLE AVOIDANCE" : "MODE: LINE TRACKING (PID)", 30, 354);

    requestAnimationFrame(draw);
  }
  draw();
})();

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

