/**
 * ColorConverter - Handles conversion between different color formats
 * Supports HEX, RGB, HSL, and HSV color formats
 */
class ColorConverter {
    /**
     * Convert HEX color to RGB
     * @param {string} hex - HEX color (e.g., "#ff0000" or "ff0000")
     * @returns {object} RGB object {r, g, b} or null if invalid
     */
    static hexToRgb(hex) {
        // Remove # if present and validate
        const cleanHex = hex.replace('#', '');
        
        // Handle 3-digit hex (e.g., "f00" -> "ff0000")
        let fullHex = cleanHex;
        if (cleanHex.length === 3) {
            fullHex = cleanHex.split('').map(char => char + char).join('');
        }
        
        // Validate hex format
        if (!/^[0-9A-Fa-f]{6}$/.test(fullHex)) {
            return null;
        }
        
        const r = parseInt(fullHex.substr(0, 2), 16);
        const g = parseInt(fullHex.substr(2, 2), 16);
        const b = parseInt(fullHex.substr(4, 2), 16);
        
        return { r, g, b };
    }
    
    /**
     * Convert RGB to HEX
     * @param {number} r - Red (0-255)
     * @param {number} g - Green (0-255)
     * @param {number} b - Blue (0-255)
     * @returns {string} HEX color with # prefix
     */
    static rgbToHex(r, g, b) {
        // Clamp values to 0-255 range
        r = Math.max(0, Math.min(255, Math.round(r)));
        g = Math.max(0, Math.min(255, Math.round(g)));
        b = Math.max(0, Math.min(255, Math.round(b)));
        
        const toHex = (n) => {
            const hex = n.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };
        
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }
    
    /**
     * Convert RGB to HSL
     * @param {number} r - Red (0-255)
     * @param {number} g - Green (0-255)
     * @param {number} b - Blue (0-255)
     * @returns {object} HSL object {h, s, l}
     */
    static rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        
        if (max === min) {
            h = s = 0; // achromatic
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        
        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }
    
    /**
     * Convert HSL to RGB
     * @param {number} h - Hue (0-360)
     * @param {number} s - Saturation (0-100)
     * @param {number} l - Lightness (0-100)
     * @returns {object} RGB object {r, g, b}
     */
    static hslToRgb(h, s, l) {
        h = ((h % 360) + 360) % 360; // Normalize hue to 0-360
        s = Math.max(0, Math.min(100, s)) / 100;
        l = Math.max(0, Math.min(100, l)) / 100;
        
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = l - c / 2;
        
        let r, g, b;
        
        if (0 <= h && h < 60) {
            r = c; g = x; b = 0;
        } else if (60 <= h && h < 120) {
            r = x; g = c; b = 0;
        } else if (120 <= h && h < 180) {
            r = 0; g = c; b = x;
        } else if (180 <= h && h < 240) {
            r = 0; g = x; b = c;
        } else if (240 <= h && h < 300) {
            r = x; g = 0; b = c;
        } else {
            r = c; g = 0; b = x;
        }
        
        return {
            r: Math.round((r + m) * 255),
            g: Math.round((g + m) * 255),
            b: Math.round((b + m) * 255)
        };
    }
    
    /**
     * Convert RGB to HSV
     * @param {number} r - Red (0-255)
     * @param {number} g - Green (0-255)
     * @param {number} b - Blue (0-255)
     * @returns {object} HSV object {h, s, v}
     */
    static rgbToHsv(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const diff = max - min;
        
        let h = 0;
        const s = max === 0 ? 0 : diff / max;
        const v = max;
        
        if (diff !== 0) {
            switch (max) {
                case r: h = ((g - b) / diff) % 6; break;
                case g: h = (b - r) / diff + 2; break;
                case b: h = (r - g) / diff + 4; break;
            }
            h *= 60;
            if (h < 0) h += 360;
        }
        
        return {
            h: Math.round(h),
            s: Math.round(s * 100),
            v: Math.round(v * 100)
        };
    }
    
    /**
     * Convert HSV to RGB
     * @param {number} h - Hue (0-360)
     * @param {number} s - Saturation (0-100)
     * @param {number} v - Value (0-100)
     * @returns {object} RGB object {r, g, b}
     */
    static hsvToRgb(h, s, v) {
        h = ((h % 360) + 360) % 360; // Normalize hue to 0-360
        s = Math.max(0, Math.min(100, s)) / 100;
        v = Math.max(0, Math.min(100, v)) / 100;
        
        const c = v * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = v - c;
        
        let r, g, b;
        
        if (0 <= h && h < 60) {
            r = c; g = x; b = 0;
        } else if (60 <= h && h < 120) {
            r = x; g = c; b = 0;
        } else if (120 <= h && h < 180) {
            r = 0; g = c; b = x;
        } else if (180 <= h && h < 240) {
            r = 0; g = x; b = c;
        } else if (240 <= h && h < 300) {
            r = x; g = 0; b = c;
        } else {
            r = c; g = 0; b = x;
        }
        
        return {
            r: Math.round((r + m) * 255),
            g: Math.round((g + m) * 255),
            b: Math.round((b + m) * 255)
        };
    }
    
    /**
     * Validate color format and return normalized color object
     * @param {string} color - Color in any supported format
     * @param {string} format - Expected format ('hex', 'rgb', 'hsl', 'hsv')
     * @returns {object|null} Normalized color object or null if invalid
     */
    static validateColor(color, format) {
        if (!color || typeof color !== 'string') {
            return null;
        }
        
        const trimmed = color.trim().toLowerCase();
        
        switch (format) {
            case 'hex':
                return this.validateHex(trimmed);
            case 'rgb':
                return this.validateRgb(trimmed);
            case 'hsl':
                return this.validateHsl(trimmed);
            case 'hsv':
                return this.validateHsv(trimmed);
            default:
                // Try to auto-detect format
                return this.autoDetectFormat(trimmed);
        }
    }
    
    /**
     * Validate HEX color format
     * @param {string} hex - HEX color string
     * @returns {object|null} RGB object or null if invalid
     */
    static validateHex(hex) {
        const cleanHex = hex.replace('#', '');
        if (/^[0-9A-Fa-f]{3}$|^[0-9A-Fa-f]{6}$/.test(cleanHex)) {
            return this.hexToRgb('#' + cleanHex);
        }
        return null;
    }
    
    /**
     * Validate RGB color format
     * @param {string} rgb - RGB color string (e.g., "rgb(255, 0, 0)")
     * @returns {object|null} RGB object or null if invalid
     */
    static validateRgb(rgb) {
        const match = rgb.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
        if (match) {
            const r = parseInt(match[1]);
            const g = parseInt(match[2]);
            const b = parseInt(match[3]);
            
            if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255) {
                return { r, g, b };
            }
        }
        return null;
    }
    
    /**
     * Validate HSL color format
     * @param {string} hsl - HSL color string (e.g., "hsl(120, 50%, 50%)")
     * @returns {object|null} RGB object or null if invalid
     */
    static validateHsl(hsl) {
        const match = hsl.match(/hsl\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*\)/);
        if (match) {
            const h = parseInt(match[1]);
            const s = parseInt(match[2]);
            const l = parseInt(match[3]);
            
            if (h >= 0 && h <= 360 && s >= 0 && s <= 100 && l >= 0 && l <= 100) {
                return this.hslToRgb(h, s, l);
            }
        }
        return null;
    }
    
    /**
     * Validate HSV color format
     * @param {string} hsv - HSV color string (e.g., "hsv(120, 50%, 50%)")
     * @returns {object|null} RGB object or null if invalid
     */
    static validateHsv(hsv) {
        const match = hsv.match(/hsv\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*\)/);
        if (match) {
            const h = parseInt(match[1]);
            const s = parseInt(match[2]);
            const v = parseInt(match[3]);
            
            if (h >= 0 && h <= 360 && s >= 0 && s <= 100 && v >= 0 && v <= 100) {
                return this.hsvToRgb(h, s, v);
            }
        }
        return null;
    }
    
    /**
     * Auto-detect color format and convert to RGB
     * @param {string} color - Color string in unknown format
     * @returns {object|null} RGB object or null if invalid
     */
    static autoDetectFormat(color) {
        // Try HEX first
        if (color.startsWith('#') || /^[0-9A-Fa-f]{3,6}$/.test(color)) {
            return this.validateHex(color);
        }
        
        // Try RGB
        if (color.startsWith('rgb(')) {
            return this.validateRgb(color);
        }
        
        // Try HSL
        if (color.startsWith('hsl(')) {
            return this.validateHsl(color);
        }
        
        // Try HSV
        if (color.startsWith('hsv(')) {
            return this.validateHsv(color);
        }
        
        return null;
    }
}