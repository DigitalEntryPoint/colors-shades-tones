/**
 * Test Suite for Enhanced Color Tool
 * Unit tests for color conversion and generation functionality
 */

class ColorToolTests {
    constructor() {
        this.testResults = [];
        this.passedTests = 0;
        this.failedTests = 0;
    }
    
    /**
     * Run all tests
     */
    runAllTests() {
        console.log('🧪 Starting Enhanced Color Tool Test Suite...\n');
        
        this.testColorConverter();
        this.testColorGenerator();
        this.testLightnessSteps();
        this.testColorManager();
        
        this.displayResults();
    }
    
    /**
     * Test ColorConverter methods
     */
    testColorConverter() {
        console.log('Testing ColorConverter...');
        
        // Test HEX to RGB conversion
        this.test('HEX to RGB - Standard', () => {
            const result = ColorConverter.hexToRgb('#ff0000');
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('HEX to RGB - Short format', () => {
            const result = ColorConverter.hexToRgb('#f00');
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('HEX to RGB - Without hash', () => {
            const result = ColorConverter.hexToRgb('00ff00');
            return result && result.r === 0 && result.g === 255 && result.b === 0;
        });
        
        this.test('HEX to RGB - Invalid format', () => {
            const result = ColorConverter.hexToRgb('invalid');
            return result === null;
        });
        
        // Test RGB to HEX conversion
        this.test('RGB to HEX - Standard', () => {
            const result = ColorConverter.rgbToHex(255, 0, 0);
            return result === '#ff0000';
        });
        
        this.test('RGB to HEX - Clamping', () => {
            const result = ColorConverter.rgbToHex(300, -10, 128);
            return result === '#ff0080';
        });
        
        // Test RGB to HSL conversion
        this.test('RGB to HSL - Red', () => {
            const result = ColorConverter.rgbToHsl(255, 0, 0);
            return result && result.h === 0 && result.s === 100 && result.l === 50;
        });
        
        this.test('RGB to HSL - Green', () => {
            const result = ColorConverter.rgbToHsl(0, 255, 0);
            return result && result.h === 120 && result.s === 100 && result.l === 50;
        });
        
        this.test('RGB to HSL - Blue', () => {
            const result = ColorConverter.rgbToHsl(0, 0, 255);
            return result && result.h === 240 && result.s === 100 && result.l === 50;
        });
        
        this.test('RGB to HSL - Gray', () => {
            const result = ColorConverter.rgbToHsl(128, 128, 128);
            return result && result.h === 0 && result.s === 0 && result.l === 50;
        });
        
        // Test HSL to RGB conversion
        this.test('HSL to RGB - Red', () => {
            const result = ColorConverter.hslToRgb(0, 100, 50);
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('HSL to RGB - Green', () => {
            const result = ColorConverter.hslToRgb(120, 100, 50);
            return result && result.r === 0 && result.g === 255 && result.b === 0;
        });
        
        // Test RGB to HSV conversion
        this.test('RGB to HSV - Red', () => {
            const result = ColorConverter.rgbToHsv(255, 0, 0);
            return result && result.h === 0 && result.s === 100 && result.v === 100;
        });
        
        this.test('RGB to HSV - White', () => {
            const result = ColorConverter.rgbToHsv(255, 255, 255);
            return result && result.h === 0 && result.s === 0 && result.v === 100;
        });
        
        // Test HSV to RGB conversion
        this.test('HSV to RGB - Red', () => {
            const result = ColorConverter.hsvToRgb(0, 100, 100);
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        // Test color validation
        this.test('Validate HEX - Valid', () => {
            const result = ColorConverter.validateHex('#ff0000');
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('Validate RGB - Valid', () => {
            const result = ColorConverter.validateRgb('rgb(255, 0, 0)');
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('Validate HSL - Valid', () => {
            const result = ColorConverter.validateHsl('hsl(0, 100%, 50%)');
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('Auto-detect format - HEX', () => {
            const result = ColorConverter.autoDetectFormat('#ff0000');
            return result && result.r === 255 && result.g === 0 && result.b === 0;
        });
        
        this.test('Auto-detect format - RGB', () => {
            const result = ColorConverter.autoDetectFormat('rgb(0, 255, 0)');
            return result && result.r === 0 && result.g === 255 && result.b === 0;
        });
    }
    
    /**
     * Test ColorGenerator methods
     */
    testColorGenerator() {
        console.log('Testing ColorGenerator...');
        
        const baseColor = { r: 128, g: 128, b: 128 }; // Gray
        
        // Test shade generation
        this.test('Generate shades - Count', () => {
            const shades = ColorGenerator.generateShades(baseColor, 5);
            return shades.length === 5;
        });
        
        this.test('Generate shades - First is original', () => {
            const shades = ColorGenerator.generateShades(baseColor, 5);
            return shades[0].r === 128 && shades[0].g === 128 && shades[0].b === 128;
        });
        
        this.test('Generate shades - Last is black', () => {
            const shades = ColorGenerator.generateShades(baseColor, 5);
            const last = shades[shades.length - 1];
            return last.r === 0 && last.g === 0 && last.b === 0;
        });
        
        // Test tint generation
        this.test('Generate tints - Count', () => {
            const tints = ColorGenerator.generateTints(baseColor, 5);
            return tints.length === 5;
        });
        
        this.test('Generate tints - First is original', () => {
            const tints = ColorGenerator.generateTints(baseColor, 5);
            return tints[0].r === 128 && tints[0].g === 128 && tints[0].b === 128;
        });
        
        this.test('Generate tints - Last is white', () => {
            const tints = ColorGenerator.generateTints(baseColor, 5);
            const last = tints[tints.length - 1];
            return last.r === 255 && last.g === 255 && last.b === 255;
        });
        
        // Test tone generation
        this.test('Generate tones - Count', () => {
            const tones = ColorGenerator.generateTones(baseColor, 5);
            return tones.length === 5;
        });
        
        this.test('Generate tones - First is original', () => {
            const tones = ColorGenerator.generateTones(baseColor, 5);
            return tones[0].r === 128 && tones[0].g === 128 && tones[0].b === 128;
        });
        
        // Test color interpolation
        this.test('Color interpolation - Midpoint', () => {
            const color1 = { r: 0, g: 0, b: 0 };
            const color2 = { r: 255, g: 255, b: 255 };
            const result = ColorGenerator.interpolateColor(color1, color2, 0.5);
            return result.r === 128 && result.g === 128 && result.b === 128;
        });
        
        this.test('Color interpolation - Start point', () => {
            const color1 = { r: 100, g: 150, b: 200 };
            const color2 = { r: 200, g: 100, b: 50 };
            const result = ColorGenerator.interpolateColor(color1, color2, 0);
            return result.r === 100 && result.g === 150 && result.b === 200;
        });
        
        this.test('Color interpolation - End point', () => {
            const color1 = { r: 100, g: 150, b: 200 };
            const color2 = { r: 200, g: 100, b: 50 };
            const result = ColorGenerator.interpolateColor(color1, color2, 1);
            return result.r === 200 && result.g === 100 && result.b === 50;
        });
        
        // Test all variations generation
        this.test('Generate all variations - Structure', () => {
            const variations = ColorGenerator.generateAllVariations(baseColor, 3);
            return variations.shades && variations.tints && variations.tones &&
                   variations.shades.length === 3 && variations.tints.length === 3 && variations.tones.length === 3;
        });
        
        // Test gradient generation
        this.test('Generate gradient - Count', () => {
            const color1 = { r: 255, g: 0, b: 0 };
            const color2 = { r: 0, g: 0, b: 255 };
            const gradient = ColorGenerator.generateGradient(color1, color2, 5);
            return gradient.length === 5;
        });
        
        // Test edge cases
        this.test('Generate shades - Invalid input', () => {
            const shades = ColorGenerator.generateShades(null, 5);
            return shades.length === 0;
        });
        
        this.test('Generate shades - Zero steps', () => {
            const shades = ColorGenerator.generateShades(baseColor, 0);
            return shades.length === 0;
        });
    }
    
    /**
     * Test LightnessSteps system
     */
    testLightnessSteps() {
        console.log('Testing LightnessSteps...');
        
        // Test initialization
        this.test('LightnessSteps - Initialization', () => {
            const lightnessSteps = new LightnessSteps();
            return lightnessSteps.getCurrentConfiguration() !== null;
        });
        
        // Test Material Design configuration
        this.test('LightnessSteps - Material Design steps', () => {
            const lightnessSteps = new LightnessSteps();
            lightnessSteps.setConfiguration('material-design');
            const steps = lightnessSteps.getLightnessSteps();
            return steps.length === 11 && steps[0] === 0 && steps[10] === 100;
        });
        
        // Test Adobe Spectrum configuration
        this.test('LightnessSteps - Adobe Spectrum steps', () => {
            const lightnessSteps = new LightnessSteps();
            lightnessSteps.setConfiguration('adobe-spectrum');
            const steps = lightnessSteps.getLightnessSteps();
            return steps.length === 15 && steps[0] === 0 && steps[14] === 100;
        });
        
        // Test custom linear configuration
        this.test('LightnessSteps - Custom linear steps', () => {
            const lightnessSteps = new LightnessSteps();
            lightnessSteps.setConfiguration('custom-linear');
            const steps = lightnessSteps.getLightnessSteps(5);
            return steps.length === 5 && steps[0] === 0 && steps[4] === 100;
        });
        
        // Test color generation by lightness
        this.test('LightnessSteps - Color generation', () => {
            const lightnessSteps = new LightnessSteps();
            const baseColor = { r: 128, g: 128, b: 128 };
            const shades = lightnessSteps.generateColorsByLightness(baseColor, 'shades', 5);
            return shades.length === 5 && Array.isArray(shades);
        });
        
        // Test configuration validation
        this.test('LightnessSteps - Configuration validation', () => {
            const lightnessSteps = new LightnessSteps();
            const validConfig = {
                id: 'test-config',
                name: 'Test Config',
                steps: [0, 50, 100],
                maxSteps: 3,
                type: 'custom'
            };
            const validation = lightnessSteps.validateConfiguration(validConfig);
            return validation.isValid === true;
        });
        
        // Test invalid configuration
        this.test('LightnessSteps - Invalid configuration', () => {
            const lightnessSteps = new LightnessSteps();
            const invalidConfig = {
                id: 'test-config',
                // Missing required fields
            };
            const validation = lightnessSteps.validateConfiguration(invalidConfig);
            return validation.isValid === false && validation.errors.length > 0;
        });
    }
    
    /**
     * Test ColorManager methods
     */
    testColorManager() {
        console.log('Testing ColorManager...');
        
        // Test initialization
        this.test('ColorManager - Initialization', () => {
            const manager = new ColorManager();
            return manager.currentColor !== null && manager.steps === 9;
        });
        
        this.test('ColorManager - Set color from HEX', () => {
            const manager = new ColorManager();
            const success = manager.setColor('#ff0000', 'hex');
            return success && manager.currentColor.r === 255;
        });
        
        this.test('ColorManager - Get color as HEX', () => {
            const manager = new ColorManager();
            manager.setColor('#ff0000', 'hex');
            const hex = manager.getColor('hex');
            return hex === '#ff0000';
        });
        
        this.test('ColorManager - Get color as RGB string', () => {
            const manager = new ColorManager();
            manager.setColor('#ff0000', 'hex');
            const rgb = manager.getColor('rgb');
            return rgb === 'rgb(255, 0, 0)';
        });
        
        this.test('ColorManager - Set steps', () => {
            const manager = new ColorManager();
            manager.setSteps(15);
            return manager.getSteps() === 15;
        });
        
        this.test('ColorManager - Steps clamping', () => {
            const manager = new ColorManager();
            manager.setSteps(25); // Above max
            return manager.getSteps() === 20;
        });
        
        this.test('ColorManager - Steps clamping minimum', () => {
            const manager = new ColorManager();
            manager.setSteps(1); // Below min
            return manager.getSteps() === 3;
        });
        
        this.test('ColorManager - Validate valid input', () => {
            const manager = new ColorManager();
            const validation = manager.validateInput('#ff0000');
            return validation.isValid === true && validation.color !== null;
        });
        
        this.test('ColorManager - Validate invalid input', () => {
            const manager = new ColorManager();
            const validation = manager.validateInput('invalid');
            return validation.isValid === false && validation.error !== null;
        });
        
        this.test('ColorManager - Get color info', () => {
            const manager = new ColorManager();
            manager.setColor('#ff0000', 'hex');
            const info = manager.getColorInfo();
            return info && info.hex === '#ff0000' && info.rgbString === 'rgb(255, 0, 0)';
        });
        
        this.test('ColorManager - Generate random color', () => {
            const manager = new ColorManager();
            const randomColor = manager.generateRandomColor();
            return randomColor && randomColor.r >= 0 && randomColor.r <= 255 &&
                   randomColor.g >= 0 && randomColor.g <= 255 &&
                   randomColor.b >= 0 && randomColor.b <= 255;
        });
        
        this.test('ColorManager - Set selected color', () => {
            const manager = new ColorManager();
            const testColor = { r: 100, g: 150, b: 200 };
            const success = manager.setSelectedColor(testColor);
            return success && manager.selectedColor.r === 100;
        });
        
        this.test('ColorManager - Get variations', () => {
            const manager = new ColorManager();
            const variations = manager.getVariations();
            return variations && variations.shades && variations.tints && variations.tones;
        });
        
        this.test('ColorManager - Reset', () => {
            const manager = new ColorManager();
            manager.setColor('#000000', 'hex');
            manager.setSteps(15);
            manager.reset();
            return manager.getColor('hex') === '#d1ed4b' && manager.getSteps() === 9;
        });
        
        // Test lightness steps integration
        this.test('ColorManager - Lightness steps configuration', () => {
            const manager = new ColorManager();
            const success = manager.setLightnessStepsConfiguration('material-design');
            return success === true;
        });
        
        this.test('ColorManager - Get lightness configurations', () => {
            const manager = new ColorManager();
            const configs = manager.getLightnessStepsConfigurations();
            return Array.isArray(configs) && configs.length >= 3;
        });
        
        this.test('ColorManager - Max steps with lightness system', () => {
            const manager = new ColorManager();
            manager.setLightnessStepsConfiguration('material-design');
            const maxSteps = manager.getMaxSteps();
            return maxSteps === 11;
        });
        
        this.test('ColorManager - Max steps with custom linear', () => {
            const manager = new ColorManager();
            manager.setLightnessStepsConfiguration('custom-linear');
            const maxSteps = manager.getMaxSteps();
            return maxSteps === 25;
        });
        
        this.test('ColorManager - Steps clamping with lightness system', () => {
            const manager = new ColorManager();
            manager.setLightnessStepsConfiguration('material-design');
            manager.setSteps(20); // Above Material Design max
            return manager.getSteps() === 11;
        });
        
        // Test intermediate colors calculation
        this.test('ColorManager - Intermediate colors calculation', () => {
            const manager = new ColorManager();
            manager.setSteps(9); // 9 total = 6 intermediate
            const totalSteps = manager.getSteps();
            const intermediateCount = Math.max(0, totalSteps - 3);
            return intermediateCount === 6;
        });
        
        this.test('ColorManager - Minimum intermediate colors', () => {
            const manager = new ColorManager();
            manager.setSteps(3); // 3 total = 0 intermediate
            const totalSteps = manager.getSteps();
            const intermediateCount = Math.max(0, totalSteps - 3);
            return intermediateCount === 0;
        });
    }
    
    /**
     * Run a single test
     * @param {string} name - Test name
     * @param {function} testFunction - Test function that returns boolean
     */
    test(name, testFunction) {
        try {
            const result = testFunction();
            if (result) {
                console.log(`✅ ${name}`);
                this.testResults.push({ name, passed: true, error: null });
                this.passedTests++;
            } else {
                console.log(`❌ ${name} - Test returned false`);
                this.testResults.push({ name, passed: false, error: 'Test returned false' });
                this.failedTests++;
            }
        } catch (error) {
            console.log(`❌ ${name} - Error: ${error.message}`);
            this.testResults.push({ name, passed: false, error: error.message });
            this.failedTests++;
        }
    }
    
    /**
     * Display test results summary
     */
    displayResults() {
        console.log('\n📊 Test Results Summary:');
        console.log(`Total Tests: ${this.testResults.length}`);
        console.log(`✅ Passed: ${this.passedTests}`);
        console.log(`❌ Failed: ${this.failedTests}`);
        console.log(`Success Rate: ${((this.passedTests / this.testResults.length) * 100).toFixed(1)}%`);
        
        if (this.failedTests > 0) {
            console.log('\n❌ Failed Tests:');
            this.testResults
                .filter(result => !result.passed)
                .forEach(result => {
                    console.log(`  - ${result.name}: ${result.error}`);
                });
        }
        
        console.log('\n🧪 Test Suite Complete');
    }
    
    /**
     * Get test results for external use
     * @returns {object} Test results summary
     */
    getResults() {
        return {
            total: this.testResults.length,
            passed: this.passedTests,
            failed: this.failedTests,
            successRate: (this.passedTests / this.testResults.length) * 100,
            details: this.testResults
        };
    }
}

// Auto-run tests if this file is loaded directly
if (typeof window !== 'undefined' && window.location.search.includes('test=true')) {
    document.addEventListener('DOMContentLoaded', () => {
        const testSuite = new ColorToolTests();
        testSuite.runAllTests();
        
        // Make results available globally
        window.testResults = testSuite.getResults();
    });
}

// Export for manual testing
if (typeof window !== 'undefined') {
    window.ColorToolTests = ColorToolTests;
}