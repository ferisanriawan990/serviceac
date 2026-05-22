/**
 * Dingin Jaya AC - Premium Landing Page Scripts
 * Includes mobile nav drawer, active nav indicators, glassmorphic header scroll handles, 
 * and dynamic WhatsApp message formatting for form submissions.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Glassmorphic Header Scroll Handle ---
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    // Check on initial load and on scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll);


    // --- 2. Mobile Menu / Hamburger Toggle ---
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Toggle body scrolling when menu is active to prevent background scroll
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close mobile drawer when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }


    // --- 3. Active Link Highlight on Scroll (Scrollspy) ---
    const sections = document.querySelectorAll('section');
    
    const scrollspy = () => {
        const scrollPosition = window.scrollY + 100; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollspy);


    // --- 4. Dynamic WhatsApp Contact Form Formatting ---
    const contactForm = document.getElementById('acContactForm');
    const businessPhoneNumber = '6281234567890'; // 0812-3456-7890 in international format

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            // Retrieve form inputs
            const name = document.getElementById('inputName').value.trim();
            const phone = document.getElementById('inputPhone').value.trim();
            const service = document.getElementById('inputService').value;
            const message = document.getElementById('inputMessage').value.trim();

            // Simple validation
            if (!name || !phone || !service || !message) {
                alert('Silakan lengkapi semua bidang formulir sebelum mengirim.');
                return;
            }

            // Build dynamic professional WhatsApp message
            const formattedMessage = 
`Halo Dingin Jaya AC, saya ingin memesan layanan.

*Data Pelanggan:*
* Nama: ${name}
* Nomor HP: ${phone}
* Layanan: ${service}

*Keluhan / Detail Masalah:*
${message}

Mohon info jadwal ketersediaan teknisi. Terima kasih.`;

            // URL Encode the message
            const encodedMessage = encodeURIComponent(formattedMessage);
            
            // Build the WhatsApp API url
            const whatsappUrl = `https://wa.me/${businessPhoneNumber}?text=${encodedMessage}`;

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');

            // Reset the form after successful submission redirection
            contactForm.reset();
        });
    }

});
