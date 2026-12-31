// Projects, services and articles live in Supabase (see supabase/schema.sql).

export const stack = [
  {
    group: { id: "Frontend", en: "Frontend Development" },
    items: ["JavaScript", "React", "React Router", "Tailwind CSS", "Alpine.js"],
  },
  {
    group: { id: "Backend", en: "Backend Development" },
    items: ["PHP", "Laravel", "Livewire", "MySQL", "PostgreSQL"],
  },
  {
    group: { id: "CMS & Website", en: "CMS & Website Development" },
    items: ["WordPress", "Elementor"],
  },
  {
    group: { id: "Kecerdasan Buatan", en: "AI & Machine Learning" },
    items: ["Python", "TensorFlow", "OpenCV", "CNN", "Edge AI"],
  },
  {
    group: { id: "Alat Kerja", en: "Tooling" },
    items: ["Git", "Docker", "Vite"],
  },
];

export const education = [
  {
    period: "2024 – 2026",
    degree: { id: "Magister Kecerdasan Buatan", en: "Master's Degree in Artificial Intelligence" },
    institution: "Universitas Syiah Kuala",
    summary:
      { id: "Belajar AI dan machine learning, dengan riset klasifikasi kematangan buah sawit pakai deep learning dan Edge AI.", en: "Studied artificial intelligence and machine learning, focusing on classifying oil palm fresh fruit bunch ripeness using deep learning and Edge AI." },
  },
  {
    period: "2015 – 2022",
    degree: { id: "Sarjana Teknik Elektro", en: "Bachelor's Degree in Electrical Engineering" },
    institution: "Universitas Syiah Kuala",
    summary:
      { id: "Belajar dasar-dasar teknik elektro, sistem elektronika, dan komputasi, yang jadi bekal saya membangun sistem berbasis teknologi.", en: "Studied electrical engineering fundamentals, electronic systems, and computing technologies as a foundation for developing technology-based systems." },
  },
];

export const experience = [
  {
    period: { id: "2024 – Sekarang", en: "2024 – Present" },
    title: { id: "ASN (Aparatur Sipil Negara)", en: "Civil Servant" },
    place: { id: "Dinas Perumahan Rakyat dan Kawasan Permukiman Kabupaten Nagan Raya", en: "Department of Public Housing and Residential Areas, Nagan Raya Regency" },
    summary:
      { id: "Menjalankan tugas di bidang perumahan dan kawasan permukiman, termasuk mengawasi jaringan utilitas dan membantu perencanaan serta pelaksanaan program kerja.", en: "Carry out government duties in housing and residential areas, including utility network supervision and supporting the planning and implementation of work programs." },
  },
  {
    period: { id: "2019 – Sekarang", en: "2019 – Present" },
    title: { id: "Full-Stack Web Developer Freelance", en: "Freelance Full-Stack Web Developer" },
    place: "Moorden Creative",
    summary:
      { id: "Bikin dan merawat website serta aplikasi web untuk berbagai kebutuhan bisnis dan organisasi, dari desain tampilan sampai backend, pakai teknologi web modern, WordPress, dan Elementor.", en: "Develop and maintain websites and web apps for various business and organizational needs, from interface design to backend development using modern web technologies, WordPress, and Elementor." },
  },
];
