/**
 * UIController - Manages UI interactions and updates
 * Connects the UI elements with the ColorManager and EventManager
 */
class UIController {
    constructor() {
        this.colorManager = new ColorManager();
        this.eventManager = new EventManager(this.colorManager);
        this.elements = {};
        this.isInitialized = false;
        
        // Bind methods
        this.init = this.init.bind(this);
        this.updateUI = this.updateUI.bind(this);
        this.updateColorInputs = this.updateColorInputs.bind(this);
        this.updateColorDisplay = this.updateColorDisplay.bind(this);
        this.updateVariations = this.updateVariations.bind(this);
    }
    
    /**
     * Initialize the UI controller and set up event listeners
     */
    init() {
        if (this.isInitialized) {
            return;
        }
        
        this.cacheElements();
        this.setupEventListeners();
        this.setupEventManagerCallbacks();
        this.initializeLightnessStepsDropdown();
        this.updateMaxSteps();
        this.updateUI();
        
        this.isInitialized = true;
        console.log('UIController initialized');
    }
    
    /**
     * Cache DOM elements for better performance
     */
    cacheElements() {
        this.elements = {
            // Input elements
            colorInput: document.getElementById('colorInput'),
            colorPickerBtn: document.getElementById('colorPickerBtn'),
            colorPicker: document.getElementById('colorPicker'),
            lightnessStepsSelect: document.getElementById('lightnessStepsSelect'),
            stepSlider: document.getElementById('stepSlider'),
            stepCount: document.getElementById('stepCount'),
            maxStepsLabel: document.getElementById('maxStepsLabel'),
            
            // Format inputs
            hexInput: document.getElementById('hexInput'),
            rgbInput: document.getElementById('rgbInput'),
            hslInput: document.getElementById('hslInput'),
            hsvInput: document.getElementById('hsvInput'),
            
            // Display elements
            mainColorDisplay: document.getElementById('mainColorDisplay'),
            copyColorBtn: document.getElementById('copyColorBtn'),
            
            // Variation containers
            shadesContainer: document.getElementById('shadesContainer'),
            tintsContainer: document.getElementById('tintsContainer'),
            tonesContainer: document.getElementById('tonesContainer')
        };
        
        // Validate that all elements exist
        const missingElements = Object.entries(this.elements)
            .filter(([key, element]) => !element)
            .map(([key]) => key);
            
        if (missingElements.length > 0) {
            console.error('Missing DOM elements:', missingElements);
        }
    }
    
    /**
     * Set up DOM event listeners
     */
    setupEventListeners() {
        // Main color input
        if (this.elements.colorInput) {
            this.elements.colorInput.addEventListener('input', (e) => {
                this.eventManager.handleColorInput(e.target.value);
                this.showInputValidation(e.target, 'pending');
            });
            
            this.elements.colorInput.addEventListener('blur', (e) => {
                this.eventManager.handleColorInput(e.target.value, true);
            });
        }
        
        // Color picker button and input
        if (this.elements.colorPickerBtn && this.elements.colorPicker) {
            this.elements.colorPickerBtn.addEventListener('click', () => {
                this.elements.colorPicker.click();
            });
            
            this.elements.colorPicker.addEventListener('change', (e) => {
                this.eventManager.handleColorPicker(e.target.value);
            });
        }
        
        // Lightness steps dropdown
        if (this.elements.lightnessStepsSelect) {
            this.elements.lightnessStepsSelect.addEventListener('change', (e) => {
                this.handleLightnessStepsChange(e.target.value);
            });
        }
        
        // Step slider
        if (this.elements.stepSlider) {
            this.elements.stepSlider.addEventListener('input', (e) => {
                this.eventManager.handleSliderChange(parseInt(e.target.value));
                this.updateStepCount(e.target.value);
            });
        }
        
        // Format inputs
        this.setupFormatInputListeners();
        
        // Copy button
        if (this.elements.copyColorBtn) {
            this.elements.copyColorBtn.addEventListener('click', () => {
                this.eventManager.handleCopyColor('hex');
            });
        }
        
        // Main color display click to copy
        if (this.elements.mainColorDisplay) {
            this.elements.mainColorDisplay.addEventListener('click', () => {
                this.eventManager.handleCopyColor('hex');
            });
        }
    }
    
    /**
     * Set up event listeners for format inputs
     */
    setupFormatInputListeners() {
        const formatInputs = [
            { element: this.elements.hexInput, format: 'hex' },
            { element: this.elements.rgbInput, format: 'rgb' },
            { element: this.elements.hslInput, format: 'hsl' },
            { element: this.elements.hsvInput, format: 'hsv' }
        ];
        
        formatInputs.forEach(({ element, format }) => {
            if (element) {
                element.addEventListener('input', (e) => {
                    this.eventManager.handleFormatInput(format, e.target.value);
                    this.showInputValidation(e.target, 'pending');
                });
                
                element.addEventListener('blur', (e) => {
                    this.eventManager.handleFormatInput(format, e.target.value, true);
                });
            }
        });
    }
    
    /**
     * Set up callbacks for EventManager events
     */
    setupEventManagerCallbacks() {
        // Color changed
        this.eventManager.on('colorChanged', (data) => {
            if (data.isValid) {
                this.updateUI();
                this.showInputValidation(this.elements.colorInput, 'valid');
            } else {
                this.showInputValidation(this.elements.colorInput, 'invalid', data.error);
            }
        });
        
        // Format input changed
        this.eventManager.on('formatInputChanged', (data) => {
            if (data.isValid) {
                this.updateUI();
                this.showFormatInputValidation(data.format, 'valid');
            } else {
                this.showFormatInputValidation(data.format, 'invalid', data.error);
            }
        });
        
        // Steps changed
        this.eventManager.on('stepsChanged', (data) => {
            this.updateVariations();
            this.updateStepCount(data.steps);
        });
        
        // Color selected from variations
        this.eventManager.on('colorSelected', (data) => {
            this.updateColorInputs();
            this.updateColorDisplay();
            this.highlightSelectedColor(data.type, data.index);
        });
        
        // Color picker changed
        this.eventManager.on('colorPickerChanged', (data) => {
            this.updateUI();
        });
        
        // Lightness steps changed
        this.eventManager.on('lightnessStepsChanged', (data) => {
            this.updateMaxSteps();
            this.updateUI();
        });
        
        // Color copied
        this.eventManager.on('colorCopied', (data) => {
            this.showCopyFeedback(data.success, data.format);
        });
    }
    
    /**
     * Update the entire UI
     */
    updateUI() {
        this.updateColorInputs();
        this.updateColorDisplay();
        this.updateVariations();
        this.updateColorPicker();
    }
    
    /**
     * Update all color format inputs
     */
    updateColorInputs() {
        const colorInfo = this.colorManager.getColorInfo();
        if (!colorInfo) return;
        
        // Update main color input
        if (this.elements.colorInput) {
            this.elements.colorInput.value = colorInfo.hex;
        }
        
        // Update format inputs
        if (this.elements.hexInput) {
            this.elements.hexInput.value = colorInfo.hex;
        }
        if (this.elements.rgbInput) {
            this.elements.rgbInput.value = colorInfo.rgbString;
        }
        if (this.elements.hslInput) {
            this.elements.hslInput.value = colorInfo.hslString;
        }
        if (this.elements.hsvInput) {
            this.elements.hsvInput.value = colorInfo.hsvString;
        }
        
        // Clear validation states
        this.clearInputValidation();
    }
    
    /**
     * Update the main color display
     */
    updateColorDisplay() {
        const selectedColor = this.colorManager.getSelectedColor('hex');
        
        if (this.elements.mainColorDisplay && selectedColor) {
            this.elements.mainColorDisplay.style.backgroundColor = selectedColor;
        }
    }
    
    /**
     * Update color picker value
     */
    updateColorPicker() {
        const currentColor = this.colorManager.getColor('hex');
        
        if (this.elements.colorPicker && currentColor) {
            this.elements.colorPicker.value = currentColor;
        }
        
        if (this.elements.colorPickerBtn && currentColor) {
            this.elements.colorPickerBtn.style.backgroundColor = currentColor;
        }
    }
    
    /**
     * Update step count display
     * @param {number} steps - Current step count (total colors)
     */
    updateStepCount(steps) {
        // Display intermediate colors count (total - 3)
        const intermediateCount = Math.max(0, steps - 3);
        
        if (this.elements.stepCount) {
            this.elements.stepCount.textContent = intermediateCount;
        }
        
        if (this.elements.stepSlider) {
            this.elements.stepSlider.value = steps;
        }
    }
    
    /**
     * Update color variations display
     */
    updateVariations() {
        const variations = this.colorManager.getVariations();
        
        this.renderColorRow(this.elements.shadesContainer, variations.shades, 'shade');
        this.renderColorRow(this.elements.tintsContainer, variations.tints, 'tint');
        this.renderColorRow(this.elements.tonesContainer, variations.tones, 'tone');
    }
    
    /**
     * Render a row of color rectangles
     * @param {HTMLElement} container - Container element
     * @param {Array} colors - Array of RGB color objects
     * @param {string} type - Type of variation ('shade', 'tint', 'tone')
     */
    renderColorRow(container, colors, type) {
        if (!container || !colors) return;
        
        container.innerHTML = '';
        
        colors.forEach((color, index) => {
            const colorRect = document.createElement('div');
            const hexColor = ColorConverter.rgbToHex(color.r, color.g, color.b);
            
            colorRect.className = 'color-rectangle flex-1 h-12 rounded-md cursor-pointer border-2 border-transparent hover:border-gray-400 transition-all';
            colorRect.style.backgroundColor = hexColor;
            colorRect.title = `${type} ${index + 1}: ${hexColor}`;
            
            colorRect.addEventListener('click', () => {
                this.eventManager.handleColorSelection(color, type, index);
            });
            
            container.appendChild(colorRect);
        });
    }
    
    /**
     * Show input validation state
     * @param {HTMLElement} input - Input element
     * @param {string} state - Validation state ('valid', 'invalid', 'pending')
     * @param {string} message - Error message for invalid state
     */
    showInputValidation(input, state, message = '') {
        if (!input) return;
        
        // Remove existing validation classes
        input.classList.remove('border-green-500', 'border-red-500', 'border-yellow-500');
        
        switch (state) {
            case 'valid':
                input.classList.add('border-green-500');
                break;
            case 'invalid':
                input.classList.add('border-red-500');
                input.title = message;
                break;
            case 'pending':
                input.classList.add('border-yellow-500');
                break;
        }
    }
    
    /**
     * Show validation for format inputs
     * @param {string} format - Format type
     * @param {string} state - Validation state
     * @param {string} message - Error message
     */
    showFormatInputValidation(format, state, message = '') {
        const inputMap = {
            hex: this.elements.hexInput,
            rgb: this.elements.rgbInput,
            hsl: this.elements.hslInput,
            hsv: this.elements.hsvInput
        };
        
        const input = inputMap[format];
        if (input) {
            this.showInputValidation(input, state, message);
        }
    }
    
    /**
     * Clear all input validation states
     */
    clearInputValidation() {
        const inputs = [
            this.elements.colorInput,
            this.elements.hexInput,
            this.elements.rgbInput,
            this.elements.hslInput,
            this.elements.hsvInput
        ];
        
        inputs.forEach(input => {
            if (input) {
                input.classList.remove('border-green-500', 'border-red-500', 'border-yellow-500');
                input.title = '';
            }
        });
    }
    
    /**
     * Highlight selected color in variations
     * @param {string} type - Variation type
     * @param {number} index - Color index
     */
    highlightSelectedColor(type, index) {
        // Remove existing highlights
        document.querySelectorAll('.color-rectangle').forEach(rect => {
            rect.classList.remove('border-blue-500');
            rect.classList.add('border-transparent');
        });
        
        // Add highlight to selected color
        const containerMap = {
            shade: this.elements.shadesContainer,
            tint: this.elements.tintsContainer,
            tone: this.elements.tonesContainer
        };
        
        const container = containerMap[type];
        if (container) {
            const colorRect = container.children[index];
            if (colorRect) {
                colorRect.classList.remove('border-transparent');
                colorRect.classList.add('border-blue-500');
            }
        }
    }
    
    /**
     * Show copy feedback to user
     * @param {boolean} success - Whether copy was successful
     * @param {string} format - Color format that was copied
     */
    showCopyFeedback(success, format) {
        const button = this.elements.copyColorBtn;
        if (!button) return;
        
        const originalText = button.innerHTML;
        
        if (success) {
            button.innerHTML = `
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Copied!</span>
            `;
            button.classList.remove('bg-blue-500', 'hover:bg-blue-600');
            button.classList.add('bg-green-500', 'hover:bg-green-600');
        } else {
            button.innerHTML = `
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
                <span>Failed</span>
            `;
            button.classList.remove('bg-blue-500', 'hover:bg-blue-600');
            button.classList.add('bg-red-500', 'hover:bg-red-600');
        }
        
        // Reset after 2 seconds
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('bg-green-500', 'hover:bg-green-600', 'bg-red-500', 'hover:bg-red-600');
            button.classList.add('bg-blue-500', 'hover:bg-blue-600');
        }, 2000);
    }
    
    /**
     * Handle lightness steps configuration change
     * @param {string} configId - Configuration ID
     */
    handleLightnessStepsChange(configId) {
        const success = this.colorManager.setLightnessStepsConfiguration(configId);
        if (success) {
            this.eventManager.emit('lightnessStepsChanged', {
                configId: configId,
                config: this.colorManager.getCurrentLightnessStepsConfiguration()
            });
        }
    }
    
    /**
     * Update maximum steps display and slider
     */
    updateMaxSteps() {
        const maxSteps = this.colorManager.getMaxSteps();
        // Display maximum intermediate colors (maxSteps - 3)
        const maxIntermediateColors = Math.max(0, maxSteps - 3);
        
        if (this.elements.maxStepsLabel) {
            this.elements.maxStepsLabel.textContent = maxIntermediateColors;
        }
        
        if (this.elements.stepSlider) {
            this.elements.stepSlider.max = maxSteps;
            
            // Adjust current value if it exceeds new maximum
            const currentValue = parseInt(this.elements.stepSlider.value);
            if (currentValue > maxSteps) {
                this.elements.stepSlider.value = maxSteps;
                this.eventManager.handleSliderChange(maxSteps, true);
            }
        }
    }
    
    /**
     * Initialize lightness steps dropdown
     */
    initializeLightnessStepsDropdown() {
        if (!this.elements.lightnessStepsSelect) return;
        
        const configurations = this.colorManager.getLightnessStepsConfigurations();
        const currentConfig = this.colorManager.getCurrentLightnessStepsConfiguration();
        
        // Clear existing options
        this.elements.lightnessStepsSelect.innerHTML = '';
        
        // Add configuration options
        configurations.forEach(config => {
            const option = document.createElement('option');
            option.value = config.id;
            option.textContent = config.name;
            option.title = config.description;
            
            if (currentConfig && config.id === currentConfig.id) {
                option.selected = true;
            }
            
            this.elements.lightnessStepsSelect.appendChild(option);
        });
    }
    
    /**
     * Get current application state
     * @returns {object} Current state
     */
    getState() {
        return {
            colorManager: this.colorManager.getState(),
            isInitialized: this.isInitialized,
            lightnessStepsConfig: this.colorManager.getCurrentLightnessStepsConfiguration()
        };
    }
    
    /**
     * Cleanup method
     */
    destroy() {
        this.eventManager.destroy();
        this.isInitialized = false;
    }
}