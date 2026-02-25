class CookieBanner {
    constructor() {
        this.banner = document.getElementById('cookie-banner');
        this.mainContent = document.getElementById('main-content');
        this.cookieStatus = document.getElementById('cookie-status');
        
        // Botones
        this.acceptAllBtn = document.getElementById('accept-all');
        this.acceptSelectedBtn = document.getElementById('accept-selected');
        this.rejectAllBtn = document.getElementById('reject-all');
        this.showDetailsBtn = document.getElementById('show-details');
        
        // Checkboxes
        this.necessaryCheckbox = document.getElementById('necessary-cookies');
        this.analyticsCheckbox = document.getElementById('analytics-cookies');
        this.marketingCheckbox = document.getElementById('marketing-cookies');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.checkSavedPreferences();
        this.logToConsole('🔧 Banner de cookies inicializado');
    }
    
    bindEvents() {
        this.acceptAllBtn.addEventListener('click', () => this.acceptAll());
        this.acceptSelectedBtn.addEventListener('click', () => this.acceptSelected());
        this.rejectAllBtn.addEventListener('click', () => this.rejectAll());
        this.showDetailsBtn.addEventListener('click', (e) => this.toggleDetails(e));
        
        // Event listeners para debugging
        this.analyticsCheckbox.addEventListener('change', () => this.logCookieChange('Analíticas', this.analyticsCheckbox.checked));
        this.marketingCheckbox.addEventListener('change', () => this.logCookieChange('Marketing', this.marketingCheckbox.checked));
    }
    
    acceptAll() {
        this.analyticsCheckbox.checked = true;
        this.marketingCheckbox.checked = true;
        this.savePreferences({
            necessary: true,
            analytics: true,
            marketing: true
        });
        this.logToConsole('✅ Aceptadas TODAS las cookies');
        this.closeBanner();
    }
    
    acceptSelected() {
        this.savePreferences({
            necessary: true,
            analytics: this.analyticsCheckbox.checked,
            marketing: this.marketingCheckbox.checked
        });
        this.logToConsole('📝 Preferencias guardadas:', this.getPreferences());
        this.closeBanner();
    }
    
    rejectAll() {
        this.analyticsCheckbox.checked = false;
        this.marketingCheckbox.checked = false;
        this.savePreferences({
            necessary: true,
            analytics: false,
            marketing: false
        });
        this.logToConsole('❌ Rechazadas TODAS las cookies no necesarias');
        this.closeBanner();
    }
    
    savePreferences(prefs) {
        // Guardar en localStorage
        localStorage.setItem('cookiePreferences', JSON.stringify(prefs));
        
        // Simular guardado en cookie real
        document.cookie = `cookiePreferences=${JSON.stringify(prefs)}; path=/; max-age=31536000`;
        
        this.updateStatusDisplay(prefs);
        
        // Simular activación de servicios según preferencias
        this.applyPreferences(prefs);
    }
    
    getPreferences() {
        const saved = localStorage.getItem('cookiePreferences');
        return saved ? JSON.parse(saved) : null;
    }
    
    checkSavedPreferences() {
        const prefs = this.getPreferences();
        if (prefs) {
            this.logToConsole('📂 Preferencias encontradas:', prefs);
            this.closeBanner();
            this.applyPreferences(prefs);
        } else {
            this.logToConsole('🆕 No hay preferencias guardadas');
        }
    }
    
    applyPreferences(prefs) {
        if (!prefs) return;
        
        // Simular la activación de servicios
        if (prefs.analytics) {
            this.logToConsole('📊 Google Analytics ACTIVADO');
            // Aquí se cargaría el script de GA
        }
        
        if (prefs.marketing) {
            this.logToConsole('🎯 Cookies de marketing ACTIVADAS');
            // Aquí se cargarían los píxeles de publicidad
        }
        
        this.updateStatusDisplay(prefs);
    }
    
    updateStatusDisplay(prefs) {
        if (!this.cookieStatus) return;
        
        const statusHTML = `
            <p><strong>✅ Cookies necesarias:</strong> Siempre activas</p>
            <p><strong>📊 Cookies analíticas:</strong> ${prefs.analytics ? '✅ Activadas' : '❌ Desactivadas'}</p>
            <p><strong>🎯 Cookies marketing:</strong> ${prefs.marketing ? '✅ Activadas' : '❌ Desactivadas'}</p>
            <p><small>Guardado: ${new Date().toLocaleString()}</small></p>
        `;
        
        this.cookieStatus.innerHTML = statusHTML;
    }
    
    closeBanner() {
        this.banner.style.display = 'none';
        this.mainContent.classList.add('active');
        this.logToConsole('🚪 Banner cerrado');
    }
    
    toggleDetails(e) {
        e.preventDefault();
        const details = document.querySelector('.cookie-options');
        if (details.style.display === 'none') {
            details.style.display = 'block';
            this.showDetailsBtn.textContent = 'Ocultar detalles';
        } else {
            details.style.display = 'none';
            this.showDetailsBtn.textContent = 'Ver detalles';
        }
    }
    
    logCookieChange(type, isChecked) {
        this.logToConsole(`🔄 Cookie ${type}: ${isChecked ? '✅ Activada' : '❌ Desactivada'}`);
    }
    
    logToConsole(message, data = null) {
        const timestamp = new Date().toLocaleTimeString();
        console.log(`[${timestamp}] ${message}`);
        if (data) {
            console.log(data);
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new CookieBanner();
    
    // Mostrar información adicional en consola
    console.log('%c📚 ANÁLISIS DEL BANNER DE COOKIES', 'font-size: 16px; font-weight: bold; color: #667eea;');
    console.log('%c1. Tipos de cookies implementadas:', 'font-weight: bold;');
    console.log('   - Necesarias (siempre activas)');
    console.log('   - Analíticas (Google Analytics)');
    console.log('   - Marketing (publicidad)');
    console.log('%c2. Características RGPD:', 'font-weight: bold;');
    console.log('   - ✅ Consentimiento explícito');
    console.log('   - ✅ Opción de aceptar/rechazar');
    console.log('   - ✅ Granularidad (selección individual)');
    console.log('   - ✅ Persistencia de preferencias');
    console.log('   - ✅ Información clara');
    console.log('%c3. Tecnologías utilizadas:', 'font-weight: bold;');
    console.log('   - localStorage para preferencias');
    console.log('   - Cookies reales (document.cookie)');
    console.log('   - Event listeners para interacción');
    console.log('   - CSS moderno con efectos visuales');
});