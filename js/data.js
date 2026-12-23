/* Semua isi portofolio ada di sini: teks, angka, warna, dan link.
   Kalau mau ganti isinya, cukup edit file ini. */
window.PORTO = {
  nama: 'Dara',
  sapaan: 'Hi, I’m',
  peran: 'Statistics Student',
  bio: 'I like turning satellite and climate data into models and dashboards people can use right away. So far: which clouds are worth seeding, what night lights say about poverty, and what’s wrong with a rice leaf.',
  github: 'https://github.com/ruraaara',
  email: 'andarasalbriya@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andarasalbriyautami',
  cv: 'cv/CV-Andara-Salbriya-Utami.pdf',   // tanpa nomor HP

  // pojok beranda: [angka, keterangan, ikon]
  koin: [['20+', 'public repos', 'kunci'], ['4', 'competitions: 2nd place & finalist', 'piala'], ['R & Python', 'main languages', 'github']],

  /* proyek
     warna: a terang, b aksen, c gelap, d tengah, e tombol dan label
     motif: cloud | lantern | rice | paw | plane
     temuan: [angka, keterangan, gold | purple | blue]
     prestasi (opsional): [teks, gold | purple]
     demo: link aplikasi; situs (opsional): teks pendek kalau alamatnya kepanjangan */
  proyek: [
    {
      id: 'fuwa', label: 'FUWA', motif: 'cloud',
      warna: { a: '#c6e0fa', b: '#ffd98a', c: '#2c4a86', d: '#5a8be0', e: '#3b6abc' },
      konteks: 'UEC Logika UI 2026',
      prestasi: ['2nd Place', 'gold'],
      judul: 'FUWA',
      sub: 'Cloud-seeding priorities to help prevent forest and land fires',
      tanya: 'Which regencies have the best clouds for seeding today, and where does fire most need preventing?',
      langkah: [
        ['Data', 'ERA5, Himawari cloud imagery, IMERG rainfall, FIRMS hotspots, peatland maps, and SiPongi fire data for 502 regencies.'],
        ['Model', 'Gradient boosting for three cloud classes, leave-one-year-out validation, and isotonic calibration.'],
        ['Score', 'Cloud probability × hotspots × peatland, shown as a daily priority map.']
      ],
      temuan: [['0.705', 'AUC for seedable clouds', 'gold'], ['0.21', 'skill over climatology', 'purple'], ['502', 'regencies scored daily', 'blue']],
      alat: ['Python', 'scikit-learn', 'GeoPandas', 'Colab', 'JavaScript'],
      gambar: 'img/preview-fuwa.webp', alt: 'FUWA dashboard: today’s summary, priority areas, and model options',
      demo: 'https://ruraaara.github.io/Fuwa/', demoLabel: 'Open dashboard',
      repo: 'https://github.com/ruraaara/Fuwa'
    },
    {
      id: 'lumen', label: 'Lumen', motif: 'lantern',
      warna: { a: '#ffd59a', b: '#f4a8cc', c: '#2a2160', d: '#6c52c8', e: '#6c52c8' },
      konteks: 'ASEC Unair 2026',
      prestasi: ['Finalist', 'purple'],
      judul: 'Lumen',
      sub: 'Estimating the poverty line from satellite night lights',
      tanya: 'How much can night lights seen from space tell us about poverty in a region?',
      langkah: [
        ['Data', 'VIIRS night lights and ESA land cover from Earth Engine, plus HDI and access to clean water.'],
        ['Model', 'OLS, Ridge, random forest, gradient boosting, and a mixed model, compared with cross-validation.'],
        ['Map', 'Residuals become z-scores that flag the regencies where the estimate misses.']
      ],
      temuan: [['13.24%', 'RRMSE, down from 15.62%', 'gold'], ['488', 'regencies evaluated', 'purple'], ['358', 'estimates within range', 'blue']],
      alat: ['Python', 'Earth Engine', 'scikit-learn', 'statsmodels', 'Leaflet'],
      gambar: 'img/preview-lumen.webp', alt: 'Lumen map: regencies colored by how well the poverty-line estimate fits',
      demo: 'https://ruraaara.github.io/Lumen/', demoLabel: 'Open map',
      repo: 'https://github.com/ruraaara/Lumen'
    },
    {
      id: 'agrialert', label: 'AgriAlert', motif: 'rice',
      warna: { a: '#d2edb8', b: '#f6cf6a', c: '#225c49', d: '#46a077', e: '#167a53' },
      konteks: 'Satria Data 2026',
      judul: 'AgriAlert',
      sub: 'An assistant for rice farmers: leaf disease detection, climate monitoring, and a chatbot',
      tanya: 'Can farmers identify a rice disease from just a photo, and prepare for El Niño at the same time?',
      langkah: [
        ['Detection', 'CNN (Keras to ONNX) with an HSV vegetation filter for 6 rice-leaf disease classes.'],
        ['Climate', 'An LSTM forecasts ONI three months ahead, alongside BMKG forecasts and Sentinel imagery.'],
        ['TaniBot', 'A rule-based chatbot that keeps working offline, plus an online mode.']
      ],
      temuan: [['93%', 'CNN accuracy, 6 classes', 'gold'], ['0.943', 'R² for ONI forecasts', 'purple'], ['3 mo', 'El Niño forecast range', 'blue']],
      alat: ['Python', 'TensorFlow', 'ONNX', 'Streamlit', 'Plotly'],
      gambar: 'img/preview-agrialert.webp', alt: 'AgriAlert app: rice mascot and a gallery of leaf diseases',
      demo: 'https://agrialert-zyf8kn3qh5pl6zqxk6xfv7.streamlit.app/', demoLabel: 'Open app', situs: 'AgriAlert · streamlit.app',
      repo: 'https://github.com/ruraaara/agrialert'
    },
    {
      id: 'malas', label: 'MaLaS', motif: 'paw',
      warna: { a: '#f7c9e0', b: '#ffd98a', c: '#352a78', d: '#8a6be0', e: '#7656c9' },
      konteks: 'Statistical ML course',
      judul: 'MaLaS ngoding',
      sub: 'Machine learning analysis without writing code',
      tanya: 'The name means “too lazy to code.” How can people who don’t code yet still try classification, regression, and clustering?',
      langkah: [
        ['Upload', 'CSV files up to 5 MB, with an automatic summary and descriptive statistics.'],
        ['Analyze', '4 supervised and 4 clustering algorithms, with preprocessing inside a Pipeline.'],
        ['Results', 'Plotly charts, GSAP animations, and a CSV download of the predictions or clusters.']
      ],
      temuan: [['8', 'ready-to-use algorithms', 'gold'], ['5', 'app modules', 'purple'], ['0', 'lines of code for users', 'blue']],
      alat: ['Python', 'FastAPI', 'scikit-learn', 'Plotly', 'GSAP'],
      gambar: 'img/preview-malas.webp', alt: 'MaLaS ngoding home page with its cat mascot',
      demo: 'https://ruraaara.pythonanywhere.com/', demoLabel: 'Try the app',
      repo: 'https://github.com/ruraaara/MaLaS-ngoding'
    },
    {
      id: 'cdc', label: 'CDC SSF', motif: 'plane',
      warna: { a: '#ffdcbc', b: '#ffcf7a', c: '#6a332b', d: '#e07d58', e: '#ae502b' },
      konteks: 'CDC SSF UNS 2026',
      judul: 'Placement Monitoring',
      sub: 'A dashboard for tracking student internship and job placements',
      tanya: 'At which stage do most candidates drop out, and which students are most ready to be placed?',
      langkah: [
        ['Data', 'Six tables covering companies, requests, students, and 41,600 selection records.'],
        ['Analysis', 'Selection funnel, 28-day ghosting detection, and RFM-style partner segments.'],
        ['Matching', 'A priority score that picks the most ready candidates for each company request.']
      ],
      temuan: [['21.5%', 'of selections end in placement', 'gold'], ['7', 'analysis pages', 'purple'], ['4', 'partner segments', 'blue']],
      alat: ['Python', 'Streamlit', 'pandas', 'Plotly'],
      gambar: 'img/preview-cdc.webp', alt: 'CDC dashboard: placement summary, analyst notes, and a trend chart',
      demo: 'https://ssf-uns-dashboard-comp-5cnjoaiywt8yccebdyvhvm.streamlit.app/', demoLabel: 'Open dashboard', situs: 'CDC Dashboard · streamlit.app',
      repo: 'https://github.com/ruraaara/SSF-UNS-Dashboard-Comp'
    }
  ],

  // lencana kuliah. pin = nama gambar di img/pin/
  arsip: {
    judul: 'Badge Collection',
    sub: 'The coursework and exercises behind the projects above.',
    sorotan: { gambar: 'img/preview-som.webp', alt: 'U-Matrix of an 8×8 Self-Organizing Map with the samples of each wine cultivar', judul: 'Closer look: Self-Organizing Map', ket: 'Without seeing any labels, 96.1% of samples landed on neurons dominated by their own cultivar.', repo: 'SOM' },
    item: [
      { judul: 'Statistics in R', ket: '177 scripts across 11 subjects', pin: 'pustaka', alat: 'R', repo: 'statistic-in-r' },
      { judul: 'Activity recognition', ket: '94.7% accuracy from phone sensors, team of two', pin: 'langkah', alat: 'Python', repo: 'har-bpnn' },
      { judul: 'Self-Organizing Map', ket: 'MiniSom 8×8, 96.1% purity', pin: 'som', alat: 'Python', repo: 'SOM' },
      { judul: 'Tuning with PSO and ABC', ket: 'AI course final project', pin: 'lebah', alat: 'Python', repo: 'ABC-and-GWO-implementation' },
      { judul: 'Perceptron from scratch', ket: '75.8% accuracy, Neural Networks course', pin: 'perceptron', alat: 'Python', repo: 'Single-layer-Perceptron-JST' },
      { judul: 'AdaBoost by hand', ket: '3 decision stumps in Excel', pin: 'pohon', alat: 'Excel', repo: 'Adaboost' },
      { judul: 'Adaline for X and O', ket: 'Weights updated every epoch', pin: 'xo', alat: 'Excel', repo: 'adaline' },
      { judul: 'Poisson regression', ket: 'COVID-19, fires, and WVS', pin: 'poisson', alat: 'R', repo: 'regresi-poisson' },
      { judul: 'Cumulative logit', ket: 'GSS and mental health data', pin: 'sigmoid', alat: 'R', repo: 'adk-regresi-ordinal' },
      { judul: 'Dummy variables', ket: 'Happiness by income', pin: 'topeng', alat: 'R', repo: 'tugas-adk-regresi-ordinal-multi-variable-dummy-' },
      { judul: 'Linear regression', ket: 'Matrix form and BIC selection', pin: 'garis', alat: 'R', repo: 'Regresi' },
      { judul: 'Visualizing orange juice', ket: 'Statistical Computing midterm', pin: 'jeruk', alat: 'R', repo: 'datvis-kompstat' },
      { judul: 'Simulation techniques', ket: 'Inverse transform and mixtures', pin: 'pasir', alat: 'R', repo: 'Teksim-forum-5' }
    ],
    // kartu terakhir: semua repo
    semua: { pin: 'kunci', judul: 'Every repository', ket: 'Browse the rest of my code', alat: 'GitHub' }
  },

  // planet. ukurannya = jumlah repo yang pakai alat itu
  kategori: {
    bahasa: { nama: 'Languages', planet: 'gas', warna: ['#f0b860', '#ffe6b8', '#9a5f2a', '#ff9d7a'] },
    ml: { nama: 'Stats & ML', planet: 'ring', warna: ['#7fa4ec', '#d8e6ff', '#34509e', '#ffd98a'] },
    spasial: { nama: 'Satellite data & maps', planet: 'earth', warna: ['#5cb0d4', '#c8ecf8', '#1f5b7c', '#8fd48c'] },
    web: { nama: 'Charts & web', planet: 'rock', warna: ['#e092c8', '#ffd9ef', '#7c3a6c', '#ffeeaa'] }
  },
  inventaris: {
    judul: 'Tool Galaxy',
    sub: 'Each planet is a tool I’ve used. The bigger the planet, the more repos use it.',
    alat: [
      { n: 'Python', k: 'bahasa', di: ['FUWA', 'Lumen', 'AgriAlert', 'MaLaS ngoding', 'CDC', 'SOM', 'PSO & ABC', 'Perceptron', 'Activity recognition'] },
      { n: 'R', k: 'bahasa', di: ['Poisson regression', 'Cumulative logit', 'Dummy variables', 'Linear regression', 'Orange juice', 'Simulation techniques', 'Statistics in R'] },
      { n: 'JavaScript', k: 'bahasa', di: ['FUWA', 'Lumen', 'MaLaS ngoding'] },
      { n: 'Excel', k: 'bahasa', di: ['AdaBoost', 'Adaline'] },
      { n: 'pandas', k: 'ml', di: ['FUWA', 'Lumen', 'AgriAlert', 'MaLaS ngoding', 'CDC', 'PSO & ABC', 'Perceptron', 'Activity recognition'] },
      { n: 'scikit-learn', k: 'ml', di: ['FUWA', 'Lumen', 'MaLaS ngoding', 'SOM', 'PSO & ABC', 'Activity recognition'] },
      { n: 'TensorFlow', k: 'ml', di: ['AgriAlert', 'Activity recognition'] },
      { n: 'ONNX', k: 'ml', di: ['AgriAlert'] },
      { n: 'statsmodels', k: 'ml', di: ['Lumen'] },
      { n: 'VGAM', k: 'ml', di: ['Poisson regression', 'Cumulative logit', 'Dummy variables', 'Statistics in R'] },
      { n: 'MiniSom', k: 'ml', di: ['SOM'] },
      { n: 'Jupyter & Colab', k: 'ml', di: ['FUWA', 'Lumen', 'SOM', 'Perceptron', 'Activity recognition'] },
      { n: 'Satellite data', k: 'spasial', di: ['FUWA', 'Lumen', 'AgriAlert'] },
      { n: 'GeoPandas', k: 'spasial', di: ['FUWA', 'Lumen'] },
      { n: 'Earth Engine', k: 'spasial', di: ['Lumen'] },
      { n: 'Leaflet', k: 'spasial', di: ['Lumen'] },
      { n: 'ggplot2', k: 'web', di: ['Poisson regression', 'Cumulative logit', 'Orange juice', 'Simulation techniques', 'Statistics in R'] },
      { n: 'Plotly', k: 'web', di: ['AgriAlert', 'MaLaS ngoding', 'CDC'] },
      { n: 'Streamlit', k: 'web', di: ['AgriAlert', 'CDC'] },
      { n: 'FastAPI & GSAP', k: 'web', di: ['MaLaS ngoding'] }
    ],
    keahlian: [
      ['Statistical modeling', 'Linear, Poisson, cumulative logit, and multinomial regression; BIC model selection.', 'lonceng'],
      ['Machine learning', 'Gradient boosting, random forest, CNN, LSTM, KNN, SOM, clustering.', 'perceptron'],
      ['Validation', 'Leave-one-year-out, cross-validation, isotonic calibration, Brier skill, RRMSE.', 'neraca'],
      ['Satellite data', 'ERA5, Himawari, IMERG, FIRMS VIIRS, Sentinel, zonal statistics.', 'satelit'],
      ['Simulation & optimization', 'Inverse transform, mixture distributions, PSO, Artificial Bee Colony.', 'pasir'],
      ['Sharing results', 'Streamlit dashboards, static websites, Leaflet maps, GSAP animation.', 'grafik']
    ]
  },

  /* jejak
     jenis: lomba | proyek | kuliah
     tanggal: kapan proyeknya dikerjakan atau diunggah
     pin: gambar titiknya, dari img/pin/kecil/ */
  jejak: {
    judul: '2026 Trail',
    sub: 'Follow the road. Stops run in the order each project came together.',
    item: [
      { t: '2026-04-26', judul: 'Ordinal regression', ket: 'Two Categorical Data Analysis assignments', jenis: 'kuliah', pin: 'sigmoid' },
      { t: '2026-05-21', judul: 'Poisson regression', ket: 'COVID-19, fire, and WVS data', jenis: 'kuliah', pin: 'poisson' },
      { t: '2026-06-23', judul: 'Visualizing orange juice', ket: 'Statistical Computing midterm', jenis: 'kuliah', pin: 'jeruk' },
      { t: '2026-06-29', judul: 'AgriAlert', ket: 'Satria Data 2026', jenis: 'lomba', ke: 'agrialert' },
      { t: '2026-07-25', judul: 'Placement Monitoring', ket: 'CDC SSF UNS dashboard competition', jenis: 'lomba', ke: 'cdc' },
      { t: '2026-09-27', judul: 'Lumen', ket: 'Airlangga Statistics Essay Competition 2026', jenis: 'lomba', ke: 'lumen' },
      { t: '2026-09-27', judul: 'PSO, ABC, and Perceptron', ket: 'AI final project and Neural Networks assignment', jenis: 'kuliah', pin: 'lebah' },
      { t: '2026-10-04', judul: 'Simulation techniques', ket: 'Class forum and exercises', jenis: 'kuliah', pin: 'pasir' },
      { t: '2026-10-15', judul: 'Regression, AdaBoost, Adaline', ket: 'Three exercises in one go', jenis: 'kuliah', pin: 'pohon' },
      { t: '2026-11-05', judul: 'Self-Organizing Map', ket: 'Wine data, 96.1% purity', jenis: 'kuliah', pin: 'som' },
      { t: '2026-11-14', judul: 'FUWA', ket: 'University Essay Competition, Logika UI 2026 (national level)', jenis: 'lomba', ke: 'fuwa' },
      { t: '2026-12-08', judul: 'MaLaS ngoding', ket: 'Statistical Machine Learning course', jenis: 'proyek', ke: 'malas' },
      { t: '2026-12-17', judul: 'Activity recognition', ket: 'Neural Networks project, team of two', jenis: 'kuliah', pin: 'langkah' },
      { t: '2026-12-24', judul: 'Statistics in R', ket: '177 coursework scripts in one library', jenis: 'kuliah', pin: 'pustaka' }
    ]
  },

  kontak: {
    judul: 'Send a Signal',
    sub: 'Got a question about a project, or want to work together? Reach me through any of these.'
  }
};
