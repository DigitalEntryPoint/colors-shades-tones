/**
 * ColorGenerator - Generates shades, tints, and tones from a base color
 * Uses linear interpolation for smooth color transitions
 */
class ColorGenerator {
    /**
     * Generate shades by mixing color with black
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of shades to generate
     * @returns {array} Array of RGB color objects
     */
    static generateShades(baseColor, steps) {
        if (!baseColor || typeof baseColor !== 'object' || steps < 1) {
            return [];
        }
        
        const shades = [];
        const black = { r: 0, g: 0, b: 0 };
        
        for (let i = 0; i < steps; i++) {
            // Calculate interpolation factor (0 = original color, 1 = black)
            const factor = i / (steps - 1);
            const shade = this.interpolateColor(baseColor, black, factor);
            shades.push(shade);
        }
        
        return shades;
    }
    
    /**
     * Generate tints by mixing color with white
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of tints to generate
     * @returns {array} Array of RGB color objects
     */
    static generateTints(baseColor, steps) {
        if (!baseColor || typeof baseColor !== 'object' || steps < 1) {
            return [];
        }
        
        const tints = [];
        const white = { r: 255, g: 255, b: 255 };
        
        for (let i = 0; i < steps; i++) {
            // Calculate interpolation factor (0 = original color, 1 = white)
            const factor = i / (steps - 1);
            const tint = this.interpolateColor(baseColor, white, factor);
            tints.push(tint);
        }
        
        return tints;
    }
    
    /**
     * Generate tones by mixing color with gray
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of tones to generate
     * @returns {array} Array of RGB color objects
     */
    static generateTones(baseColor, steps) {
        if (!baseColor || typeof baseColor !== 'object' || steps < 1) {
            return [];
        }
        
        const tones = [];
        const gray = { r: 128, g: 128, b: 128 }; // 50% gray
        
        for (let i = 0; i < steps; i++) {
            // Calculate interpolation factor (0 = original color, 1 = gray)
            const factor = i / (steps - 1);
            const tone = this.interpolateColor(baseColor, gray, factor);
            tones.push(tone);
        }
        
        return tones;
    }
    
    /**
     * Interpolate between two colors using linear interpolation
     * @param {object} color1 - Starting RGB color {r, g, b}
     * @param {object} color2 - Ending RGB color {r, g, b}
     * @param {number} factor - Interpolation factor (0-1)
     * @returns {object} Interpolated RGB color
     */
    static interpolateColor(color1, color2, factor) {
        // Clamp factor to 0-1 range
        factor = Math.max(0, Math.min(1, factor));
        
        const r = Math.round(color1.r + (color2.r - color1.r) * factor);
        const g = Math.round(color1.g + (color2.g - color1.g) * factor);
        const b = Math.round(color1.b + (color2.b - color1.b) * factor);
        
        return { r, g, b };
    }
    
    /**
     * Generate all color variations (shades, tints, tones) at once
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of steps for each variation type
     * @returns {object} Object containing shades, tints, and tones arrays
     */
    static generateAllVariations(baseColor, steps) {
        return {
            shades: this.generateShades(baseColor, steps),
            tints: this.generateTints(baseColor, steps),
            tones: this.generateTones(baseColor, steps)
        };
    }
    
    /**
     * Generate a smooth gradient between two colors
     * @param {object} startColor - Starting RGB color {r, g, b}
     * @param {object} endColor - Ending RGB color {r, g, b}
     * @param {number} steps - Number of gradient steps
     * @returns {array} Array of RGB color objects forming a gradient
     */
    static generateGradient(startColor, endColor, steps) {
        if (!startColor || !endColor || steps < 2) {
            return [];
        }
        
        const gradient = [];
        
        for (let i = 0; i < steps; i++) {
            const factor = i / (steps - 1);
            const color = this.interpolateColor(startColor, endColor, factor);
            gradient.push(color);
        }
        
        return gradient;
    }
    
    /**
     * Generate complementary color variations
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of steps for variations
     * @returns {object} Object with complementary color variations
     */
    static generateComplementaryVariations(baseColor, steps) {
        // Convert to HSL to find complementary color
        const hsl = ColorConverter.rgbToHsl(baseColor.r, baseColor.g, baseColor.b);
        const complementaryHue = (hsl.h + 180) % 360;
        const complementaryRgb = ColorConverter.hslToRgb(complementaryHue, hsl.s, hsl.l);
        
        return {
            original: this.generateAllVariations(baseColor, steps),
            complementary: this.generateAllVariations(complementaryRgb, steps)
        };
    }
    
    /**
     * Generate analogous color variations (colors adjacent on color wheel)
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of steps for variations
     * @param {number} hueShift - Degrees to shift hue for analogous colors (default: 30)
     * @returns {object} Object with analogous color variations
     */
    static generateAnalogousVariations(baseColor, steps, hueShift = 30) {
        const hsl = ColorConverter.rgbToHsl(baseColor.r, baseColor.g, baseColor.b);
        
        const analogous1Hue = (hsl.h + hueShift) % 360;
        const analogous2Hue = (hsl.h - hueShift + 360) % 360;
        
        const analogous1Rgb = ColorConverter.hslToRgb(analogous1Hue, hsl.s, hsl.l);
        const analogous2Rgb = ColorConverter.hslToRgb(analogous2Hue, hsl.s, hsl.l);
        
        return {
            original: this.generateAllVariations(baseColor, steps),
            analogous1: this.generateAllVariations(analogous1Rgb, steps),
            analogous2: this.generateAllVariations(analogous2Rgb, steps)
        };
    }
    
    /**
     * Generate triadic color variations (colors evenly spaced on color wheel)
     * @param {object} baseColor - RGB color object {r, g, b}
     * @param {number} steps - Number of steps for variations
     * @returns {object} Object with triadic color variations
     */
    static generateTriadicVariations(baseColor, steps) {
        const hsl = ColorConverter.rgbToHsl(baseColor.r, baseColor.g, baseColor.b);
        
        const triadic1Hue = (hsl.h + 120) % 360;
        const triadic2Hue = (hsl.h + 240) % 360;
        
        const triadic1Rgb = ColorConverter.hslToRgb(triadic1Hue, hsl.s, hsl.l);
        const triadic2Rgb = ColorConverter.hslToRgb(triadic2Hue, hsl.s, hsl.l);
        
        return {
            original: this.generateAllVariations(baseColor, steps),
            triadic1: this.generateAllVariations(triadic1Rgb, steps),
            triadic2: this.generateAllVariations(triadic2Rgb, steps)
        };
    }
}