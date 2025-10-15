/**
 * ColorManager - Central state management for the color application
 * Handles color state, conversions, and variation generation
 */
class ColorManager {
    constructor(initialColor = '#d1ed4b') {
        this.currentColor = null;
        this.selectedColor = null;
        this.steps = 9;
        this.variations = {
            shades: [],
            tints: [],
            tones: []
        };
        
        // Initialize Lightness Steps system
        this.lightnessSteps = new LightnessSteps();
        this.useLightnessSteps = true; // Always use lightness steps system
        
        // Initialize with default color
        this.setColor(initialColor, 'hex');
    }
    
    /**
     * Set the current color from any format
     * @param {string|object} color - Color in any supported format
     * @param {string} format - Format hint ('hex', 'rgb', 'hsl', 'hsv', 'auto')
     * @returns {boolean} True if color was set successfully
     */
    setColor(color, format = 'auto') {
        let rgbColor = null;
        
        if (typeof color === 'object' && color.r !== undefined) {
            // Already RGB object
            rgbColor = color;
        } else if (typeof color === 'string') {
            // Convert string to RGB
            if (format === 'auto') {
                rgbColor = ColorConverter.autoDetectFormat(color);
            } else {
                rgbColor = ColorConverter.validateColor(color, format);
            }
        }
        
        if (rgbColor) {
            this.currentColor = rgbColor;
            this.selectedColor = rgbColor;
            this.generateVariations();
            return true;
        }
        
        return false;
    }
    
    /**
     * Get current color in specified format
     * @param {string} format - Desired format ('hex', 'rgb', 'hsl', 'hsv')
     * @returns {string|object} Color in requested format
     */
    getColor(format = 'hex') {
        if (!this.currentColor) {
            return null;
        }
        
        const { r, g, b } = this.currentColor;
        
        switch (format.toLowerCase()) {
            case 'hex':
                return ColorConverter.rgbToHex(r, g, b);
            case 'rgb':
                return `rgb(${r}, ${g}, ${b})`;
            case 'hsl':
                const hsl = ColorConverter.rgbToHsl(r, g, b);
                return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
            case 'hsv':
                const hsv = ColorConverter.rgbToHsv(r, g, b);
                return `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`;
            case 'object':
                return { r, g, b };
            default:
                return ColorConverter.rgbToHex(r, g, b);
        }
    }
    
    /**
     * Get selected color in specified format
     * @param {string} format - Desired format ('hex', 'rgb', 'hsl', 'hsv')
     * @returns {string|object} Selected color in requested format
     */
    getSelectedColor(format = 'hex') {
        if (!this.selectedColor) {
            return this.getColor(format);
        }
        
        const { r, g, b } = this.selectedColor;
        
        switch (format.toLowerCase()) {
            case 'hex':
                return ColorConverter.rgbToHex(r, g, b);
            case 'rgb':
                return `rgb(${r}, ${g}, ${b})`;
            case 'hsl':
                const hsl = ColorConverter.rgbToHsl(r, g, b);
                return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
            case 'hsv':
                const hsv = ColorConverter.rgbToHsv(r, g, b);
                return `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`;
            case 'object':
                return { r, g, b };
            default:
                return ColorConverter.rgbToHex(r, g, b);
        }
    }
    
    /**
     * Set the selected color (when user clicks on a variation)
     * @param {object} color - RGB color object
     */
    setSelectedColor(color) {
        if (color && typeof color === 'object' && color.r !== undefined) {
            this.selectedColor = color;
            return true;
        }
        return false;
    }
    
    /**
     * Generate all color variations based on current color and steps
     */
    generateVariations() {
        if (!this.currentColor) {
            return;
        }
        
        if (this.useLightnessSteps) {
            // Use lightness steps system
            this.variations = {
                shades: this.lightnessSteps.generateColorsByLightness(this.currentColor, 'shades', this.steps),
                tints: this.lightnessSteps.generateColorsByLightness(this.currentColor, 'tints', this.steps),
                tones: this.lightnessSteps.generateColorsByLightness(this.currentColor, 'tones', this.steps)
            };
        } else {
            // Use original system
            this.variations = ColorGenerator.generateAllVariations(this.currentColor, this.steps);
        }
    }
    
    /**
     * Set the number of steps and regenerate variations
     * @param {number} steps - Number of steps (3-25 or based on lightness system)
     */
    setSteps(steps) {
        const maxSteps = this.useLightnessSteps ? this.lightnessSteps.getMaxSteps() : 25;
        const clampedSteps = Math.max(3, Math.min(maxSteps, parseInt(steps)));
        if (clampedSteps !== this.steps) {
            this.steps = clampedSteps;
            this.generateVariations();
        }
    }
    
    /**
     * Get current step count
     * @returns {number} Current step count
     */
    getSteps() {
        return this.steps;
    }
    
    /**
     * Get all color variations
     * @returns {object} Object containing shades, tints, and tones arrays
     */
    getVariations() {
        return this.variations;
    }
    
    /**
     * Validate input string and return validation result
     * @param {string} input - Color input string
     * @returns {object} Validation result with isValid, color, and error properties
     */
    validateInput(input) {
        if (!input || typeof input !== 'string') {
            return {
                isValid: false,
                color: null,
                error: 'Invalid input'
            };
        }
        
        const trimmed = input.trim();
        if (trimmed === '') {
            return {
                isValid: false,
                color: null,
                error: 'Empty input'
            };
        }
        
        const color = ColorConverter.autoDetectFormat(trimmed);
        if (color) {
            return {
                isValid: true,
                color: color,
                error: null
            };
        }
        
        return {
            isValid: false,
            color: null,
            error: 'Invalid color format'
        };
    }
    
    /**
     * Get color information for all formats
     * @param {object} color - RGB color object (optional, uses selected color if not provided)
     * @returns {object} Object with color values in all formats
     */
    getColorInfo(color = null) {
        const targetColor = color || this.selectedColor || this.currentColor;
        if (!targetColor) {
            return null;
        }
        
        const { r, g, b } = targetColor;
        const hsl = ColorConverter.rgbToHsl(r, g, b);
        const hsv = ColorConverter.rgbToHsv(r, g, b);
        
        return {
            hex: ColorConverter.rgbToHex(r, g, b),
            rgb: { r, g, b },
            rgbString: `rgb(${r}, ${g}, ${b})`,
            hsl: hsl,
            hslString: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
            hsv: hsv,
            hsvString: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`
        };
    }
    
    /**
     * Generate a random color
     * @returns {object} RGB color object
     */
    generateRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        
        const randomColor = { r, g, b };
        this.setColor(randomColor);
        return randomColor;
    }
    
    /**
     * Reset to default color
     */
    reset() {
        this.setColor('#d1ed4b', 'hex');
        this.steps = 9;
    }
    
    /**
     * Get application state for debugging or persistence
     * @returns {object} Current application state
     */
    getState() {
        return {
            currentColor: this.currentColor,
            selectedColor: this.selectedColor,
            steps: this.steps,
            variations: this.variations
        };
    }
    
    /**
     * Restore application state
     * @param {object} state - Previously saved state
     */
    setState(state) {
        if (state && typeof state === 'object') {
            if (state.currentColor) {
                this.currentColor = state.currentColor;
            }
            if (state.selectedColor) {
                this.selectedColor = state.selectedColor;
            }
            if (state.steps) {
                const maxSteps = this.useLightnessSteps ? this.lightnessSteps.getMaxSteps() : 25;
                this.steps = Math.max(3, Math.min(maxSteps, state.steps));
            }
            if (state.variations) {
                this.variations = state.variations;
            }
        }
    }
    
    /**
     * Set lightness steps configuration
     * @param {string} configId - Configuration ID
     * @returns {boolean} True if configuration was set successfully
     */
    setLightnessStepsConfiguration(configId) {
        const success = this.lightnessSteps.setConfiguration(configId);
        if (success) {
            this.useLightnessSteps = true; // Always use lightness steps system
            this.generateVariations();
        }
        return success;
    }
    
    /**
     * Get available lightness steps configurations
     * @returns {Array<Object>} Array of configuration objects
     */
    getLightnessStepsConfigurations() {
        return this.lightnessSteps.getConfigurations();
    }
    
    /**
     * Get current lightness steps configuration
     * @returns {Object|null} Current configuration object
     */
    getCurrentLightnessStepsConfiguration() {
        return this.lightnessSteps.getCurrentConfiguration();
    }
    
    /**
     * Get maximum steps for current configuration
     * @returns {number} Maximum number of steps
     */
    getMaxSteps() {
        return this.useLightnessSteps ? this.lightnessSteps.getMaxSteps() : 25;
    }
    
    /**
     * Check if using lightness steps system
     * @returns {boolean} True if using lightness steps
     */
    isUsingLightnessSteps() {
        return this.useLightnessSteps;
    }
}