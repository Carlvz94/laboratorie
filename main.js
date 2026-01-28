// --- Lógica de Navegación ---
function switchTab(tab) {
    const e1 = document.getElementById('etapa1-content');
    const e2 = document.getElementById('etapa2-content');
    const b1 = document.getElementById('btn-e1');
    const b2 = document.getElementById('btn-e2');

    if (tab === 'etapa1') {
        e1.classList.remove('hidden'); e2.classList.add('hidden');
        b1.className = 'nav-btn active'; b2.className = 'nav-btn inactive';
    } else {
        e1.classList.add('hidden'); e2.classList.remove('hidden');
        b1.className = 'nav-btn inactive'; b2.className = 'nav-btn active';
    }
}

// --- Lógica Etapa 1 ---
document.addEventListener('DOMContentLoaded', () => {
    const scrollWrapper = document.getElementById('e1-scroll');
    const itemCards = document.querySelectorAll('.item-card');
    const staticElements = {
        'letra': document.querySelector('[data-static-id="letra"]'),
        'silaba': document.querySelector('[data-static-id="silaba"]'),
        'palabra': document.querySelector('[data-static-id="palabra"]'),
        'oracion': document.querySelector('[data-static-id="oracion"]'),
        'parrafo': document.querySelector('[data-static-id="parrafo"]'),
        'texto': document.querySelector('[data-static-id="texto"]'),
    };

    const clearHighlights = () => {
        itemCards.forEach(item => item.classList.remove('highlighted'));
        Object.values(staticElements).forEach(el => {
            if (el) el.classList.remove('static-highlight');
        });
    };

    const applyHighlight = (syncId) => {
        const itemToHighlight = document.querySelector(`.item-card[data-sync-id="${syncId}"]`);
        if (itemToHighlight) itemToHighlight.classList.add('highlighted');
        const staticElement = staticElements[syncId];
        if (staticElement) staticElement.classList.add('static-highlight');
    };

    const handleScroll = () => {
        let activeId = '';
        let minDistance = Infinity;
        const wrapperRect = scrollWrapper.getBoundingClientRect();
        const wrapperCenter = wrapperRect.left + wrapperRect.width / 2;

        itemCards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.left + rect.width / 2;
            const distance = Math.abs(cardCenter - wrapperCenter);

            if (distance < minDistance) {
                minDistance = distance;
                activeId = card.dataset.syncId;
            }
        });

        if (activeId) {
            clearHighlights();
            applyHighlight(activeId);
        }
    };

    let debounceTimeout;
    scrollWrapper.addEventListener('scroll', () => {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(handleScroll, 50);
    });

    itemCards.forEach(card => {
        card.addEventListener('click', () => {
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            setTimeout(handleScroll, 300);
        });
    });

    applyHighlight('letra');
});

// --- Lógica Etapa 2 ---
function checkText() {
    const text = document.getElementById('neuroText').value.toLowerCase();
    const resultDiv = document.getElementById('checkResult');

    const preposiciones = [' a ', ' de ', ' con ', ' por ', ' en ', ' para '];
    const articulos = [' el ', ' la ', ' los ', ' las ', ' un ', ' una '];

    const hasMente = text.includes('mente');
    const hasPrep = preposiciones.some(p => text.includes(p));
    const hasArt = articulos.some(a => text.includes(a));
    const words = text.split(/\s+/).filter(w => w.length > 2);

    resultDiv.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'border-red-300', 'bg-green-100', 'text-green-700', 'border-green-300');

    if (words.length < 8) {
        resultDiv.innerText = "Error: El texto debe contener al menos 8 palabras para validar las categorías.";
        resultDiv.classList.add('bg-red-100', 'text-red-700', 'border-red-300', 'block');
        return;
    }

    if (hasMente && hasPrep && hasArt) {
        resultDiv.innerText = "Éxito: Se han identificado todas las piezas clave (Determinante, Nexo, Modificador y Núcleo). Estructura morfosintáctica validada.";
        resultDiv.classList.add('bg-green-100', 'text-green-700', 'border-green-300', 'block');
    } else {
        let missing = [];
        if (!hasArt) missing.push("Artículo");
        if (!hasPrep) missing.push("Preposición");
        if (!hasMente) missing.push("Adverbio (-mente)");
        resultDiv.innerText = "Incompleto: No se detectaron las siguientes clases: " + missing.join(", ") + ".";
        resultDiv.classList.add('bg-red-100', 'text-red-700', 'border-red-300', 'block');
    }
}
