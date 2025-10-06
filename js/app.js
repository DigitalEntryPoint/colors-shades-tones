/**
 * Enhanced Color Tool - Main Application Entry Point
 * Initializes the application and handles global error handling
 */

// Global application instance
let colorToolApp = null;

/**
 * Initialize the application when DOM is ready
 */
function initializeApp() {
    try {
        console.log('Initializing Enhanced Color Tool...');
        
        // Create and initialize the UI controller
        colorToolApp = new UIController();
        colorToolApp.init();
        
        console.log('Enhanced Color Tool initialized successfully');
        
        // Add global error handler for unhandled errors
        window.addEventListener('error', handleGlobalError);
        window.addEventListener('unhandledrejection', handleUnhandledRejection);
        
    } catch (error) {
        console.error('Failed to initialize Enhanced Color Tool:', error);
        showInitializationError(error);
    }
}

/**
 * Handle global JavaScript errors
 * @param {ErrorEvent} event - Error event
 */
function handleGlobalError(event) {
    console.error('Global error:', event.error);
    
    // Show user-friendly error message
    showErrorMessage('An unexpected error occurred. Please refresh the page.');
}

/**
 * Handle unhandled promise rejections
 * @param {PromiseRejectionEvent} event - Promise rejection event
 */
function handleUnhandledRejection(event) {
    console.error('Unhandled promise rejection:', event.reason);
    
    // Prevent the default browser behavior
    event.preventDefault();
    
    // Show user-friendly error message
    showErrorMessage('A network or processing error occurred. Please try again.');
}

/**
 * Show initialization error to user
 * @param {Error} error - The initialization error
 */
function showInitializationError(error) {
    const errorContainer = document.createElement('div');
    errorContainer.className = 'fixed inset-0 bg-red-50 flex items-center justify-center z-50';
    errorContainer.innerHTML = `
        <div class="bg-white p-8 rounded-lg shadow-lg max-w-md mx-4">
            <div class="flex items-center mb-4">
                <svg class="w-8 h-8 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
                <h2 class="text-xl font-bold text-gray-800">Initialization Error</h2>
            </div>
            <p class="text-gray-600 mb-4">
                The Enhanced Color Tool failed to initialize properly. This might be due to a browser compatibility issue or missing dependencies.
            </p>
            <div class="bg-gray-100 p-3 rounded text-sm text-gray-700 mb-4">
                <strong>Error:</strong> ${error.message}
            </div>
            <button onclick="location.reload()" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-colors">
                Reload Page
            </button>
        </div>
    `;
    
    document.body.appendChild(errorContainer);
}

/**
 * Show temporary error message to user
 * @param {string} message - Error message to display
 */
function showErrorMessage(message) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.error-toast');
    existingErrors.forEach(error => error.remove());
    
    // Create new error toast
    const errorToast = document.createElement('div');
    errorToast.className = 'error-toast fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform';
    errorToast.innerHTML = `
        <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
            </svg>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(errorToast);
    
    // Animate in
    setTimeout(() => {
        errorToast.classList.remove('translate-x-full');
    }, 100);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (errorToast.parentElement) {
            errorToast.classList.add('translate-x-full');
            setTimeout(() => {
                if (errorToast.parentElement) {
                    errorToast.remove();
                }
            }, 300);
        }
    }, 5000);
}

/**
 * Check browser compatibility
 * @returns {boolean} True if browser is compatible
 */
function checkBrowserCompatibility() {
    const requiredFeatures = [
        'addEventListener' in window,
        'querySelector' in document,
        'classList' in document.createElement('div'),
        'JSON' in window,
        'localStorage' in window
    ];
    
    return requiredFeatures.every(feature => feature);
}

/**
 * Show browser compatibility warning
 */
function showCompatibilityWarning() {
    const warningContainer = document.createElement('div');
    warningContainer.className = 'fixed top-0 left-0 right-0 bg-yellow-500 text-black p-3 z-50';
    warningContainer.innerHTML = `
        <div class="max-w-6xl mx-auto flex items-center justify-between">
            <div class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
                <span>Your browser may not support all features of this application. Please use a modern browser for the best experience.</span>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="text-black hover:text-gray-700">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.insertBefore(warningContainer, document.body.firstChild);
}

/**
 * Application cleanup function
 */
function cleanup() {
    if (colorToolApp) {
        colorToolApp.destroy();
        colorToolApp = null;
    }
    
    window.removeEventListener('error', handleGlobalError);
    window.removeEventListener('unhandledrejection', handleUnhandledRejection);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // DOM is already ready
    initializeApp();
}

// Cleanup on page unload
window.addEventListener('beforeunload', cleanup);

// Check browser compatibility
if (!checkBrowserCompatibility()) {
    showCompatibilityWarning();
}

// Export for debugging purposes
window.ColorToolApp = {
    getInstance: () => colorToolApp,
    reinitialize: () => {
        cleanup();
        initializeApp();
    },
    getState: () => colorToolApp ? colorToolApp.getState() : null
};