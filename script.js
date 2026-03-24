/**
 * Professional Vanta.js Visual Engine & Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initVantaBackground();
    initWhatsAppForm();
});

/* ==========================================
   1. VANTA.JS NETWORK BACKGROUND
   ========================================== */
// This creates the absolute ultimate tech/cyber 3D aesthetic.
// It is deeply interactive, extremely high performance, and universally breathtaking.
function initVantaBackground() {
    // Only initialize if Vanta is loaded
    if (window.VANTA && window.VANTA.NET) {
        VANTA.NET({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x00f0ff,          // Mesmerizing Neon Cyan nodes/lines
            backgroundColor: 0x020308, // Incredibly deep space-tech background (nearly black)
            points: 12.00,            // Density of nodes
            maxDistance: 22.00,       // Distance for line connections
            spacing: 16.00            // Distribution
        });
    } else {
        console.error("Vanta.js dependencies did not load correctly.");
    }
}

/* ==========================================
   2. WHATSAPP FORM INTEGRATION
   ========================================== */
function initWhatsAppForm() {
    const waForm = document.getElementById('wa-form');
    if (waForm) {
        waForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Fetch inputs
            const name = this.querySelector('input[type="text"]').value;
            const message = this.querySelector('textarea').value;
            
            // Generate WhatsApp Universal URI
            // Target Number: +918310823281
            const whatsappUrl = `https://wa.me/+918310823281?text=Hi Jayanth! I am ${encodeURIComponent(name)}.%0A%0A${encodeURIComponent(message)}`;
            
            // Open in new tab securely
            window.open(whatsappUrl, '_blank');
        });
    }
}
