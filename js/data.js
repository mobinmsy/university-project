const STORAGE_KEYS = {
      events: 'iaue_events_v2',
      members: 'iaue_members_v2',
      news: 'iaue_news_v1',
      projects: 'iaue_projects_v1',
      resources: 'iaue_resources_v1',
      gallery: 'iaue_gallery_v1'
    };

    function cryptoRandomId() {
      return 'id-' + Math.random().toString(36).slice(2, 10);
    }

    const sampleEvents = [
      {
        id: cryptoRandomId(),
        title: 'کارگاه طراحی PCB پیشرفته',
        date: '2025-09-12',
        place: 'آزمایشگاه مرکزی',
        desc: 'آموزش طراحی چندلایه، انتخاب قطعات و آماده‌سازی برای ساخت.'
      },
      {
        id: cryptoRandomId(),
        title: 'سخنرانی: روندهای نوین در میکروالکترونیک',
        date: '2025-10-03',
        place: 'سالن همایش',
        desc: 'ارائه‌دهنده: دکتر مهندس حسینی. مناسب برای کارشناسی ارشد و دکتری.'
      }
    ];

    const sampleMembers = [
      { id: cryptoRandomId(), name: 'مهسا رضایی', role: 'کارشناسی - الکترونیک', bio: 'علاقه‌مند به سیستم‌های نهفته و رباتیک.' },
      { id: cryptoRandomId(), name: 'علی محمدی', role: 'کارشناسی ارشد - میکروالکترونیک', bio: 'پژوهش در حوزه طراحی آی‌سی و شبیه‌سازی.' },
      { id: cryptoRandomId(), name: 'سارا کاظمی', role: 'کارشناسی - مخابرات', bio: 'پردازش سیگنال و مخابرات بی‌سیم.' }
    ];

    const sampleNews = [
      { id: cryptoRandomId(), title: 'نتایج مسابقه رباتیک اعلام شد', date: '2025-06-25', summary: 'تیم ما مقام دوم منطقه را کسب کرد.', content: 'خلاصه گزارش و نکات فنی پروژه برنده و لینک به ارائه.' },
      { id: cryptoRandomId(), title: 'همکاری با یک شرکت فناورانه', date: '2025-07-14', summary: 'شروع همکاری برای حمایت از پروژه‌های نهایی دانشجویی.', content: 'جزئیات همکاری و فرصت‌های فراهم‌شده برای اعضا.' }
    ];

    const sampleProjects = [
      { id: cryptoRandomId(), title: 'روبات کاوشگر داخلی', team: 'علی، مهسا، سارا', summary: 'روباتی برای پیمایش محیط‌های بسته و جمع‌آوری داده.' },
      { id: cryptoRandomId(), title: 'آمپلی‌فایر صوتی کم‌صدا', team: 'رضا، ندا', summary: 'طراحی آمپلی‌فایر با نویز کم و مصرف بهینه.' }
    ];

    const sampleResources = [
      { id: cryptoRandomId(), title: 'جزوه طراحی بردهای PCB', type: 'جزوه', link: 'https://example.com/pcb-guide.pdf' },
      { id: cryptoRandomId(), title: 'کانال آموزش میکروکنترلرها', type: 'فیلم', link: 'https://example.com/mcu-videos' }
    ];

    const sampleGallery = [
      { id: cryptoRandomId(), title: 'کارگاه PCB', url: 'https://images.unsplash.com/photo-1581092795360-6f0c28f6d2d2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1' },
      { id: cryptoRandomId(), title: 'نمایشگاه پروژه‌ها', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2' }
    ];

    function read(key) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        console.error('read error', e);
        return null;
      }
    }

    function write(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.error('write error', e);
      }
    }

    export function initData() {
      if (!read(STORAGE_KEYS.events)) write(STORAGE_KEYS.events, sampleEvents);
      if (!read(STORAGE_KEYS.members)) write(STORAGE_KEYS.members, sampleMembers);
      if (!read(STORAGE_KEYS.news)) write(STORAGE_KEYS.news, sampleNews);
      if (!read(STORAGE_KEYS.projects)) write(STORAGE_KEYS.projects, sampleProjects);
      if (!read(STORAGE_KEYS.resources)) write(STORAGE_KEYS.resources, sampleResources);
      if (!read(STORAGE_KEYS.gallery)) write(STORAGE_KEYS.gallery, sampleGallery);
    }

    /* Events */
    export function getEvents() { return read(STORAGE_KEYS.events) || []; }
    export function addEvent(ev) { const arr = getEvents(); arr.unshift({ id: cryptoRandomId(), ...ev }); write(STORAGE_KEYS.events, arr); return arr; }
    export function removeEvent(id) { const arr = getEvents().filter(x => x.id !== id); write(STORAGE_KEYS.events, arr); return arr; }

    /* Members */
    export function getMembers() { return read(STORAGE_KEYS.members) || []; }
    export function addMember(m) { const arr = getMembers(); arr.unshift({ id: cryptoRandomId(), ...m }); write(STORAGE_KEYS.members, arr); return arr; }
    export function removeMember(id) { const arr = getMembers().filter(x => x.id !== id); write(STORAGE_KEYS.members, arr); return arr; }

    /* News */
    export function getNews() { return read(STORAGE_KEYS.news) || []; }
    export function addNews(n) { const arr = getNews(); arr.unshift({ id: cryptoRandomId(), ...n }); write(STORAGE_KEYS.news, arr); return arr; }
    export function removeNews(id) { const arr = getNews().filter(x => x.id !== id); write(STORAGE_KEYS.news, arr); return arr; }

    /* Projects */
    export function getProjects() { return read(STORAGE_KEYS.projects) || []; }
    export function addProject(p) { const arr = getProjects(); arr.unshift({ id: cryptoRandomId(), ...p }); write(STORAGE_KEYS.projects, arr); return arr; }
    export function removeProject(id) { const arr = getProjects().filter(x => x.id !== id); write(STORAGE_KEYS.projects, arr); return arr; }

    /* Resources */
    export function getResources() { return read(STORAGE_KEYS.resources) || []; }
    export function addResource(r) { const arr = getResources(); arr.unshift({ id: cryptoRandomId(), ...r }); write(STORAGE_KEYS.resources, arr); return arr; }
    export function removeResource(id) { const arr = getResources().filter(x => x.id !== id); write(STORAGE_KEYS.resources, arr); return arr; }

    /* Gallery */
    export function getGallery() { return read(STORAGE_KEYS.gallery) || []; }
    export function addImage(img) { const arr = getGallery(); arr.unshift({ id: cryptoRandomId(), ...img }); write(STORAGE_KEYS.gallery, arr); return arr; }
    export function removeImage(id) { const arr = getGallery().filter(x => x.id !== id); write(STORAGE_KEYS.gallery, arr); return arr; }
