// script.js

document.addEventListener('DOMContentLoaded', function() {
    // --- DOM Elements ---
    // Buttons
    const generateBtn = document.getElementById('generateBtn');
    const regenerateBtn = document.getElementById('regenerateBtn');
    const randomizeAllBtn = document.getElementById('randomizeAllBtn');
    const randomizeCoreBtn = document.getElementById('randomizeCoreBtn');
    const randomizeStyleBtn = document.getElementById('randomizeStyleBtn');
    const randomizeAdvancedBtn = document.getElementById('randomizeAdvancedBtn');
    const enhanceBtn = document.getElementById('enhanceBtn');
    const savePresetBtn = document.getElementById('savePresetBtn');
    const copyAllBtn = document.getElementById('copyAllBtn');

    // Image to prompt elements
    const imageDropZone = document.getElementById('imageDropZone');
    const imageInput = document.getElementById('imageInput');
    const analyzeImageBtn = document.getElementById('analyzeImageBtn');
    const applyImageInsightsBtn = document.getElementById('applyImageInsightsBtn');
    const autoApplyImageInsightsToggle = document.getElementById('autoApplyImageInsights');
    const imagePreview = document.getElementById('imagePreview');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const imageInfo = document.getElementById('imageInfo');
    const imageInsightsPanel = document.getElementById('imageInsightsPanel');
    const colorPaletteContainer = document.getElementById('colorPalette');
    const imageInsightsList = document.getElementById('imageInsightsList');
    const analysisSummary = document.getElementById('analysisSummary');

    // Inputs & Selects
    const loadPresetSelect = document.getElementById('loadPresetSelect');
    const presetNameInput = document.getElementById('presetName');

    // Containers & Other Elements
    const resultsSection = document.getElementById('results');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const settingsContainer = document.getElementById('settingsContainer');
    const presetSection = document.getElementById('presetSection'); // Needed for dark mode border adjustments
    const darkModeLabel = document.getElementById('darkModeLabel');

    // Input Fields (grouped for easier access in preset handling and generation)
    // This object maps logical names to their corresponding DOM elements.
    const inputFields = {
        subject: document.getElementById('subject'),
        subjectDesc: document.getElementById('subject-desc'),
        environment: document.getElementById('environment'),
        action: document.getElementById('action'),
        style: document.getElementById('style'),
        customStyle: document.getElementById('customStyle'),
        lighting: document.getElementById('lighting'),
        composition: document.getElementById('composition'),
        colors: document.getElementById('colors'),
        mood: document.getElementById('mood'),
        textures: document.getElementById('textures'),
        artists: document.getElementById('artists'),
        resolution: document.getElementById('resolution'),
        render: document.getElementById('render'),
        negativePrompt: document.getElementById('negativePrompt'),
        promptSuffix: document.getElementById('promptSuffix'),
        videoPrompt: document.getElementById('videoPrompt'), // Checkbox
        highDetail: document.getElementById('highDetail'),     // Checkbox
    };

    // --- Image analysis state ---
    let loadedImageElement = null;
    let latestImageAnalysis = null;
    let lastUploadedFileName = '';

    // --- Component Libraries (for randomization and generation) ---
    // These arrays provide sample data used for randomizing fields and constructing prompts.
    const sampleValues = {
        subjects: ["cyberpunk hacker", "mystical forest spirit", "steampunk airship captain", "post-apocalyptic scavenger", "renaissance alchemist", "futuristic neon samurai", "ancient golem guardian", "celestial cartographer", "dream weaver", "bio-luminescent jellyfish queen"],
        environments: ["neon-lit Tokyo alleyway", "ancient overgrown ruins", "floating sky city", "underground cybernetic lab", "Victorian-era library", "alien desert landscape", "crystal cave system", "submerged Atlantis", "clockwork dimension", "nebula garden"],
        actions: ["casting a powerful spell", "hacking into a mainframe", "steering through a storm", "negotiating with a rogue AI", "discovering an ancient artifact", "battling a shadow creature", "painting a cosmic mural", "leading an expedition", "meditating under twin moons", "building a time machine"],
        textures: ["weathered brass, cracked leather, frosted glass", "polished chrome, glowing circuits, liquid metal", "hand-carved wood, stained parchment, candle wax", "rusted iron, cracked concrete, neon reflections", "silk brocade, tarnished silver, obsidian shards", "bioluminescent fungi, iridescent scales, woven starlight"],
        customStyles: ["vintage sci-fi poster art", "gritty neo-noir comic book style", "ethereal watercolor dreamscape", "bold art deco illustration", "pixel art adventure game scene", "claymation diorama"],
        negativePrompts: ["blurry, low quality, text, watermark", "ugly, disfigured, extra limbs", "poorly drawn hands, mutated faces", "boring, flat, oversaturated"],
        promptSuffixes: ["--ar 16:9", "--ar 9:16", "--style raw", "--chaos 50", "(masterpiece:1.3), (best quality:1.2)", "--v 6.0"]
    };

    // Additional descriptive words and phrases for prompt generation
    const descriptors = ["intricately detailed", "hyper-realistic", "exquisitely rendered", "masterfully composed", "visually striking", "breathtaking", "technically impressive", "professionally lit", "carefully framed", "ultra-high definition", "razor-sharp", "meticulously crafted", "stunningly beautiful", "award-winning", "museum quality"];
    const cameraTerms = ["shot on 85mm lens", "captured with cinematic lighting", "using shallow depth of field", "with dramatic chiaroscuro", "featuring dynamic composition", "with perfect symmetry", "using anamorphic lens flares", "with meticulous attention to detail", "shot on ARRI Alexa", "using Cooke anamorphic lenses", "with beautiful bokeh", "using natural lighting", "with studio-quality lighting", "shot on medium format", "with perfect exposure"];
    const artReferences = ["inspired by Studio Ghibli", "reminiscent of Moebius illustrations", "with a touch of Beksinski", "evoking Zdzisław Beksiński's style", "in the manner of Greg Rutkowski", "inspired by Hayao Miyazaki", "with Artgerm's vibrant colors", "in the style of Alphonse Mucha", "reminiscent of Van Gogh's brushwork", "inspired by Caravaggio's lighting", "with Klimt's decorative elements", "in the style of H.R. Giger", "inspired by Simon Stålenhag", "with Loish's vibrant colors", "in the style of Norman Rockwell"];
    const videoTerms = ["smooth camera movement", "cinematic slow motion", "dynamic tracking shot", "steady glidecam footage", "professional drone cinematography", "fluid motion blur", "seamless transitions between scenes", "with parallax effects", "with beautiful camera choreography", "featuring cinematic camera angles", "with dynamic camera moves", "using Steadicam stabilization", "with dramatic dolly zooms", "featuring sweeping crane shots", "with immersive first-person perspective"];
    const textureKeywords = ["with intricate surface details", "featuring realistic material textures", "with visible brush strokes", "showing detailed fabric textures", "with realistic skin pores", "featuring detailed weathering", "with beautiful water reflections", "showing realistic metal patina", "with intricate carved details", "featuring realistic subsurface scattering", "with detailed wood grain", "showing realistic stone texture", "with beautiful glass refraction", "featuring realistic fur details", "with intricate embroidery patterns"];
    const postProcessing = ["professional color grading", "studio quality post-processing", "meticulous attention to detail", "perfectly balanced composition", "with subtle film grain", "featuring cinematic color grading", "with professional retouching", "using advanced compositing techniques", "with HDR enhancement", "featuring depth of field effects", "with professional sharpening", "using advanced denoising", "with beautiful glow effects", "featuring subtle vignetting", "with professional tone mapping"];

    // --- Dark Mode Logic ---
    /**
     * Applies or removes dark mode classes based on the isDark flag.
     * @param {boolean} isDark - True to enable dark mode, false to disable.
     */
    function applyDarkMode(isDark) {
        const htmlElement = document.documentElement;
        if (isDark) {
            htmlElement.classList.add('dark');
            // Adjust container styles for dark mode (using CSS variables or direct class manipulation)
            // Example assumes CSS handles most changes via `html.dark` selector
            settingsContainer.classList.remove('bg-gray-50', 'border-gray-200'); // Remove light mode specific classes if needed
            settingsContainer.classList.add('bg-dark-800', 'border-dark-700'); // Add dark mode specific classes if needed
            darkModeLabel.textContent = 'Dark Mode';
        } else {
            htmlElement.classList.remove('dark');
            // Adjust container styles for light mode
            settingsContainer.classList.remove('bg-dark-800', 'border-dark-700');
            settingsContainer.classList.add('bg-gray-50', 'border-gray-200');
            darkModeLabel.textContent = 'Light Mode';
        }
        // Update dynamically generated tags (call after applying mode)
        updateDynamicTagStyles();
    }

    /**
     * Updates the classes for dynamically generated tags based on the current mode.
     */
     function updateDynamicTagStyles() {
        const isDark = document.documentElement.classList.contains('dark');
        document.querySelectorAll('#results .flex-wrap span').forEach(tag => {
            // Remove previous mode classes first
            tag.classList.remove('bg-dark-700', 'text-dark-200', 'bg-gray-200', 'text-gray-700', 'tag-dynamic');

            // Add current mode classes
            if (isDark) {
                tag.classList.add('bg-dark-700', 'text-dark-200', 'tag-dynamic');
            } else {
                tag.classList.add('bg-gray-200', 'text-gray-700', 'tag-dynamic');
            }
        });
    }


    // Check localStorage for saved dark mode preference on page load
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'enabled') {
        darkModeToggle.checked = true;
        applyDarkMode(true);
    } else if (savedDarkMode === 'disabled') {
        darkModeToggle.checked = false;
        applyDarkMode(false);
    } else { // Default to dark mode if no preference is saved
         darkModeToggle.checked = true;
         applyDarkMode(true);
         localStorage.setItem('darkMode', 'enabled'); // Save the default
    }

    // Add event listener for the dark mode toggle switch
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            applyDarkMode(true);
            localStorage.setItem('darkMode', 'enabled');
        } else {
            applyDarkMode(false);
            localStorage.setItem('darkMode', 'disabled');
        }
    });

    // --- Image Upload & Analysis ---
    if (analysisSummary) {
        analysisSummary.textContent = 'Upload a reference image to unlock automatic suggestions for palette, lighting and mood.';
    }

    if (analyzeImageBtn) analyzeImageBtn.disabled = true;
    if (applyImageInsightsBtn) applyImageInsightsBtn.disabled = true;

    if (imageDropZone && imageInput) {
        const openFileDialog = () => imageInput.click();
        imageDropZone.addEventListener('click', openFileDialog);
        imageDropZone.addEventListener('keypress', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openFileDialog();
            }
        });

        imageInput.addEventListener('change', (event) => {
            const files = event.target.files;
            if (files && files[0]) {
                handleImageFile(files[0]);
            }
        });

        ['dragenter', 'dragover'].forEach(evt => {
            imageDropZone.addEventListener(evt, (event) => {
                event.preventDefault();
                imageDropZone.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(evt => {
            imageDropZone.addEventListener(evt, (event) => {
                event.preventDefault();
                if (evt === 'drop') {
                    const files = event.dataTransfer?.files;
                    if (files && files[0]) {
                        handleImageFile(files[0]);
                    }
                }
                imageDropZone.classList.remove('dragover');
            });
        });
    }

    if (analyzeImageBtn) {
        analyzeImageBtn.addEventListener('click', () => {
            if (!loadedImageElement) {
                alert('Upload an image first to analyse it.');
                return;
            }
            latestImageAnalysis = extractImageInsights(loadedImageElement);
            renderImageInsights(latestImageAnalysis);
            if (autoApplyImageInsightsToggle?.checked) {
                applyImageInsights();
                generatePrompts();
            }
        });
    }

    if (applyImageInsightsBtn) {
        applyImageInsightsBtn.addEventListener('click', () => {
            if (!latestImageAnalysis) {
                alert('Analyse an image first to generate suggestions.');
                return;
            }
            applyImageInsights();
            generatePrompts();
        });
    }

    // --- Event Listeners ---
    generateBtn.addEventListener('click', generatePrompts);
    regenerateBtn.addEventListener('click', generatePrompts); // Regenerate uses the same core logic
    randomizeAllBtn.addEventListener('click', randomizeAllFields);
    randomizeCoreBtn.addEventListener('click', () => randomizeSection('core'));
    randomizeStyleBtn.addEventListener('click', () => randomizeSection('style'));
    randomizeAdvancedBtn.addEventListener('click', () => randomizeSection('advanced'));
    enhanceBtn.addEventListener('click', enhanceDetails);
    savePresetBtn.addEventListener('click', savePreset);
    loadPresetSelect.addEventListener('change', loadPreset);
    copyAllBtn.addEventListener('click', copyAllPrompts);

    // Add event listeners for individual copy buttons within the results section
    resultsSection.addEventListener('click', function(event) {
        const button = event.target.closest('.copy-btn'); // Use event delegation
        if (button) {
            const targetId = button.getAttribute('data-target');
            const textToCopy = document.getElementById(targetId)?.textContent; // Use optional chaining
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const icon = button.querySelector('i');
                    icon.classList.remove('fa-copy', 'far');
                    icon.classList.add('fa-check', 'fas');
                    // Revert icon after 2 seconds
                    setTimeout(() => {
                        icon.classList.remove('fa-check', 'fas');
                        icon.classList.add('fa-copy', 'far');
                    }, 2000);
                }).catch(err => {
                    console.error("Failed to copy text: ", err);
                    alert("Failed to copy text."); // Provide user feedback
                });
            }
        }
    });

    // Logic for custom style input: if typed, clear dropdown; if dropdown selected, clear input.
    inputFields.customStyle.addEventListener('input', () => {
        if (inputFields.customStyle.value.trim() !== '') {
            inputFields.style.value = ''; // Clear dropdown selection
        }
    });
    inputFields.style.addEventListener('change', () => {
        if (inputFields.style.value !== '') {
            inputFields.customStyle.value = ''; // Clear custom input
        }
    });

    // --- Image helper functions ---

    /**
     * Resets the insights panel to its initial state.
     */
    function clearImageInsights() {
        if (colorPaletteContainer) colorPaletteContainer.innerHTML = '';
        if (imageInsightsList) imageInsightsList.innerHTML = '';
        if (imageInsightsPanel) imageInsightsPanel.classList.add('hidden');
        if (analysisSummary) {
            analysisSummary.textContent = 'Upload a reference image to unlock automatic suggestions for palette, lighting and mood.';
        }
        if (applyImageInsightsBtn) applyImageInsightsBtn.disabled = true;
    }

    /**
     * Handles a newly selected image file.
     * @param {File} file - The uploaded image file.
     */
    function handleImageFile(file) {
        if (!file || !file.type.startsWith('image/')) {
            alert('Please choose a valid image file (JPG, PNG, WebP, etc.).');
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                loadedImageElement = img;
                latestImageAnalysis = null;
                lastUploadedFileName = file.name;

                if (imagePreview) {
                    imagePreview.src = event.target.result;
                    imagePreview.classList.remove('hidden');
                }
                if (imagePreviewContainer) {
                    imagePreviewContainer.classList.remove('hidden');
                }
                if (imageDropZone) {
                    imageDropZone.classList.add('has-image');
                }

                const sizeInKB = Math.max(1, Math.round(file.size / 1024));
                if (imageInfo) {
                    imageInfo.textContent = `${file.name} • ${sizeInKB} KB • ${img.width}×${img.height}px`;
                }

                if (analyzeImageBtn) analyzeImageBtn.disabled = false;
                if (applyImageInsightsBtn) applyImageInsightsBtn.disabled = true;
                clearImageInsights();
                if (analysisSummary) {
                    analysisSummary.textContent = 'Image loaded. Click “Analyze Image” to extract prompt suggestions.';
                }
            };
            img.onerror = () => {
                alert('We could not read that image. Try another file.');
            };
            img.src = event.target.result;
        };
        reader.onerror = () => {
            alert('An error occurred while reading the file.');
        };
        reader.readAsDataURL(file);
    }

    /**
     * Applies the latest image analysis suggestions to the prompt inputs.
     */
    function applyImageInsights() {
        if (!latestImageAnalysis) return;

        const {
            paletteOption,
            moodOption,
            lightingSuggestion,
            compositionSuggestion,
            textureSuggestion,
            recommendHighDetail
        } = latestImageAnalysis;

        if (paletteOption) setSelectOption(inputFields.colors, paletteOption);
        if (moodOption) setSelectOption(inputFields.mood, moodOption);
        if (lightingSuggestion) setSelectOption(inputFields.lighting, lightingSuggestion);
        if (compositionSuggestion) setSelectOption(inputFields.composition, compositionSuggestion);
        if (textureSuggestion && inputFields.textures && !inputFields.textures.value) {
            inputFields.textures.value = textureSuggestion;
        }
        if (recommendHighDetail && inputFields.highDetail) {
            inputFields.highDetail.checked = true;
        }

        if (analysisSummary) {
            analysisSummary.textContent = 'Suggestions applied to the prompt controls. Adjust anything before generating to fine-tune the output.';
        }
    }

    /**
     * Populates the insights panel with details from an analysis result.
     * @param {object} analysis - The analysis result.
     */
    function renderImageInsights(analysis) {
        if (!analysis) return;

        if (imageInsightsPanel) {
            imageInsightsPanel.classList.remove('hidden');
        }

        if (colorPaletteContainer) {
            colorPaletteContainer.innerHTML = '';
            analysis.dominantColors.forEach((color) => {
                const chip = document.createElement('div');
                chip.className = 'color-chip';
                chip.style.background = color.hex;
                chip.title = color.name ? `${color.name} • ${Math.round(color.percentage)}%` : `${color.hex} • ${Math.round(color.percentage)}%`;

                const label = document.createElement('span');
                label.textContent = color.name || color.hex.replace('#', '').toUpperCase();
                chip.appendChild(label);
                colorPaletteContainer.appendChild(chip);
            });
        }

        if (imageInsightsList) {
            imageInsightsList.innerHTML = '';
            const detailItems = [];
            if (analysis.paletteLabel) detailItems.push(`Palette: ${analysis.paletteLabel}`);
            if (analysis.moodLabel) detailItems.push(`Mood: ${analysis.moodLabel}`);
            if (analysis.lightingLabel) detailItems.push(`Lighting: ${analysis.lightingLabel}`);
            if (analysis.compositionLabel) detailItems.push(`Composition: ${analysis.compositionLabel}`);
            if (analysis.textureSuggestion) detailItems.push(`Texture cue: ${analysis.textureSuggestion}`);

            detailItems.forEach((text) => {
                const li = document.createElement('li');
                li.textContent = text;
                imageInsightsList.appendChild(li);
            });
        }

        if (analysisSummary) {
            analysisSummary.textContent = analysis.summary;
        }

        if (applyImageInsightsBtn) {
            applyImageInsightsBtn.disabled = false;
        }
    }

    /**
     * Extracts palette, mood and other cues from an uploaded image.
     * @param {HTMLImageElement} image - The image to analyse.
     * @returns {object} Insight data.
     */
    function extractImageInsights(image) {
        if (!image) return null;

        const maxDimension = 320;
        const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        const canvasWidth = Math.max(1, Math.round(image.width * scale));
        const canvasHeight = Math.max(1, Math.round(image.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image, 0, 0, canvasWidth, canvasHeight);

        const { data } = ctx.getImageData(0, 0, canvasWidth, canvasHeight);
        const colorFrequency = new Map();
        let brightnessSum = 0;
        let saturationSum = 0;
        let pixelCount = 0;
        let warmPixels = 0;
        let coolPixels = 0;

        const sampleStride = 4 * 6; // sample every sixth pixel for performance
        for (let i = 0; i < data.length; i += sampleStride) {
            const alpha = data[i + 3];
            if (alpha < 200) continue; // ignore mostly transparent pixels

            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            pixelCount++;
            const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            brightnessSum += brightness;

            const hsl = rgbToHsl(r, g, b);
            saturationSum += hsl.s;
            if (!Number.isNaN(hsl.h)) {
                if (hsl.h >= 30 && hsl.h <= 210) {
                    coolPixels++;
                } else {
                    warmPixels++;
                }
            }

            const key = `${quantizeChannel(r)},${quantizeChannel(g)},${quantizeChannel(b)}`;
            colorFrequency.set(key, (colorFrequency.get(key) || 0) + 1);
        }

        const dominantColors = Array.from(colorFrequency.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([key, count]) => {
                const [qr, qg, qb] = key.split(',').map((value) => clampColor(parseInt(value, 10)));
                const hex = rgbToHex(qr, qg, qb);
                const hsl = rgbToHsl(qr, qg, qb);
                return {
                    hex,
                    name: getColorName(hsl.h, hsl.s, hsl.l),
                    percentage: pixelCount ? (count / pixelCount) * 100 : 0,
                };
            });

        const averageBrightness = pixelCount ? brightnessSum / pixelCount : 0.5;
        const averageSaturation = pixelCount ? saturationSum / pixelCount : 0.5;
        const temperature = warmPixels >= coolPixels ? 'warm' : 'cool';
        const primaryColor = dominantColors[0];
        const hasNeonHue = primaryColor ? /magenta|violet|purple|pink|cyan|azure/i.test(primaryColor.name) : false;

        let paletteOption = '';
        let paletteDescriptor = '';
        if (averageBrightness < 0.3) {
            paletteOption = 'dark and moody';
            paletteDescriptor = 'deep shadowy tones';
        } else if (averageBrightness > 0.78 && averageSaturation < 0.4) {
            paletteOption = 'pastel';
            paletteDescriptor = 'soft pastel hues';
        } else if (averageSaturation > 0.65) {
            if (hasNeonHue) {
                paletteOption = 'neon cyberpunk';
                paletteDescriptor = 'glowing neon accents';
            } else {
                paletteOption = 'vibrant saturated';
                paletteDescriptor = 'bold saturated colors';
            }
        } else if (averageSaturation < 0.2) {
            paletteOption = 'monochromatic';
            paletteDescriptor = 'restrained monochrome palette';
        } else if (temperature === 'warm') {
            paletteOption = 'earth tones';
            paletteDescriptor = 'warm earthy palette';
        } else {
            paletteOption = 'analogous';
            paletteDescriptor = 'harmonious color story';
        }

        let moodOption = '';
        let moodDescriptor = '';
        if (averageBrightness < 0.25) {
            moodOption = 'mysterious and ominous';
            moodDescriptor = 'brooding atmosphere';
        } else if (averageBrightness < 0.4) {
            moodOption = 'tense and dramatic';
            moodDescriptor = 'dramatic tension';
        } else if (averageSaturation > 0.7) {
            moodOption = 'chaotic and energetic';
            moodDescriptor = 'high-energy scene';
        } else if (averageBrightness > 0.75 && averageSaturation < 0.45) {
            moodOption = 'serene and peaceful';
            moodDescriptor = 'calm ambience';
        } else if (temperature === 'warm') {
            moodOption = 'romantic and intimate';
            moodDescriptor = 'inviting warmth';
        } else {
            moodOption = 'futuristic and technological';
            moodDescriptor = 'sleek modern vibe';
        }

        let lightingSuggestion = '';
        if (averageBrightness < 0.3) {
            lightingSuggestion = 'dramatic chiaroscuro';
        } else if (averageBrightness > 0.8) {
            lightingSuggestion = 'soft diffused';
        } else if (averageSaturation > 0.65 && hasNeonHue) {
            lightingSuggestion = 'neon glow';
        } else if (temperature === 'warm') {
            lightingSuggestion = 'golden hour';
        } else {
            lightingSuggestion = 'moonlit';
        }

        const aspectRatio = image.width / image.height;
        let compositionSuggestion = 'medium shot';
        if (Math.max(image.width, image.height) < 700) {
            compositionSuggestion = 'macro';
        } else if (aspectRatio >= 1.4) {
            compositionSuggestion = 'wide shot';
        } else if (aspectRatio <= 0.75) {
            compositionSuggestion = 'medium shot';
        }

        let textureSuggestion = '';
        if (averageSaturation < 0.25) {
            textureSuggestion = 'soft matte textures';
        } else if (averageBrightness < 0.35) {
            textureSuggestion = 'weathered, gritty surfaces';
        } else if (averageSaturation > 0.6) {
            textureSuggestion = 'luminous, reflective materials';
        } else {
            textureSuggestion = temperature === 'warm' ? 'organic, tactile materials' : 'sleek, polished surfaces';
        }

        const recommendHighDetail = averageSaturation > 0.45 || averageBrightness < 0.35;

        const colorKeywords = dominantColors
            .map((c) => c.name)
            .filter(Boolean)
            .slice(0, 3);
        const keywordPhrases = [];
        if (colorKeywords.length) {
            keywordPhrases.push(`${[...new Set(colorKeywords)].join(', ')} tones`);
        }
        if (paletteDescriptor) keywordPhrases.push(`${paletteDescriptor}`);
        if (lightingSuggestion) keywordPhrases.push(`${lightingSuggestion} lighting`);
        if (moodOption) keywordPhrases.push(`${moodOption} mood`);

        const summaryParts = [];
        if (paletteDescriptor) summaryParts.push(`Detected a ${paletteDescriptor}`);
        if (moodDescriptor) summaryParts.push(`evoking ${moodDescriptor}`);
        summaryParts.push(`Suggested lighting: ${toTitleCase(lightingSuggestion)}; composition hint: ${toTitleCase(compositionSuggestion)}.`);

        return {
            dominantColors,
            averageBrightness,
            averageSaturation,
            temperature,
            paletteOption,
            paletteLabel: toTitleCase(paletteOption),
            paletteDescriptor,
            moodOption,
            moodLabel: toTitleCase(moodOption),
            moodDescriptor,
            lightingSuggestion,
            lightingLabel: toTitleCase(lightingSuggestion),
            compositionSuggestion,
            compositionLabel: toTitleCase(compositionSuggestion),
            textureSuggestion,
            recommendHighDetail,
            keywordPhrases,
            summary: summaryParts.join(' ')
        };
    }

    /**
     * Quantizes a color channel for palette grouping.
     * @param {number} value - The channel value (0-255).
     * @returns {number} The quantized value.
     */
    function quantizeChannel(value) {
        return Math.round(value / 32) * 32;
    }

    /**
     * Clamps a color channel to the 0-255 range.
     * @param {number} value - The channel value.
     * @returns {number} The clamped value.
     */
    function clampColor(value) {
        return Math.max(0, Math.min(255, value));
    }

    /**
     * Attempts to select a specific option in a select element.
     * @param {HTMLSelectElement} selectElement - The select element to update.
     * @param {string} value - The value to select.
     * @returns {boolean} True if the option was found.
     */
    function setSelectOption(selectElement, value) {
        if (!selectElement || !value) return false;
        const option = Array.from(selectElement.options).find((opt) => opt.value === value);
        if (option) {
            selectElement.value = value;
            return true;
        }
        return false;
    }

    /**
     * Converts RGB channels to a HEX color string.
     */
    function rgbToHex(r, g, b) {
        const toHex = (channel) => channel.toString(16).padStart(2, '0');
        return `#${toHex(clampColor(r))}${toHex(clampColor(g))}${toHex(clampColor(b))}`;
    }

    /**
     * Converts RGB color values to HSL.
     * @returns {{h:number,s:number,l:number}}
     */
    function rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h;
        const l = (max + min) / 2;
        let s = 0;

        if (max === min) {
            h = Number.NaN;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r:
                    h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
                    break;
                case g:
                    h = ((b - r) / d + 2) * 60;
                    break;
                default:
                    h = ((r - g) / d + 4) * 60;
                    break;
            }
        }

        return { h, s: Number.isFinite(s) ? s : 0, l };
    }

    /**
     * Provides a human-friendly color name based on HSL values.
     */
    function getColorName(h, s, l) {
        if (Number.isNaN(h)) {
            if (l < 0.2) return 'black';
            if (l > 0.85) return 'white';
            return 'gray';
        }

        const baseName = (() => {
            if (h < 15 || h >= 345) return 'crimson';
            if (h < 40) return 'orange';
            if (h < 65) return 'amber';
            if (h < 95) return 'lime';
            if (h < 130) return 'emerald';
            if (h < 170) return 'teal';
            if (h < 200) return 'cyan';
            if (h < 230) return 'azure';
            if (h < 255) return 'blue';
            if (h < 285) return 'indigo';
            if (h < 315) return 'violet';
            if (h < 345) return 'magenta';
            return 'hue';
        })();

        if (l < 0.2) return `deep ${baseName}`;
        if (l > 0.8) return `soft ${baseName}`;
        if (s < 0.25) return `${baseName} gray`;
        return baseName;
    }

    /**
     * Converts a string into Title Case.
     * @param {string} text - The text to format.
     * @returns {string}
     */
    function toTitleCase(text) {
        if (!text) return '';
        return text.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1));
    }

    // --- Core Functions ---

    /**
     * Generates prompts based on current input field values and displays them.
     */
    function generatePrompts() {
        const currentValues = {};
        // Collect values from all input fields
        for (const key in inputFields) {
            const element = inputFields[key];
            currentValues[key] = element.type === 'checkbox' ? element.checked : element.value.trim();
        }

        // Basic validation: Ensure a subject is provided
        if (!currentValues.subject) {
            alert('Please enter a main subject for your prompt.');
            inputFields.subject.focus();
            // Add temporary visual feedback for the required field
            inputFields.subject.classList.add('border-red-500', 'ring-red-500');
            setTimeout(() => inputFields.subject.classList.remove('border-red-500', 'ring-red-500'), 3000);
            return; // Stop generation if subject is missing
        }

        // Show the results section if it's hidden
        resultsSection.classList.remove('hidden');

        const promptStyles = ["cinematic", "artistic", "concept art", "photorealistic"];
        // Generate a prompt for each style variant
        promptStyles.forEach((pStyle, index) => {
            const i = index + 1; // Card index (1-4)
            const promptText = createPrompt(currentValues, pStyle, i);
            const promptElement = document.getElementById(`prompt${i}-text`);
            if (promptElement) {
                promptElement.textContent = promptText;
            }

            // Update tags dynamically for the current prompt card
            const tagsContainer = document.getElementById(`tags${i}`);
            if (tagsContainer) {
                tagsContainer.innerHTML = ''; // Clear existing tags
                const mainStyleTag = currentValues.customStyle || currentValues.style || pStyle;
                if (mainStyleTag) addTag(tagsContainer, mainStyleTag);
                if (currentValues.resolution) addTag(tagsContainer, currentValues.resolution);
                if (currentValues.render) addTag(tagsContainer, currentValues.render.split(' ')[0]); // e.g., "Octane" from "Octane render"
                if (currentValues.mood) addTag(tagsContainer, currentValues.mood.split(' ')[0]); // First word of mood
                if (currentValues.videoPrompt) addTag(tagsContainer, "Video"); // Use videoPrompt checkbox value
                if (latestImageAnalysis) addTag(tagsContainer, 'Image ref');
            }

            // Trigger fade-in animation for the card
            const card = document.getElementById(`promptCard${i}`);
            if (card) {
                card.classList.remove('fade-in');
                void card.offsetWidth; // Force reflow to restart animation
                card.classList.add('fade-in');
            }
        });

        // Scroll the results section into view smoothly
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        updateDynamicTagStyles(); // Ensure tags have correct colors after generation
    }

    /**
     * Adds a styled tag element to the specified container.
     * @param {HTMLElement} container - The container element to append the tag to.
     * @param {string} text - The text content of the tag.
     */
     function addTag(container, text) {
        const tag = document.createElement('span');
        // Base classes + dynamic mode class added later
        tag.className = `text-xs px-2 py-1 rounded`;
        tag.textContent = text.charAt(0).toUpperCase() + text.slice(1); // Capitalize first letter
        container.appendChild(tag);
        // Note: updateDynamicTagStyles() will apply the correct bg/text color class
    }


    /**
     * Constructs a single prompt string based on input values and a style variant.
     * @param {object} values - An object containing the current values from input fields.
     * @param {string} promptStyleVariant - The style variant (e.g., "cinematic").
     * @param {number} variantNum - The variant number (1-4) for minor variations.
     * @returns {string} The generated prompt string.
     */
    function createPrompt(values, promptStyleVariant, variantNum) {
        const promptParts = [];
        const seenParts = new Set();
        const normalizePart = (text) => text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, ' ').trim();
        const addPart = (text) => {
            if (!text) return;
            const cleaned = text.toString().trim();
            if (!cleaned) return;
            const normalized = normalizePart(cleaned);
            if (!normalized || seenParts.has(normalized)) return;
            promptParts.push(cleaned);
            seenParts.add(normalized);
        };

        // Core Elements
        addPart(values.subject);
        if (values.subjectDesc) addPart(values.subjectDesc);
        if (values.environment) addPart(`set in ${values.environment}`);
        if (values.action) addPart(values.action);

        // Determine primary style: Custom > Dropdown > Variant Default
        const chosenStyle = values.customStyle || values.style;

        // Add style-specific elements based on the variant, only if not provided by user
        switch (promptStyleVariant) {
            case 'cinematic':
                if (!chosenStyle) addPart('cinematic style');
                addPart('film still from a blockbuster movie');
                if (!values.lighting) addPart('dramatic studio lighting');
                if (!values.composition) addPart('medium close-up shot');
                if (!values.colors) addPart('complementary color scheme');
                if (!values.mood) addPart('epic and grandiose atmosphere');
                break;
            case 'artistic':
                if (!chosenStyle) addPart('oil painting style');
                addPart('fine art piece');
                if (!values.lighting) addPart('Rembrandt lighting');
                if (!values.composition) addPart('carefully balanced composition');
                if (!values.colors) addPart('rich color palette');
                if (!values.mood) addPart('emotional and expressive');
                break;
            case 'concept art':
                if (!chosenStyle) addPart('concept art style');
                addPart('production design artwork');
                if (!values.lighting) addPart('directional lighting');
                if (!values.composition) addPart('dynamic angle');
                if (!values.colors) addPart('limited color palette');
                if (!values.mood) addPart('futuristic and technological');
                break;
            case 'photorealistic':
                if (!chosenStyle) addPart('hyperrealistic style');
                addPart('photograph');
                if (!values.lighting) addPart('natural lighting');
                if (!values.composition) addPart('perfectly framed');
                if (!values.colors) addPart('true-to-life colors');
                if (!values.mood) addPart('authentic and realistic');
                break;
        }

        // Add user-provided or selected values
        if (chosenStyle) addPart(chosenStyle);
        if (values.lighting) addPart(values.lighting);
        if (values.composition) addPart(values.composition);
        if (values.colors) addPart(values.colors);
        if (values.mood) addPart(values.mood);

        // Image-derived cues
        if (latestImageAnalysis) {
            const analysis = latestImageAnalysis;
            if (!values.colors && analysis.paletteDescriptor) addPart(analysis.paletteDescriptor);
            if (!values.lighting && analysis.lightingSuggestion) addPart(`${analysis.lightingSuggestion} lighting`);
            if (!values.mood && analysis.moodOption) addPart(`${analysis.moodOption} mood`);
            if (!values.composition && analysis.compositionSuggestion) addPart(`${analysis.compositionSuggestion} composition`);
            if (analysis.keywordPhrases?.length) {
                analysis.keywordPhrases.forEach((phrase) => addPart(phrase));
            }
            if (lastUploadedFileName) {
                addPart('inspired by the uploaded reference image');
            }
        }

        // Add random descriptive elements
        addPart(getRandomElement(descriptors));
        addPart(getRandomElement(cameraTerms));

        // Add artist reference (user selection or random)
        if (values.artists) { // Prioritize user selection
            addPart(values.artists);
        } else if (Math.random() > 0.5) { // Add random artist reference sometimes
            addPart(getRandomElement(artReferences));
        }

        // Add textures (user input or random keywords if high detail)
        if (values.textures) {
            addPart(values.textures);
        } else if (values.highDetail) { // Add random texture keyword if "Ultra Detail" is checked
            addPart(getRandomElement(textureKeywords));
        }

        // Add technical details
        if (values.resolution) addPart(values.resolution);
        if (values.render) addPart(values.render);

        // Add video-specific terms if requested
        if (values.videoPrompt) {
            addPart(getRandomElement(videoTerms));
            addPart('4K resolution, 24fps cinematic framerate');
            const videoVariants = ['with subtle film grain', 'dynamic depth of field', 'choreographed movement', 'subtle environmental interactions'];
            addPart(videoVariants[variantNum - 1]); // Use variant number for slight difference
        }

        // Add minor variant-specific elements and post-processing
        const variantElements = ['hyper-detailed textures', 'intricate background elements', 'thoughtful negative space', 'layered visual depth'];
        addPart(variantElements[variantNum - 1]);
        addPart(getRandomElement(postProcessing));

        // Join parts into a string
        let prompt = promptParts.join(', ');

        // Add negative prompt and suffix
        if (values.negativePrompt) {
            prompt += ` --no ${values.negativePrompt}`;
        }
        if (values.promptSuffix) {
            prompt += ` ${values.promptSuffix}`;
        }

        // Clean up extra spaces and trailing commas
        prompt = prompt.replace(/ ,/g, ',').replace(/,$/, '').replace(/  +/g, ' ').trim();
        // Capitalize the first letter
        return prompt.charAt(0).toUpperCase() + prompt.slice(1);
    }

    /**
     * Selects a random element from an array.
     * @param {Array} arr - The array to select from.
     * @returns {*} A random element from the array.
     */
    function getRandomElement(arr) {
        if (!arr || arr.length === 0) return ""; // Handle empty arrays
        return arr[Math.floor(Math.random() * arr.length)];
    }

    /**
     * Randomizes all input fields across sections and then generates prompts.
     */
    function randomizeAllFields() {
        randomizeSection('core', false); // Randomize without triggering generation yet
        randomizeSection('style', false);
        randomizeSection('advanced', false);
        generatePrompts(); // Generate prompts once all sections are randomized
    }

    /**
     * Randomizes the input fields within a specific section.
     * @param {string} section - The section to randomize ('core', 'style', 'advanced').
     * @param {boolean} [triggerGenerate=true] - Whether to generate prompts after randomizing.
     */
    function randomizeSection(section, triggerGenerate = true) {
        // Randomize core elements
        if (section === 'core') {
            inputFields.subject.value = getRandomElement(sampleValues.subjects);
            // Randomly decide whether to add a short description
            inputFields.subjectDesc.value = Math.random() > 0.5 ? getRandomElement(sampleValues.actions).substring(0, 30) + "..." : "";
            inputFields.environment.value = getRandomElement(sampleValues.environments);
            inputFields.action.value = getRandomElement(sampleValues.actions);
        }
        // Randomize style and composition elements
        else if (section === 'style') {
            // Prefer randomizing dropdowns, clear custom style
            inputFields.customStyle.value = '';
            randomizeSelect(inputFields.style);
            randomizeSelect(inputFields.lighting);
            randomizeSelect(inputFields.composition);
            randomizeSelect(inputFields.colors);
        }
        // Randomize advanced settings
        else if (section === 'advanced') {
            randomizeSelect(inputFields.mood);
            inputFields.textures.value = getRandomElement(sampleValues.textures);
            randomizeSelect(inputFields.artists);
            randomizeSelect(inputFields.resolution);
            randomizeSelect(inputFields.render);
            // Randomly add negative prompt or suffix
            inputFields.negativePrompt.value = Math.random() > 0.6 ? getRandomElement(sampleValues.negativePrompts) : "";
            inputFields.promptSuffix.value = Math.random() > 0.6 ? getRandomElement(sampleValues.promptSuffixes) : "";
            // Randomly toggle checkboxes
            inputFields.videoPrompt.checked = Math.random() > 0.7;
            inputFields.highDetail.checked = Math.random() > 0.3;
        }

        // Generate prompts if requested (default behavior)
        if (triggerGenerate) {
            generatePrompts();
        }
    }

    /**
     * Selects a random option (excluding the first placeholder) in a select dropdown.
     * @param {HTMLSelectElement} selectElement - The select element to randomize.
     */
    function randomizeSelect(selectElement) {
         if (selectElement && selectElement.options.length > 1) {
            // Generate a random index between 1 and the last option index
            const randomIndex = Math.floor(Math.random() * (selectElement.options.length - 1)) + 1;
            selectElement.selectedIndex = randomIndex;
        } else if (selectElement && selectElement.options.length === 1 && selectElement.options[0].value === "") {
            // If only the placeholder exists, do nothing or set index to 0
            selectElement.selectedIndex = 0;
        }
    }

    /**
     * Enhances the detail of existing generated prompts by adding more keywords.
     */
    function enhanceDetails() {
        if (resultsSection.classList.contains('hidden')) {
            alert("Please generate some prompts first before enhancing.");
            return;
        }

        for (let i = 1; i <= 4; i++) {
            const promptTextElem = document.getElementById(`prompt${i}-text`);
            if (!promptTextElem) continue; // Skip if element doesn't exist

            let currentPrompt = promptTextElem.textContent;
            // Temporarily remove existing suffix and negative prompt for cleaner enhancement
            const suffixMatch = currentPrompt.match(/ (--ar .*|--style .*|--chaos .*|\([\w\s.:]+\d\))/g) || [];
            const negativeMatch = currentPrompt.match(/ --no .*/);
            const originalSuffix = suffixMatch.join(' ');
            const originalNegative = negativeMatch ? negativeMatch[0] : '';

            currentPrompt = currentPrompt.replace(originalNegative, '').replace(originalSuffix, '').trim().replace(/,$/, ''); // Remove suffix/negative and trailing comma


            const newTexture = getRandomElement(textureKeywords);
            const newPostProcessing = getRandomElement(postProcessing);

            let enhancedParts = [currentPrompt];

            // Add new details if they aren't already obviously present
            if (!currentPrompt.toLowerCase().includes(newTexture.split(' ')[0].toLowerCase())) {
                enhancedParts.push(newTexture);
            }
            if (!currentPrompt.toLowerCase().includes(newPostProcessing.split(' ')[0].toLowerCase())) {
                 enhancedParts.push(newPostProcessing);
            }

            // Reconstruct the prompt
            let enhancedPrompt = enhancedParts.join(', ');

            // Re-add original negative prompt and suffix (or current input values if preferred)
            // Using original values from the prompt itself:
            enhancedPrompt += originalNegative;
            enhancedPrompt += originalSuffix;
            // Alternatively, use current input field values:
            // if (inputFields.negativePrompt.value) enhancedPrompt += ` --no ${inputFields.negativePrompt.value}`;
            // if (inputFields.promptSuffix.value) enhancedPrompt += ` ${inputFields.promptSuffix.value}`;


            promptTextElem.textContent = enhancedPrompt.replace(/ ,/g, ',').replace(/,$/, '').replace(/  +/g, ' ').trim();

            // Add visual feedback (pulse effect) to the enhanced card
            const card = document.getElementById(`promptCard${i}`);
            if (card) {
                card.classList.add('ring-2', 'ring-purple-500', 'animate-pulse-fast');
                setTimeout(() => {
                    card.classList.remove('ring-2', 'ring-purple-500', 'animate-pulse-fast');
                }, 1500); // Remove effect after 1.5 seconds
            }
        }
         updateDynamicTagStyles(); // Update tags in case any were added implicitly
    }

    // --- Preset Management ---

    /**
     * Saves the current input field values as a preset in localStorage.
     */
    function savePreset() {
        const name = presetNameInput.value.trim();
        if (!name) {
            alert('Please enter a name for the preset.');
            presetNameInput.focus();
            return;
        }

        const presetData = {};
        // Store the value/checked state of each input field
        for (const key in inputFields) {
            const element = inputFields[key];
            presetData[key] = element.type === 'checkbox' ? element.checked : element.value;
        }

        try {
            localStorage.setItem(`promptCraftPreset_${name}`, JSON.stringify(presetData));
            alert(`Preset "${name}" saved!`);
            presetNameInput.value = ''; // Clear input field after saving
            populatePresetList(); // Refresh the dropdown list
        } catch (e) {
            console.error("Error saving preset to localStorage:", e);
            alert("Could not save preset. Local storage might be full or disabled.");
        }
    }

    /**
     * Loads the selected preset data from localStorage into the input fields.
     */
    function loadPreset() {
        const name = loadPresetSelect.value;
        if (!name) return; // Do nothing if the placeholder is selected

        const presetDataString = localStorage.getItem(`promptCraftPreset_${name}`);
        if (presetDataString) {
            try {
                const presetData = JSON.parse(presetDataString);
                // Apply saved values to the input fields
                for (const key in presetData) {
                    if (inputFields[key]) { // Check if the input field still exists
                        const element = inputFields[key];
                        if (element.type === 'checkbox') {
                            element.checked = presetData[key];
                        } else {
                            element.value = presetData[key];
                        }
                    }
                }
                alert(`Preset "${name}" loaded!`);
                generatePrompts(); // Optionally generate prompts immediately after loading
            } catch (e) {
                console.error("Error parsing preset data:", e);
                alert(`Could not load preset "${name}". The data might be corrupted.`);
            }
        } else {
            alert(`Preset "${name}" not found.`); // Should not happen if list is populated correctly
        }
    }

    /**
     * Populates the preset dropdown list with presets found in localStorage.
     */
    function populatePresetList() {
        loadPresetSelect.innerHTML = '<option value="">-- Select a Preset --</option>'; // Clear existing options
        let presetFound = false;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('promptCraftPreset_')) {
                const presetName = key.replace('promptCraftPreset_', '');
                const option = document.createElement('option');
                option.value = presetName;
                option.textContent = presetName;
                loadPresetSelect.appendChild(option);
                presetFound = true;
            }
        }
        // Optionally disable the select if no presets are found
        // loadPresetSelect.disabled = !presetFound;
    }

    /**
     * Copies all generated prompts (V1-V4) to the clipboard.
     */
    function copyAllPrompts() {
        if (resultsSection.classList.contains('hidden')) {
            alert("Please generate some prompts first before copying.");
            return;
        }
        let allPromptsText = "";
        for (let i = 1; i <= 4; i++) {
            const promptText = document.getElementById(`prompt${i}-text`)?.textContent;
            if (promptText) {
                allPromptsText += `Prompt Version ${i}:\n${promptText}\n\n`;
            }
        }

        if (allPromptsText) {
            navigator.clipboard.writeText(allPromptsText.trim()).then(() => {
                const icon = copyAllBtn.querySelector('i');
                icon.classList.remove('fa-copy', 'far');
                icon.classList.add('fa-check', 'fas');
                setTimeout(() => {
                    icon.classList.remove('fa-check', 'fas');
                    icon.classList.add('fa-copy', 'far');
                }, 2000);
            }).catch(err => {
                console.error("Failed to copy all prompts: ", err);
                alert("Failed to copy all prompts.");
            });
        } else {
             alert("No prompts available to copy.");
        }
    }

    // --- Initialization ---
    populatePresetList(); // Load presets into the dropdown on page load
    // Initial dark mode application is handled earlier based on localStorage/default

}); // End DOMContentLoaded
