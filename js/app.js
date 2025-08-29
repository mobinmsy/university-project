    import { initData } from './data.js';
    import { bindUI, renderAll, showToast } from './ui.js';
    import { initTheme, toggleTheme, applyTheme } from './theme.js';

    // Initialize local data
    initData();

    // Initialize theme (reads preference or saved)
    const current = initTheme();

    // Render everything
    renderAll();

    // Wire UI events
    bindUI();

    // Listen for global render requests (from search clear, etc.)
    document.addEventListener('render-all', () => renderAll());

    // Theme toggle button wiring
    const darkToggle = document.getElementById('dark-toggle');
    if (darkToggle) {
      darkToggle.addEventListener('click', () => {
        const next = toggleTheme();
        showToast(next === 'dark' ? 'حالت تاریک فعال شد' : 'حالت روشن فعال شد', 1200);
      });
    }

    // Initial welcome toast
    showToast('خوش آمدید! انجمن علمی واحد الکترونیک', 2000);
