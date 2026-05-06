/* ============================================================
   ONLY ASSISTÊNCIA TÉCNICA – JAVASCRIPT
   Menu Mobile | Carrossel | FAQ | Bot Assistente
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- MENU MOBILE ---- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('main-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Fechar menu ao clicar em link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Fechar ao clicar fora
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- HEADER SCROLL SHADOW ---- */
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10
        ? '0 2px 20px rgba(0,0,0,0.12)'
        : '0 1px 3px rgba(0,0,0,0.08)';
    });
  }

  /* ---- FAQ ACCORDION ---- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');
        // Fechar todos
        faqItems.forEach(i => {
          i.classList.remove('open');
          i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        // Abrir o clicado (se não estava aberto)
        if (!isOpen) {
          item.classList.add('open');
          question.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  /* ---- CARROSSEL DE DEPOIMENTOS ---- */
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const dotsContainer = document.getElementById('testimonials-dots');

  if (track && prevBtn && nextBtn && dotsContainer) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    const totalSlides = Math.ceil(cards.length / cardsPerView);

    function getCardsPerView() {
      if (window.innerWidth < 600) return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    }

    function buildDots() {
      dotsContainer.innerHTML = '';
      const slides = Math.ceil(cards.length / getCardsPerView());
      for (let i = 0; i < slides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
        if (i === currentIndex) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }

    function goTo(index) {
      const cpv = getCardsPerView();
      const maxIndex = Math.ceil(cards.length / cpv) - 1;
      currentIndex = Math.max(0, Math.min(index, maxIndex));
      const cardWidth = cards[0].offsetWidth + 24; // gap = 24px
      track.style.transform = `translateX(-${currentIndex * cpv * cardWidth}px)`;
      updateDots();
    }

    prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    // Auto-play
    let autoplay = setInterval(() => {
      const cpv = getCardsPerView();
      const maxIndex = Math.ceil(cards.length / cpv) - 1;
      goTo(currentIndex < maxIndex ? currentIndex + 1 : 0);
    }, 5000);

    track.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => {
        const cpv = getCardsPerView();
        const maxIndex = Math.ceil(cards.length / cpv) - 1;
        goTo(currentIndex < maxIndex ? currentIndex + 1 : 0);
      }, 5000);
    });

    // Touch swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
    });

    window.addEventListener('resize', () => {
      currentIndex = 0;
      buildDots();
      goTo(0);
    });

    buildDots();
  }

  /* ---- SMOOTH SCROLL PARA ÂNCORAS ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = document.querySelector('.header')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- ANIMAÇÃO DE ENTRADA (INTERSECTION OBSERVER) ---- */
  const animElements = document.querySelectorAll(
    '.service-card, .benefit-item, .testimonial-card, .faq-item, .stat'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

  /* ---- BOT ASSISTENTE VIRTUAL ---- */
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const iconOpen = chatbotToggle?.querySelector('.chatbot__icon-open');
  const iconClose = chatbotToggle?.querySelector('.chatbot__icon-close');

  // Todas as opções de perguntas disponíveis
  const allActions = ['lavaeseca', 'lavadora', 'secadora', 'lavaloucas', 'domicilio', 'orcamento', 'prazo', 'higienizacao', 'whatsapp'];
  const lavaESecaProblemActions = ['ls-nao-liga', 'ls-nao-centrifuga', 'ls-vaza-agua', 'ls-faz-barulho', 'ls-higienizacao'];
  let chatEnded = false;

  const botResponses = {
    domicilio: {
      text: 'Entre em contato pelo WhatsApp para verificar a disponibilidade de atendimento na sua região. Trabalhamos para oferecer a maior comodidade possível! 📍',
      followUp: true
    },
    orcamento: {
      text: 'Sim. O primeiro diagnóstico e o orçamento são uma cortesia para moradores de São José do Rio Preto. Para clientes de cidades vizinhas, orientamos que entrem em contato com nossa equipe para entender melhor as condições de atendimento e orçamento. Será um prazer ajudar com clareza, agilidade e total transparência.',
      followUp: true
    },
    prazo: {
      text: 'Trabalhamos com atendimento ágil! O prazo varia conforme a disponibilidade e a complexidade do serviço. Entre em contato pelo WhatsApp para verificar a agenda. ⏱️',
      followUp: true
    },
    higienizacao: {
      text: 'Realizamos higienização profunda de máquinas de lavar e lava e seca! 🧹 O serviço elimina fungos, bactérias e mau cheiro. Quer agendar? Chame no WhatsApp!',
      followUp: true
    },
    lavaeseca: {
      text: 'Lava e seca é o nosso principal foco de atendimento. Para ajudar melhor, selecione abaixo o problema principal que está acontecendo no seu equipamento.',
      followUp: false
    },
    lavadora: {
      text: 'Atendemos lavadoras com falhas como vazamento, barulho, dificuldade para centrifugar, não ligar ou problemas no funcionamento. Nossa equipe faz a avaliação e orienta a melhor solução para o seu equipamento.',
      followUp: true
    },
    secadora: {
      text: 'Também atendemos secadoras com falhas de aquecimento, rotação, barulho, desligamento inesperado e outros problemas. Podemos avaliar o caso e indicar o reparo mais adequado com segurança.',
      followUp: true
    },
    lavaloucas: {
      text: 'Prestamos atendimento para lava-louças com problemas de lavagem, drenagem, vazamento, barulho ou falhas no acionamento. Entre em contato e nossa equipe orienta o melhor atendimento para o seu caso.',
      followUp: true
    },
    'ls-nao-liga': {
      text: 'Quando a lava e seca não liga, a falha pode estar relacionada à alimentação elétrica, placa, trava da porta ou componentes internos. Nossa equipe pode avaliar com segurança e indicar o reparo mais adequado.',
      followUp: true
    },
    'ls-nao-centrifuga': {
      text: 'Se a lava e seca não centrifuga, pode haver falha no sistema de drenagem, sensor, motor ou placa. Fazemos a análise técnica para identificar a causa e orientar a melhor solução.',
      followUp: true
    },
    'ls-vaza-agua': {
      text: 'Vazamento de água pode indicar desgaste em mangueiras, vedação, bomba ou conexões internas. Recomendamos avaliação técnica para evitar danos maiores e corrigir o problema com segurança.',
      followUp: true
    },
    'ls-faz-barulho': {
      text: 'Quando a lava e seca faz barulho excessivo, isso pode estar ligado a rolamentos, suspensão, tambor ou peças internas. Nossa equipe pode identificar a origem do ruído e orientar o reparo correto.',
      followUp: true
    },
    'ls-higienizacao': {
      text: 'Também realizamos higienização completa de lava e seca, removendo sujeira acumulada, resíduos, fungos e mau cheiro para melhorar o funcionamento e preservar o equipamento.',
      followUp: true
    },
    whatsapp: {
      text: 'Ótimo! Clique no botão abaixo para falar diretamente com nossa equipe no WhatsApp. Respondemos rapidamente! 💬',
      link: {
        text: '💬 Abrir WhatsApp',
        url: 'https://wa.me/5500000000000?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.'
      },
      followUp: true
    }
  };

  const actionLabels = {
    lavaeseca: 'Minha lava e seca',
    lavadora: 'Minha lavadora',
    secadora: 'Minha secadora',
    lavaloucas: 'Minha lava-louças',
    domicilio: 'Atendem em domicílio?',
    orcamento: 'O orçamento é gratuito?',
    prazo: 'Qual o prazo de atendimento?',
    higienizacao: 'Quero higienização',
    whatsapp: 'Falar no WhatsApp',
    'ls-nao-liga': 'Não liga',
    'ls-nao-centrifuga': 'Não centrifuga',
    'ls-vaza-agua': 'Vaza água',
    'ls-faz-barulho': 'Faz barulho',
    'ls-higienizacao': 'Precisa higienização'
  };

  let askedQuestions = new Set();

  function addMessage(text, type = 'bot', link = null) {
    const msg = document.createElement('div');
    msg.classList.add('chatbot__message', `chatbot__message--${type}`);
    msg.innerHTML = `<p>${text}</p>`;
    if (link) {
      const a = document.createElement('a');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = link.text;
      a.style.cssText = 'display:inline-block;margin-top:10px;background:#25D366;color:white;padding:8px 16px;border-radius:8px;font-size:0.85rem;font-weight:600;';
      msg.appendChild(a);
    }
    chatbotMessages.appendChild(msg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function addFeedback() {
    const feedbackDiv = document.createElement('div');
    feedbackDiv.classList.add('chatbot__feedback');
    feedbackDiv.innerHTML = `
      <p style="font-size:0.85rem;color:#666;margin-bottom:10px;">Isso ajudou?</p>
      <div style="display:flex;gap:8px;">
        <button class="feedback-btn" data-feedback="yes" style="flex:1;padding:8px;background:#25D366;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:0.85rem;">👍 Sim</button>
        <button class="feedback-btn" data-feedback="no" style="flex:1;padding:8px;background:#FF6B6B;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;font-size:0.85rem;">👎 Não</button>
      </div>
    `;
    chatbotMessages.appendChild(feedbackDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    feedbackDiv.querySelectorAll('.feedback-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const feedback = this.dataset.feedback;
        feedbackDiv.remove();
        if (feedback === 'yes') {
          addMessage('Ótimo! Fico feliz em ter ajudado. 😊 Se tiver mais dúvidas, é só chamar!', 'bot');
        } else {
          addMessage('Desculpe! Como posso melhorar? Quer falar diretamente com nossa equipe?', 'bot');
          setTimeout(() => {
            addQuickReplies(['whatsapp', 'orcamento']);
          }, 400);
        }
      });
    });
  }

  function getAvailableQuestions() {
    return allActions.filter(action => !askedQuestions.has(action));
  }

  function addQuickReplies(actions, includeEndChat = true) {
    const qr = document.createElement('div');
    qr.classList.add('chatbot__quick-replies');
    actions.forEach(action => {
      const btn = document.createElement('button');
      btn.classList.add('quick-reply');
      btn.dataset.action = action;
      btn.textContent = actionLabels[action] || action;
      btn.addEventListener('click', handleQuickReply);
      qr.appendChild(btn);
    });
    
    // Adicionar botão de encerrar chat
    if (includeEndChat && !chatEnded) {
      const endChatBtn = document.createElement('button');
      endChatBtn.classList.add('quick-reply');
      endChatBtn.dataset.action = 'end-chat';
      endChatBtn.textContent = '🚪 Encerrar Chat';
      endChatBtn.style.cssText = 'background:#FF6B6B !important;border-color:#FF6B6B !important;color:white !important;';
      endChatBtn.addEventListener('click', handleEndChat);
      qr.appendChild(endChatBtn);
    }
    
    chatbotMessages.appendChild(qr);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function handleEndChat() {
    chatEnded = true;
    
    // Remover quick replies
    chatbotMessages.querySelectorAll('.chatbot__quick-replies').forEach(el => el.remove());
    
    // Mensagem do usuário
    addMessage('Encerrar Chat', 'user');
    
    // Resposta do bot
    setTimeout(() => {
      addMessage('Obrigado por usar nosso assistente! 👋 Sua opinião é muito importante para nós.', 'bot');
      setTimeout(() => {
        addFeedback();
      }, 400);
    }, 600);
  }

  function handleQuickReply(e) {
    const action = e.currentTarget.dataset.action;
    const label = actionLabels[action] || action;
    const response = botResponses[action];

    // Remover quick replies anteriores
    chatbotMessages.querySelectorAll('.chatbot__quick-replies').forEach(el => el.remove());

    // Mensagem do usuário
    addMessage(label, 'user');
    askedQuestions.add(action);

    // Resposta do bot com delay
    setTimeout(() => {
      if (response) {
        addMessage(response.text, 'bot', response.link || null);

        if (action === 'lavaeseca') {
          setTimeout(() => {
            addQuickReplies(lavaESecaProblemActions, true);
          }, 300);
          return;
        }
        
        setTimeout(() => {
          const availableQuestions = getAvailableQuestions();
          
          if (availableQuestions.length > 0) {
            addMessage('Tem mais alguma dúvida?', 'bot');
            setTimeout(() => {
              addQuickReplies(availableQuestions, true);
            }, 300);
          } else {
            addMessage('Parece que respondemos todas as suas dúvidas! 🎉', 'bot');
            setTimeout(() => {
              addQuickReplies([], false);
            }, 300);
          }
        }, 400);
      }
    }, 600);
  }

  // Inicializar quick replies
  document.querySelectorAll('.quick-reply').forEach(btn => {
    if (btn.dataset.action === 'end-chat') {
      btn.addEventListener('click', handleEndChat);
    } else {
      btn.addEventListener('click', handleQuickReply);
    }
  });

  // Toggle chatbot
  if (chatbotToggle && chatbotWindow) {
    chatbotToggle.addEventListener('click', function () {
      const isOpen = chatbotWindow.style.display === 'none' || chatbotWindow.style.display === '';
      chatbotWindow.style.display = isOpen ? 'block' : 'none';
      iconOpen.style.display = isOpen ? 'none' : 'block';
      iconClose.style.display = isOpen ? 'block' : 'none';
      chatbotToggle.setAttribute('aria-expanded', isOpen);
      
      // Resetar chat quando fechar
      if (!isOpen) {
        chatEnded = false;
        askedQuestions.clear();
        // Restaurar as quick replies iniciais
        chatbotMessages.innerHTML = `
          <div class="chatbot__message chatbot__message--bot">
            <p>Olá! Sou o assistente da <strong>Only Assistência Técnica</strong>. Nosso principal foco é lava e seca. Como posso te ajudar hoje? 😊</p>
          </div>
          <div class="chatbot__quick-replies" id="quick-replies">
            <button class="quick-reply" data-action="lavaeseca">Minha lava e seca</button>
            <button class="quick-reply" data-action="lavadora">Minha lavadora</button>
            <button class="quick-reply" data-action="secadora">Minha secadora</button>
            <button class="quick-reply" data-action="lavaloucas">Minha lava-louças</button>
            <button class="quick-reply" data-action="domicilio">Atendem em domicílio?</button>
            <button class="quick-reply" data-action="orcamento">O orçamento é gratuito?</button>
            <button class="quick-reply" data-action="prazo">Qual o prazo de atendimento?</button>
            <button class="quick-reply" data-action="higienizacao">Quero higienização</button>
            <button class="quick-reply" data-action="whatsapp">Falar no WhatsApp</button>
            <button class="quick-reply" data-action="end-chat" style="background:#FF6B6B !important;border-color:#FF6B6B !important;color:white !important;">🚪 Encerrar Chat</button>
          </div>
        `;
        // Re-vincular eventos
        chatbotMessages.querySelectorAll('.quick-reply').forEach(btn => {
          if (btn.dataset.action === 'end-chat') {
            btn.addEventListener('click', handleEndChat);
          } else {
            btn.addEventListener('click', handleQuickReply);
          }
        });
      }
    });
  }

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.header__nav a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.style.color = '';
      link.style.background = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--blue-800)';
        link.style.background = 'var(--blue-50)';
      }
    });
  });

});
