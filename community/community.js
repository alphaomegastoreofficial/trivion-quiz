(() => {
  "use strict";
  const categories = [
    ["gameplay","Game Mode & Gameplay"],["questions","Question Bank & Categories"],["education","Education & Learning Experience"],["multiplayer","Multiplayer & Social Features"],["leaderboard","Leaderboard & Ranking System"],["rewards","Achievement, Rewards & Challenges"],["uiux","User Interface & User Experience (UI/UX)"],["audio","Audio, Music & Animation"],["online-offline","Online & Offline Experience"],["account","Account & Player Profile"],["security","Security, Privacy & Data Protection"],["performance","Performance & Device Compatibility"],["accessibility","Accessibility & Inclusivity"],["community","Community & Player Engagement"],["monetization","Monetization & Business Model"],["bug","Bug Reports & Technical Improvements"],["other","Other Suggestions & Creative Ideas"]
  ];
  const groups = {
    gameplay:{title:"Formulir Fitur & Gameplay",description:"Rekomendasikan mode permainan, multiplayer, kompetisi, leaderboard, achievement, dan tantangan.",categories:["gameplay","multiplayer","leaderboard","rewards","online-offline"]},
    questions:{title:"Formulir Bank Soal & Edukasi",description:"Bantu meningkatkan kualitas pertanyaan, kategori, penjelasan, bahasa, dan pengalaman belajar.",categories:["questions","education"]},
    experience:{title:"Formulir Tampilan & Pengalaman Pengguna",description:"Sampaikan masukan tentang UI/UX, aksesibilitas, audio, animasi, dan kenyamanan.",categories:["uiux","audio","accessibility","performance"]},
    security:{title:"Formulir Keamanan & Privasi",description:"Laporkan kekhawatiran keamanan, privasi, akun, dan perlindungan data. Jangan sertakan password atau OTP.",categories:["security","account"]},
    bug:{title:"Formulir Laporan Bug & Masalah Teknis",description:"Jelaskan masalah, perangkat, langkah reproduksi, dan hasil yang diharapkan.",categories:["bug","performance","online-offline"]},
    ideas:{title:"Formulir Ide Kreatif & Rekomendasi Lainnya",description:"Sampaikan gagasan lintas kategori, komunitas, monetisasi, atau ide kreatif lainnya.",categories:["community","monetization","other"]}
  };
  const params = new URLSearchParams(location.search);
  const key = params.get("form");
  const group = groups[key];
  const formSection = document.querySelector("#form-section");
  const form = document.querySelector("#feedback-form");
  if (group) {
    document.querySelector("#pilih-formulir").hidden = true;
    formSection.hidden = false;
    document.querySelector("#form-title").textContent = group.title;
    document.querySelector("#form-description").textContent = group.description;
    const select = document.querySelector("#category");
    while (select.firstChild) select.removeChild(select.firstChild);
    group.categories.forEach(id => {
      const item = categories.find(entry => entry[0] === id);
      const option = document.createElement("option");
      option.value = item[0]; option.textContent = item[1]; select.append(option);
    });
    document.title = group.title + " — TRIVION Community Voice";
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    if (!form.reportValidity()) {
      status.textContent = "Periksa kembali kolom wajib sebelum melanjutkan.";
      return;
    }
    status.textContent = "Terima kasih. Formulir sudah diperiksa di perangkat ini, tetapi belum dikirim atau disimpan. Pengiriman publik baru akan diaktifkan setelah endpoint backend, database, perlindungan spam, dan kebijakan privasi selesai dikonfigurasi serta diuji.";
  });
})();