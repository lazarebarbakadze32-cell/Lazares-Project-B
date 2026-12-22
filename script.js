document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const pages = document.querySelectorAll('.page-section');
    const navButtons = document.querySelectorAll('.nav-btn');
    const links = document.querySelectorAll('a[href^="#"]');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNavLinks = document.getElementById('mobile-nav-links');
    const themeButtons = document.querySelectorAll('.theme-toggle-btn');

    const bgClasses = {
        home: 'bg-home',
        m3: 'bg-m3',
        m5f90: 'bg-m5f90',
        m5f10: 'bg-m5f10',
        fastest: 'bg-fastest',
        priciest: 'bg-priciest',
        racing: 'bg-racing',
        aggressive: 'bg-aggressive'
    };

    // Scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    document.body.prepend(progressBar);

    // Back to top button
    const backToTop = document.createElement('button');
    backToTop.id = 'back-to-top';
    backToTop.type = 'button';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.textContent = '↑';
    document.body.appendChild(backToTop);

    function updateScrollUI() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
        backToTop.classList.toggle('visible', window.scrollY > 360);
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    let isLight = localStorage.getItem('bmw-theme') === 'light';

    function applyTheme(lightMode) {
        isLight = lightMode;
        localStorage.setItem('bmw-theme', lightMode ? 'light' : 'dark');
        htmlEl.classList.toggle('dark', !lightMode);
        themeButtons.forEach((btn) => {
            btn.textContent = lightMode ? '🌙 Dark Mode' : '☀️ Light Mode';
        });
    }

    function switchPage(pageId) {
        const targetId = bgClasses[pageId] ? pageId : 'home';
        pages.forEach((page) => page.classList.remove('active'));
        const targetPage = document.getElementById(targetId);
        if (targetPage) targetPage.classList.add('active');

        navButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('href') === `#${targetId}`);
        });

        Object.values(bgClasses).forEach((cls) => document.body.classList.remove(cls));
        document.body.classList.add(bgClasses[targetId]);

        if (mobileNavLinks) mobileNavLinks.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(updateScrollUI, 120);
    }

    themeButtons.forEach((btn) => btn.addEventListener('click', () => applyTheme(!isLight)));

    links.forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return;
            e.preventDefault();
            const targetId = href.slice(1);
            if (window.location.hash !== `#${targetId}`) window.location.hash = targetId;
            switchPage(targetId);
        });
    });

    window.addEventListener('hashchange', () => switchPage(window.location.hash.replace('#', '')));

    if (menuToggle && mobileNavLinks) {
        menuToggle.addEventListener('click', () => mobileNavLinks.classList.toggle('open'));
    }

    applyTheme(isLight);

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && bgClasses[initialHash]) switchPage(initialHash);
    updateScrollUI();

    const aggressiveCars = [
        { title: '1. BMW M4 CSL', badge: '550 ცხ.ძ.', description: 'წითელი აქცენტები, კარბონის აეროდინამიკა და ტრეკზე ორიენტირებული კონსტრუქცია.', highlighted: true },
        { title: '2. BMW M3 F80 Competition', badge: '450 ცხ.ძ.', description: 'გაბერილი უკანა ფრთები, 20-დუიმიანი დისკები და S55-ის ხმა.', highlighted: false },
        { title: '3. BMW M5 F90 CS', badge: '635 ცხ.ძ.', description: 'ყვითელი DRL განათება, ბრინჯაოსფერი დეტალები და 635 ცხ.ძ.', highlighted: false },
        { title: '4. BMW M2 (F87 / G87)', badge: 'Compact Beast', description: 'მოკლე ბაზა, განიერი კალთები და მკვეთრი პროპორციები.', highlighted: false }
    ];

    const aggressiveContainer = document.getElementById('aggressive-cards-container');
    if (aggressiveContainer) {
        aggressiveContainer.innerHTML = aggressiveCars
            .map((car) => `
                <div class="aggressive-card ${car.highlighted ? 'highlighted' : ''}">
                    <div class="aggressive-card-top">
                        <h3 class="aggressive-card-title">${car.title}</h3>
                        <span class="aggressive-card-badge">${car.badge}</span>
                    </div>
                    <p class="aggressive-card-desc">${car.description}</p>
                </div>
            `)
            .join('');
    }

    document.querySelectorAll('.form-card').forEach((form) => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const passInput = form.querySelector('input[type="password"]');
            const clickedBtn = e.submitter?.textContent?.trim();

            let statusEl = form.querySelector('.form-status');
            if (!statusEl) {
                statusEl = document.createElement('p');
                statusEl.className = 'form-status mt-2 text-sm font-semibold accent-text';
                form.appendChild(statusEl);
            }

            if (passInput && passInput.value.trim().length < 4) {
                statusEl.style.color = '#e63946';
                statusEl.textContent = 'პაროლი უნდა იყოს მინიმუმ 4 სიმბოლო.';
                return;
            }

            statusEl.style.color = '';
            let msgText = 'წარმატებით გაიგზავნა!';
            if (clickedBtn === 'Register') msgText = 'რეგისტრაცია წარმატებით შესრულდა!';
            else if (clickedBtn === 'Log in') msgText = 'შესვლა წარმატებით შესრულდა!';
            else if (clickedBtn === 'Send Message') msgText = 'შეტყობინება გაიგზავნა!';

            statusEl.textContent = msgText;
            form.reset();
        });
    });
});