
// PWA registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js');
  });
}

const App = (()=>{
  const demoAnnouncements = [
    {title:'Jadwal kelas minggu ini', text:'Kuliah Manajemen Kesehatan Masyarakat pukul 09.00 WIB (Rabu).'},
    {title:'Simulasi bencana', text:'Workshop triase gawat darurat Jumat, 13.00 WIB di Lab Keperawatan.'},
    {title:'Ujian blok', text:'Ujian Keperawatan Dasar: Senin depan, ruang CBT.'}
  ];

  const demoCourses = [
    {title:'Kesehatan Masyarakat', modules:4},
    {title:'Tata Kelola Rumah Sakit', modules:3},
    {title:'Manajemen Tenaga Kesehatan', modules:5},
    {title:'Keperawatan Komunitas', modules:6},
  ];

  function renderAnnouncements(){
    const el = document.getElementById('announcements');
    if(!el) return;
    if(demoAnnouncements.length===0){
      el.innerHTML = '<div class="card empty">Belum ada pengumuman.</div>';
      return;
    }
    el.innerHTML = demoAnnouncements.map(a => `
      <div class="card">
        <div class="announcement">
          <div class="icon">🔔</div>
          <div>
            <strong>${a.title}</strong>
            <p style="margin:.25rem 0 0;color:#334155">${a.text}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderCourses(){
    const el = document.getElementById('courses');
    if(!el) return;
    el.innerHTML = demoCourses.map(c => `
      <a class="card course" href="#">
        <div class="thumb">${c.title.split(' ').slice(0,2).join(' ')}</div>
        <div><strong>${c.title}</strong><div class="muted">${c.modules} modul</div></div>
      </a>
    `).join('');
  }

  // Discussion demo
  const threads = [
    'Bagaimana menerapkan manajemen keselamatan pasien?',
    'Tips menghadapi OSCE keperawatan?'
  ];
  const chats = [
    {me:false, text:'Selamat datang di ruang chat KampusCare!'},
  ];

  function renderThreads(){
    const list = document.getElementById('threadList');
    if(!list) return;
    list.innerHTML = threads.map(t => `<li>${t}</li>`).join('');
  }

  function addThread(){
    const input = document.getElementById('newTopic');
    if(!input || !input.value.trim()) return;
    threads.unshift(input.value.trim());
    input.value='';
    renderThreads();
  }

  function renderChat(){
    const box = document.getElementById('chatMessages');
    if(!box) return;
    box.innerHTML = chats.map(c => `
      <div class="chat ${c.me?'me':''}">
        <div class="bubble">${c.text}</div>
      </div>
    `).join('');
  }

  function sendChat(){
    const input = document.getElementById('chatInput');
    if(!input || !input.value.trim()) return;
    chats.push({me:true, text: input.value.trim()});
    input.value='';
    renderChat();
    setTimeout(()=>{
      chats.push({me:false, text:'(Bot) Pesan diterima 👍'});
      renderChat();
    }, 600);
  }

  function addDemoAnnouncement(){
    demoAnnouncements.unshift({title:'[Baru] Info demo', text:'Ini contoh pengumuman yang baru ditambahkan.'});
    renderAnnouncements();
  }

  function toggleRole(){
    const el = document.getElementById('role');
    if(!el) return;
    el.textContent = el.textContent === 'Mahasiswa' ? 'Dosen' : 'Mahasiswa';
  }

  // initial render per page
  window.addEventListener('DOMContentLoaded', ()=>{
    renderAnnouncements();
    renderCourses();
    renderThreads();
    renderChat();
  });

  return {addThread,sendChat,addDemoAnnouncement,toggleRole};
})();
