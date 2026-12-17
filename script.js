document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Menu
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isActive = menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isActive);

            const bars = menuToggle.querySelectorAll('.bar');
            if (isActive) {
                bars[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');

                const bars = menuToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // Scroll Reveal (passive, unobserve after reveal)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Nav Link on Scroll (throttled with rAF)
    const sections = document.querySelectorAll('section[id]');
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                const scrollY = window.pageYOffset;
                sections.forEach(current => {
                    const sectionHeight = current.offsetHeight;
                    const sectionTop = current.offsetTop - 100;
                    const sectionId = current.getAttribute('id');
                    const targetLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

                    if (targetLink) {
                        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                            navLinks.forEach(link => link.classList.remove('active'));
                            targetLink.classList.add('active');
                        }
                    }
                });
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });

    // Metrics Count-Up Animation (with fallback: values already in HTML)
    const countUpElements = document.querySelectorAll('.count-up');
    const countUpFloatElements = document.querySelectorAll('.count-up-float');

    const animateCountUp = (el, isFloat = false) => {
        const target = parseFloat(el.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = progress * (2 - progress);
            const currentVal = easeProgress * target;

            el.textContent = isFloat ? currentVal.toFixed(1) : Math.floor(currentVal);

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                el.textContent = isFloat ? target.toFixed(1) : target;
            }
        };

        requestAnimationFrame(updateCount);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.count-up').forEach(el => animateCountUp(el, false));
                entry.target.querySelectorAll('.count-up-float').forEach(el => animateCountUp(el, true));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const lowerMetricsRow = document.querySelector('.hero-metrics');
    if (lowerMetricsRow) statsObserver.observe(lowerMetricsRow);

    // Dynamic ROI Calculator Logic
    const roiVisitas = document.getElementById('roi-visitas');
    const roiVisitasVal = document.getElementById('roi-visitas-val');
    const roiTicket = document.getElementById('roi-ticket');
    const roiTicketVal = document.getElementById('roi-ticket-val');
    const roiSegmento = document.getElementById('roi-segmento');
    const roiFaturamento = document.getElementById('roi-faturamento-adicional');
    const roiWhatsappBtn = document.getElementById('roi-whatsapp-btn');

    if (roiVisitas && roiTicket && roiFaturamento && roiWhatsappBtn) {
        const calculateROI = () => {
            const visitas = parseInt(roiVisitas.value, 10);
            const ticket = parseInt(roiTicket.value, 10);
            const segmentoName = roiSegmento.options[roiSegmento.selectedIndex].text;

            roiVisitasVal.textContent = visitas.toLocaleString('pt-BR');
            roiTicketVal.textContent = `R$ ${ticket.toLocaleString('pt-BR')}`;

            // Estimativa de aumento de taxa de conversão (+5% adicional)
            const novosClientes = Math.round(visitas * 0.05);
            const faturamentoAdicional = novosClientes * ticket;

            roiFaturamento.textContent = `+ R$ ${faturamentoAdicional.toLocaleString('pt-BR')} /mês`;

            // Mensagem Profissional de Alta Conversão para o WhatsApp
            const textoMensagem = `Olá, Victor! Fiz uma simulação de faturamento no seu site via N.E.X.U.S. para a minha empresa no segmento de ${segmentoName}.\n\n` +
                `📊 Dados da Simulação:\n` +
                `• Potenciais clientes/mês: ${visitas.toLocaleString('pt-BR')}\n` +
                `• Ticket médio por cliente: R$ ${ticket.toLocaleString('pt-BR')}\n` +
                `• Faturamento Adicional Estimado: +R$ ${faturamentoAdicional.toLocaleString('pt-BR')}/mês\n\n` +
                `Gostaria de entender como podemos estruturar uma Landing Page estratégica para alcançar esse resultado. Como podemos agendar uma conversa?`;

            roiWhatsappBtn.href = `https://api.whatsapp.com/send?phone=5521987215550&text=${encodeURIComponent(textoMensagem)}`;
        };

        roiVisitas.addEventListener('input', calculateROI);
        roiTicket.addEventListener('input', calculateROI);
        roiSegmento.addEventListener('change', calculateROI);
        calculateROI();
    }

    // =============================================
    // AI & AUTOMATION SECTION - Interactive Chat Simulator
    // =============================================

    const aiChatBody = document.getElementById('ai-chat-body');
    const aiChatMessages = document.getElementById('ai-chat-messages');
    const aiSimTyping = document.getElementById('ai-sim-typing');
    const aiSimReplay = document.getElementById('ai-sim-replay');
    const aiTabs = document.querySelectorAll('.ai-tab');
    let aiChatRunning = false;
    let aiChatTimeouts = [];

    const chatFlows = {
        whatsapp: [
            { type: 'user', text: 'Olá, gostaria de saber os preços do seu serviço', delay: 800 },
            { type: 'bot', text: 'Olá! 😊 Bem-vindo(a) à Clínica Estética. Sou a assistente virtual e estou aqui para te ajudar!', delay: 1800 },
            { type: 'bot', text: 'Posso te informar sobre nossos serviços e valores. Para qual procedimento você tem interesse?', delay: 2600 },
            { type: 'user', text: 'Quanto custa uma limpeza de pele?', delay: 1200 },
            { type: 'bot', text: 'A Limpeza Profunda de Pela custa a partir de R$ 180. Duração: 60min.\n\nInclui:\n• Avaliação da pele\n• Limpeza profunda\n Máscara calmante\n• Hidratação\n\n📅 Gostaria de agendar? Tenho horário disponível essa semana!', delay: 2800 },
            { type: 'user', text: 'Sim, tenho disponibilidade quinta às 14h', delay: 1000 },
            { type: 'bot', text: 'Perfeito! ✅ Horário confirmado:\n\n📅 Quinta-feira, 14h\n📍 Clínica Estética\n💰 R$ 180\n\nVocê receberá uma confirmação por aqui 24h antes. Precisa de mais alguma informação?', delay: 2600 },
            { type: 'bot', text: '🔔 Enquanto isso, que tal conhecer nossos pacotes de tratamento mensal com desconto especial?', delay: 3200 }
        ],
        telegram: [
            { type: 'user', text: 'Oi, quero fazer um pedido de pizza', delay: 800 },
            { type: 'bot', text: '🍕 Olá! Bem-vindo(a) à Pizzaria Premium! Sou o bot de pedidos.\n\nEscolha uma opção:\n1️⃣ Cardápio Completo\n2️⃣ Montar Pizza Personalizada\n3️⃣ Promocões do Dia', delay: 2200 },
            { type: 'user', text: '2', delay: 600 },
            { type: 'bot', text: '🧀 Ótima escolha! Para montar sua pizza:\n\n📌 Tamanho:\nA) Broto (R$ 32)\nB) Média (R$ 45)\nC) Grande (R$ 58)\nD) Família (R$ 72)\n\nEnvie a letra desejada:', delay: 2600 },
            { type: 'user', text: 'C - Grande', delay: 800 },
            { type: 'bot', text: 'Grande anotada! 🎉 Agora escolha a massa:\n\n🌿 Tradicional\n🌾 Integral\n🖤 Com Charcoal\n\nE os 2 sabores principais:\nMussarela, Calabresa, Frango c/ Catupiry, Portuguesa, Marguerita...', delay: 2800 },
            { type: 'user', text: 'Tradicional, mussarela e portuguesa', delay: 1000 },
            { type: 'bot', text: '✅ Pedido confirmado!\n\n🍕 Pizza Grande Tradicional\n• Mussarela + Portuguesa\n💰 R$ 58,00\n\n💳 Pagamento: PIX (5% desc) ou Cartão\n🛵 Entrega estimada: 35-45min\n\nFinalizar pedido?', delay: 2600 }
        ],
        custom: [
            { type: 'user', text: 'Preciso de uma análise das vendas do mês passado', delay: 800 },
            { type: 'bot', text: '🧠 Processando sua solicitação...\n\n📊 Análise de Vendas — Junho 2026', delay: 2400 },
            { type: 'bot', text: '📈 Resumo Executivo:\n\n• Total de vendas: R$ 127.450\n• Crescimento: +18% vs. mês anterior\n• Ticket médio: R$ 342\n• Produtos top 3: A (R$ 45k), B (R$ 32k), C (R$ 28k)\n• Horário pico: 14h-16h', delay: 3000 },
            { type: 'bot', text: '🔍 Insights Detectados:\n\n1. Produto A cresceu 35% — recomendo aumentar estoque\n2. Segmento B2B representou 42% do faturamento\n3. Taxa de retorno de clientes: 67% (acima da média do setor)', delay: 3200 },
            { type: 'user', text: 'Crie uma previsão para julho baseado nesses dados', delay: 1200 },
            { type: 'bot', text: '🔮 Previsão IA — Julho 2026:\n\n📊 Projeção de faturamento: R$ 142.000 - R$ 158.000\n📈 Crescimento estimado: 12-24%\n\n🎯 Recomendações automáticas:\n• Aumentar investimento no Produto A\n• Criar campanha B2B para setembro\n• Implementar programa de fidelidade (impacto estimado: +15% retenção)\n\nRelatório completo gerado e disponível no painel. 📁', delay: 3400 }
        ]
    };

    function getCurrentTime() {
        const now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    }

    function createMessage(type, text) {
        const msg = document.createElement('div');
        msg.className = `ai-msg ai-msg-${type}`;

        const bubble = document.createElement('div');
        bubble.className = 'ai-msg-bubble';
        text.split('\n').forEach((line, i) => {
            if (i > 0) bubble.appendChild(document.createElement('br'));
            bubble.appendChild(document.createTextNode(line));
        });

        const time = document.createElement('span');
        time.className = 'ai-msg-time';
        time.textContent = getCurrentTime();

        msg.appendChild(bubble);
        msg.appendChild(time);
        return msg;
    }

    function createTypingIndicator() {
        const msg = document.createElement('div');
        msg.className = 'ai-msg ai-msg-bot';
        msg.id = 'ai-typing-indicator';
        const bubble = document.createElement('div');
        bubble.className = 'ai-msg-bubble ai-msg-typing';
        const s1 = document.createElement('span');
        const s2 = document.createElement('span');
        const s3 = document.createElement('span');
        bubble.appendChild(s1);
        bubble.appendChild(s2);
        bubble.appendChild(s3);
        msg.appendChild(bubble);
        return msg;
    }

    function scrollChatToBottom() {
        if (aiChatBody) {
            setTimeout(function() {
                aiChatBody.scrollTop = aiChatBody.scrollHeight;
            }, 50);
        }
    }

    function clearAllChatTimeouts() {
        aiChatTimeouts.forEach(function(t) { clearTimeout(t); });
        aiChatTimeouts = [];
    }

    function scheduleChat(fn, delay) {
        var t = setTimeout(fn, delay);
        aiChatTimeouts.push(t);
        return t;
    }

    function runChatSimulation(platform) {
        if (aiChatRunning) return;
        aiChatRunning = true;
        clearAllChatTimeouts();
        if (aiChatMessages) aiChatMessages.innerHTML = '';

        var flow = chatFlows[platform];
        if (!flow) { aiChatRunning = false; return; }

        var msgIndex = 0;

        function showNextMessage() {
            if (msgIndex >= flow.length) {
                aiChatRunning = false;
                if (aiSimTyping) aiSimTyping.style.display = 'none';
                return;
            }

            var item = flow[msgIndex];
            msgIndex++;

            if (item.type === 'user') {
                if (aiSimTyping) aiSimTyping.style.display = 'none';
                var msgEl = createMessage('user', item.text);
                if (aiChatMessages) aiChatMessages.appendChild(msgEl);
                scrollChatToBottom();
                scheduleChat(showNextMessage, item.delay);
            } else {
                var typing = createTypingIndicator();
                if (aiChatMessages) aiChatMessages.appendChild(typing);
                scrollChatToBottom();

                scheduleChat(function() {
                    var typingEl = document.getElementById('ai-typing-indicator');
                    if (typingEl) typingEl.remove();
                    var botMsg = createMessage('bot', item.text);
                    if (aiChatMessages) aiChatMessages.appendChild(botMsg);
                    scrollChatToBottom();
                    scheduleChat(showNextMessage, item.delay);
                }, 1200);
            }
        }

        showNextMessage();
    }

    // Tab switching
    if (aiTabs.length) {
        aiTabs.forEach(function(tab) {
            tab.addEventListener('click', function() {
                aiTabs.forEach(function(t) {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                var platform = tab.getAttribute('data-platform');
                clearAllChatTimeouts();
                aiChatRunning = false;
                runChatSimulation(platform);
            });
        });
    }

    // Replay button
    if (aiSimReplay) {
        aiSimReplay.addEventListener('click', function() {
            clearAllChatTimeouts();
            aiChatRunning = false;
            var activeTab = document.querySelector('.ai-tab.active');
            var platform = activeTab ? activeTab.getAttribute('data-platform') : 'whatsapp';
            runChatSimulation(platform);
        });
    }

    // Start simulation when section is visible
    const aiSection = document.getElementById('ai-automacao');
    if (aiSection) {
        const aiSectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runChatSimulation('whatsapp');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        aiSectionObserver.observe(aiSection);
    }

    // Floating Particles
    const aiParticles = document.getElementById('ai-particles');
    if (aiParticles) {
        const colors = ['#00f2fe', '#7f00ff', '#e100ff', '#00ff87'];
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'ai-particle';
            const size = Math.random() * 4 + 2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                left: ${Math.random() * 100}%;
                animation-duration: ${Math.random() * 15 + 10}s;
                animation-delay: ${Math.random() * 10}s;
                opacity: 0;
            `;
            aiParticles.appendChild(particle);
        }
    }

    // AI Assistant Widget Logic - N.E.X.U.S.
    const aiToggle = document.getElementById('ai-widget-toggle');
    const aiBox = document.getElementById('ai-widget-box');
    const aiClose = document.getElementById('ai-widget-close');
    const aiOptBtns = document.querySelectorAll('.ai-opt-btn');
    const nexusTyping = document.getElementById('nexus-typing');
    const nexusMessage = document.getElementById('nexus-message');
    const nexusWelcome = document.getElementById('nexus-welcome');
    const nexusOptions = document.getElementById('ai-widget-options');
    const nexusNotification = document.getElementById('nexus-notification');
    const nexusOverlay = document.getElementById('nexus-overlay');
    const nexusNotifClose = document.getElementById('nexus-notif-close');
    const nexusNotifBtns = document.querySelectorAll('.nexus-notif-btn');
    let nexusWelcomeShown = false;

    // Show notification on every page load
    if (nexusNotification && nexusOverlay) {
        setTimeout(() => {
            nexusNotification.style.display = 'block';
            nexusOverlay.style.display = 'block';
            setTimeout(() => {
                nexusNotification.style.opacity = '1';
                nexusNotification.style.transform = 'translate(-50%, -50%) scale(1)';
                nexusOverlay.style.opacity = '1';
            }, 50);
        }, 2000);
    }

    // Close notification
    if (nexusNotifClose && nexusNotification && nexusOverlay) {
        nexusNotifClose.addEventListener('click', () => {
            nexusNotification.style.opacity = '0';
            nexusNotification.style.transform = 'translate(-50%, -50%) scale(0.9)';
            nexusOverlay.style.opacity = '0';
            setTimeout(() => {
                nexusNotification.style.display = 'none';
                nexusOverlay.style.display = 'none';
            }, 400);
        });

        nexusOverlay.addEventListener('click', () => {
            nexusNotifClose.click();
        });
    }

    // Notification buttons
    nexusNotifBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const intent = btn.getAttribute('data-intent');
            let message = "Olá! Vim pela N.E.X.U.S. do Victor.Tech e gostaria de mais informações.";

            if (intent === 'orcamento') {
                message = encodeURIComponent("Olá Victor! Vim pela N.E.X.U.S. do seu site e gostaria de solicitar um orçamento estratégico para meu projeto.");
            } else if (intent === 'diagnostico') {
                message = encodeURIComponent("Olá Victor! Vim pela N.E.X.U.S. do site e quero um diagnóstico gratuito do meu site atual.");
            }

            // Close notification
            if (nexusNotification && nexusOverlay) {
                nexusNotification.style.opacity = '0';
                nexusNotification.style.transform = 'translate(-50%, -50%) scale(0.9)';
                nexusOverlay.style.opacity = '0';
                setTimeout(() => {
                    nexusNotification.style.display = 'none';
                    nexusOverlay.style.display = 'none';
                }, 400);
            }

            window.open(`https://api.whatsapp.com/send?phone=5521987215550&text=${message}`, '_blank');
        });
    });

    function openNexusWidget() {
        if (!aiBox || !aiToggle) return;
        aiBox.style.display = 'block';
        aiToggle.style.display = 'none';
        
        // Show welcome animation on first open
        if (!nexusWelcomeShown && nexusTyping && nexusMessage && nexusWelcome) {
            nexusWelcomeShown = true;
            nexusWelcome.classList.add('nexus-welcome-animate');
            
            // Show typing indicator for 1.5s then reveal message
            setTimeout(() => {
                nexusTyping.style.display = 'none';
                nexusMessage.style.display = 'block';
                nexusMessage.style.opacity = '0';
                setTimeout(() => {
                    nexusMessage.style.opacity = '1';
                    nexusMessage.style.transition = 'opacity 0.3s ease';
                }, 50);
                
                // Show options after message
                if (nexusOptions) {
                    setTimeout(() => {
                        nexusOptions.classList.add('nexus-options-animate');
                    }, 300);
                }
            }, 1500);
        }
    }

    function closeNexusWidget() {
        if (!aiBox || !aiToggle) return;
        aiBox.style.display = 'none';
        aiToggle.style.display = 'flex';
    }

    if (aiToggle && aiBox && aiClose) {
        // Toggle AI Widget - open
        aiToggle.addEventListener('click', () => {
            openNexusWidget();
        });

        // Close AI Widget
        aiClose.addEventListener('click', () => {
            closeNexusWidget();
        });

        // Click outside to close (on mobile)
        document.addEventListener('click', (e) => {
            if (aiBox.style.display === 'block' && aiToggle.style.display === 'none') {
                const container = document.getElementById('ai-widget-container');
                if (container && !container.contains(e.target)) {
                    closeNexusWidget();
                }
            }
        });

        // AI Option Buttons
        aiOptBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const intent = btn.getAttribute('data-intent');
                let message = "Olá! Vim pela N.E.X.U.S. do Victor.Tech e gostaria de mais informações.";

                if (intent === 'orcamento') {
                    message = encodeURIComponent("Olá Victor! Vim pela N.E.X.U.S. do seu site e gostaria de solicitar um orçamento estratégico para meu projeto.");
                } else if (intent === 'diagnostico') {
                    message = encodeURIComponent("Olá Victor! Vim pela N.E.X.U.S. do site e quero um diagnóstico gratuito do meu site atual.");
                } else if (intent === 'simulador') {
                    message = encodeURIComponent("Olá Victor! Vim pela N.E.X.U.S. do site e fiz a simulação de faturamento. Gostaria de entender como alcançar esses resultados.");
                } else if (intent === 'duvidas') {
                    message = encodeURIComponent("Olá Victor! Vim pela N.E.X.U.S. e tenho interesse em saber como funciona a criação com agentes de IA avançados.");
                }

                window.open(`https://api.whatsapp.com/send?phone=5521987215550&text=${message}`, '_blank');
            });
        });
    }

});


