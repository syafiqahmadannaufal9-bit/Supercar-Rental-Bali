document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Elements
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const bookingModal = document.getElementById('booking-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal-btn');
    const sewaBtns = document.querySelectorAll('.btn-sewa');
    const modalCarTitle = document.getElementById('modal-car-title');
    const bookingForm = document.getElementById('booking-form');

    /* ==========================================================================
       Navbar Scroll Effect
       ========================================================================== */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    closeMenuBtn.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ==========================================================================
       Scroll Reveal Animations
       ========================================================================== */
    const revealElements = document.querySelectorAll('.fade-up, .fade-in');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       Booking Modal functionality
       ========================================================================== */
    
    function openModal(carName) {
        if (carName) {
            modalCarTitle.textContent = `Sewa ${carName}`;
        }
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    sewaBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const carName = e.target.getAttribute('data-car');
            openModal(carName);
        });
    });

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    // Close modal when clicking outside
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeModal();
        }
    });

    // Handle form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating booking process
        const name = document.getElementById('name').value;
        const btnSubmit = bookingForm.querySelector('button[type="submit"]');
        
        const originalText = btnSubmit.textContent;
        btnSubmit.textContent = 'Memproses...';
        btnSubmit.disabled = true;

        setTimeout(() => {
            alert(`Terima kasih ${name}! Permintaan booking Anda telah kami terima. Tim kami akan segera menghubungi Anda via WhatsApp.`);
            bookingForm.reset();
            closeModal();
            btnSubmit.textContent = originalText;
            btnSubmit.disabled = false;
        }, 1500);
    });
});
