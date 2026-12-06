const fileInput = document.getElementById('file');
const dropzone = document.getElementById('dropzone');
const preview = document.getElementById('preview');
const palette = document.getElementById('palette');
const langSelect = document.getElementById('lang');

// переводы для интерфейса
const translations = {
    ru: {
        title: 'Генератор палитр',
        heroTitle: 'Цвета из любой картинки',
        heroSub: 'Загрузи фото — получи готовую палитру с кодами HEX. Кликни, чтобы скопировать.',
        upload: 'Загрузить картинку',
        dropHint: 'или перетащи файл сюда',
        copied: 'Скопировано!',
        footer: 'Бесплатно · Без регистрации · Работает офлайн'
    },
    en: {
        title: 'Palette generator',
        heroTitle: 'Colors from any image',
        heroSub: 'Upload a photo — get a ready palette with HEX codes. Click to copy.',
        upload: 'Upload image',
        dropHint: 'or drag a file here',
        copied: 'Copied!',
        footer: 'Free · No signup · Works offline'
    },
    es: {
        title: 'Generador de paletas',
        heroTitle: 'Colores de cualquier imagen',
        heroSub: 'Sube una foto y obtén una paleta lista con códigos HEX. Haz clic para copiar.',
        upload: 'Subir imagen',
        dropHint: 'o arrastra un archivo aquí',
        copied: '¡Copiado!',
        footer: 'Gratis · Sin registro · Funciona sin conexión'
    }
};

let currentLang = localStorage.getItem('lang') || 'ru';

function t(key) {
    return translations[currentLang][key] || key;
}

function applyLang() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (el.tagName === 'TITLE') {
            document.title = t(key);
        } else {
            el.textContent = t(key);
        }
    });
    langSelect.value = currentLang;
}

langSelect.addEventListener('change', () => {
    currentLang = langSelect.value;
    localStorage.setItem('lang', currentLang);
    applyLang();
});

// загрузка картинки
function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
        console.warn('не картинка или файл не выбран:', file);
        return;
    }

    console.log('файл получен:', file.name, file.type, file.size, 'байт');

    const img = new Image();
    img.onload = () => {
        console.log('картинка загружена:', img.width, '×', img.height);

        preview.innerHTML = '';
        preview.appendChild(img.cloneNode());

        let colors;
        try {
            colors = extractColors(img);
            console.log('найдено цветов:', colors.length, colors);
        } catch (err) {
            console.error('ошибка в extractColors:', err);
            return;
        }

        renderPalette(colors);
    };
    img.onerror = (e) => {
        console.error('картинка не загрузилась:', e);
    };
    img.src = URL.createObjectURL(file);
}

fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

// drag and drop
['dragenter', 'dragover'].forEach(evt =>
dropzone.addEventListener(evt, e => {
    e.preventDefault();
    dropzone.classList.add('dragover');
})
);

['dragleave', 'drop'].forEach(evt =>
dropzone.addEventListener(evt, e => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
})
);

dropzone.addEventListener('drop', e => {
    handleFile(e.dataTransfer.files[0]);
});

// вытаскиваем цвета
// объединяем похожие оттенки, потолок 20, минимум 5
function extractColors(img) {
    const SIZE = 150;
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, SIZE, SIZE);

    const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
    const buckets = new Map();

    for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 128) continue;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
        if (!buckets.has(key)) buckets.set(key, { r: 0, g: 0, b: 0, n: 0 });
        const bkt = buckets.get(key);
        bkt.r += r; bkt.g += g; bkt.b += b; bkt.n++;
    }

    if (buckets.size === 0) {
        canvas.width = 0;
        canvas.height = 0;
        return [];
    }

    let list = [...buckets.values()].map(b => ({
        r: Math.round(b.r / b.n),
                                               g: Math.round(b.g / b.n),
                                               b: Math.round(b.b / b.n),
                                               count: b.n
    }));

    list.sort((a, b) => b.count - a.count);

    const MERGE_THRESHOLD = 28;
    const groups = [];

    for (const c of list) {
        const existing = groups.find(g => colorDistance(g.avg, c) < MERGE_THRESHOLD);
        if (existing) {
            const totalN = existing.n + c.count;
            existing.avg.r = Math.round((existing.avg.r * existing.n + c.r * c.count) / totalN);
            existing.avg.g = Math.round((existing.avg.g * existing.n + c.g * c.count) / totalN);
            existing.avg.b = Math.round((existing.avg.b * existing.n + c.b * c.count) / totalN);
            existing.n = totalN;
        } else {
            groups.push({ avg: { r: c.r, g: c.g, b: c.b }, n: c.count });
        }
    }

    groups.sort((a, b) => b.n - a.n);

    let result = groups;
    if (result.length > 20) {
        result = result.slice(0, 20);
    } else if (result.length < 5) {
        for (const c of list) {
            if (result.length >= 5) break;
            if (!result.some(g => colorDistance(g.avg, c) < 5)) {
                result.push({ avg: { r: c.r, g: c.g, b: c.b }, n: c.count });
            }
        }
    }

    canvas.width = 0;
    canvas.height = 0;

    return result.map(g => rgbToHex(g.avg.r, g.avg.g, g.avg.b));
}

function colorDistance(a, b) {
    const dr = a.r - b.r;
    const dg = a.g - b.g;
    const db = a.b - b.b;
    return Math.sqrt(dr * dr + dg * dg + db * db);
}

function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function renderPalette(colors) {
    palette.innerHTML = '';

    if (!colors || colors.length === 0) {
        console.warn('renderPalette: пустой массив цветов');
        palette.innerHTML = '<p style="color: var(--muted); font-size: 0.9rem;">Не удалось найти цвета</p>';
        return;
    }

    console.log('рисуем', colors.length, 'цветов');

    colors.forEach((hex, i) => {
        const div = document.createElement('div');
        div.className = 'color';
        div.style.background = hex;
        div.style.animationDelay = (i * 50) + 'ms';
        div.textContent = hex.toUpperCase();
        div.style.color = isLight(hex) ? '#000' : '#fff';
        div.addEventListener('click', () => {
            navigator.clipboard.writeText(hex.toUpperCase());
            const old = div.textContent;
            div.textContent = t('copied');
            setTimeout(() => div.textContent = old, 800);
        });
        palette.appendChild(div);
    });
}

function isLight(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

// горы из кубиков на canvas
function drawMountains() {
    const canvas = document.getElementById('mountainCanvas');
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const color = getComputedStyle(document.documentElement)
    .getPropertyValue('--accent1').trim() || '#7c5cff';

    const blockSize = 5;
    const gap = 1.2;

    const peaks = [
        { cx: 0.62, width: 0.22, maxH: H * 0.98 },
        { cx: 0.30, width: 0.14, maxH: H * 0.62 }
    ];

    peaks.forEach(peak => {
        const peakW = peak.width * W;
        const startX = peak.cx * W - peakW / 2;

        for (let x = startX; x < startX + peakW; x += blockSize) {
            const t = (x - startX) / peakW;
            const heightFactor = 1 - Math.abs(t - 0.5) * 2;
            const columnHeight = Math.max(0, Math.pow(heightFactor, 0.65) * peak.maxH);
            const blocks = Math.floor(columnHeight / blockSize);

            for (let i = 0; i < blocks; i++) {
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.22 + Math.random() * 0.10;
                ctx.fillRect(x, H - (i + 1) * blockSize, blockSize - gap, blockSize - gap);
            }
        }
    });

    for (let row = 0; row < 2; row++) {
        const rowY = H - (row + 1) * blockSize;
        ctx.fillStyle = color;
        for (let x = 0; x < W; x += blockSize) {
            ctx.globalAlpha = 0.25 + Math.random() * 0.10;
            ctx.fillRect(x, rowY, blockSize - gap, blockSize - gap);
        }
    }
}

// летающие кубики
function spawnFloaters() {
    const container = document.getElementById('floaters');
    if (!container) return;
    container.innerHTML = '';

    const COUNT = 18;
    for (let i = 0; i < COUNT; i++) {
        const cube = document.createElement('span');
        cube.className = 'cube';
        const size = 3 + Math.random() * 5;
        cube.style.width = size + 'px';
        cube.style.height = size + 'px';
        cube.style.left = (Math.random() * 100) + '%';
        cube.style.bottom = (Math.random() * 200) + 'px';
        cube.style.animationDuration = (8 + Math.random() * 10) + 's';
        cube.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(cube);
    }
}

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        drawMountains();
        spawnFloaters();
    }, 200);
});

drawMountains();
spawnFloaters();
applyLang();
