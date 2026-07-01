document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. MOBILE MENU TOGGLE
    // ----------------------------------------------------
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu?.querySelectorAll('a');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Toggle hamburger icon animation or character if needed
            const svgIcon = menuBtn.querySelector('svg');
            if (svgIcon) {
                if (mobileMenu.classList.contains('hidden')) {
                    // Hamburger
                    svgIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`;
                } else {
                    // Close X
                    svgIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />`;
                }
            }
        });

        // Close menu when a link is clicked
        mobileMenuLinks?.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const svgIcon = menuBtn.querySelector('svg');
                if (svgIcon) {
                    svgIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`;
                }
            });
        });
    }

    // ----------------------------------------------------
    // 2. ORÇAMENTO FORM LOGIC (INTEGRATION WITH WHATSAPP)
    // ----------------------------------------------------
    const scheduleSelect = document.getElementById('agendamento-tipo');
    const scheduleDetails = document.getElementById('agendamento-detalhes');
    const dateInput = document.getElementById('agendamento-data');
    const timeInput = document.getElementById('agendamento-hora');
    const budgetForm = document.getElementById('orcamento-form');

    // Show/Hide scheduling options based on selection
    if (scheduleSelect && scheduleDetails) {
        scheduleSelect.addEventListener('change', (e) => {
            if (e.target.value === 'agendado') {
                scheduleDetails.classList.remove('hidden');
                dateInput.setAttribute('required', 'true');
                timeInput.setAttribute('required', 'true');
                
                // Set min date to today
                const today = new Date().toISOString().split('T')[0];
                dateInput.setAttribute('min', today);
            } else {
                scheduleDetails.classList.add('hidden');
                dateInput.removeAttribute('required');
                timeInput.removeAttribute('required');
                dateInput.value = '';
                timeInput.value = '';
            }
        });
    }

    if (budgetForm) {
        budgetForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect form values
            const vehicle = document.getElementById('veiculo-tipo')?.value || 'Não informado';
            const origin = document.getElementById('origem')?.value || 'Não informado';
            const destination = document.getElementById('destino')?.value || 'Não informado';
            const comments = document.getElementById('observacoes')?.value || 'Nenhuma';
            
            const schedType = scheduleSelect?.value || 'imediato';
            let schedMessage = '🚨 URGENTE (Imediato)';
            
            if (schedType === 'agendado') {
                const dateVal = dateInput?.value || '';
                const timeVal = timeInput?.value || '';
                if (dateVal && timeVal) {
                    // Format date to DD/MM/YYYY
                    const [year, month, day] = dateVal.split('-');
                    schedMessage = `📅 Agendado para ${day}/${month}/${year} às ${timeVal}`;
                } else {
                    schedMessage = '📅 Agendado (Data/Hora não fornecidas)';
                }
            }

            // WhatsApp Business number: 5511975167172
            const whatsappNumber = '5511975167172';

            // Construct text message
            const textMessage = 
`*Solicitação de Orçamento - Guincho Bueno* 🛠️💨

• *Veículo:* ${vehicle}
• *Origem:* ${origin}
• *Destino:* ${destination}
• *Prioridade/Agendamento:* ${schedMessage}
• *Observações/Estado do Veículo:* ${comments}

Gostaria de verificar o valor do serviço e o tempo de atendimento para essa rota. Obrigado!`;

            // Encode message and open WhatsApp URL
            const encodedText = encodeURIComponent(textMessage);
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;

            window.open(whatsappUrl, '_blank');
        });
    }

    // ----------------------------------------------------
    // 3. FAQ ACCORDION LOGIC
    // ----------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const arrow = item.querySelector('.faq-arrow');

        if (questionBtn && answer && arrow) {
            questionBtn.addEventListener('click', () => {
                // Toggle active state
                const isOpen = !answer.classList.contains('hidden');
                
                // Close other open answers
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherArrow = otherItem.querySelector('.faq-arrow');
                    if (otherAnswer && otherArrow) {
                        otherAnswer.classList.add('hidden');
                        otherArrow.style.transform = 'rotate(0deg)';
                    }
                });

                // Toggle current item
                if (isOpen) {
                    answer.classList.add('hidden');
                    arrow.style.transform = 'rotate(0deg)';
                } else {
                    answer.classList.remove('hidden');
                    arrow.style.transform = 'rotate(180deg)';
                }
            });
        }
    });

    // ----------------------------------------------------
    // 4. ANIMATION ON SCROLL (BASIC IMPLEMENTATION)
    // ----------------------------------------------------
    const animateElements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.1
    });

    animateElements.forEach(el => observer.observe(el));
});
