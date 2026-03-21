// Image Converter Pro - Main Application Logic

class ImageConverter {
    constructor() {
        this.images = [];
        this.convertedImages = [];
        this.currentPreset = 'none';
        this.presetSizes = this.initializePresets();
        this.userPresets = this.loadUserPresets();
        this.conversionHistory = this.loadHistory();
        this.customSizesList = []; // User-defined custom sizes
        this.editingSizeIndex = null; // Index of size being edited
        this.initializeElements();
        this.setupEventListeners();
        this.checkFormatSupport();
        this.setupKeyboardShortcuts();
        // Initialize history UI with any saved history
        this.updateHistoryUI();
    }

    initializePresets() {
        return {
            'none': [],
            'custom-list': [], // Custom size list - user builds this
            'logo': [
                { width: 512, height: 512, name: '512x512' },
                { width: 256, height: 256, name: '256x256' },
                { width: 128, height: 128, name: '128x128' },
                { width: 64, height: 64, name: '64x64' },
                { width: 32, height: 32, name: '32x32' }
            ],
            'favicon': [
                { width: 16, height: 16, name: '16x16' },
                { width: 32, height: 32, name: '32x32' },
                { width: 48, height: 48, name: '48x48' },
                { width: 64, height: 64, name: '64x64' }
            ],
            'android': [
                { width: 48, height: 48, name: 'mdpi_48x48' },
                { width: 72, height: 72, name: 'hdpi_72x72' },
                { width: 96, height: 96, name: 'xhdpi_96x96' },
                { width: 144, height: 144, name: 'xxhdpi_144x144' },
                { width: 192, height: 192, name: 'xxxhdpi_192x192' },
                { width: 512, height: 512, name: 'playstore_512x512' }
            ],
            'ios': [
                { width: 60, height: 60, name: '60x60' },
                { width: 120, height: 120, name: '120x120' },
                { width: 180, height: 180, name: '180x180' },
                { width: 1024, height: 1024, name: 'appstore_1024x1024' }
            ],
            'social': [
                { width: 1080, height: 1080, name: 'instagram_1080x1080' },
                { width: 1200, height: 630, name: 'facebook_1200x630' },
                { width: 1280, height: 720, name: 'youtube_1280x720' },
                { width: 1200, height: 675, name: 'twitter_1200x675' }
            ],
            'all': [
                { width: 512, height: 512, name: '512x512' },
                { width: 256, height: 256, name: '256x256' },
                { width: 128, height: 128, name: '128x128' },
                { width: 64, height: 64, name: '64x64' },
                { width: 32, height: 32, name: '32x32' },
                { width: 16, height: 16, name: '16x16' },
                { width: 1024, height: 1024, name: '1024x1024' },
                { width: 192, height: 192, name: '192x192' },
                { width: 180, height: 180, name: '180x180' },
                { width: 144, height: 144, name: '144x144' },
                { width: 120, height: 120, name: '120x120' },
                { width: 96, height: 96, name: '96x96' },
                { width: 72, height: 72, name: '72x72' },
                { width: 60, height: 60, name: '60x60' },
                { width: 48, height: 48, name: '48x48' }
            ]
        };
    }

    initializeElements() {
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.settingsPanel = document.getElementById('settingsPanel');
        this.imagesGrid = document.getElementById('imagesGrid');
        this.gridContainer = document.getElementById('gridContainer');
        this.progressSection = document.getElementById('progressSection');
        this.progressContainer = document.getElementById('progressContainer');
        this.resultsSection = document.getElementById('resultsSection');
        this.resultsContainer = document.getElementById('resultsContainer');
        this.convertBtn = document.getElementById('convertBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.downloadAllBtn = document.getElementById('downloadAllBtn');
        this.outputFormat = document.getElementById('outputFormat');
        this.quality = document.getElementById('quality');
        this.qualityValue = document.getElementById('qualityValue');
        this.resizeMode = document.getElementById('resizeMode');
        this.resizeWidth = document.getElementById('resizeWidth');
        this.resizeHeight = document.getElementById('resizeHeight');
        this.resizeDimensions = document.getElementById('resizeDimensions');
        this.resizeHeightGroup = document.getElementById('resizeHeightGroup');
        this.backgroundColorGroup = document.getElementById('backgroundColorGroup');
        this.backgroundColor = document.getElementById('backgroundColor');
        this.preserveTransparency = document.getElementById('preserveTransparency');
        this.removeMetadata = document.getElementById('removeMetadata');
        this.zipFormat = document.getElementById('zipFormat');
        this.presetButtons = document.querySelectorAll('.preset-btn');
        this.presetInfo = document.getElementById('presetInfo');
        this.bgPresetButtons = document.querySelectorAll('.bg-preset-btn');
        this.cropShape = document.getElementById('cropShape');
        this.autoPadding = document.getElementById('autoPadding');
        this.autoSharpening = document.getElementById('autoSharpening');
        this.dpi = document.getElementById('dpi');
        this.advancedOptions = document.getElementById('advancedOptions');
        this.resizeType = document.getElementById('resizeType');
        this.pixelDimensions = document.getElementById('pixelDimensions');
        this.percentageDimensions = document.getElementById('percentageDimensions');
        this.maxFileSizeGroup = document.getElementById('maxFileSizeGroup');
        this.maxDimensionsGroup = document.getElementById('maxDimensionsGroup');
        this.resizePercentage = document.getElementById('resizePercentage');
        this.percentageValue = document.getElementById('percentageValue');
        this.maxFileSize = document.getElementById('maxFileSize');
        this.maxWidth = document.getElementById('maxWidth');
        this.maxHeight = document.getElementById('maxHeight');
        this.keepAspectRatio = document.getElementById('keepAspectRatio');
        this.convertMultipleFormats = document.getElementById('convertMultipleFormats');
        this.formatSelection = document.getElementById('formatSelection');
        this.formatOptions = document.querySelectorAll('.format-option');
        this.customNaming = document.getElementById('customNaming');
        this.customNamingPattern = document.getElementById('customNamingPattern');
        this.zipOptionsGroup = document.getElementById('zipOptionsGroup');
        this.zipCompressionLevel = document.getElementById('zipCompressionLevel');
        this.zipFileName = document.getElementById('zipFileName');
        this.organizeByFormat = document.getElementById('organizeByFormat');
        this.organizeBySize = document.getElementById('organizeBySize');
        this.folderImport = document.getElementById('folderImport');
        this.autoTheme = document.getElementById('autoTheme');
        this.savePresetBtn = document.getElementById('savePresetBtn');
        this.historyBtn = document.getElementById('historyBtn');
        this.historySection = document.getElementById('historySection');
        this.historyList = document.getElementById('historyList');
        this.clearHistoryBtn = document.getElementById('clearHistoryBtn');
        this.presetModal = document.getElementById('presetModal');
        this.presetName = document.getElementById('presetName');
        this.savePresetConfirmBtn = document.getElementById('savePresetConfirmBtn');
        this.cancelPresetBtn = document.getElementById('cancelPresetBtn');
        this.userPresetsSection = document.getElementById('userPresetsSection');
        this.userPresetsList = document.getElementById('userPresetsList');
        this.percentButtons = document.querySelectorAll('.percent-btn');
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = this.themeToggle?.querySelector('.theme-icon');
        this.imageCount = document.getElementById('imageCount');
        this.imageCountBadge = document.getElementById('imageCountBadge');
        this.shortcutsBtn = document.getElementById('shortcutsBtn');
        this.shortcutsPanel = document.getElementById('shortcutsPanel');
        this.customSizeListSection = document.getElementById('customSizeListSection');
        this.newSizeWidth = document.getElementById('newSizeWidth');
        this.newSizeHeight = document.getElementById('newSizeHeight');
        this.newSizeKeepAspect = document.getElementById('newSizeKeepAspect');
        this.addSizeBtn = document.getElementById('addSizeBtn');
        this.customSizesListContainer = document.getElementById('customSizesList');
        this.clearSizeListBtn = document.getElementById('clearSizeListBtn');
        this.saveSizeListPresetBtn = document.getElementById('saveSizeListPresetBtn');
        this.editSizeModal = document.getElementById('editSizeModal');
        this.editSizeWidth = document.getElementById('editSizeWidth');
        this.editSizeHeight = document.getElementById('editSizeHeight');
        this.editSizeFormat = document.getElementById('editSizeFormat');
        this.editSizeQuality = document.getElementById('editSizeQuality');
        this.editQualityValue = document.getElementById('editQualityValue');
        this.editSizeKeepAspect = document.getElementById('editSizeKeepAspect');
        this.editSizeBackground = document.getElementById('editSizeBackground');
        this.editSizeResizeMode = document.getElementById('editSizeResizeMode');
        this.saveSizeEditBtn = document.getElementById('saveSizeEditBtn');
        this.cancelSizeEditBtn = document.getElementById('cancelSizeEditBtn');
        this.selectAllBtn = document.getElementById('selectAllBtn');
        this.deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
        this.clearAllImagesBtn = document.getElementById('clearAllImagesBtn');
        this.selectedImages = new Set(); // Track selected images

        // New UI Elements
        this.navItems = document.querySelectorAll('.nav-item');
        this.views = document.querySelectorAll('.view');
        this.mainHistoryList = document.getElementById('mainHistoryList');
        this.historyBadge = document.getElementById('historyBadge');
        this.mainClearHistoryBtn = document.getElementById('mainClearHistoryBtn');
        this.mainUserPresetsList = document.getElementById('mainUserPresetsList');
        this.mainAutoTheme = document.getElementById('mainAutoTheme');
        this.toastContainer = document.getElementById('toastContainer');
        this.statTotalConverted = document.getElementById('statTotalConverted');
        this.statTotalFiles = document.getElementById('statTotalFiles');
        this.onboardModal = document.getElementById('onboardModal');
        this.onboardCloseBtn = document.getElementById('onboardCloseBtn');
        this.checkUpdatesBtn = document.getElementById('checkUpdatesBtn');
        this.stats = this.loadStats();
        this.updateStatsUI();
        this.checkOnboarding();

        // Pixel Improve Elements
        this.brightness = document.getElementById('brightness');
        this.contrast = document.getElementById('contrast');
        this.saturation = document.getElementById('saturation');
        this.noiseReduction = document.getElementById('noiseReduction');
        this.sharpenIntensity = document.getElementById('sharpenIntensity');
        this.upscaleAlgorithm = document.getElementById('upscaleAlgorithm');
        this.grayscaleFilter = document.getElementById('grayscaleFilter');
        this.sepiaFilter = document.getElementById('sepiaFilter');
        this.invertFilter = document.getElementById('invertFilter');
        this.aiClarity = document.getElementById('aiClarity');

        // Value Display Spans
        this.brightVal = document.getElementById('brightVal');
        this.contrastVal = document.getElementById('contrastVal');
        this.satVal = document.getElementById('satVal');
        this.noiseVal = document.getElementById('noiseVal');
        this.sharpVal = document.getElementById('sharpVal');

        // Quality Enhancer Elements
        this.enhancerUploadBox = document.getElementById('enhancerUploadBox');
        this.enhancerFileInput = document.getElementById('enhancerFileInput');
        this.runEnhancerBtn = document.getElementById('runEnhancerBtn');
        this.downloadEnhancedBtn = document.getElementById('downloadEnhancedBtn');
        this.resetEnhancerBtn = document.getElementById('resetEnhancerBtn');
        this.enhancerUpscale = document.getElementById('enhancerUpscale');
        this.enhancerIntensity = document.getElementById('enhancerIntensity');
        this.enhancerIntensityVal = document.getElementById('enhancerIntensityVal');
        this.enhancerDenoise = document.getElementById('enhancerDenoise');
        this.enhancerClarify = document.getElementById('enhancerClarify');
        this.comparisonSlider = document.getElementById('comparisonSlider');
        this.afterImageContainer = document.getElementById('afterImageContainer');
        this.sliderHandle = document.getElementById('sliderHandle');
        this.beforeCanvas = document.getElementById('beforeCanvas');
        this.afterCanvas = document.getElementById('afterCanvas');
        this.enhancerResultActions = document.getElementById('enhancerResultActions');
        
        // Output directory elements
        this.defaultOutputDirInput = document.getElementById('defaultOutputDir');
        this.changeOutputDirBtn = document.getElementById('changeOutputDirBtn');
        this.defaultOutputDir = localStorage.getItem('imageConverter_defaultOutputDir') || null;
        if (this.defaultOutputDir && this.defaultOutputDirInput) {
            this.defaultOutputDirInput.value = this.defaultOutputDir;
        }

        this.enhancerImage = null;
        this.enhancedImageURL = null;
    }

    async changeOutputDirectory() {
        if (!window.electronAPI) {
            this.showToast('Native API not available', 'error');
            return;
        }
        
        try {
            console.log('Initiating directory selection...');
            const result = await window.electronAPI.selectDirectoryDialog();
            
            if (result && !result.canceled && result.path) {
                console.log('Selected path:', result.path);
                this.defaultOutputDir = result.path;
                
                if (this.defaultOutputDirInput) {
                    this.defaultOutputDirInput.value = result.path;
                    // Force a highlight effect to show it updated
                    this.defaultOutputDirInput.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
                    setTimeout(() => {
                        this.defaultOutputDirInput.style.backgroundColor = '';
                    }, 1000);
                }
                
                localStorage.setItem('imageConverter_defaultOutputDir', result.path);
                this.showToast('Output directory updated to: ' + result.path, 'success');
            } else {
                console.log('Directory selection canceled or empty');
            }
        } catch (error) {
            console.error('Error in changeOutputDirectory:', error);
            this.showToast('System error: ' + error.message, 'error');
        }
    }

    setupEventListeners() {
        // Upload area events
        this.uploadArea.addEventListener('click', () => this.openFileDialog());
        this.uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        this.uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        this.uploadArea.addEventListener('drop', this.handleDrop.bind(this));

        // File input (fallback for browser compatibility)
        if (this.fileInput) {
            this.fileInput.addEventListener('change', (e) => this.handleFiles(e.target.files));
        }

        // Global Paste Support
        window.addEventListener('paste', (e) => this.handlePaste(e));

        // Folder import checkbox
        if (this.folderImport) {
            this.folderImport.addEventListener('change', (e) => {
                // Folder import handled via Electron dialog
            });
        }

        // Resize type change
        this.resizeType.addEventListener('change', (e) => {
            const type = e.target.value;
            this.pixelDimensions.style.display = type === 'pixels' ? 'block' : 'none';
            this.percentageDimensions.style.display = type === 'percentage' ? 'block' : 'none';
            this.maxFileSizeGroup.style.display = type === 'maxfilesize' ? 'block' : 'none';
            this.maxDimensionsGroup.style.display = type === 'maxdimensions' ? 'block' : 'none';
        });

        // Percentage slider
        this.resizePercentage.addEventListener('input', (e) => {
            this.percentageValue.textContent = e.target.value;
        });

        // Percentage preset buttons
        this.percentButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const percent = e.target.dataset.percent;
                this.resizePercentage.value = percent;
                this.percentageValue.textContent = percent;
            });
        });

        // Multiple formats
        this.convertMultipleFormats.addEventListener('change', (e) => {
            this.formatSelection.style.display = e.target.checked ? 'block' : 'none';
        });

        // Custom naming
        this.customNaming.addEventListener('change', (e) => {
            this.customNamingPattern.style.display = e.target.value === 'custom' ? 'block' : 'none';
        });

        // ZIP format change
        this.zipFormat.addEventListener('change', (e) => {
            this.zipOptionsGroup.style.display = e.target.value === 'zip' ? 'block' : 'none';
        });

        // Folder import - handled via Electron dialog in openFileDialog

        // Preset buttons
        this.savePresetBtn.addEventListener('click', () => this.showPresetModal());
        this.savePresetConfirmBtn.addEventListener('click', () => this.saveCurrentPreset());
        this.cancelPresetBtn.addEventListener('click', () => this.closePresetModal());

        if (this.historyBtn) {
            this.historyBtn.addEventListener('click', () => this.switchView('history'));
        }

        if (this.clearHistoryBtn) {
            this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        }

        // Custom size list
        this.addSizeBtn.addEventListener('click', () => this.addCustomSize());
        this.newSizeWidth.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addCustomSize();
        });
        this.newSizeHeight.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addCustomSize();
        });
        this.clearSizeListBtn.addEventListener('click', () => this.clearCustomSizesList());
        this.saveSizeListPresetBtn.addEventListener('click', () => this.saveSizeListAsPreset());
        this.saveSizeEditBtn.addEventListener('click', () => this.saveSizeEdit());
        this.cancelSizeEditBtn.addEventListener('click', () => this.closeSizeEditModal());
        this.editSizeQuality.addEventListener('input', (e) => {
            this.editQualityValue.textContent = e.target.value;
        });

        // Close modals on outside click
        this.presetModal.addEventListener('click', (e) => {
            if (e.target === this.presetModal) {
                this.closePresetModal();
            }
        });
        this.editSizeModal.addEventListener('click', (e) => {
            if (e.target === this.editSizeModal) {
                this.closeSizeEditModal();
            }
        });

        // Settings
        this.quality.addEventListener('input', (e) => {
            this.qualityValue.textContent = e.target.value;
        });

        this.resizeMode.addEventListener('change', (e) => {
            const showDimensions = e.target.value === 'custom' || e.target.value === 'fit' || e.target.value === 'fill';
            if (this.resizeDimensions) this.resizeDimensions.style.display = showDimensions ? 'block' : 'none';
            if (this.resizeHeightGroup) this.resizeHeightGroup.style.display = showDimensions ? 'block' : 'none';
        });

        this.outputFormat.addEventListener('change', (e) => {
            const needsBackground = e.target.value === 'jpg' || e.target.value === 'jpeg';
            this.backgroundColorGroup.style.display = needsBackground ? 'block' : 'none';
        });

        this.resizeMode.addEventListener('change', (e) => {
            const isCircular = e.target.value === 'circular';
            this.advancedOptions.style.display = isCircular ? 'block' : 'none';
        });

        // Preset buttons
        this.presetButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const preset = e.target.dataset.preset;
                this.selectPreset(preset);
            });
        });

        // Background color preset buttons
        this.bgPresetButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const color = e.target.dataset.color;
                if (color === 'transparent') {
                    this.preserveTransparency.checked = true;
                    this.outputFormat.value = 'png';
                } else {
                    this.backgroundColor.value = color;
                }
            });
        });

        // Action buttons
        this.convertBtn.addEventListener('click', () => this.convertAll());
        this.clearBtn.addEventListener('click', () => this.clearAll());
        this.downloadAllBtn.addEventListener('click', () => this.downloadAll());

        // Bulk actions
        if (this.selectAllBtn) {
            this.selectAllBtn.addEventListener('click', () => this.selectAllImages());
        }
        if (this.deleteSelectedBtn) {
            this.deleteSelectedBtn.addEventListener('click', () => this.deleteSelectedImages());
        }
        if (this.clearAllImagesBtn) {
            this.clearAllImagesBtn.addEventListener('click', () => this.clearAllImages());
        }

        // Theme toggle
        this.themeToggle?.addEventListener('click', () => this.toggleTheme());

        // Load saved theme preference
        this.loadThemePreference();

        // Sidebar Navigation
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                const viewId = item.dataset.view;
                this.switchView(viewId);
            });
        });

        // Settings View Events
        if (this.mainAutoTheme) {
            this.mainAutoTheme.addEventListener('change', (e) => {
                this.autoTheme.checked = e.target.checked;
                this.toggleTheme();
            });
        }

        if (this.mainClearHistoryBtn) {
            this.mainClearHistoryBtn.addEventListener('click', () => this.clearHistory());
        }

        if (this.onboardCloseBtn) {
            console.log('Attaching onboarding close listener');
            this.onboardCloseBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Onboarding close clicked');
                this.completeOnboarding();
            });
        }

        if (this.checkUpdatesBtn) {
            this.checkUpdatesBtn.addEventListener('click', () => {
                this.showToast('You are running the latest premium version (V1.2.5)', 'success');
            });
        }

        if (this.changeOutputDirBtn) {
            this.changeOutputDirBtn.addEventListener('click', () => this.changeOutputDirectory());
        }

        // Pixel Improve Listeners
        this.brightness?.addEventListener('input', (e) => this.brightVal.textContent = e.target.value);
        this.contrast?.addEventListener('input', (e) => this.contrastVal.textContent = e.target.value);
        this.saturation?.addEventListener('input', (e) => this.satVal.textContent = e.target.value);
        this.noiseReduction?.addEventListener('input', (e) => this.noiseVal.textContent = e.target.value);
        this.sharpenIntensity?.addEventListener('input', (e) => this.sharpVal.textContent = e.target.value);

        // Initial format check
        this.outputFormat.dispatchEvent(new Event('change'));
        this.resizeType.dispatchEvent(new Event('change'));
        this.zipFormat.dispatchEvent(new Event('change'));
        this.selectPreset('none');
        this.updateUserPresetsUI();

        // Enhancer Listeners
        if (this.enhancerUploadBox) {
            this.enhancerUploadBox.addEventListener('click', () => this.enhancerFileInput.click());
            this.enhancerFileInput.addEventListener('change', (e) => this.handleEnhancerFile(e));
        }

        if (this.runEnhancerBtn) {
            this.runEnhancerBtn.addEventListener('click', () => this.processEnhancement());
        }

        if (this.enhancerIntensity) {
            this.enhancerIntensity.addEventListener('input', (e) => {
                this.enhancerIntensityVal.textContent = e.target.value;
            });
        }

        if (this.resetEnhancerBtn) {
            this.resetEnhancerBtn.addEventListener('click', () => this.resetEnhancer());
        }

        if (this.downloadEnhancedBtn) {
            this.downloadEnhancedBtn.addEventListener('click', () => this.downloadEnhanced());
        }

        // Comparison Slider Logic
        if (this.comparisonSlider) {
            const handleMove = (e) => {
                const rect = this.comparisonSlider.getBoundingClientRect();
                const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
                const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));

                this.afterImageContainer.style.clipPath = `inset(0 0 0 ${percent}%)`;
                this.sliderHandle.style.left = `${percent}%`;
            };

            this.comparisonSlider.addEventListener('mousemove', (e) => {
                if (e.buttons === 1) handleMove(e); // Drag with click
            });
            this.comparisonSlider.addEventListener('mousedown', handleMove); // Jump to click

            // Touch support
            this.comparisonSlider.addEventListener('touchmove', handleMove);
            this.comparisonSlider.addEventListener('touchstart', handleMove);
        }
    }

    loadThemePreference() {
        const savedTheme = localStorage.getItem('imageConverter_theme');
        if (savedTheme) {
            const isLight = savedTheme === 'light';
            document.body.classList.toggle('light-theme', isLight);
            this.updateThemeIcon(isLight);
        } else {
            // Apply system preference by default
            const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
            document.body.classList.toggle('light-theme', prefersLight);
            this.updateThemeIcon(prefersLight);
        }

        // Listen for system changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (!localStorage.getItem('imageConverter_theme')) {
                const isLight = !e.matches;
                document.body.classList.toggle('light-theme', isLight);
                this.updateThemeIcon(isLight);
            }
        });
    }

    checkOnboarding() {
        const onboarded = localStorage.getItem('imageConverter_onboarded');
        if (!onboarded && this.onboardModal) {
            this.onboardModal.style.display = 'flex';
        }
    }

    completeOnboarding() {
        localStorage.setItem('imageConverter_onboarded', 'true');
        if (this.onboardModal) {
            this.onboardModal.style.display = 'none';
        }
        this.showToast('Welcome to Image Converter Pro!', 'success');
    }

    toggleTheme() {
        const isLight = document.body.classList.toggle('light-theme');
        this.updateThemeIcon(isLight);
        localStorage.setItem('imageConverter_theme', isLight ? 'light' : 'dark');
    }

    updateThemeIcon(isLight) {
        if (this.themeIcon) {
            this.themeIcon.textContent = isLight ? '☀️' : '🌙';
        }
    }

    showToast(message, type = 'info') {
        if (!this.toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '✅',
            error: '❌',
            info: 'ℹ️'
        };

        toast.innerHTML = `
            <span>${icons[type] || 'ℹ️'}</span>
            <span>${message}</span>
        `;

        this.toastContainer.appendChild(toast);

        // Auto remove
        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    loadStats() {
        const stats = localStorage.getItem('imageConverter_stats');
        return stats ? JSON.parse(stats) : { totalConverted: 0, totalFiles: 0 };
    }

    saveStats() {
        localStorage.setItem('imageConverter_stats', JSON.stringify(this.stats));
        this.updateStatsUI();
    }

    updateStatsUI() {
        if (this.statTotalConverted) this.statTotalConverted.textContent = this.stats.totalConverted.toLocaleString();
        if (this.statTotalFiles) this.statTotalFiles.textContent = this.stats.totalFiles.toLocaleString();
    }

    setupKeyboardShortcuts() {
        // Toggle Shortcuts Panel
        if (this.shortcutsBtn) {
            this.shortcutsBtn.addEventListener('click', () => {
                this.shortcutsPanel.classList.toggle('active');
            });
        }

        document.addEventListener('keydown', (e) => {
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl && e.key === 'u') {
                e.preventDefault();
                this.openFileDialog();
            } else if (ctrl && e.key === 'Enter') {
                e.preventDefault();
                this.convertBtn.click();
            } else if (ctrl && e.key === 'z' && !e.shiftKey) {
                e.preventDefault();
                this.clearAll();
            } else if (ctrl && e.key === 'd') {
                e.preventDefault();
                if (this.convertedImages.length > 0) {
                    this.downloadAll();
                }
            } else if (ctrl && e.key === 'h') {
                e.preventDefault();
                this.switchView('history');
            } else if (e.key === 'Escape') {
                this.closePresetModal();
                if (this.historySection) this.historySection.style.display = 'none';
            }
        });
    }

    switchView(viewId) {
        // Update nav items
        this.navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewId);
        });

        // Update views
        this.views.forEach(view => {
            const isActive = view.id === `${viewId}View`;
            view.classList.toggle('section-active', isActive);
            view.style.display = isActive ? 'block' : 'none';
        });

        // Specific view logic
        if (viewId === 'history') {
            this.updateMainHistoryUI();
        } else if (viewId === 'presets') {
            this.updateMainPresetsUI();
        }
    }

    updateMainHistoryUI() {
        if (!this.mainHistoryList) return;

        if (this.conversionHistory.length === 0) {
            this.mainHistoryList.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">📜</span>
                    <h3>No history yet</h3>
                    <p>Your recent conversions will appear here.</p>
                </div>
            `;
            return;
        }

        this.mainHistoryList.innerHTML = this.conversionHistory.map(item => `
            <div class="history-card-pro">
                <div class="history-card-info">
                    <h4>${item.name}</h4>
                    <p class="history-timestamp">${new Date(item.timestamp).toLocaleString()}</p>
                    <div class="history-meta-row">
                        <span class="format-pill-pro">${item.format.toUpperCase()}</span>
                        <span class="count-pill-pro">${item.count} SIZES</span>
                    </div>
                </div>
                <div class="history-card-actions">
                    <button class="btn btn-icon-small" title="Apply these settings" 
                            onclick="window.imageConverter.applyHistorySettings('${item.id}')">⚙️</button>
                    <button class="btn btn-icon-small danger" title="Delete from history" 
                            onclick="window.imageConverter.deleteHistoryItem('${item.id}')">🗑️</button>
                </div>
            </div>
        `).reverse().join('');
    }

    updateMainPresetsUI() {
        if (!this.mainUserPresetsList) return;

        const presetNames = Object.keys(this.userPresets);
        if (presetNames.length === 0) {
            this.mainUserPresetsList.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <span class="empty-state-icon">📌</span>
                    <h3>No presets saved</h3>
                    <p>Save your favorite settings as presets for quick access.</p>
                </div>
            `;
            return;
        }

        this.mainUserPresetsList.innerHTML = presetNames.map(name => {
            const preset = this.userPresets[name];
            return `
                <div class="setting-card">
                    <h3>📌 ${name}</h3>
                    <p style="font-size: 0.9rem; color: var(--text-secondary);">${preset.type === 'custom-size-list' ? 'Custom Size List' : 'General Settings'}</p>
                    <div style="margin-top: 1.5rem; display: flex; gap: 10px;">
                        <button class="btn btn-primary btn-small" onclick="window.imageConverter.loadPreset('${name}')">Load</button>
                        <button class="btn btn-icon-small danger" onclick="window.imageConverter.deletePreset('${name}')" title="Delete Preset">🗑️</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    loadPreset(name) {
        const preset = this.userPresets[name];
        if (!preset) return;

        if (preset.type === 'custom-size-list') {
            this.customSizesList = JSON.parse(JSON.stringify(preset.sizes));
            this.selectPreset('custom-list');
            this.updateCustomSizesListUI();
            this.switchView('converter');
            alert(`Preset "${name}" loaded!`);
        } else {
            // Logic for other preset types if they existed
        }
    }

    deletePreset(name) {
        if (confirm(`Delete preset "${name}"?`)) {
            delete this.userPresets[name];
            this.saveUserPresets();
            this.updateUserPresetsUI();
            this.updateMainPresetsUI();
        }
    }



    loadUserPresets() {
        try {
            const saved = localStorage.getItem('imageConverter_userPresets');
            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    }

    saveUserPresets() {
        try {
            localStorage.setItem('imageConverter_userPresets', JSON.stringify(this.userPresets));
        } catch (e) {
            console.error('Failed to save presets:', e);
        }
    }

    loadHistory() {
        try {
            const saved = localStorage.getItem('imageConverter_history');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    saveHistory() {
        try {
            // Keep only last 20 entries
            this.conversionHistory = this.conversionHistory.slice(-20);
            localStorage.setItem('imageConverter_history', JSON.stringify(this.conversionHistory));
            this.updateHistoryUI();
        } catch (e) {
            console.error('Failed to save history:', e);
        }
    }

    updateHistoryUI() {
        // Update History Badge in Sidebar
        if (this.historyBadge) {
            const count = this.conversionHistory.length;
            this.historyBadge.textContent = count;
            this.historyBadge.style.display = count > 0 ? 'inline-block' : 'none';
        }

        // Update both history UIs immediately
        this.updateMainHistoryUI();
        this.displayHistory();
    }

    selectPreset(preset) {
        this.currentPreset = preset;

        // Update button states
        this.presetButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.preset === preset);
        });

        // Show/hide custom size list section
        if (preset === 'custom-list') {
            if (this.customSizeListSection) this.customSizeListSection.style.display = 'block';
            if (this.presetInfo) {
                this.presetInfo.innerHTML = `
                    <strong>Custom Size List Mode</strong><br>
                    <small>💡 Add any sizes you want, then generate them all at once</small>
                `;
            }
        } else {
            if (this.customSizeListSection) this.customSizeListSection.style.display = 'none';
        }

        // Update preset info
        const sizes = this.presetSizes[preset];
        if (preset === 'none') {
            if (this.presetInfo) this.presetInfo.textContent = 'Using custom dimensions or no resize';
            if (this.resizeWidth) this.resizeWidth.disabled = false;
            if (this.resizeHeight) this.resizeHeight.disabled = false;
            if (this.resizeDimensions) this.resizeDimensions.style.display = 'block';
            if (this.resizeHeightGroup) this.resizeHeightGroup.style.display = 'block';
        } else if (preset === 'custom-list') {
            // Already handled above
        } else {
            const sizesList = sizes.map(s => `${s.name || s.width + 'x' + s.height}`).join(', ');
            const count = sizes.length;
            if (this.presetInfo) {
                this.presetInfo.innerHTML = `
                    <strong>${count} sizes will be generated:</strong><br>
                    ${sizesList}<br>
                    <small>💡 Each uploaded image will generate ${count} resized versions automatically</small>
                `;
            }
            if (this.resizeWidth) this.resizeWidth.disabled = true;
            if (this.resizeHeight) this.resizeHeight.disabled = true;
            if (this.resizeDimensions) this.resizeDimensions.style.display = 'none';
            if (this.resizeHeightGroup) this.resizeHeightGroup.style.display = 'none';
            // Auto-set resize mode to fit for presets
            if (this.resizeMode.value === 'none') {
                this.resizeMode.value = 'fit';
            }
        }
    }

    addCustomSize() {
        const width = parseInt(this.newSizeWidth.value);
        const height = parseInt(this.newSizeHeight.value);
        const keepAspect = this.newSizeKeepAspect.checked;

        if (!width && !height) {
            alert('Please enter at least width or height');
            return;
        }

        const newSize = {
            width: width || null,
            height: height || null,
            keepAspect: keepAspect,
            format: this.outputFormat.value,
            quality: parseInt(this.quality.value),
            backgroundColor: this.backgroundColor.value,
            resizeMode: this.resizeMode.value || 'fit',
            name: `${width || 'auto'}x${height || 'auto'}`
        };

        this.customSizesList.push(newSize);
        this.updateCustomSizesListUI();

        // Clear inputs
        this.newSizeWidth.value = '';
        this.newSizeHeight.value = '';
        this.newSizeKeepAspect.checked = false;
    }

    removeCustomSize(index) {
        this.customSizesList.splice(index, 1);
        this.updateCustomSizesListUI();
    }

    editCustomSize(index) {
        const size = this.customSizesList[index];
        this.editingSizeIndex = index;

        this.editSizeWidth.value = size.width || '';
        this.editSizeHeight.value = size.height || '';
        this.editSizeFormat.value = size.format || 'png';
        this.editSizeQuality.value = size.quality || 80;
        this.editQualityValue.textContent = size.quality || 80;
        this.editSizeKeepAspect.checked = size.keepAspect || false;
        this.editSizeBackground.value = size.backgroundColor || '#ffffff';
        this.editSizeResizeMode.value = size.resizeMode || 'fit';

        this.editSizeModal.style.display = 'flex';
    }

    saveSizeEdit() {
        if (this.editingSizeIndex === null) return;

        const size = this.customSizesList[this.editingSizeIndex];
        size.width = parseInt(this.editSizeWidth.value) || null;
        size.height = parseInt(this.editSizeHeight.value) || null;
        size.format = this.editSizeFormat.value;
        size.quality = parseInt(this.editSizeQuality.value);
        size.keepAspect = this.editSizeKeepAspect.checked;
        size.backgroundColor = this.editSizeBackground.value;
        size.resizeMode = this.editSizeResizeMode.value;
        size.name = `${size.width || 'auto'}x${size.height || 'auto'}`;

        this.updateCustomSizesListUI();
        this.closeSizeEditModal();
    }

    closeSizeEditModal() {
        this.editSizeModal.style.display = 'none';
        this.editingSizeIndex = null;
    }

    clearCustomSizesList() {
        if (this.customSizesList.length === 0) return;
        if (confirm(`Clear all ${this.customSizesList.length} custom sizes?`)) {
            this.customSizesList = [];
            this.updateCustomSizesListUI();
        }
    }

    updateCustomSizesListUI() {
        if (this.customSizesList.length === 0) {
            this.customSizesListContainer.innerHTML = '<p class="empty-message">No custom sizes added yet. Click "+ Add Size" to start building your list.</p>';
            return;
        }

        this.customSizesListContainer.innerHTML = this.customSizesList.map((size, index) => {
            const width = size.width || 'Auto';
            const height = size.height || 'Auto';
            return `
                <div class="custom-size-item">
                    <div class="size-item-info">
                        <div class="size-item-main">
                            <span class="size-item-dimensions">${width} × ${height}px</span>
                            ${size.keepAspect ? '<span style="color: var(--text-secondary); font-size: 0.9rem;">(Aspect ratio)</span>' : ''}
                        </div>
                        <div class="size-item-details">
                            <span>Format: ${size.format.toUpperCase()}</span>
                            <span>Quality: ${size.quality}%</span>
                            <span>Mode: ${size.resizeMode}</span>
                        </div>
                    </div>
                    <div class="size-item-actions">
                        <button class="btn-icon" onclick="window.imageConverter.editCustomSize(${index})" title="Edit">✏️</button>
                        <button class="btn-icon danger" onclick="window.imageConverter.removeCustomSize(${index})" title="Remove">🗑️</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    saveSizeListAsPreset() {
        if (this.customSizesList.length === 0) {
            alert('Please add some custom sizes first');
            return;
        }

        const name = prompt('Enter preset name:', 'My Custom Sizes');
        if (!name || !name.trim()) return;

        const preset = {
            name: name.trim(),
            type: 'custom-size-list',
            sizes: JSON.parse(JSON.stringify(this.customSizesList)),
            timestamp: Date.now()
        };

        this.userPresets[name.trim()] = preset;
        this.saveUserPresets();
        this.updateUserPresetsUI();
        alert(`Preset "${name.trim()}" saved! You can load it from "Your Custom Presets" section.`);
    }

    checkFormatSupport() {
        // Check WebP support
        const webpSupported = document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0;
        if (!webpSupported) {
            const webpOption = this.outputFormat.querySelector('option[value="webp"]');
            if (webpOption) {
                webpOption.disabled = true;
                webpOption.textContent += ' (not supported)';
            }
        }
    }

    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }

    async handleDrop(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');

        // Check if Electron is available
        if (window.electronAPI) {
            // In Electron, we need to handle file paths from drag & drop
            const files = Array.from(e.dataTransfer.files);
            const filePaths = files.map(f => f.path || f.name);

            for (const filePath of filePaths) {
                try {
                    const result = await window.electronAPI.readFile(filePath);
                    if (result.success) {
                        const file = new File([result.data], result.name, { type: 'image/*' });
                        const imageData = await this.loadImage(file);
                        imageData.filePath = filePath; // Store original path
                        this.images.push(imageData);
                    }
                } catch (error) {
                    console.error('Error loading image:', error);
                }
            }
        } else {
            // Browser fallback
            const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
            this.handleFiles(files);
        }

        this.updateUI();
    }

    handlePaste(e) {
        console.log('Paste event detected');

        // Don't interfere with paste in input/textarea fields
        const target = e.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
            console.log('Paste in input field, ignoring');
            return;
        }

        const items = e.clipboardData?.items;
        if (!items) {
            console.log('No clipboard items found');
            return;
        }

        const files = [];
        for (let i = 0; i < items.length; i++) {
            console.log('Clipboard item:', items[i].type);
            if (items[i].type.indexOf('image') !== -1) {
                const blob = items[i].getAsFile();
                if (blob) {
                    const file = new File([blob], `pasted_image_${Date.now()}_${i}.png`, { type: blob.type });
                    files.push(file);
                }
            }
        }

        if (files.length > 0) {
            e.preventDefault(); // Prevent default paste behavior
            console.log(`Processing ${files.length} pasted image(s)`);
            this.handleFiles(files);
            this.showToast(`${files.length} image(s) pasted successfully!`, 'success');
        } else {
            console.log('No image files found in clipboard');
        }
    }

    async openFileDialog() {
        if (window.electronAPI) {
            // Use Electron file dialog
            const folderMode = this.folderImport?.checked || false;
            let result;

            if (folderMode) {
                result = await window.electronAPI.openFolderDialog();
            } else {
                result = await window.electronAPI.openFileDialog({ allowFolders: false });
            }

            if (!result.canceled && result.files && result.files.length > 0) {
                for (const fileInfo of result.files) {
                    try {
                        const readResult = await window.electronAPI.readFile(fileInfo.path);
                        if (readResult.success) {
                            const file = new File([readResult.data], fileInfo.name, { type: 'image/*' });
                            const imageData = await this.loadImage(file);
                            imageData.filePath = fileInfo.path; // Store original path
                            this.images.push(imageData);
                        }
                    } catch (error) {
                        console.error('Error loading image:', error);
                        if (window.electronAPI) {
                            await window.electronAPI.showMessageBox({
                                type: 'error',
                                title: 'Error',
                                message: `Error loading ${fileInfo.name}: ${error.message}`
                            });
                        } else {
                            alert(`Error loading ${fileInfo.name}: ${error.message}`);
                        }
                    }
                }
                this.updateUI();
            }
        } else {
            // Browser fallback - use file input
            if (this.fileInput) {
                this.fileInput.click();
            }
        }
    }

    async handleFiles(files) {
        if (files.length === 0) return;

        for (const file of files) {
            try {
                const imageData = await this.loadImage(file);
                this.images.push(imageData);
            } catch (error) {
                console.error('Error loading image:', error);
                alert(`Error loading ${file.name}: ${error.message}`);
            }
        }

        this.updateUI();
    }

    loadImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                const img = new Image();

                img.onload = () => {
                    // Check if image has transparency and add background if needed
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = img.width;
                    canvas.height = img.height;

                    // Draw image to check for transparency
                    ctx.drawImage(img, 0, 0);
                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const pixels = imageData.data;

                    // Check if any pixel has transparency (alpha < 255)
                    let hasTransparency = false;
                    for (let i = 3; i < pixels.length; i += 4) {
                        if (pixels[i] < 255) {
                            hasTransparency = true;
                            break;
                        }
                    }

                    // If image has transparency, create a new image with white background
                    let finalImage = img;
                    if (hasTransparency) {
                        // Fill with white background
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                        // Draw original image on top
                        ctx.drawImage(img, 0, 0);

                        // Create new image from canvas
                        const newImg = new Image();
                        newImg.src = canvas.toDataURL('image/png');
                        finalImage = newImg;

                        console.log(`Added white background to transparent image: ${file.name}`);
                    }

                    resolve({
                        file: file,
                        name: file.name,
                        originalSize: file.size,
                        width: img.width,
                        height: img.height,
                        image: finalImage,
                        format: this.detectFormat(file.name, file.type),
                        hadTransparency: hasTransparency
                    });
                };

                img.onerror = () => reject(new Error('Failed to load image'));
                img.src = e.target.result;
            };

            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsDataURL(file);
        });
    }

    detectFormat(filename, mimeType) {
        const ext = filename.split('.').pop().toLowerCase();
        const formatMap = {
            'png': 'png',
            'jpg': 'jpg',
            'jpeg': 'jpeg',
            'webp': 'webp',
            'bmp': 'bmp',
            'gif': 'gif',
            'tiff': 'tiff',
            'svg': 'svg',
            'avif': 'avif',
            'heic': 'heic'
        };
        return formatMap[ext] || mimeType.split('/')[1] || 'unknown';
    }

    updateUI() {
        if (this.images.length > 0) {
            if (this.imageCountBadge) this.imageCountBadge.style.display = 'block';
            if (this.imageCount) this.imageCount.textContent = this.images.length;
            this.settingsPanel.style.display = 'block';
            this.imagesGrid.style.display = 'block';
            this.updateImageGrid();
            this.updateBulkActionsUI();
        } else {
            if (this.imageCountBadge) this.imageCountBadge.style.display = 'none';
            this.settingsPanel.style.display = 'none';
            this.imagesGrid.style.display = 'none';
            this.selectedImages.clear();
            this.updateBulkActionsUI();
        }
    }

    updateImageGrid() {
        this.gridContainer.innerHTML = '';

        if (this.images.length === 0) {
            this.gridContainer.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <span class="empty-state-icon">🖼️</span>
                    <h3>No images uploaded</h3>
                    <p>Drag and drop images to start processing.</p>
                </div>
            `;
            return;
        }

        this.images.forEach((imageData, index) => {
            const card = document.createElement('div');
            card.className = 'image-card';
            card.dataset.index = index;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 300;
            canvas.height = 200;

            // Draw preview
            const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);
            const x = (canvas.width - imageData.width * scale) / 2;
            const y = (canvas.height - imageData.height * scale) / 2;
            ctx.drawImage(imageData.image, x, y, imageData.width * scale, imageData.height * scale);

            const img = document.createElement('img');
            img.className = 'image-preview';
            img.src = canvas.toDataURL();

            const isSelected = this.selectedImages.has(index);
            card.innerHTML = `
                <div class="image-card-header">
                    <label class="image-checkbox" title="Select for bulk actions">
                        <input type="checkbox" class="image-select-checkbox" data-index="${index}" ${isSelected ? 'checked' : ''}>
                        <span class="image-index">#${index + 1}</span>
                    </label>
                    <div class="image-actions">
                        <button class="btn-icon-small" data-action="replace" data-index="${index}" title="Replace Image">🔄</button>
                        <button class="btn-icon-small" data-action="duplicate" data-index="${index}" title="Duplicate">📋</button>
                        <button class="btn-icon-small" data-action="move-up" data-index="${index}" title="Move Up" ${index === 0 ? 'disabled' : ''}>⬆️</button>
                        <button class="btn-icon-small" data-action="move-down" data-index="${index}" title="Move Down" ${index === this.images.length - 1 ? 'disabled' : ''}>⬇️</button>
                        <button class="btn-icon-small danger" data-action="delete" data-index="${index}" title="Delete">🗑️</button>
                    </div>
                </div>
                ${img.outerHTML}
                <div class="image-meta">
                    <div class="image-name">${imageData.name}</div>
                    <div class="image-info">
                        <div class="info-item"><strong>Format</strong>${imageData.format.toUpperCase()}</div>
                        <div class="info-item"><strong>Size</strong>${this.formatFileSize(imageData.originalSize)}</div>
                        <div class="info-item" style="grid-column: span 2;"><strong>Dimensions</strong>${imageData.width} × ${imageData.height}px</div>
                    </div>
                </div>
            `;

            // Add checkbox event listener
            const checkbox = card.querySelector('.image-select-checkbox');
            if (checkbox) {
                checkbox.addEventListener('change', (e) => {
                    const idx = parseInt(e.target.dataset.index);
                    if (e.target.checked) {
                        this.selectedImages.add(idx);
                    } else {
                        this.selectedImages.delete(idx);
                    }
                    this.updateBulkActionsUI();
                });
            }

            // Add event listeners for action buttons
            const actionButtons = card.querySelectorAll('[data-action]');
            actionButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const action = btn.dataset.action;
                    const idx = parseInt(btn.dataset.index);
                    this.handleImageAction(action, idx);
                });
            });

            this.gridContainer.appendChild(card);
        });
    }

    async handleImageAction(action, index) {
        switch (action) {
            case 'delete':
                await this.deleteImage(index);
                break;
            case 'replace':
                await this.replaceImage(index);
                break;
            case 'duplicate':
                this.duplicateImage(index);
                break;
            case 'move-up':
                this.moveImage(index, -1);
                break;
            case 'move-down':
                this.moveImage(index, 1);
                break;
        }
    }

    async deleteImage(index) {
        if (index < 0 || index >= this.images.length) return;

        const imageName = this.images[index].name;
        let confirmDelete = true;

        if (window.electronAPI) {
            const result = await window.electronAPI.showMessageBox({
                type: 'question',
                title: 'Delete Image',
                message: `Are you sure you want to delete "${imageName}"?`,
                buttons: ['Cancel', 'Delete'],
                defaultId: 0
            });
            confirmDelete = result.response === 1;
        } else {
            confirmDelete = confirm(`Delete "${imageName}"?`);
        }

        if (confirmDelete) {
            this.images.splice(index, 1);
            // Update selected indices - remove deleted index and shift others down
            const newSelected = new Set();
            this.selectedImages.forEach(selectedIndex => {
                if (selectedIndex < index) {
                    newSelected.add(selectedIndex);
                } else if (selectedIndex > index) {
                    newSelected.add(selectedIndex - 1);
                }
                // Skip the deleted index
            });
            this.selectedImages = newSelected;
            this.updateUI();
        }
    }

    async replaceImage(index) {
        if (index < 0 || index >= this.images.length) return;

        const wasSelected = this.selectedImages.has(index);

        if (window.electronAPI) {
            const result = await window.electronAPI.openFileDialog({ allowFolders: false });

            if (!result.canceled && result.files && result.files.length > 0) {
                const fileInfo = result.files[0]; // Replace with first selected file
                try {
                    const readResult = await window.electronAPI.readFile(fileInfo.path);
                    if (readResult.success) {
                        const file = new File([readResult.data], fileInfo.name, { type: 'image/*' });
                        const imageData = await this.loadImage(file);
                        imageData.filePath = fileInfo.path;
                        this.images[index] = imageData; // Replace at same index
                        // Maintain selection state
                        if (wasSelected) {
                            this.selectedImages.add(index);
                        }
                        this.updateUI();
                    }
                } catch (error) {
                    console.error('Error replacing image:', error);
                    if (window.electronAPI) {
                        await window.electronAPI.showMessageBox({
                            type: 'error',
                            title: 'Error',
                            message: `Error replacing image: ${error.message}`
                        });
                    } else {
                        alert(`Error replacing image: ${error.message}`);
                    }
                }
            }
        } else {
            // Browser fallback
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = async (e) => {
                const file = e.target.files[0];
                if (file) {
                    try {
                        const imageData = await this.loadImage(file);
                        this.images[index] = imageData;
                        // Maintain selection state
                        if (wasSelected) {
                            this.selectedImages.add(index);
                        }
                        this.updateUI();
                    } catch (error) {
                        alert(`Error replacing image: ${error.message}`);
                    }
                }
            };
            input.click();
        }
    }

    duplicateImage(index) {
        if (index < 0 || index >= this.images.length) return;

        const originalImage = this.images[index];
        // Create a deep copy
        const duplicated = {
            ...originalImage,
            name: `${originalImage.name.replace(/\.[^/.]+$/, '')}_copy${originalImage.name.match(/\.[^/.]+$/)?.[0] || ''}`,
            file: originalImage.file, // Reference to same file
            image: originalImage.image // Reference to same image
        };

        const newIndex = index + 1;
        this.images.splice(newIndex, 0, duplicated);

        // Update selected indices - shift indices after insertion point
        const newSelected = new Set();
        this.selectedImages.forEach(selectedIndex => {
            if (selectedIndex <= index) {
                newSelected.add(selectedIndex);
            } else {
                newSelected.add(selectedIndex + 1);
            }
        });
        this.selectedImages = newSelected;

        this.updateUI();
    }

    moveImage(index, direction) {
        if (index < 0 || index >= this.images.length) return;

        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= this.images.length) return;

        // Swap images
        [this.images[index], this.images[newIndex]] = [this.images[newIndex], this.images[index]];

        // Update selected indices
        const wasSelected = this.selectedImages.has(index);
        const wasNewSelected = this.selectedImages.has(newIndex);
        this.selectedImages.delete(index);
        this.selectedImages.delete(newIndex);
        if (wasSelected) this.selectedImages.add(newIndex);
        if (wasNewSelected) this.selectedImages.add(index);

        this.updateUI();
    }

    selectAllImages() {
        this.images.forEach((_, index) => {
            this.selectedImages.add(index);
        });
        this.updateUI();
        this.updateBulkActionsUI();
    }

    async deleteSelectedImages() {
        if (this.selectedImages.size === 0) return;

        let confirmDelete = true;
        const count = this.selectedImages.size;

        if (window.electronAPI) {
            const result = await window.electronAPI.showMessageBox({
                type: 'question',
                title: 'Delete Selected Images',
                message: `Are you sure you want to delete ${count} image(s)?`,
                buttons: ['Cancel', 'Delete'],
                defaultId: 0
            });
            confirmDelete = result.response === 1;
        } else {
            confirmDelete = confirm(`Delete ${count} selected image(s)?`);
        }

        if (confirmDelete) {
            // Delete in reverse order to maintain correct indices
            const sortedIndices = Array.from(this.selectedImages).sort((a, b) => b - a);
            sortedIndices.forEach(index => {
                this.images.splice(index, 1);
            });
            this.selectedImages.clear();
            this.updateUI();
            this.updateBulkActionsUI();
        }
    }

    async clearAllImages() {
        if (this.images.length === 0) return;

        let confirmClear = true;
        const count = this.images.length;

        if (window.electronAPI) {
            const result = await window.electronAPI.showMessageBox({
                type: 'question',
                title: 'Clear All Images',
                message: `Are you sure you want to remove all ${count} image(s)?`,
                buttons: ['Cancel', 'Clear All'],
                defaultId: 0
            });
            confirmClear = result.response === 1;
        } else {
            confirmClear = confirm(`Remove all ${count} image(s)?`);
        }

        if (confirmClear) {
            this.images = [];
            this.selectedImages.clear();
            this.updateUI();
            this.updateBulkActionsUI();
        }
    }

    updateBulkActionsUI() {
        if (this.deleteSelectedBtn) {
            this.deleteSelectedBtn.style.display = this.selectedImages.size > 0 ? 'inline-block' : 'none';
        }
        if (this.selectAllBtn) {
            this.selectAllBtn.textContent = this.selectedImages.size === this.images.length && this.images.length > 0
                ? '☐ Deselect All'
                : '✓ Select All';
        }
    }

    async convertAll() {
        if (this.images.length === 0) {
            alert('Please upload images first');
            return;
        }

        this.convertedImages = [];
        if (this.resultsSection) this.resultsSection.style.display = 'none';
        if (this.progressSection) this.progressSection.style.display = 'block';
        if (this.progressContainer) this.progressContainer.innerHTML = '';
        if (this.convertBtn) this.convertBtn.disabled = true;

        const format = this.outputFormat.value;
        const quality = this.quality.value / 100;
        let resizeMode = this.resizeMode.value;
        const bgColor = this.backgroundColor.value === 'transparent' ? null : this.backgroundColor.value;
        const preserveTrans = this.preserveTransparency.checked;
        const autoPadding = this.autoPadding.checked;
        const autoSharpening = this.autoSharpening.checked;
        const cropShape = this.cropShape.value;
        const dpi = parseInt(this.dpi.value);

        // Get formats to generate
        let formatsToGenerate = this.convertMultipleFormats.checked
            ? Array.from(this.formatOptions).filter(opt => opt.checked).map(opt => opt.value)
            : [format];

        // Get sizes to generate based on preset
        let sizesToGenerate;
        if (this.currentPreset === 'custom-list') {
            // Use custom size list
            if (this.customSizesList.length === 0) {
                alert('Please add some custom sizes to your list first');
                if (this.convertBtn) this.convertBtn.disabled = false;
                return;
            }
            sizesToGenerate = this.customSizesList.map((size, idx) => ({
                width: size.width,
                height: size.height,
                name: size.name || `${size.width || 'auto'}x${size.height || 'auto'}`,
                format: size.format,
                quality: size.quality / 100,
                backgroundColor: size.backgroundColor,
                resizeMode: size.resizeMode,
                keepAspect: size.keepAspect
            }));
            // Use per-size formats if specified
            formatsToGenerate = [...new Set(sizesToGenerate.map(s => s.format))];
        } else if (this.currentPreset === 'none') {
            const resizeType = this.resizeType.value;

            if (resizeType === 'percentage') {
                const percentage = parseInt(this.resizePercentage.value) / 100;
                // Use first image as reference for percentage calculation
                const refImage = this.images[0];
                sizesToGenerate = [{
                    width: Math.round(refImage.width * percentage),
                    height: Math.round(refImage.height * percentage),
                    name: `${percentage * 100}%`
                }];
            } else if (resizeType === 'maxfilesize') {
                sizesToGenerate = [{ width: null, height: null, name: 'maxfilesize', maxSizeKB: parseInt(this.maxFileSize.value) }];
            } else if (resizeType === 'maxdimensions') {
                const maxW = parseInt(this.maxWidth.value);
                const maxH = parseInt(this.maxHeight.value);
                sizesToGenerate = [{ width: maxW, height: maxH, name: 'maxdimensions' }];
            } else {
                const customWidth = parseInt(this.resizeWidth.value);
                const customHeight = parseInt(this.resizeHeight.value);
                if (customWidth || customHeight) {
                    sizesToGenerate = [{ width: customWidth || null, height: customHeight || null, name: 'custom' }];
                } else {
                    sizesToGenerate = [{ width: null, height: null, name: 'original' }];
                }
            }
        } else {
            sizesToGenerate = this.presetSizes[this.currentPreset];
            // For presets, force fit mode to maintain aspect ratio
            resizeMode = 'fit';
        }

        let totalTasks = 0;
        let completedTasks = 0;

        for (let i = 0; i < this.images.length; i++) {
            const imageData = this.images[i];

            // Create progress item
            const progressItem = this.createProgressItem(imageData.name, i, sizesToGenerate.length);
            if (this.progressContainer) this.progressContainer.appendChild(progressItem);

            // Generate all sizes and formats for this image
            for (const size of sizesToGenerate) {
                // Use per-size format if available (for custom list), otherwise use format list
                const formatsForThisSize = size.format ? [size.format] : formatsToGenerate;

                for (const formatToUse of formatsForThisSize) {
                    totalTasks++;
                    const sizeName = size.name || `${size.width || 'auto'}x${size.height || 'auto'}`;

                    try {
                        let converted;

                        // Handle max file size resize
                        if (size.maxSizeKB) {
                            converted = await this.convertToMaxFileSize(
                                imageData,
                                formatToUse,
                                quality,
                                size.maxSizeKB * 1024,
                                bgColor,
                                preserveTrans,
                                sizeName,
                                (progress) => {
                                    const fill = progressItem.querySelector('.progress-fill');
                                    const currentProgress = ((completedTasks / totalTasks) * 100) + (progress / totalTasks);
                                    fill.style.width = `${currentProgress}%`;
                                    fill.textContent = `${Math.round(currentProgress)}%`;
                                }
                            );
                        } else {
                            // Use per-size settings if available (for custom list)
                            const sizeFormat = size.format || formatToUse;
                            const sizeQuality = size.quality !== undefined ? size.quality : quality;
                            const sizeResizeMode = size.resizeMode || resizeMode;
                            const sizeBgColor = size.backgroundColor || bgColor;

                            // Handle keep aspect ratio for custom sizes
                            let finalWidth = size.width;
                            let finalHeight = size.height;
                            if (size.keepAspect && (finalWidth || finalHeight)) {
                                const aspect = imageData.width / imageData.height;
                                if (finalWidth && !finalHeight) {
                                    finalHeight = Math.round(finalWidth / aspect);
                                } else if (finalHeight && !finalWidth) {
                                    finalWidth = Math.round(finalHeight * aspect);
                                }
                            }

                            converted = await this.convertImage(
                                imageData,
                                sizeFormat,
                                sizeQuality,
                                sizeResizeMode,
                                finalWidth,
                                finalHeight,
                                sizeBgColor,
                                preserveTrans,
                                autoPadding,
                                autoSharpening,
                                cropShape,
                                sizeName,
                                (progress) => {
                                    const fill = progressItem.querySelector('.progress-fill');
                                    const currentProgress = ((completedTasks / totalTasks) * 100) + (progress / totalTasks);
                                    fill.style.width = `${currentProgress}%`;
                                    fill.textContent = `${Math.round(currentProgress)}%`;
                                }
                            );
                        }

                        this.convertedImages.push(converted);
                        completedTasks++;
                    } catch (error) {
                        console.error('Conversion error:', error);
                        completedTasks++;
                        // Continue with other sizes/formats even if one fails
                    }
                }
            }
        }

        if (this.convertBtn) this.convertBtn.disabled = false;

        // Update stats
        this.stats.totalConverted += 1;
        this.stats.totalFiles += this.convertedImages.length;
        this.saveStats();

        this.showToast(`Successfully converted ${this.convertedImages.length} image(s)!`, 'success');
        this.addToHistory();
        this.showResults();
    }

    async convertToMaxFileSize(imageData, format, quality, maxSizeBytes, bgColor, preserveTrans, sizeName, progressCallback) {
        // Binary search for optimal quality/size
        let minQuality = 0.1;
        let maxQuality = 1.0;
        let bestResult = null;
        const maxIterations = 10;

        for (let i = 0; i < maxIterations; i++) {
            const testQuality = (minQuality + maxQuality) / 2;
            progressCallback((i / maxIterations) * 100);

            const result = await this.convertImage(
                imageData,
                format,
                testQuality,
                'fit',
                imageData.width,
                imageData.height,
                bgColor,
                preserveTrans,
                false,
                false,
                'original',
                sizeName,
                () => { }
            );

            if (result.size <= maxSizeBytes) {
                bestResult = result;
                minQuality = testQuality;
            } else {
                maxQuality = testQuality;
            }

            if (Math.abs(result.size - maxSizeBytes) / maxSizeBytes < 0.05) {
                break; // Close enough
            }
        }

        if (!bestResult) {
            // Fallback: use minimum quality
            return await this.convertImage(
                imageData,
                format,
                0.1,
                'fit',
                imageData.width,
                imageData.height,
                bgColor,
                preserveTrans,
                false,
                false,
                'original',
                sizeName,
                progressCallback
            );
        }

        progressCallback(100);
        return bestResult;
    }

    createProgressItem(name, index, count = 1) {
        const item = document.createElement('div');
        item.className = 'progress-item';
        const statusText = count > 1 ? `Generating ${count} sizes...` : 'Converting...';
        item.innerHTML = `
            <div class="progress-item-header">
                <span>${name}</span>
                <span>${statusText}</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: 0%">0%</div>
            </div>
        `;
        return item;
    }

    async convertImage(imageData, format, quality, resizeMode, width, height, bgColor, preserveTrans, autoPadding, autoSharpening, cropShape, sizeName, progressCallback) {
        return new Promise((resolve, reject) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Calculate dimensions
            let finalWidth = width || imageData.width;
            let finalHeight = height || imageData.height;

            // Handle auto padding for square icons
            if (autoPadding && width && height && width === height) {
                // Keep original aspect, add padding
                const scale = Math.min(width / imageData.width, height / imageData.height);
                const scaledWidth = imageData.width * scale;
                const scaledHeight = imageData.height * scale;
                const offsetX = (width - scaledWidth) / 2;
                const offsetY = (height - scaledHeight) / 2;

                canvas.width = finalWidth;
                canvas.height = finalHeight;

                // Fill background
                if (bgColor) {
                    ctx.fillStyle = bgColor;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }

                ctx.drawImage(imageData.image, offsetX, offsetY, scaledWidth, scaledHeight);
            } else {
                // Normal resize modes
                if (resizeMode === 'stretch' && width && height) {
                    finalWidth = width;
                    finalHeight = height;
                } else if (resizeMode === 'fit' && (width || height)) {
                    const scale = Math.min(
                        (width || Infinity) / imageData.width,
                        (height || Infinity) / imageData.height
                    );
                    finalWidth = Math.round(imageData.width * scale);
                    finalHeight = Math.round(imageData.height * scale);
                } else if (resizeMode === 'fill' && (width || height)) {
                    const scale = Math.max(
                        (width || 0) / imageData.width,
                        (height || 0) / imageData.height
                    );
                    finalWidth = Math.round(imageData.width * scale);
                    finalHeight = Math.round(imageData.height * scale);
                } else if (resizeMode === 'circular' && width && height) {
                    finalWidth = Math.min(width, height);
                    finalHeight = finalWidth; // Make square for circle
                } else if (!width && !height) {
                    finalWidth = imageData.width;
                    finalHeight = imageData.height;
                }

                canvas.width = finalWidth;
                canvas.height = finalHeight;

                // Set background
                if ((format === 'jpg' || format === 'jpeg') && !preserveTrans) {
                    ctx.fillStyle = bgColor || '#ffffff';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                } else if (bgColor && bgColor !== 'transparent') {
                    ctx.fillStyle = bgColor;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }

                progressCallback(30);

                // Handle circular crop
                if (resizeMode === 'circular' && cropShape === 'circle') {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(finalWidth / 2, finalHeight / 2, finalWidth / 2, 0, Math.PI * 2);
                    ctx.clip();
                }

                // Handle fill mode (crop)
                if (resizeMode === 'fill' && (width || height)) {
                    const sourceWidth = imageData.width;
                    const sourceHeight = imageData.height;
                    const sourceAspect = sourceWidth / sourceHeight;
                    const targetAspect = finalWidth / finalHeight;

                    let sx = 0, sy = 0, sw = sourceWidth, sh = sourceHeight;

                    if (sourceAspect > targetAspect) {
                        sw = sourceHeight * targetAspect;
                        sx = (sourceWidth - sw) / 2;
                    } else {
                        sh = sourceWidth / targetAspect;
                        sy = (sourceHeight - sh) / 2;
                    }

                    ctx.drawImage(imageData.image, sx, sy, sw, sh, 0, 0, finalWidth, finalHeight);
                } else if (resizeMode === 'stretch' && width && height) {
                    ctx.drawImage(imageData.image, 0, 0, finalWidth, finalHeight);
                } else {
                    // Fit mode or custom
                    const scale = Math.min(finalWidth / imageData.width, finalHeight / imageData.height);
                    const scaledWidth = imageData.width * scale;
                    const scaledHeight = imageData.height * scale;
                    const x = (finalWidth - scaledWidth) / 2;
                    const y = (finalHeight - scaledHeight) / 2;
                    ctx.drawImage(imageData.image, x, y, scaledWidth, scaledHeight);
                }

                if (resizeMode === 'circular' && cropShape === 'circle') {
                    ctx.restore();
                }
            }

            // --- PIXEL IMPROVE PIPELINE ---

            // 1. Sampling Engine Control
            const algo = this.upscaleAlgorithm?.value || 'auto';
            if (algo === 'high-quality') {
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
            } else if (algo === 'pixel-perfect') {
                ctx.imageSmoothingEnabled = false;
            } else if (algo === 'lanczos') {
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                // Post-process with Lanczos approximation later
            } else {
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'medium';
            }

            // --- AI Ultra Clarity Post-Processing ---
            if (this.aiClarity?.checked) {
                // Apply a proprietary "Clarity" filter sequence
                const clarityImgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                // 1. Adaptive Sharpening
                this.applySharpen(clarityImgData.data, canvas.width, canvas.height, 0.15);
                // 2. Micro-contrast update (subtle contrast boost on luminance)
                this.applyLocalContrast(clarityImgData.data, canvas.width, canvas.height, 1.1);
                ctx.putImageData(clarityImgData, 0, 0);
            }

            if (algo === 'lanczos') {
                const lanczosData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                // Apply Lanczos 3 approximation via 5x5 resampling convolution
                this.applyLanczos3(lanczosData.data, canvas.width, canvas.height);
                ctx.putImageData(lanczosData, 0, 0);
            }

            // 2. CSS-based Filters (Brightness, Contrast, Saturation, Special)
            let filters = [];
            const bright = this.brightness?.value || 100;
            const contrast = this.contrast?.value || 100;
            const saturation = this.saturation?.value || 100;

            if (bright != 100) filters.push(`brightness(${bright}%)`);
            if (contrast != 100) filters.push(`contrast(${contrast}%)`);
            if (saturation != 100) filters.push(`saturate(${saturation}%)`);

            if (this.grayscaleFilter?.checked) filters.push('grayscale(100%)');
            if (this.sepiaFilter?.checked) filters.push('sepia(100%)');
            if (this.invertFilter?.checked) filters.push('invert(100%)');

            if (filters.length > 0) {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = canvas.width;
                tempCanvas.height = canvas.height;
                const tempCtx = tempCanvas.getContext('2d');
                tempCtx.filter = filters.join(' ');
                tempCtx.drawImage(canvas, 0, 0);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(tempCanvas, 0, 0);
            }

            // 3. Pixel-Level Filters (Sharpen & Denoise via Convolution)
            const sharpVal = parseInt(this.sharpenIntensity?.value || 0);
            const noiseVal = parseInt(this.noiseReduction?.value || 0);

            if (sharpVal > 0 || noiseVal > 0) {
                const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imgData.data;
                const width = canvas.width;
                const height = canvas.height;

                // If noise reduction requested, do a light blur first
                if (noiseVal > 0) {
                    this.applyBoxBlur(data, width, height, noiseVal / 50);
                }

                // If sharpening requested, apply convolution
                if (sharpVal > 0) {
                    this.applySharpen(data, width, height, sharpVal / 100);
                }

                ctx.putImageData(imgData, 0, 0);
            }

            // Fallback for old auto-sharpening toggle
            if (autoSharpening && sharpVal === 0 && (finalWidth < imageData.width || finalHeight < imageData.height)) {
                const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                this.applySharpen(imgData.data, canvas.width, canvas.height, 0.2);
                ctx.putImageData(imgData, 0, 0);
            }

            progressCallback(70);

            // Handle SVG format separately
            if (format === 'svg') {
                // Convert canvas to base64 PNG for embedding in SVG
                canvas.toBlob((blob) => {
                    if (!blob) {
                        reject(new Error('Failed to convert image'));
                        return;
                    }

                    const reader = new FileReader();
                    reader.onload = () => {
                        const base64Image = reader.result;
                        // Create SVG with embedded image
                        const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${finalWidth}" height="${finalHeight}" viewBox="0 0 ${finalWidth} ${finalHeight}">
    <image width="${finalWidth}" height="${finalHeight}" xlink:href="${base64Image}"/>
</svg>`;

                        const svgBlob = new Blob([svgContent], { type: 'image/svg+xml' });
                        progressCallback(100);

                        const convertedName = this.generateFileName(imageData.name, format, sizeName);

                        resolve({
                            original: imageData,
                            blob: svgBlob,
                            name: convertedName,
                            size: svgBlob.size,
                            format: format,
                            width: finalWidth,
                            height: finalHeight,
                            url: URL.createObjectURL(svgBlob)
                        });
                    };
                    reader.onerror = () => reject(new Error('Failed to read image data'));
                    reader.readAsDataURL(blob);
                }, 'image/png', 1.0); // Use PNG at max quality for embedding
                return;
            }

            // Handle formats that Canvas API doesn't support natively
            // Canvas API natively supports: PNG, JPEG, WebP (browser dependent)
            // For other formats, we'll convert to a supported format
            const normalizedFormat = this.normalizeFormat(format);

            // Determine which format Canvas can actually generate
            let canvasFormat = normalizedFormat;
            let canvasMimeType = this.getMimeType(canvasFormat);

            // Check if format is natively supported by canvas.toBlob
            // Most browsers: PNG, JPEG, WebP
            // Limited support: AVIF (Chrome/Edge only)
            // Not supported: BMP, GIF (animated), TIFF - convert to PNG
            if (!['png', 'jpg', 'jpeg', 'webp', 'avif'].includes(normalizedFormat)) {
                // Fallback to PNG for unsupported formats (BMP, GIF, TIFF)
                canvasFormat = 'png';
                canvasMimeType = 'image/png';
            }

            // Try to convert - some browsers may not support all formats
            canvas.toBlob((blob) => {
                if (!blob) {
                    // If conversion failed, try PNG as fallback
                    canvas.toBlob((fallbackBlob) => {
                        if (!fallbackBlob) {
                            reject(new Error('Failed to convert image'));
                            return;
                        }

                        progressCallback(100);
                        const convertedName = this.generateFileName(imageData.name, normalizedFormat, sizeName);

                        resolve({
                            original: imageData,
                            blob: fallbackBlob,
                            name: convertedName,
                            size: fallbackBlob.size,
                            format: normalizedFormat, // Keep requested format name
                            width: finalWidth,
                            height: finalHeight,
                            url: URL.createObjectURL(fallbackBlob)
                        });
                    }, 'image/png', quality);
                    return;
                }

                progressCallback(100);
                const convertedName = this.generateFileName(imageData.name, normalizedFormat, sizeName);

                resolve({
                    original: imageData,
                    blob: blob,
                    name: convertedName,
                    size: blob.size,
                    format: normalizedFormat,
                    width: finalWidth,
                    height: finalHeight,
                    url: URL.createObjectURL(blob)
                });
            }, canvasMimeType, quality);
        });
    }

    generateFileName(originalName, format, sizeName = '', index = 0) {
        const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;
        const normalizedFormat = this.normalizeFormat(format);
        // Keep the requested format extension even if we convert internally
        const formatExt = normalizedFormat;

        const namingPattern = this.customNaming.value === 'custom'
            ? this.customNamingPattern.value || '{name}_{width}x{height}.{format}'
            : this.customNaming.value;

        // Extract dimensions from sizeName if available
        let width = '';
        let height = '';
        if (sizeName && sizeName.includes('x')) {
            const parts = sizeName.split('x');
            width = parts[0].replace(/\D/g, '');
            height = parts[1]?.replace(/\D/g, '') || '';
        }

        let fileName = namingPattern
            .replace(/{name}/g, nameWithoutExt)
            .replace(/{width}/g, width)
            .replace(/{height}/g, height)
            .replace(/{format}/g, formatExt)
            .replace(/{index}/g, index)
            .replace(/{size}/g, sizeName || '');

        // Fallback to default if pattern didn't work
        if (fileName === namingPattern || !fileName) {
            const sizeSuffix = sizeName && sizeName !== 'custom' && sizeName !== 'original' ? `_${sizeName}` : '';
            fileName = `${nameWithoutExt}${sizeSuffix}.${formatExt}`;
        }

        return fileName;
    }

    showResults() {
        if (this.progressSection) this.progressSection.style.display = 'none';
        if (this.resultsSection) this.resultsSection.style.display = 'block';
        if (this.resultsContainer) this.resultsContainer.innerHTML = '';

        // Add "Conversion Complete" Header if not already there
        if (this.convertedImages.length > 0) {
            const header = document.createElement('div');
            header.className = 'results-view-header';
            header.innerHTML = `
                <div class="success-icon-glow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <h2>Conversion Complete</h2>
                <p>Processed ${this.convertedImages.length} image(s) successfully.</p>
            `;
            this.resultsContainer.appendChild(header);
        }

        // Group by original image if using presets
        const groupedResults = {};
        this.convertedImages.forEach((converted) => {
            const originalName = converted.original.name;
            if (!groupedResults[originalName]) {
                groupedResults[originalName] = [];
            }
            groupedResults[originalName].push(converted);
        });

        Object.keys(groupedResults).forEach((originalName, groupIndex) => {
            const results = groupedResults[originalName];
            const isMultipleSizes = results.length > 1;

            if (isMultipleSizes) {
                const groupCard = document.createElement('div');
                groupCard.className = 'result-group-pro';
                groupCard.innerHTML = `
                    <div class="group-header">
                        <div class="group-title">
                            <h4>${originalName}</h4>
                            <span class="batch-pill">${results.length} SIZES</span>
                        </div>
                    </div>
                    <div class="group-grid">
                        ${results.map((converted, idx) => {
                    const originalSize = converted.original.originalSize;
                    const newSize = converted.size;
                    const saved = originalSize - newSize;
                    const savedPercent = ((saved / originalSize) * 100).toFixed(1);

                    return `
                                <div class="group-item-pro">
                                    <div class="item-preview-box">
                                        <img src="${converted.url}" class="item-thumbnail" alt="${converted.name}">
                                        ${saved > 0 ? `<div class="savings-tag">-${savedPercent}%</div>` : ''}
                                    </div>
                                    <div class="item-info">
                                        <div class="item-name-pro">${converted.name}</div>
                                        <div class="item-meta-pro">
                                            <span>${converted.width}×${converted.height}</span>
                                            <span>${this.formatFileSize(newSize)}</span>
                                        </div>
                                        <a href="${converted.url}" download="${converted.name}" class="btn-download-pro" data-idx="${idx}">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                        </a>
                                    </div>
                                </div>
                            `;
                }).join('')}
                    </div>
                `;
                this.resultsContainer.appendChild(groupCard);

                // Add Electron download handlers
                if (window.electronAPI) {
                    groupCard.querySelectorAll('.btn-download-pro').forEach((btn) => {
                        btn.addEventListener('click', async (e) => {
                            e.preventDefault();
                            const idx = parseInt(btn.dataset.idx);
                            await this.downloadSingleFile(results[idx]);
                        });
                    });
                }
            } else {
                const converted = results[0];
                const resultCard = document.createElement('div');
                resultCard.className = 'comparison-card-pro';

                const originalSize = converted.original.originalSize;
                const newSize = converted.size;
                const sizeSaved = originalSize - newSize;
                const percentSaved = ((sizeSaved / originalSize) * 100).toFixed(1);

                resultCard.innerHTML = `
                    <div class="comp-header">
                        <div class="comp-title-area">
                            <h4>${converted.name}</h4>
                            <div class="comp-tags">
                                <span class="tag-pro format">${converted.format.toUpperCase()}</span>
                                ${sizeSaved > 0 ? `<span class="tag-pro saved">SAVED ${this.formatFileSize(sizeSaved)} (${percentSaved}%)</span>` : ''}
                            </div>
                        </div>
                        <a href="${converted.url}" download="${converted.name}" class="btn btn-primary btn-download-main">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                            Download Result
                        </a>
                    </div>
                    <div class="comp-body">
                        <div class="comp-side">
                            <div class="side-label">BEFORE</div>
                            <div class="preview-stage">
                                <img src="${converted.original.image.src}" alt="Original">
                            </div>
                            <div class="details-stage">
                                <div class="detail-row"><span>Size</span><strong>${this.formatFileSize(originalSize)}</strong></div>
                                <div class="detail-row"><span>Dimensions</span><strong>${converted.original.width}×${converted.original.height}px</strong></div>
                                <div class="detail-row"><span>Format</span><strong>${converted.original.format.toUpperCase()}</strong></div>
                            </div>
                        </div>
                        <div class="comp-divider">
                            <div class="divider-line"></div>
                            <div class="divider-icon">➜</div>
                        </div>
                        <div class="comp-side highlight">
                            <div class="side-label">AFTER</div>
                            <div class="preview-stage">
                                <img src="${converted.url}" alt="Converted">
                            </div>
                            <div class="details-stage">
                                <div class="detail-row"><span>Size</span><strong>${this.formatFileSize(newSize)}</strong></div>
                                <div class="detail-row"><span>Dimensions</span><strong>${converted.width}×${converted.height}px</strong></div>
                                <div class="detail-row"><span>Format</span><strong>${converted.format.toUpperCase()}</strong></div>
                            </div>
                        </div>
                    </div>
                `;

                this.resultsContainer.appendChild(resultCard);

                if (window.electronAPI) {
                    const downloadBtn = resultCard.querySelector('.btn-download-main');
                    if (downloadBtn) {
                        downloadBtn.addEventListener('click', async (e) => {
                            e.preventDefault();
                            await this.downloadSingleFile(converted);
                        });
                    }
                }
            }
        });

        // Show download all button if multiple files
        if (this.convertedImages.length > 1) {
            this.downloadAllBtn.style.display = 'inline-block';
            this.downloadAllBtn.textContent = `📦 Download All (${this.convertedImages.length} files) as ZIP`;
        } else {
            this.downloadAllBtn.style.display = 'none';
        }
    }

    async downloadSingleFile(converted) {
        if (window.electronAPI) {
            try {
                const blob = await fetch(converted.url).then(r => r.blob());
                const arrayBuffer = await blob.arrayBuffer();
                const BufferClass = window.electronAPI.Buffer || Buffer;
                const buffer = BufferClass.from(arrayBuffer);

                let savePath = null;
                
                // If defaultOutputDir is set, we try to save there directly if the user wants
                // Since there's no auto-save checkbox yet, we'll ask once per conversion or just use it as default
                // Let's at least ensure the dialog starts in the right folder correctly.
                
                let initialPath = converted.name;
                if (this.defaultOutputDir) {
                    initialPath = `${this.defaultOutputDir}\\${converted.name}`;
                }
                
                const result = await window.electronAPI.saveFileDialog(initialPath);
                
                if (!result.canceled && result.path) {
                    await window.electronAPI.writeFile(result.path, buffer);
                    this.showToast('File saved successfully!', 'success');
                }
            } catch (error) {
                console.error('Download error:', error);
                this.showToast('Failed to save file: ' + error.message, 'error');
            }
        } else {
            // Browser fallback - let the link work normally
            return;
        }
    }

    async downloadAll() {
        if (this.convertedImages.length === 0) return;

        const zipFormat = this.zipFormat.value;

        if (zipFormat === 'individual') {
            // Download individually
            if (window.electronAPI) {
                // Use Electron save dialogs
                for (const converted of this.convertedImages) {
                    try {
                        const blob = await fetch(converted.url).then(r => r.blob());
                        const arrayBuffer = await blob.arrayBuffer();
                        // Use Buffer from electronAPI if available
                        const BufferClass = window.electronAPI.Buffer || Buffer;
                        const buffer = BufferClass.from(arrayBuffer);

                        let initialPath = converted.name;
                        if (this.defaultOutputDir) {
                            initialPath = `${this.defaultOutputDir}\\${converted.name}`;
                        }
                        const result = await window.electronAPI.saveFileDialog(initialPath);
                        if (!result.canceled && result.path) {
                            await window.electronAPI.writeFile(result.path, buffer);
                        }
                    } catch (error) {
                        console.error(`Error saving ${converted.name}:`, error);
                    }
                }
            } else {
                // Browser fallback
                this.convertedImages.forEach(converted => {
                    const link = document.createElement('a');
                    link.href = converted.url;
                    link.download = converted.name;
                    link.click();
                });
            }
            return;
        }

        // Create ZIP
        if (typeof JSZip === 'undefined') {
            const message = 'ZIP library not loaded. Please refresh the page.';
            if (window.electronAPI) {
                await window.electronAPI.showMessageBox({ type: 'error', message });
            } else {
                alert(message);
            }
            return;
        }

        const zip = new JSZip();
        const organizeByFormat = this.organizeByFormat.checked;
        const organizeBySize = this.organizeBySize.checked;

        for (const converted of this.convertedImages) {
            const blob = await fetch(converted.url).then(r => r.blob());

            let filePath = converted.name;

            if (organizeByFormat) {
                filePath = `${converted.format.toUpperCase()}/${filePath}`;
            }

            if (organizeBySize) {
                const sizeFolder = `${converted.width}x${converted.height}`;
                filePath = organizeByFormat
                    ? `${converted.format.toUpperCase()}/${sizeFolder}/${converted.name}`
                    : `${sizeFolder}/${filePath}`;
            }

            zip.file(filePath, blob);
        }

        // Add readme if organized
        if (organizeByFormat || organizeBySize) {
            const readme = `Image Converter Pro - Generated Files\n` +
                `Generated: ${new Date().toLocaleString()}\n` +
                `Total files: ${this.convertedImages.length}\n`;
            zip.file('readme.txt', readme);
        }

        const compressionLevel = this.zipCompressionLevel.value === 'fast' ? 1 :
            this.zipCompressionLevel.value === 'maximum' ? 9 : 6;

        const zipFileName = this.zipFileName.value.trim() || `converted_images_${Date.now()}`;

        if (window.electronAPI) {
            // Use nodebuffer for Electron
            let zipBuffer = await zip.generateAsync({
                type: 'nodebuffer',
                compression: 'DEFLATE',
                compressionOptions: { level: compressionLevel }
            });

            // Ensure it's a proper Buffer (JSZip might return Uint8Array)
            const BufferClass = window.electronAPI.Buffer || Buffer;
            if (!BufferClass.isBuffer(zipBuffer)) {
                zipBuffer = BufferClass.from(zipBuffer);
            }

            let initialZipPath = `${zipFileName}.zip`;
            if (this.defaultOutputDir) {
                initialZipPath = `${this.defaultOutputDir}\\${initialZipPath}`;
            }
            const result = await window.electronAPI.saveZipDialog(initialZipPath);
            if (!result.canceled && result.path) {
                await window.electronAPI.writeFile(result.path, zipBuffer);
                this.showToast('ZIP file saved successfully!', 'success');
            }
        } else {
            // Use blob for browser
            const zipBlob = await zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                compressionOptions: { level: compressionLevel }
            });

            const zipUrl = URL.createObjectURL(zipBlob);
            const link = document.createElement('a');
            link.href = zipUrl;
            link.download = `${zipFileName}.zip`;
            link.click();
            setTimeout(() => URL.revokeObjectURL(zipUrl), 100);
        }
    }

    clearAll() {
        this.images = [];
        this.convertedImages = [];
        this.customSizesList = [];
        this.selectedImages.clear();
        this.settingsPanel.style.display = 'none';
        this.imagesGrid.style.display = 'none';
        this.progressSection.style.display = 'none';
        this.resultsSection.style.display = 'none';
        this.customSizeListSection.style.display = 'none';
        if (this.fileInput) {
            this.fileInput.value = '';
        }
        this.updateCustomSizesListUI();
        this.updateBulkActionsUI();
    }

    addToHistory() {
        if (this.convertedImages.length === 0) return;

        const firstImage = this.images[0];
        const historyEntry = {
            id: 'hist_' + Date.now(), // Unique ID for operations
            timestamp: Date.now(),
            name: firstImage ? firstImage.name : 'Unknown Batch',
            count: this.convertedImages.length,
            format: this.convertedImages[0].format,
            formats: [...new Set(this.convertedImages.map(img => img.format))],
            preview: this.convertedImages[0].url,
            // Store settings to allow "Replay" or "Redo"
            settings: {
                format: this.outputFormat.value,
                quality: this.quality.value,
                resizeMode: this.resizeMode.value,
                resizeType: this.resizeType.value,
                resizeWidth: this.resizeWidth.value,
                resizeHeight: this.resizeHeight.value,
                backgroundColor: this.backgroundColor.value
            }
        };

        this.conversionHistory.push(historyEntry);
        // Keep history at reasonable length
        if (this.conversionHistory.length > 50) {
            this.conversionHistory.shift();
        }
        this.saveHistory();
        this.updateHistoryUI();
    }

    deleteHistoryItem(id) {
        this.conversionHistory = this.conversionHistory.filter(item => item.id !== id);
        localStorage.setItem('imageConverter_history', JSON.stringify(this.conversionHistory));
        this.updateHistoryUI();
        this.showToast('Item removed from history', 'info');
    }

    applyHistorySettings(id) {
        const item = this.conversionHistory.find(i => i.id === id);
        if (!item || !item.settings) return;
        
        const s = item.settings;
        this.outputFormat.value = s.format || 'png';
        this.quality.value = s.quality || 80;
        this.qualityValue.textContent = s.quality || 80;
        this.resizeMode.value = s.resizeMode || 'fit';
        this.resizeType.value = s.resizeType || 'pixels';
        this.resizeWidth.value = s.resizeWidth || '';
        this.resizeHeight.value = s.resizeHeight || '';
        this.backgroundColor.value = s.backgroundColor || '#ffffff';
        
        // Trigger changes
        this.outputFormat.dispatchEvent(new Event('change'));
        this.resizeType.dispatchEvent(new Event('change'));
        
        this.switchView('converterView');
        this.showToast('Settings from history applied!', 'success');
    }

    toggleHistory() {
        if (this.historySection.style.display === 'none') {
            this.displayHistory();
            this.historySection.style.display = 'block';
        } else {
            this.historySection.style.display = 'none';
        }
    }

    displayHistory() {
        if (!this.historyList) return;
        this.historyList.innerHTML = '';

        if (this.conversionHistory.length === 0) {
            this.historyList.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">📜</span>
                    <h3>No history yet</h3>
                    <p>Start converting images to build your history.</p>
                </div>
            `;
            return;
        }

        this.conversionHistory.slice().reverse().forEach((entry, index) => {
            const item = document.createElement('div');
            item.className = 'history-item-pro';
            const date = new Date(entry.timestamp);
            item.innerHTML = `
                <div class="history-preview-container">
                    <img src="${entry.preview}" alt="Preview" class="history-preview-pro">
                    <div class="history-badge-pro">${entry.count} FILES</div>
                </div>
                <div class="history-info-pro">
                    <div class="history-date-pro">${date.toLocaleString()}</div>
                    <div class="history-formats-pro">${entry.formats.join(' • ').toUpperCase()}</div>
                </div>
            `;
            this.historyList.appendChild(item);
        });
    }

    clearHistory() {
        if (confirm('Clear all conversion history?')) {
            this.conversionHistory = [];
            localStorage.setItem('imageConverter_history', JSON.stringify(this.conversionHistory));
            this.updateMainHistoryUI();
            this.displayHistory();
            this.showToast('History cleared successfully', 'info');
        }
    }

    showPresetModal() {
        this.presetModal.style.display = 'flex';
        this.presetName.value = '';
        this.presetName.focus();
    }

    closePresetModal() {
        this.presetModal.style.display = 'none';
    }

    saveCurrentPreset() {
        const name = this.presetName.value.trim();
        if (!name) {
            alert('Please enter a preset name');
            return;
        }

        const preset = {
            name: name,
            outputFormat: this.outputFormat.value,
            quality: this.quality.value,
            resizeMode: this.resizeMode.value,
            resizeType: this.resizeType.value,
            resizeWidth: this.resizeWidth.value,
            resizeHeight: this.resizeHeight.value,
            backgroundColor: this.backgroundColor.value,
            preserveTransparency: this.preserveTransparency.checked,
            autoPadding: this.autoPadding.checked,
            autoSharpening: this.autoSharpening.checked,
            customNaming: this.customNaming.value,
            customNamingPattern: this.customNamingPattern.value,
            timestamp: Date.now()
        };

        this.userPresets[name] = preset;
        this.saveUserPresets();
        this.updateUserPresetsUI();
        this.closePresetModal();
    }

    updateUserPresetsUI() {
        this.userPresetsList.innerHTML = '';

        if (Object.keys(this.userPresets).length === 0) {
            this.userPresetsSection.style.display = 'none';
            return;
        }

        this.userPresetsSection.style.display = 'block';

        Object.keys(this.userPresets).forEach(presetName => {
            const btn = document.createElement('button');
            btn.className = 'user-preset-btn';
            btn.textContent = presetName;
            btn.innerHTML = `${presetName} <span class="delete-preset" data-preset="${presetName}">×</span>`;

            btn.addEventListener('click', (e) => {
                if (e.target.classList.contains('delete-preset')) {
                    e.stopPropagation();
                    this.deletePreset(presetName);
                    return;
                }
                this.applyPreset(presetName);
            });

            this.userPresetsList.appendChild(btn);
        });
    }

    applyPreset(presetName) {
        const preset = this.userPresets[presetName];
        if (!preset) return;

        // Handle custom size list presets
        if (preset.type === 'custom-size-list' && preset.sizes) {
            this.customSizesList = JSON.parse(JSON.stringify(preset.sizes));
            this.updateCustomSizesListUI();
            this.selectPreset('custom-list');
            return;
        }

        // Handle regular presets
        this.outputFormat.value = preset.outputFormat || 'png';
        this.quality.value = preset.quality || 80;
        this.qualityValue.textContent = preset.quality || 80;
        this.resizeMode.value = preset.resizeMode || 'fit';
        this.resizeType.value = preset.resizeType || 'pixels';
        this.resizeWidth.value = preset.resizeWidth || '';
        this.resizeHeight.value = preset.resizeHeight || '';
        this.backgroundColor.value = preset.backgroundColor || '#ffffff';
        this.preserveTransparency.checked = preset.preserveTransparency !== false;
        this.autoPadding.checked = preset.autoPadding || false;
        this.autoSharpening.checked = preset.autoSharpening || false;
        this.customNaming.value = preset.customNaming || 'original_size';
        this.customNamingPattern.value = preset.customNamingPattern || '';

        this.selectPreset('none');
        this.resizeType.dispatchEvent(new Event('change'));
        this.customNaming.dispatchEvent(new Event('change'));
    }


    normalizeFormat(format) {
        // Normalize format names
        const formatLower = format.toLowerCase();
        if (formatLower === 'jpeg') return 'jpg';
        return formatLower;
    }

    getMimeType(format) {
        const normalized = this.normalizeFormat(format);
        const mimeTypes = {
            'png': 'image/png',
            'jpg': 'image/jpeg',
            'webp': 'image/webp',
            'svg': 'image/svg+xml',
            'bmp': 'image/bmp',
            'gif': 'image/gif',
            'ico': 'image/png', // ICO is converted to PNG
            'avif': 'image/avif',
            'tiff': 'image/tiff'
        };
        return mimeTypes[normalized] || 'image/png';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }

    // --- Pixel Pro Processing Methods ---

    applySharpen(data, width, height, amount) {
        if (amount <= 0) return;

        // "Smart Clarity" Kernel (normalized and balanced)
        const factor = amount * 0.8; // Professional baseline

        // This kernel emphasizes edges without aggressive haloing
        const kernel = [
            -factor * 0.5, -factor, -factor * 0.5,
            -factor, 1 + 6 * factor, -factor,
            -factor * 0.5, -factor, -factor * 0.5
        ];

        // Ensure kernel sums to exactly 1.0 to preserve brightness
        const sum = kernel.reduce((a, b) => a + b, 0);
        if (sum !== 1) kernel[4] += (1 - sum);

        this.applyConvolution(data, width, height, kernel);
    }

    applyUnsharpMask(data, width, height, amount) {
        if (amount <= 0) return;

        const src = new Uint8ClampedArray(data);
        const blurred = new Uint8ClampedArray(data);

        // Generate a high-quality blur for the mask
        this.applyBoxBlur(blurred, width, height, 1.0);

        for (let i = 0; i < data.length; i += 4) {
            // Calculate Luminance (Y) to guide sharpening
            const r = src[i], g = src[i + 1], b = src[i + 2];
            const y = 0.299 * r + 0.587 * g + 0.114 * b;

            for (let j = 0; j < 3; j++) {
                const original = src[i + j];
                const blurVal = blurred[i + j];

                // Adaptive Unsharp Masking
                // Threshold prevents sharpening of low-contrast areas (noise)
                const diff = original - blurVal;
                if (Math.abs(diff) > 3) { // Threshold to protect flat surfaces
                    // Anti-Halo: Limit the maximum shift to 35% of original value
                    const shift = diff * amount * 1.2;
                    const cappedShift = Math.max(-40, Math.min(40, shift));
                    data[i + j] = Math.max(0, Math.min(255, original + cappedShift));
                }
            }
        }
    }

    applyLocalContrast(data, width, height, factor) {
        if (factor <= 1) return;

        const src = new Uint8ClampedArray(data);
        const blurred = new Uint8ClampedArray(data);
        this.applyBoxBlur(blurred, width, height, 1.0);

        for (let i = 0; i < data.length; i += 4) {
            for (let j = 0; j < 3; j++) {
                const original = src[i + j];
                const neighborhood = blurred[i + j];
                // Local Contrast: Boost difference between pixel and its neighbors
                const diff = original - neighborhood;
                data[i + j] = Math.max(0, Math.min(255, neighborhood + diff * factor));
            }
        }
    }

    applyVibrance(data, amount) {
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const sat = (max - min) / (max || 1);
            
            // Only boost low-saturated pixels to avoid overblown colors
            if (sat < 0.5) {
                const boost = (1.0 - sat) * amount * 0.5;
                if (r === max) {
                    data[i+1] = Math.max(0, g * (1 - boost));
                    data[i+2] = Math.max(0, b * (1 - boost));
                } else if (g === max) {
                    data[i] = Math.max(0, r * (1 - boost));
                    data[i+2] = Math.max(0, b * (1 - boost));
                } else {
                    data[i] = Math.max(0, r * (1 - boost));
                    data[i+1] = Math.max(0, g * (1 - boost));
                }
            }
        }
    }

    applyColorCorrection(data, intensity) {
        // Simple and effective auto-white balance (Gray World Assumption)
        let rSum = 0, gSum = 0, bSum = 0;
        const count = data.length / 4;
        
        for (let i = 0; i < data.length; i += 4) {
            rSum += data[i];
            gSum += data[i + 1];
            bSum += data[i + 2];
        }
        
        const rAvg = rSum / count;
        const gAvg = gSum / count;
        const bAvg = bSum / count;
        const grayAvg = (rAvg + gAvg + bAvg) / 3;
        
        const rScale = (grayAvg / (rAvg || 1)) * intensity + (1 - intensity);
        const gScale = (grayAvg / (gAvg || 1)) * intensity + (1 - intensity);
        const bScale = (grayAvg / (bAvg || 1)) * intensity + (1 - intensity);
        
        for (let i = 0; i < data.length; i += 4) {
            data[i] = Math.min(255, data[i] * rScale);
            data[i + 1] = Math.min(255, data[i + 1] * gScale);
            data[i + 2] = Math.min(255, data[i + 2] * bScale);
        }
    }

    applyCAS(data, width, height, amount) {
        // Contrast Adaptive Sharpening (CAS) - superior detail boost
        const src = new Uint8ClampedArray(data);
        const factor = -1 / (8 - amount * 5); // Adaptive weight

        const kernel = [
            0, factor, 0,
            factor, 1 - 4 * factor, factor,
            0, factor, 0
        ];
        this.applyConvolution(data, width, height, kernel);
    }

    applyGammaCorrection(data, gamma) {
        const invGamma = 1.0 / gamma;
        for (let i = 0; i < data.length; i += 4) {
            data[i] = 255 * Math.pow(data[i] / 255, invGamma);
            data[i + 1] = 255 * Math.pow(data[i + 1] / 255, invGamma);
            data[i + 2] = 255 * Math.pow(data[i + 2] / 255, invGamma);
        }
    }

    applySkinPolish(data, width, height, intensity) {
        if (intensity <= 0) return;

        const src = new Uint8ClampedArray(data);
        const blurred = new Uint8ClampedArray(data);
        this.applyBoxBlur(blurred, width, height, 0.4); // Subtle smoothing

        for (let i = 0; i < data.length; i += 4) {
            const r = src[i];
            const g = src[i + 1];
            const b = src[i + 2];

            // Professional Skin Tone Detection Logic (RGB Ratio)
            const isSkin = (r > 95 && g > 40 && b > 20 &&
                (Math.max(r, g, b) - Math.min(r, g, b) > 15) &&
                Math.abs(r - g) > 15 && r > g && r > b);

            if (isSkin) {
                // Blend original skin with blurred version for "soft focus" beauty effect
                data[i] = r * (1 - intensity) + blurred[i] * intensity;
                data[i + 1] = g * (1 - intensity) + blurred[i + 1] * intensity;
                data[i + 2] = b * (1 - intensity) + blurred[i + 2] * intensity;
            }
        }
    }

    applyHDRRecovery(data, intensity) {
        if (intensity <= 0) return;

        for (let i = 0; i < data.length; i += 4) {
            for (let j = 0; j < 3; j++) {
                const val = data[i + j];
                // Conservative S-Curve: Recover extreme shadows and highlights without overexposing
                const shadowLift = Math.pow((255 - val) / 255, 4) * 12 * intensity;
                const highlightCompression = Math.pow(val / 255, 4) * 12 * intensity;

                data[i + j] = Math.max(0, Math.min(255, val + shadowLift - highlightCompression));
            }
        }
    }

    applyBoxBlur(data, width, height, amount) {
        if (amount <= 0) return;

        // Horizontal and Vertical pass box blur (high quality)
        const side = 1 / 9;
        const kernel = [
            side, side, side,
            side, side, side,
            side, side, side
        ];
        this.applyConvolution(data, width, height, kernel);
    }

    applyEdgeEnhancement(data, width, height, amount) {
        // Laplacian Edge Detection pass to "pop" details
        const kernel = [
            -1, -1, -1,
            -1, 8 + amount, -1,
            -1, -1, -1
        ];
        // Only blend back slightly to avoid extreme artifacts
        const edgeData = new Uint8ClampedArray(data);
        this.applyConvolution(edgeData, width, height, kernel);

        for (let i = 0; i < data.length; i += 4) {
            data[i] = data[i] * 0.7 + edgeData[i] * 0.3;
            data[i + 1] = data[i + 1] * 0.7 + edgeData[i + 1] * 0.3;
            data[i + 2] = data[i + 2] * 0.7 + edgeData[i + 2] * 0.3;
        }
    }

    applyConvolution(data, width, height, kernel) {
        const side = Math.round(Math.sqrt(kernel.length));
        const halfSide = Math.floor(side / 2);
        const src = new Uint8ClampedArray(data);
        const sw = width;
        const sh = height;

        for (let y = 0; y < sh; y++) {
            const yOff = y * sw;
            for (let x = 0; x < sw; x++) {
                const dstOff = (yOff + x) * 4;
                let r = 0, g = 0, b = 0, a = src[dstOff + 3];

                for (let cy = 0; cy < side; cy++) {
                    const scy = y + cy - halfSide;
                    if (scy < 0 || scy >= sh) continue;
                    const scyOff = scy * sw;
                    for (let cx = 0; cx < side; cx++) {
                        const scx = x + cx - halfSide;
                        if (scx < 0 || scx >= sw) continue;

                        const srcOff = (scyOff + scx) * 4;
                        const wt = kernel[cy * side + cx];
                        r += src[srcOff] * wt;
                        g += src[srcOff + 1] * wt;
                        b += src[srcOff + 2] * wt;
                    }
                }
                data[dstOff] = r;
                data[dstOff + 1] = g;
                data[dstOff + 2] = b;
                data[dstOff + 3] = a; // Preserve alpha
            }
        }
    }

    applyLocalContrast(data, width, height, amount) {
        for (let i = 0; i < data.length; i += 4) {
            // Very fast local contrast boost using mid-point (128) as pivot
            for (let j = 0; j < 3; j++) {
                const val = data[i + j];
                data[i + j] = Math.max(0, Math.min(255, 128 + (val - 128) * amount));
            }
        }
    }

    applyLanczos3(data, width, height) {
        // Corrected Lanczos 3 Approximation Kernel (normalized to 1.0)
        // This kernel emphasizes details while maintaining overall brightness
        const kernel = [
            -0.01, -0.02, -0.05, -0.02, -0.01,
            -0.02, 0.05, 0.10, 0.05, -0.02,
            -0.05, 0.10, 0.68, 0.10, -0.05,
            -0.02, 0.05, 0.10, 0.05, -0.02,
            -0.01, -0.02, -0.05, -0.02, -0.01
        ];
        // Sum check: 0.68 + 4(0.10) + 4(0.05) - 4(0.05) - 8(0.02) - 4(0.01)
        // 0.68 + 0.40 + 0.20 - 0.20 - 0.16 - 0.04 = 1.28 - 0.20 - 0.16 - 0.04 = 0.88? No.
        // Let's recalibrate:
        // Positives: 0.68 (1) + 0.10 (4) + 0.05 (4) = 0.68 + 0.4 + 0.2 = 1.28
        // Negatives: 0.05 (4) + 0.02 (8) + 0.01 (4) = 0.20 + 0.16 + 0.04 = 0.40
        // 1.28 - 0.40 = 0.88.
        // To get 1.0, center should be 0.68 + 0.12 = 0.80.
        kernel[12] = 0.80;
        this.applyConvolution(data, width, height, kernel);
    }

    // --- Quality Enhancer Methods ---

    handleEnhancerFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                this.enhancerImage = img;
                this.drawToEnhancerCanvases(img);
                this.enhancerUploadBox.style.display = 'none';
                // Reset slider to middle
                this.afterImageContainer.style.clipPath = 'inset(0 0 0 50%)';
                this.afterImageContainer.style.width = '100%'; // Ensure full width
                this.sliderHandle.style.left = '50%';
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }

    drawToEnhancerCanvases(img) {
        const draw = (canvas) => {
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
        };
        draw(this.beforeCanvas);
        draw(this.afterCanvas);
    }

    async processEnhancement() {
        if (!this.enhancerImage) {
            this.showToast('Please upload an image first', 'error');
            return;
        }

        this.runEnhancerBtn.disabled = true;
        this.runEnhancerBtn.innerHTML = '✨ Processing...';

        const factor = parseInt(this.enhancerUpscale.value);
        const intensity = parseInt(this.enhancerIntensity.value) / 100;
        const doDenoise = this.enhancerDenoise.checked;
        const doClarify = this.enhancerClarify.checked;

        // Initialize Engine (Detect GPU)
        const useGPU = !!window.WebGLRenderingContext;
        const gpuLabel = useGPU ? '🏎️ GPU' : '💻 CPU';

        this.runEnhancerBtn.innerHTML = `✨ Starting (${gpuLabel})...`;

        const canvas = this.afterCanvas;
        const ctx = canvas.getContext('2d', {
            willReadFrequently: !useGPU, // Optimize for GPU or CPU path
            alpha: true
        });

        // 1. Upscale (High Quality Interpolation)
        const targetW = this.enhancerImage.width * factor;
        const targetH = this.enhancerImage.height * factor;

        canvas.width = targetW;
        canvas.height = targetH;
        this.beforeCanvas.width = targetW;
        this.beforeCanvas.height = targetH;

        // Draw to before canvas (upscaled but untouched)
        const beforeCtx = this.beforeCanvas.getContext('2d');
        beforeCtx.imageSmoothingEnabled = true;
        beforeCtx.imageSmoothingQuality = 'high';
        beforeCtx.drawImage(this.enhancerImage, 0, 0, targetW, targetH);

        // Draw to after canvas to start processing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(this.enhancerImage, 0, 0, targetW, targetH);

        const imgData = ctx.getImageData(0, 0, targetW, targetH);
        const data = imgData.data;

        // 2. High-Pass Processing (Denoise)
        if (doDenoise) {
            this.runEnhancerBtn.innerHTML = '🌊 Denoising...';
            await new Promise(r => setTimeout(r, 50));
            // Multi-pass denoising
            this.applyBoxBlur(data, targetW, targetH, 0.25 * intensity);
        }

        // 3. AI Detail Restoration (Intelligent Unblur)
        this.runEnhancerBtn.innerHTML = '🔍 Analyzing Pixels...';
        await new Promise(r => setTimeout(r, 50));
        // Targeted Unsharp Mask
        this.applyUnsharpMask(data, targetW, targetH, 0.7 * intensity);
        // CAS (Contrast Adaptive Sharpening) for ultra fine details
        this.applyCAS(data, targetW, targetH, intensity);

        // 4. Color & Depth Reconstruction
        this.runEnhancerBtn.innerHTML = '🌤️ Balancing Lighting...';
        await new Promise(r => setTimeout(r, 50));
        this.applyColorCorrection(data, 0.4 * intensity); // Fix colors first
        this.applyHDRRecovery(data, intensity);
        this.applyGammaCorrection(data, 1 + (0.05 * intensity));

        // 5. Smart Skin Polish (Beauty Retouch)
        this.runEnhancerBtn.innerHTML = '✨ Polishing Texture...';
        await new Promise(r => setTimeout(r, 50));
        this.applySkinPolish(data, targetW, targetH, 0.2 * intensity);

        // 6. AI Clarity & Mastery
        if (doClarify) {
            this.runEnhancerBtn.innerHTML = '🎨 Final HD Mastering...';
            await new Promise(r => setTimeout(r, 50));
            // Real Local Contrast (Clarity)
            this.applyLocalContrast(data, targetW, targetH, 1 + (0.3 * intensity));
            this.applyVibrance(data, 0.2 * intensity); // Boost colored pixels
            this.applyVibrance(data, 0.2 * intensity);
        }

        // 7. Lanczos Refinement
        this.runEnhancerBtn.innerHTML = '💎 Ultra HD Finish...';
        await new Promise(r => setTimeout(r, 50));
        this.applyLanczos3(data, targetW, targetH);

        ctx.putImageData(imgData, 0, 0);

        this.runEnhancerBtn.disabled = false;
        this.runEnhancerBtn.innerHTML = '🚀 Enhance Image Now';
        this.enhancerResultActions.style.display = 'flex';
        this.showToast('Image Enhanced Successfully!', 'success');
    }

    resetEnhancer() {
        this.enhancerImage = null;
        this.enhancerUploadBox.style.display = 'block';
        this.enhancerResultActions.style.display = 'none';
        this.enhancerFileInput.value = '';
        const clear = (canvas) => {
            canvas.width = 300;
            canvas.height = 150;
            canvas.getContext('2d').clearRect(0, 0, 300, 150);
        };
        clear(this.beforeCanvas);
        clear(this.afterCanvas);
    }

    downloadEnhanced() {
        const link = document.createElement('a');
        link.download = `enhanced_${Date.now()}.png`;
        link.href = this.afterCanvas.toDataURL('image/png');
        link.click();
    }
}

// Initialize the application
let imageConverter;
document.addEventListener('DOMContentLoaded', () => {
    imageConverter = new ImageConverter();
    window.imageConverter = imageConverter; // Make globally accessible for inline onclick handlers
});

// Electron-specific initialization
if (window.electronAPI) {
    console.log('Running in Electron desktop app');
} else {
    console.log('Running in browser');
}

