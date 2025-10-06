/**
 * EventManager - Handles real-time updates and debounced input processing
 * Manages user interactions and UI synchronization
 */
class EventManager {
    constructor(colorManager) {
        this.colorManager = colorManager;
        this.debounceTimers = new Map();
        this.updateCallbacks = new Map();
        
        // Bind methods to preserve context
        this.handleColorInput = this.handleColorInput.bind(this);
        this.handleFormatInput = this.handleFormatInput.bind(this);
        this.handleSliderChange = this.handleSliderChange.bind(this);
        this.handleColorSelection = this.handleColorSelection.bind(this);
    }
    
    /**
     * Add an update callback for specific events
     * @param {string} event - Event name
     * @param {function} callback - Callback function
     */
    on(event, callback) {
        if (!this.updateCallbacks.has(event)) {
            this.updateCallbacks.set(event, []);
        }
        this.updateCallbacks.get(event).push(callback);
    }
    
    /**
     * Remove an update callback
     * @param {string} event - Event name
     * @param {function} callback - Callback function to remove
     */
    off(event, callback) {
        if (this.updateCallbacks.has(event)) {
            const callbacks = this.updateCallbacks.get(event);
            const index = callbacks.indexOf(callback);
            if (index > -1) {
                callbacks.splice(index, 1);
            }
        }
    }
    
    /**
     * Emit an event to all registered callbacks
     * @param {string} event - Event name
     * @param {*} data - Data to pass to callbacks
     */
    emit(event, data) {
        if (this.updateCallbacks.has(event)) {
            this.updateCallbacks.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in ${event} callback:`, error);
                }
            });
        }
    }
    
    /**
     * Debounce a function call
     * @param {string} key - Unique key for the debounce timer
     * @param {function} func - Function to debounce
     * @param {number} delay - Delay in milliseconds
     */
    debounce(key, func, delay = 300) {
        // Clear existing timer
        if (this.debounceTimers.has(key)) {
            clearTimeout(this.debounceTimers.get(key));
        }
        
        // Set new timer
        const timer = setTimeout(() => {
            func();
            this.debounceTimers.delete(key);
        }, delay);
        
        this.debounceTimers.set(key, timer);
    }
    
    /**
     * Handle main color input changes with debouncing
     * @param {string} value - Input value
     * @param {boolean} immediate - Skip debouncing if true
     */
    handleColorInput(value, immediate = false) {
        const processInput = () => {
            const validation = this.colorManager.validateInput(value);
            
            if (validation.isValid) {
                this.colorManager.setColor(validation.color);
                this.emit('colorChanged', {
                    color: validation.color,
                    isValid: true,
                    error: null
                });
            } else {
                this.emit('colorChanged', {
                    color: null,
                    isValid: false,
                    error: validation.error
                });
            }
        };
        
        if (immediate) {
            processInput();
        } else {
            this.debounce('colorInput', processInput, 300);
        }
    }
    
    /**
     * Handle format-specific input changes (HEX, RGB, HSL, HSV)
     * @param {string} format - Color format ('hex', 'rgb', 'hsl', 'hsv')
     * @param {string} value - Input value
     * @param {boolean} immediate - Skip debouncing if true
     */
    handleFormatInput(format, value, immediate = false) {
        const processInput = () => {
            const validation = this.colorManager.validateInput(value);
            
            if (validation.isValid) {
                this.colorManager.setColor(validation.color);
                this.emit('formatInputChanged', {
                    format: format,
                    color: validation.color,
                    isValid: true,
                    error: null
                });
            } else {
                this.emit('formatInputChanged', {
                    format: format,
                    color: null,
                    isValid: false,
                    error: validation.error
                });
            }
        };
        
        if (immediate) {
            processInput();
        } else {
            this.debounce(`formatInput_${format}`, processInput, 200);
        }
    }
    
    /**
     * Handle slider changes for step count
     * @param {number} steps - New step count
     * @param {boolean} immediate - Skip debouncing if true
     */
    handleSliderChange(steps, immediate = false) {
        const processChange = () => {
            this.colorManager.setSteps(steps);
            this.emit('stepsChanged', {
                steps: this.colorManager.getSteps()
            });
        };
        
        if (immediate) {
            processChange();
        } else {
            this.debounce('sliderChange', processChange, 100);
        }
    }
    
    /**
     * Handle color selection from variations (shades, tints, tones)
     * @param {object} color - Selected RGB color object
     * @param {string} type - Type of variation ('shade', 'tint', 'tone')
     * @param {number} index - Index in the variation array
     */
    handleColorSelection(color, type, index) {
        this.colorManager.setSelectedColor(color);
        this.emit('colorSelected', {
            color: color,
            type: type,
            index: index
        });
    }
    
    /**
     * Handle color picker selection
     * @param {string} hexValue - HEX color from color picker
     */
    handleColorPicker(hexValue) {
        const rgb = ColorConverter.hexToRgb(hexValue);
        if (rgb) {
            this.colorManager.setColor(rgb);
            this.emit('colorPickerChanged', {
                color: rgb,
                hex: hexValue
            });
        }
    }
    
    /**
     * Handle lightness steps configuration change
     * @param {string} configId - Configuration ID
     */
    handleLightnessStepsChange(configId) {
        const success = this.colorManager.setLightnessStepsConfiguration(configId);
        if (success) {
            this.emit('lightnessStepsChanged', {
                configId: configId,
                config: this.colorManager.getCurrentLightnessStepsConfiguration()
            });
        }
    }
    
    /**
     * Handle copy to clipboard action
     * @param {string} format - Format to copy ('hex', 'rgb', 'hsl', 'hsv')
     */
    handleCopyColor(format = 'hex') {
        const colorValue = this.colorManager.getSelectedColor(format);
        
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(colorValue)
                .then(() => {
                    this.emit('colorCopied', {
                        value: colorValue,
                        format: format,
                        success: true
                    });
                })
                .catch(error => {
                    this.emit('colorCopied', {
                        value: colorValue,
                        format: format,
                        success: false,
                        error: error.message
                    });
                });
        } else {
            // Fallback for older browsers
            this.fallbackCopyToClipboard(colorValue, format);
        }
    }
    
    /**
     * Fallback copy method for browsers without Clipboard API
     * @param {string} text - Text to copy
     * @param {string} format - Color format
     */
    fallbackCopyToClipboard(text, format) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            const successful = document.execCommand('copy');
            this.emit('colorCopied', {
                value: text,
                format: format,
                success: successful
            });
        } catch (error) {
            this.emit('colorCopied', {
                value: text,
                format: format,
                success: false,
                error: 'Copy failed'
            });
        }
        
        document.body.removeChild(textArea);
    }
    
    /**
     * Clear all debounce timers
     */
    clearDebounceTimers() {
        this.debounceTimers.forEach(timer => clearTimeout(timer));
        this.debounceTimers.clear();
    }
    
    /**
     * Get current debounce status
     * @returns {object} Object with active debounce keys
     */
    getDebounceStatus() {
        return {
            activeTimers: Array.from(this.debounceTimers.keys()),
            count: this.debounceTimers.size
        };
    }
    
    /**
     * Cleanup method to remove all event listeners and timers
     */
    destroy() {
        this.clearDebounceTimers();
        this.updateCallbacks.clear();
    }
}