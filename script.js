function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (!menuToggle || !mobileMenu) return;

    menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        menuToggle.setAttribute('aria-label', !expanded ? 'Fechar menu' : 'Abrir menu');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menu');
        });
    });
}

function trackEvent(eventName, metadata = {}) {
    const payload = {
        event: eventName,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        ...metadata
    };

    // O histórico local é opcional: se o navegador bloquear o armazenamento,
    // o formulário e os links precisam continuar funcionando.
    try {
        const historyKey = 'lp_conversion_events';
        const existing = JSON.parse(localStorage.getItem(historyKey) || '[]');
        existing.push(payload);
        localStorage.setItem(historyKey, JSON.stringify(existing.slice(-100)));
    } catch (error) {
        // Sem histórico nesta visita.
    }

    if (typeof gtag === 'function') {
        gtag('event', eventName, metadata);
    } else if (window.dataLayer && Array.isArray(window.dataLayer)) {
        window.dataLayer.push(payload);
    }
}

function initConversionTracking() {
    document.querySelectorAll('[data-track]').forEach((node) => {
        node.addEventListener('click', () => {
            trackEvent('cta_click', {
                cta_id: node.getAttribute('data-track'),
                cta_text: (node.textContent || '').trim(),
                cta_href: node.getAttribute('href') || ''
            });
        });
    });

    document.querySelectorAll('a[href*="wa.me/"]').forEach((node) => {
        node.addEventListener('click', () => {
            trackEvent('whatsapp_click', {
                source: node.getAttribute('data-track') || 'whatsapp-link',
                href: node.getAttribute('href') || ''
            });
        });
    });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    // Cascata: cada elemento ganha um atraso baseado na sua posição dentro do grupo (mesmo pai).
    const orderByParent = new Map();
    elements.forEach((element) => {
        const parent = element.parentElement;
        const order = orderByParent.get(parent) || 0;
        const cappedDelay = Math.min(order, 6) * 90;
        element.style.setProperty('--reveal-delay', `${cappedDelay}ms`);
        element.classList.add('will-animate');
        orderByParent.set(parent, order + 1);
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    el.classList.add('visible');
                    // Libera a camada de composição após a transição terminar.
                    el.addEventListener('transitionend', () => el.classList.remove('will-animate'), { once: true });
                    observer.unobserve(el);
                }
            });
        },
        { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));
}

function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    let ticking = false;
    const update = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
        bar.style.transform = `scaleX(${progress})`;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });

    update();
}

function initPointerEffects() {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    // Spotlight global suave que segue o cursor.
    // Movido só com transform (translate3d) => roda no compositor, sem repintar a viewport.
    // Considerado "movimento", então é desativado em prefers-reduced-motion.
    const glow = document.getElementById('cursorGlow');
    if (glow && !prefersReducedMotion) {
        let pending = false;
        let lastX = 0;
        let lastY = 0;
        window.addEventListener('mousemove', (event) => {
            lastX = event.clientX;
            lastY = event.clientY;
            if (!pending) {
                window.requestAnimationFrame(() => {
                    glow.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
                    glow.classList.add('is-active');
                    pending = false;
                });
                pending = true;
            }
        }, { passive: true });
    }

    // Brilho local + efeito magnético nos botões primários.
    // O rect é lido no mouseenter (cacheado) para evitar layout em todo mousemove.
    document.querySelectorAll('.btn-primary').forEach((btn) => {
        let rect = null;
        btn.addEventListener('mouseenter', () => { rect = btn.getBoundingClientRect(); });
        btn.addEventListener('mousemove', (event) => {
            if (!rect) rect = btn.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            btn.style.setProperty('--mx', `${x}px`);
            btn.style.setProperty('--my', `${y}px`);

            if (!prefersReducedMotion) {
                const pullX = (x - rect.width / 2) * 0.16;
                const pullY = (y - rect.height / 2) * 0.28;
                btn.style.transform = `translate(${pullX}px, ${pullY - 2}px)`;
            }
        });
        btn.addEventListener('mouseleave', () => {
            rect = null;
            btn.style.transform = '';
        });
    });

    // Spotlight de vidro nos cards.
    const glowCards = document.querySelectorAll(
        '.service-card, .portfolio-card, .testimonial-card, .problem-card, .solution-card, .hero-card, .about-card, .final-cta, .featured-project'
    );
    glowCards.forEach((card) => {
        card.classList.add('glow-card');
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
            card.style.setProperty('--my', `${event.clientY - rect.top}px`);
        });
    });
}

function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
        const button = item.querySelector('.faq-question');
        if (!button) return;

        button.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            items.forEach((other) => {
                other.classList.remove('active');
                const otherButton = other.querySelector('.faq-question');
                otherButton?.setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('active');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

function initSmoothScrollAndSpy() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            const offset = 84;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));

    // Offsets cacheados para não ler layout em todo scroll. São recalculados quando a
    // altura da página muda (fontes e imagens carregando, dúvida aberta, tela girando).
    let offsets = [];
    const measure = () => {
        offsets = sections.map((section) => ({ id: section.id, top: section.offsetTop }));
    };

    const updateSpy = () => {
        const position = window.scrollY + 120;
        let activeId = '';
        offsets.forEach((section) => {
            if (position >= section.top) activeId = section.id;
        });
        // A última seção pode não chegar ao topo: no fim da página, ela é a ativa.
        const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (noFim && offsets.length) activeId = offsets[offsets.length - 1].id;
        navLinks.forEach((link) => {
            link.classList.toggle('active', (link.getAttribute('href') || '') === `#${activeId}`);
        });
    };

    let ticking = false;
    const onScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => { updateSpy(); ticking = false; });
            ticking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    const remeasure = () => { measure(); updateSpy(); };
    window.addEventListener('resize', remeasure, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.body);
    remeasure();
}

// Quem chega por um link direto (ex.: servicos.html#precos) é rolado antes de as fontes
// carregarem, e a página muda de altura. Enquanto ela assenta, reposiciona na seção,
// a menos que a pessoa já tenha agido.
function initAnchorFix() {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    // Ao recarregar ou voltar, o navegador restaura a posição em que a pessoa estava.
    if (!target || performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
    if (!('ResizeObserver' in window)) return;

    let interagiu = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((type) => {
        window.addEventListener(type, () => { interagiu = true; }, { once: true, passive: true });
    });

    const ajustar = () => { if (!interagiu) target.scrollIntoView(); };
    const observador = new ResizeObserver(ajustar);
    observador.observe(document.body);
    window.addEventListener('load', () => {
        ajustar();
        setTimeout(() => observador.disconnect(), 3000);
    }, { once: true });
}

// Cópia do lead por e-mail (FormSubmit), para não depender do visitante enviar a mensagem no WhatsApp.
// Falha silenciosa: o fluxo do WhatsApp continua mesmo se o envio não funcionar.
function sendLeadByEmail(area, campos, nome) {
    const assunto = area === 'Desenvolvimento'
        ? `Novo lead do site: ${nome}`
        : `Novo lead de ${area}: ${nome}`;

    const respostas = {};
    Object.entries(campos).forEach(([rotulo, valor]) => {
        respostas[rotulo] = valor || 'Não informado';
    });

    fetch('https://formsubmit.co/ajax/diegobatistt@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
            _subject: assunto,
            _template: 'table',
            _captcha: 'false',
            'Área': area,
            ...respostas
        }),
        keepalive: true
    }).catch(() => {});
}

// Lê os campos do formulário na ordem em que aparecem.
// O rótulo vem de data-label ou do <label> do campo.
function readLeadFields(form) {
    const campos = {};
    form.querySelectorAll('input[name], select[name], textarea[name]').forEach((field) => {
        const label = field.dataset.label
            || form.querySelector(`label[for="${field.id}"]`)?.textContent.trim()
            || field.name;
        campos[label] = field.value.trim();
    });
    return campos;
}

function initLeadForm() {
    const form = document.getElementById('leadForm');
    if (!form) return;

    const requiredIds = ['nome', 'telefone'];

    // Aviso visível sob o campo: só a borda vermelha não explica o que falta.
    const mostrarErro = (input, texto) => {
        let aviso = document.getElementById(`${input.id}Erro`);
        if (!aviso) {
            aviso = document.createElement('p');
            aviso.id = `${input.id}Erro`;
            aviso.className = 'campo-erro';
            input.after(aviso);
        }
        aviso.textContent = texto;
        input.classList.add('input-error');
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', aviso.id);
    };

    const limparErro = (input) => {
        input.classList.remove('input-error');
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
        document.getElementById(`${input.id}Erro`)?.remove();
    };

    requiredIds.forEach((id) => {
        document.getElementById(id)?.addEventListener('input', (e) => limparErro(e.target));
    });

    const announcer = document.getElementById('formAnnouncer');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome')?.value.trim() || '';
        const telefone = document.getElementById('telefone')?.value.trim() || '';
        const tipo = document.getElementById('tipo')?.value.trim() || '';
        const area = form.dataset.area || 'Desenvolvimento';

        let valid = true;
        const missing = [];
        if (!nome) { document.getElementById('nome')?.classList.add('input-error'); valid = false; missing.push('nome'); }
        if (!telefone) { document.getElementById('telefone')?.classList.add('input-error'); valid = false; missing.push('WhatsApp'); }

        // Fixo ou celular com DDD têm pelo menos 10 dígitos.
        let avisoTelefone = '';
        if (telefone && telefone.replace(/\D/g, '').length < 10) {
            avisoTelefone = 'Informe o WhatsApp com DDD, por exemplo (33) 9 9999-9999.';
            mostrarErro(document.getElementById('telefone'), avisoTelefone);
            valid = false;
        }

        if (!valid) {
            const faltando = missing.length ? 'Preencha os campos obrigatórios: ' + missing.join(' e ') + '.' : '';
            if (announcer) announcer.textContent = [faltando, avisoTelefone].filter(Boolean).join(' ');
            return;
        }
        if (announcer) announcer.textContent = '';

        trackEvent('lead_form_submit', {
            area,
            tipo_projeto: tipo || 'nao_informado'
        });

        const campos = readLeadFields(form);
        sendLeadByEmail(area, campos, nome);

        const message = [
            form.dataset.waIntro || 'Olá Diego! Vim pela landing page e quero um orçamento.',
            '',
            ...Object.entries(campos).map(([rotulo, valor]) => `${rotulo}: ${valor || 'Não informado'}`),
            '',
            form.dataset.waOutro || 'Pode me enviar os próximos passos?'
        ].join('\n');

        const whatsappUrl = `https://wa.me/553384251297?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

        form.reset();
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.classList.add('btn-success');
            // A mensagem só segue quando a pessoa toca em enviar no WhatsApp: não dizer que já foi.
            const successText = form.dataset.successText || 'Pronto! Agora é só enviar a mensagem no WhatsApp';
            submitBtn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> ${successText}`;
            if (announcer) announcer.textContent = `${successText}.`;
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.classList.remove('btn-success');
                submitBtn.innerHTML = originalHTML;
                if (announcer) announcer.textContent = '';
            }, 5000);
        }
    });
}

function initLGPD() {
    const banner = document.getElementById('lgpdBanner');
    const acceptBtn = document.getElementById('lgpdAccept');
    if (!banner || !acceptBtn) return;

    if (!localStorage.getItem('lgpd_accepted')) {
        // O aviso não puxa o foco: quem está digitando não pode aceitar sem querer.
        setTimeout(() => { banner.hidden = false; }, 2000);
    }

    banner.addEventListener('keydown', (e) => {
        // Esc só fecha o aviso nesta visita. Aceitar de verdade é clicar em "Entendido".
        if (e.key === 'Escape') { banner.hidden = true; }
    });

    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('lgpd_accepted', '1');
        banner.hidden = true;
        if (typeof gtag === 'function') {
            gtag('consent', 'update', { 'analytics_storage': 'granted' });
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initReveal();
    initScrollProgress();
    initPointerEffects();
    initFAQ();
    initSmoothScrollAndSpy();
    initAnchorFix();
    initConversionTracking();
    initLeadForm();
    initLGPD();
});
