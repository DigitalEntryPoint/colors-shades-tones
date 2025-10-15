/**
 * LightnessSteps - Configuration system for different lightness step standards
 * Supports Material Design, Adobe Spectrum, and extensible custom configurations
 */
class LightnessSteps {
    constructor() {
        this.configurations = new Map();
        this.currentConfig = null;

        // Initialize default configurations
        this.initializeDefaultConfigurations();

        // Set Custom Linear as default
        this.setConfiguration('custom-linear');
    }

    /**
     * Initialize default lightness step configurations
     */
    initializeDefaultConfigurations() {
        // Material Design Lightness Steps
        const materialDesign = {
            id: 'material-design',
            name: 'Material Design',
            description: 'Google Material Design lightness scale (0-100 in steps of 10)',
            steps: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
            maxSteps: 11,
            type: 'uniform'
        };

        // Adobe Spectrum Lightness Steps
        const adobeSpectrum = {
            id: 'adobe-spectrum',
            name: 'Adobe Spectrum',
            description: 'Adobe Spectrum Design System lightness scale',
            steps: [0, 9, 16, 23, 30, 37, 44, 51, 58, 65, 72, 79, 86, 93, 100],
            maxSteps: 15,
            type: 'custom'
        };

        // Custom Linear Steps (for backward compatibility)
        const customLinear = {
            id: 'custom-linear',
            name: 'Custom Linear',
            description: 'Linear lightness steps (customizable count)',
            steps: null, // Generated dynamically
            maxSteps: 25,
            type: 'linear'
        };

        this.configurations.set(materialDesign.id, materialDesign);
        this.configurations.set(adobeSpectrum.id, adobeSpectrum);
        this.configurations.set(customLinear.id, customLinear);
    }

    /**
     * Add a new lightness step configuration
     * @param {Object} config - Configuration object
     * @param {string} config.id - Unique identifier
     * @param {string} config.name - Display name
     * @param {string} config.description - Description
     * @param {Array<number>} config.steps - Array of lightness values (0-100)
     * @param {number} config.maxSteps - Maximum number of steps
     * @param {string} config.type - Type: 'uniform', 'custom', or 'linear'
     */
    addConfiguration(config) {
        if (!config.id || !config.name || !config.steps) {
            throw new Error('Configuration must have id, name, and steps properties');
        }

        // Validate steps
        if (config.type !== 'linear' && (!Array.isArray(config.steps) || config.steps.length === 0)) {
            throw new Error('Steps must be a non-empty array for non-linear configurations');
        }

        // Validate step values (0-100)
        if (config.type !== 'linear') {
            const invalidSteps = config.steps.filter(step => step < 0 || step > 100);
            if (invalidSteps.length > 0) {
                throw new Error(`Invalid step values: ${invalidSteps.join(', ')}. Steps must be between 0 and 100.`);
            }
        }

        this.configurations.set(config.id, config);
    }

    /**
     * Get all available configurations
     * @returns {Array<Object>} Array of configuration objects
     */
    getConfigurations() {
        return Array.from(this.configurations.values());
    }

    /**
     * Get configuration by ID
     * @param {string} id - Configuration ID
     * @returns {Object|null} Configuration object or null if not found
     */
    getConfiguration(id) {
        return this.configurations.get(id) || null;
    }

    /**
     * Set current configuration
     * @param {string} id - Configuration ID
     * @returns {boolean} True if configuration was set successfully
     */
    setConfiguration(id) {
        const config = this.configurations.get(id);
        if (config) {
            this.currentConfig = config;
            return true;
        }
        return false;
    }

    /**
     * Get current configuration
     * @returns {Object|null} Current configuration object
     */
    getCurrentConfiguration() {
        return this.currentConfig;
    }

    /**
     * Get lightness steps for current configuration
     * @param {number} stepCount - Number of steps to generate (for linear type)
     * @returns {Array<number>} Array of lightness values
     */
    getLightnessSteps(stepCount = null) {
        if (!this.currentConfig) {
            return [];
        }

        if (this.currentConfig.type === 'linear') {
            // Generate linear steps
            const count = Math.min(stepCount || this.currentConfig.maxSteps, this.currentConfig.maxSteps);
            const steps = [];
            for (let i = 0; i < count; i++) {
                const lightness = (i / (count - 1)) * 100;
                steps.push(Math.round(lightness));
            }
            return steps;
        } else {
            // Use predefined steps
            const maxCount = stepCount || this.currentConfig.steps.length;
            return this.currentConfig.steps.slice(0, maxCount);
        }
    }

    /**
     * Get maximum step count for current configuration
     * @returns {number} Maximum number of steps
     */
    getMaxSteps() {
        return this.currentConfig ? this.currentConfig.maxSteps : 25;
    }

    /**
     * Generate colors based on lightness steps
     * @param {Object} baseColor - Base RGB color object
     * @param {string} type - Type: 'shades', 'tints', or 'tones'
     * @param {number} stepCount - Number of steps (optional)
     * @returns {Array<Object>} Array of RGB color objects
     */
    generateColorsByLightness(baseColor, type, stepCount = null) {
        const lightnessSteps = this.getLightnessSteps(stepCount);
        const colors = [];

        // Convert base color to HSL
        const baseHsl = ColorConverter.rgbToHsl(baseColor.r, baseColor.g, baseColor.b);

        lightnessSteps.forEach((lightness) => {
            let targetHsl;

            switch (type) {
                case 'shades':
                    // For shades: mix base color with black based on lightness step
                    // lightness 0 = black, lightness 100 = original color
                    const shadeRatio = lightness / 100;
                    targetHsl = {
                        h: baseHsl.h,
                        s: baseHsl.s,
                        l: baseHsl.l * shadeRatio
                    };
                    break;

                case 'tints':
                    // For tints: mix base color with white based on lightness step
                    // lightness 0 = original color, lightness 100 = white
                    const tintRatio = lightness / 100;
                    targetHsl = {
                        h: baseHsl.h,
                        s: baseHsl.s * (1 - tintRatio),
                        l: baseHsl.l + (100 - baseHsl.l) * tintRatio
                    };
                    break;

                case 'tones':
                    // For tones: mix base color with 50% gray based on lightness step
                    // lightness 0 = original color, lightness 100 = 50% gray
                    const toneRatio = lightness / 100;
                    const grayLightness = 50;
                    targetHsl = {
                        h: baseHsl.h,
                        s: baseHsl.s * (1 - toneRatio),
                        l: baseHsl.l + (grayLightness - baseHsl.l) * toneRatio
                    };
                    break;

                default:
                    targetHsl = { h: baseHsl.h, s: baseHsl.s, l: lightness };
            }

            // Ensure values are within valid ranges
            targetHsl.h = Math.max(0, Math.min(360, targetHsl.h));
            targetHsl.s = Math.max(0, Math.min(100, targetHsl.s));
            targetHsl.l = Math.max(0, Math.min(100, targetHsl.l));

            // Convert back to RGB
            const rgb = ColorConverter.hslToRgb(targetHsl.h, targetHsl.s, targetHsl.l);
            colors.push(rgb);
        });

        return colors;
    }

    /**
     * Export configuration to JSON
     * @param {string} id - Configuration ID
     * @returns {string} JSON string of configuration
     */
    exportConfiguration(id) {
        const config = this.configurations.get(id);
        if (config) {
            return JSON.stringify(config, null, 2);
        }
        return null;
    }

    /**
     * Import configuration from JSON
     * @param {string} jsonString - JSON string of configuration
     * @returns {boolean} True if import was successful
     */
    importConfiguration(jsonString) {
        try {
            const config = JSON.parse(jsonString);
            this.addConfiguration(config);
            return true;
        } catch (error) {
            console.error('Failed to import configuration:', error);
            return false;
        }
    }

    /**
     * Validate configuration object
     * @param {Object} config - Configuration to validate
     * @returns {Object} Validation result with isValid and errors properties
     */
    validateConfiguration(config) {
        const errors = [];

        if (!config.id || typeof config.id !== 'string') {
            errors.push('Configuration must have a valid id (string)');
        }

        if (!config.name || typeof config.name !== 'string') {
            errors.push('Configuration must have a valid name (string)');
        }

        if (!config.type || !['uniform', 'custom', 'linear'].includes(config.type)) {
            errors.push('Configuration must have a valid type (uniform, custom, or linear)');
        }

        if (config.type !== 'linear') {
            if (!Array.isArray(config.steps) || config.steps.length === 0) {
                errors.push('Non-linear configurations must have a non-empty steps array');
            } else {
                const invalidSteps = config.steps.filter(step =>
                    typeof step !== 'number' || step < 0 || step > 100
                );
                if (invalidSteps.length > 0) {
                    errors.push('All steps must be numbers between 0 and 100');
                }
            }
        }

        if (!config.maxSteps || typeof config.maxSteps !== 'number' || config.maxSteps < 1) {
            errors.push('Configuration must have a valid maxSteps (positive number)');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
}