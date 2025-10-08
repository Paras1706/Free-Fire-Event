// Free Fire Tournament Registration App
class TournamentApp {
    constructor() {
        this.registeredPlayers = [];
        this.currentFormData = {};
        this.initializeApp();
    }

    initializeApp() {
        this.bindEvents();
        this.updateRegistrationCount();
    }

    bindEvents() {
        // Form submission
        const form = document.getElementById('registrationForm');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Modal actions
        document.getElementById('confirmRegistration').addEventListener('click', () => this.confirmRegistration());
        document.getElementById('cancelRegistration').addEventListener('click', () => this.hideModal());

        // Navigation buttons
        document.getElementById('registerAnotherBtn').addEventListener('click', () => this.showRegistrationForm());
        document.getElementById('viewRegistrationsBtn').addEventListener('click', () => this.showPlayersList());
        document.getElementById('backToFormBtn').addEventListener('click', () => this.showRegistrationForm());
        document.getElementById('registerFromListBtn').addEventListener('click', () => this.showRegistrationForm());

        // Close modal on background click
        document.getElementById('confirmationModal').addEventListener('click', (e) => {
            if (e.target.classList.contains('modal') || e.target.classList.contains('modal-backdrop')) {
                this.hideModal();
            }
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        // Clear any existing error messages
        this.clearErrors();

        if (!this.validateForm()) {
            return;
        }

        this.currentFormData = this.getFormData();
        this.showConfirmationModal();
    }

    validateForm() {
        const form = document.getElementById('registrationForm');
        const formData = new FormData(form);
        
        // Basic validation - check for empty fields
        for (let [key, value] of formData.entries()) {
            if (!value.trim()) {
                this.showError(`Please fill in all required fields.`);
                return false;
            }
        }

        // Mobile number validation (Indian format)
        const mobileNumber = formData.get('mobileNumber').trim();
        const mobilePattern = /^[6-9]\d{9}$/;
        if (!mobilePattern.test(mobileNumber)) {
            this.showError('Please enter a valid 10-digit mobile number starting with 6-9.');
            return false;
        }

        // UID validation (basic check for non-empty and reasonable length)
        const uid = formData.get('uid').trim();
        if (uid.length < 6) {
            this.showError('Please enter a valid Free Fire UID (at least 6 characters).');
            return false;
        }

        // Check for duplicate registrations
        const mobile = formData.get('mobileNumber').trim();
        
        const isDuplicate = this.registeredPlayers.some(player => 
            player.uid === uid || player.mobileNumber === mobile
        );

        if (isDuplicate) {
            this.showError('This UID or mobile number is already registered!');
            return false;
        }

        return true;
    }

    getFormData() {
        const form = document.getElementById('registrationForm');
        const formData = new FormData(form);
        
        return {
            playerName: formData.get('playerName').trim(),
            mobileNumber: formData.get('mobileNumber').trim(),
            uid: formData.get('uid').trim(),
            username: formData.get('username').trim(),
            registrationTime: new Date().toLocaleString('en-IN', {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'medium',
                timeStyle: 'short'
            }),
            registrationId: Date.now()
        };
    }

    showConfirmationModal() {
        const modal = document.getElementById('confirmationModal');
        modal.classList.remove('hidden');
        
        // Focus on confirm button for accessibility
        setTimeout(() => {
            document.getElementById('confirmRegistration').focus();
        }, 100);
    }

    hideModal() {
        const modal = document.getElementById('confirmationModal');
        modal.classList.add('hidden');
    }

    confirmRegistration() {
        this.registerPlayer();
        this.hideModal();
        this.showSuccessMessage();
        this.resetForm();
    }

    registerPlayer() {
        this.registeredPlayers.push({ ...this.currentFormData });
        this.updateRegistrationCount();
        console.log('Player registered:', this.currentFormData);
    }

    showSuccessMessage() {
        // Hide registration form and tournament info
        document.getElementById('registrationSection').classList.add('hidden');
        document.getElementById('tournamentInfo').classList.add('hidden');
        document.getElementById('playersSection').classList.add('hidden');
        
        // Show success section
        document.getElementById('successSection').classList.remove('hidden');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    showRegistrationForm() {
        // Hide other sections
        document.getElementById('successSection').classList.add('hidden');
        document.getElementById('playersSection').classList.add('hidden');
        
        // Show registration form and tournament info
        document.getElementById('registrationSection').classList.remove('hidden');
        document.getElementById('tournamentInfo').classList.remove('hidden');
        
        // Scroll to top and focus on first input
        window.scrollTo(0, 0);
        setTimeout(() => {
            document.getElementById('playerName').focus();
        }, 100);
    }

    showPlayersList() {
        // Hide other sections
        document.getElementById('successSection').classList.add('hidden');
        document.getElementById('registrationSection').classList.add('hidden');
        document.getElementById('tournamentInfo').classList.add('hidden');
        
        // Show players section
        document.getElementById('playersSection').classList.remove('hidden');
        this.renderPlayersList();
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    renderPlayersList() {
        const playersList = document.getElementById('playersList');
        
        if (this.registeredPlayers.length === 0) {
            playersList.innerHTML = `
                <div class="player-card">
                    <p style="text-align: center; color: var(--color-text-secondary); font-size: var(--font-size-lg); padding: var(--space-24);">
                        No players registered yet. Be the first to register!
                    </p>
                </div>
            `;
            return;
        }

        const playersHTML = this.registeredPlayers.map((player, index) => `
            <div class="player-card">
                <div class="player-info">
                    <div class="player-detail">
                        <span class="player-label">Player #</span>
                        <span class="player-value">${index + 1}</span>
                    </div>
                    <div class="player-detail">
                        <span class="player-label">Name</span>
                        <span class="player-value">${this.escapeHtml(player.playerName)}</span>
                    </div>
                    <div class="player-detail">
                        <span class="player-label">Username</span>
                        <span class="player-value">${this.escapeHtml(player.username)}</span>
                    </div>
                    <div class="player-detail">
                        <span class="player-label">Mobile</span>
                        <span class="player-value">${this.escapeHtml(player.mobileNumber)}</span>
                    </div>
                    <div class="player-detail">
                        <span class="player-label">UID</span>
                        <span class="player-value">${this.escapeHtml(player.uid)}</span>
                    </div>
                    <div class="player-detail">
                        <span class="player-label">Registered</span>
                        <span class="player-value">${player.registrationTime}</span>
                    </div>
                </div>
            </div>
        `).join('');

        playersList.innerHTML = playersHTML;
    }

    updateRegistrationCount() {
        const countElement = document.getElementById('registeredCount');
        countElement.textContent = this.registeredPlayers.length;
    }

    resetForm() {
        const form = document.getElementById('registrationForm');
        form.reset();
        this.currentFormData = {};
        this.clearErrors();
    }

    showError(message) {
        this.clearErrors();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: rgba(var(--color-error-rgb), 0.15);
            color: var(--color-error);
            border: 1px solid rgba(var(--color-error-rgb), 0.25);
            padding: var(--space-12);
            border-radius: var(--radius-base);
            margin-bottom: var(--space-16);
            text-align: center;
            font-weight: var(--font-weight-medium);
            animation: slideIn 0.3s ease-out;
        `;
        errorDiv.textContent = message;

        const form = document.getElementById('registrationForm');
        form.insertBefore(errorDiv, form.firstChild);

        // Remove error after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.style.opacity = '0';
                errorDiv.style.transition = 'opacity 0.3s ease-out';
                setTimeout(() => errorDiv.remove(), 300);
            }
        }, 5000);
    }

    clearErrors() {
        const existingErrors = document.querySelectorAll('.error-message');
        existingErrors.forEach(error => error.remove());
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TournamentApp();
});

// Add some visual feedback for form interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add input focus effects
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });

    // Add button click effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.1s ease';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });
});

// Auto-format mobile number input
document.addEventListener('DOMContentLoaded', () => {
    const mobileInput = document.getElementById('mobileNumber');
    
    mobileInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        e.target.value = value;
    });

    mobileInput.addEventListener('keypress', function(e) {
        if (!/\d/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
        }
    });
});

// Add keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('confirmationModal');
    if (!modal.classList.contains('hidden')) {
        if (e.key === 'Escape') {
            document.getElementById('cancelRegistration').click();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('confirmRegistration').click();
        }
    }
});

// Add slide-in animation for error messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);