/* ==========================================================================
   SUBRATLLADOR FLUORESCENT (HIGHLIGHTER) PER A LA VISTA DE LECTURA
   ========================================================================== */
window.highlighterSessionStore = window.highlighterSessionStore || {};
let activeHighlightRange = null;
let activeHighlightMark = null;
let highlighterListenersInitialized = false;

function showReaderToast(message) {
  let toast = document.getElementById('reader-highlighter-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'reader-highlighter-toast';
    toast.className = 'fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900/90 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg border border-slate-700/80 transition-all duration-200 pointer-events-none opacity-0 scale-95';
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.classList.remove('opacity-0', 'scale-95');
  toast.classList.add('opacity-100', 'scale-100');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(function() {
    toast.classList.remove('opacity-100', 'scale-100');
    toast.classList.add('opacity-0', 'scale-95');
  }, 2200);
}

function ensureHighlighterPopoverInDOM() {
  if (document.getElementById('highlighter-popover')) return;
  const container = document.getElementById('highlighter-popover-container') || document.body;
  const popover = document.createElement('div');
  popover.id = 'highlighter-popover';
  popover.className = 'fixed z-50 hidden bg-slate-900/95 text-white backdrop-blur-md px-2.5 py-1.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-1.5 transition-all duration-150 transform scale-95 opacity-0 pointer-events-none select-none max-w-[calc(100vw-16px)] overflow-x-auto';
  popover.setAttribute('role', 'toolbar');
  popover.setAttribute('aria-label', isEn() ? 'Highlight colors' : 'Colors de retolador fluorescent');

  popover.innerHTML = `
    <button type="button" data-hl-color="yellow" title="${isEn() ? 'Yellow: Important' : 'Groc: Important'}" class="hl-color-btn flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-800 active:bg-slate-700 text-xs font-bold text-slate-100 transition cursor-pointer">
      <span class="w-3.5 h-3.5 rounded-full bg-[#fef08a] border border-amber-300 shadow-2xs inline-block shrink-0"></span>
      <span class="text-[11px] font-bold whitespace-nowrap">${isEn() ? 'Important' : 'Important'}</span>
    </button>
    <button type="button" data-hl-color="green" title="${isEn() ? 'Green: Hint' : 'Verd: Pista'}" class="hl-color-btn flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-800 active:bg-slate-700 text-xs font-bold text-slate-100 transition cursor-pointer">
      <span class="w-3.5 h-3.5 rounded-full bg-[#bbf7d0] border border-emerald-300 shadow-2xs inline-block shrink-0"></span>
      <span class="text-[11px] font-bold whitespace-nowrap">${isEn() ? 'Hint' : 'Pista'}</span>
    </button>
    <button type="button" data-hl-color="pink" title="${isEn() ? 'Pink: Difficult word' : 'Rosa: Paraula difícil'}" class="hl-color-btn flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-800 active:bg-slate-700 text-xs font-bold text-slate-100 transition cursor-pointer">
      <span class="w-3.5 h-3.5 rounded-full bg-[#fbcfe8] border border-pink-300 shadow-2xs inline-block shrink-0"></span>
      <span class="text-[11px] font-bold whitespace-nowrap">${isEn() ? 'Difficult word' : 'Paraula difícil'}</span>
    </button>
    <div id="hl-remove-separator" class="h-4 w-px bg-slate-700 mx-0.5 shrink-0"></div>
    <button type="button" id="hl-remove-btn" title="${isEn() ? 'Remove mark' : 'Treure marca'}" class="flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-rose-950/80 active:bg-rose-900/90 text-rose-300 hover:text-rose-200 text-xs font-bold transition cursor-pointer shrink-0">
      <i class="fa-solid fa-eraser text-rose-400 text-xs"></i>
      <span class="text-[11px] font-bold whitespace-nowrap">${isEn() ? 'Remove mark' : 'Treure marca'}</span>
    </button>
  `;

  popover.addEventListener('mousedown', function(e) {
    e.preventDefault();
  });
  popover.addEventListener('touchstart', function(e) {
    e.stopPropagation();
  }, { passive: false });

  popover.querySelectorAll('.hl-color-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const color = btn.getAttribute('data-hl-color');
      applyChosenColor(color);
    });
  });

  const removeBtn = popover.querySelector('#hl-remove-btn');
  if (removeBtn) {
    removeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      removeActiveHighlight();
    });
  }

  container.appendChild(popover);
}

function positionHighlighterPopover(popover, rect) {
  if (!rect || (rect.width === 0 && rect.height === 0)) return;

  popover.classList.remove('hidden');
  const pWidth = popover.offsetWidth || 340;
  const pHeight = popover.offsetHeight || 42;

  let top = rect.top - pHeight - 8;
  if (top < 10) {
    top = rect.bottom + 8;
  }
  let left = rect.left + (rect.width / 2) - (pWidth / 2);
  left = Math.max(8, Math.min(left, window.innerWidth - pWidth - 8));

  popover.style.top = Math.round(top) + 'px';
  popover.style.left = Math.round(left) + 'px';

  popover.classList.remove('scale-95', 'opacity-0', 'pointer-events-none');
  popover.classList.add('scale-100', 'opacity-100', 'pointer-events-auto');
}

function hideHighlighterPopover() {
  const popover = document.getElementById('highlighter-popover');
  if (popover) {
    popover.classList.remove('scale-100', 'opacity-100', 'pointer-events-auto');
    popover.classList.add('scale-95', 'opacity-0', 'pointer-events-none', 'hidden');
  }
  activeHighlightRange = null;
  activeHighlightMark = null;
}
window.hideHighlighterPopover = hideHighlighterPopover;

// Helper: normalize a term (lowercase, remove diacritics)
function normalizeTerm(str) {
  if (!str) return '';
  return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function getEntryTerm(e) {
  if (!e) return '';
  return normalizeTerm(e.word || e.term || '');
}

// Helper per obtenir la llista real del glossari de la lectura actual
function getCurrentGlossaryList() {
  if (Array.isArray(window.currentReadingGlossary) && window.currentReadingGlossary.length > 0) {
    return window.currentReadingGlossary;
  }
  if (window.currentReading && Array.isArray(window.currentReading.glossary) && window.currentReading.glossary.length > 0) {
    return window.currentReading.glossary;
  }
  if (Array.isArray(window.glossaryData) && window.glossaryData.length > 0) {
    return window.glossaryData;
  }
  const gSection = document.getElementById('glossary-section') || document.getElementById('glossari-section');
  if (gSection) {
    const list = [];
    gSection.querySelectorAll('.bg-white').forEach(function(card) {
      const wEl = card.querySelector('span');
      const dEl = card.querySelector('p');
      const imgEl = card.querySelector('img');
      if (wEl) {
        list.push({
          word: wEl.textContent.trim(),
          term: wEl.textContent.trim(),
          definition: dEl ? dEl.textContent.trim() : '',
          image: imgEl ? imgEl.src : ''
        });
      }
    });
    if (list.length > 0) return list;
  }
  return [];
}

// ==========================================================================
// VIQUI-AVENTURA: ÍNDEX GLOBAL DEL GLOSSARI I XARXA DE CONEIXEMENT (v0.48.0)
// ==========================================================================

function matchEntryInList(word, list) {
  if (!word || !Array.isArray(list) || list.length === 0) return null;
  const norm = normalizeTerm(word);
  if (!norm) return null;

  // 1. exact match
  const exact = list.find(function(e) { return getEntryTerm(e) === norm; });
  if (exact) return exact;

  // 2. flexion rules (català i anglès)
  const flexForms = [
    // plural -es -> -a (ex. falgueres -> falguera, cases -> casa)
    norm.replace(/es$/, 'a'),
    // plural -es -> -e (ex. frases -> frase)
    norm.replace(/es$/, 'e'),
    // plural -s -> singular (ex. llums -> llum)
    norm.replace(/s$/, ''),
    // plural -es -> strip
    norm.replace(/es$/, ''),
    // femení -a/-e -> masculí -e/-a
    norm.replace(/a$/, 'e'),
    norm.replace(/e$/, 'a'),
    // -ns -> strip o -n
    norm.replace(/ns$/, ''),
    norm.replace(/ns$/, 'n'),
    // -os -> -o o strip
    norm.replace(/os$/, 'o'),
    norm.replace(/os$/, ''),
    // -ços/-ces -> -ç
    norm.replace(/[cç]es$/, 'ç'),
    norm.replace(/[cç]os$/, 'ç'),
    // -ves -> -u (ex. blaves -> blau)
    norm.replace(/ves$/, 'u'),
    // -ies -> -y (ex. stories -> story)
    norm.replace(/ies$/, 'y'),
    // Punt volat català (ex. cel·lular <-> cellular)
    norm.replace(/[·•]/g, ''),
    norm.replace(/l·l/g, 'll'),
    norm.replace(/ll/g, 'l·l')
  ];

  for (let i = 0; i < flexForms.length; i++) {
    const form = flexForms[i];
    if (!form || form === norm) continue;
    const match = list.find(function(e) { return getEntryTerm(e) === form; });
    if (match) return match;
  }

  // 3. root similarity (primers 5 caràcters coincideixen, diferència de longitud <= 3)
  for (let j = 0; j < list.length; j++) {
    const e = list[j];
    const t = getEntryTerm(e);
    if (t.length >= 5 && norm.length >= 5 && Math.abs(t.length - norm.length) <= 3 && t.slice(0, 5) === norm.slice(0, 5)) {
      return e;
    }
  }
  return null;
}

function buildGlobalGlossaryIndex(readingsList) {
  let allReadings = [];
  if (Array.isArray(readingsList) && readingsList.length > 0) {
    allReadings = allReadings.concat(readingsList);
  }
  if (window.cachedCatalogDocs && Array.isArray(window.cachedCatalogDocs) && window.cachedCatalogDocs.length > 0) {
    allReadings = allReadings.concat(window.cachedCatalogDocs);
  }
  if (Array.isArray(window.customReadings)) {
    allReadings = allReadings.concat(window.customReadings);
  }
  if (Array.isArray(window.predefinedReadings)) {
    allReadings = allReadings.concat(window.predefinedReadings);
  }
  if (Array.isArray(window.catalogData)) {
    allReadings = allReadings.concat(window.catalogData);
  }
  if (Array.isArray(window.allReadings)) {
    allReadings = allReadings.concat(window.allReadings);
  }
  // Lectures desades a localStorage (personalitzades/creades per l'usuari o predefinides)
  ['custom_readings', 'customReadings', 'lectura_aventura_custom_readings', 'lectures_personalitzades', 'local_readings', 'lectures', 'lectures_en', 'catalog_readings'].forEach(function(key) {
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) allReadings = allReadings.concat(parsed);
      }
    } catch (e) {}
  });
  if (window.currentReading && (window.currentReading.id || (Array.isArray(window.currentReading.glossary) && window.currentReading.glossary.length > 0))) {
    allReadings.push(window.currentReading);
  }

  const normalizedReadings = [];
  const seenReadingIds = new Set();
  for (let i = 0; i < allReadings.length; i++) {
    const item = allReadings[i];
    if (!item) continue;
    let rObj = null;
    if (typeof item.data === 'function') {
      const d = item.data() || {};
      rObj = Object.assign({}, d, { id: item.id });
    } else {
      rObj = Object.assign({}, item);
    }
    const rId = rObj.id || (rObj.title ? ('title_' + normalizeTerm(rObj.title)) : ('idx_' + i));
    rObj.id = rId;
    if (!seenReadingIds.has(rId)) {
      seenReadingIds.add(rId);
      normalizedReadings.push(rObj);
    }
  }

  const termsMap = {};

  // Pas 1: recollir tots els termes dels glossaris de totes les lectures disponibles (predefinides i personalitzades)
  normalizedReadings.forEach(function(r) {
    const rId = r.id || '';
    const rTitle = r.title || (typeof isEn === 'function' && isEn() ? 'Reading' : 'Lectura');
    const rNum = r.readingNumber || 0;
    const gList = Array.isArray(r.glossary) ? r.glossary : [];

    gList.forEach(function(g) {
      const rawWord = (g.word || g.term || '').trim();
      if (!rawWord) return;
      const normKey = normalizeTerm(rawWord);
      if (!normKey) return;

      if (!termsMap[normKey]) {
        termsMap[normKey] = {
          word: rawWord,
          term: rawWord,
          normalizedTerm: normKey,
          definition: g.definition || '',
          image: g.image || '',
          sourceReadingId: rId,
          sourceReadingTitle: rTitle,
          sourceReadingNumber: rNum,
          isGlobal: true,
          relatedReadings: []
        };
      } else {
        if (!termsMap[normKey].definition && g.definition) {
          termsMap[normKey].definition = g.definition;
        }
        if (!termsMap[normKey].image && g.image) {
          termsMap[normKey].image = g.image;
        }
      }
    });
  });

  // Pas 2: identificar totes les lectures relacionades (on apareix el terme al glossari o al text)
  const allNormKeys = Object.keys(termsMap);
  allNormKeys.forEach(function(normKey) {
    const entry = termsMap[normKey];
    const rawWord = entry.word || entry.term;
    const variants = getTermVariants(rawWord);
    const escapedVariants = variants.map(function(v) {
      return v.split(/\s+/).map(function(w) {
        return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }).join('\\s+');
    });

    let textRegex = null;
    try {
      textRegex = new RegExp('(?:^|[^a-zA-Z0-9À-ÿ·])(' + escapedVariants.join('|') + ')(?=[^a-zA-Z0-9À-ÿ·]|$)', 'i');
    } catch (e) {
      textRegex = null;
    }

    normalizedReadings.forEach(function(r) {
      const rId = r.id || '';
      if (!rId) return;
      const rTitle = r.title || (typeof isEn === 'function' && isEn() ? 'Reading' : 'Lectura');
      const rNum = r.readingNumber || 0;

      // Comprovar si apareix al glossari
      const inGlossary = Array.isArray(r.glossary) && r.glossary.some(function(g) {
        return normalizeTerm(g.word || g.term) === normKey;
      });

      // Comprovar si apareix al text
      let inContent = false;
      if (typeof r.content === 'string' && r.content.length > 0) {
        if (textRegex) {
          inContent = textRegex.test(r.content);
        } else {
          inContent = normalizeTerm(r.content).includes(normKey);
        }
      }

      if (inGlossary || inContent) {
        const alreadyAdded = entry.relatedReadings.some(function(rel) {
          return rel.id === rId;
        });
        if (!alreadyAdded) {
          entry.relatedReadings.push({
            id: rId,
            title: rTitle,
            readingNumber: rNum
          });
        }
      }
    });
  });

  const list = Object.values(termsMap);
  window.globalGlossaryIndex = {
    byTerm: termsMap,
    list: list
  };
  window.globalGlossaryList = list;

  return window.globalGlossaryIndex;
}

function getGlobalGlossaryList() {
  if (window.globalGlossaryList && window.globalGlossaryList.length > 0) {
    return window.globalGlossaryList;
  }
  if (window.cachedCatalogDocs && window.cachedCatalogDocs.length > 0) {
    buildGlobalGlossaryIndex(window.cachedCatalogDocs);
    return window.globalGlossaryList || [];
  }
  if (typeof db !== 'undefined' && db && typeof getReadingsCollection === 'function' && !window._loadingGlobalGlossary) {
    window._loadingGlobalGlossary = true;
    db.collection(getReadingsCollection()).get().then(function(snap) {
      const docs = [];
      snap.forEach(function(d) { docs.push(d); });
      window.cachedCatalogDocs = docs;
      buildGlobalGlossaryIndex(docs);
      window._loadingGlobalGlossary = false;
    }).catch(function(err) {
      console.warn("No s'ha pogut carregar el glossari global en segon pla:", err);
      window._loadingGlobalGlossary = false;
    });
  }
  return [];
}

// Find glossary entry: cerca primer al glossari de la lectura actual i, si no hi és, al Glossari Global
function findGlossaryEntry(word, glossary) {
  if (!word) return null;
  const localList = Array.isArray(glossary) && glossary.length > 0 ? glossary : getCurrentGlossaryList();
  if (Array.isArray(localList) && localList.length > 0) {
    const localMatch = matchEntryInList(word, localList);
    if (localMatch) {
      let relReadings = localMatch.relatedReadings || [];
      if ((!relReadings || relReadings.length === 0) && window.globalGlossaryIndex && window.globalGlossaryIndex.byTerm) {
        const norm = getEntryTerm(localMatch);
        const globalRef = window.globalGlossaryIndex.byTerm[norm];
        if (globalRef && Array.isArray(globalRef.relatedReadings)) {
          relReadings = globalRef.relatedReadings;
        }
      }
      return Object.assign({}, localMatch, {
        word: localMatch.word || localMatch.term || word,
        isGlobal: false,
        relatedReadings: relReadings
      });
    }
  }

  // 2. Si no hi és al glossari local, cercar al Glossari Global
  const globalList = getGlobalGlossaryList();
  if (Array.isArray(globalList) && globalList.length > 0) {
    const globalMatch = matchEntryInList(word, globalList);
    if (globalMatch) {
      return Object.assign({}, globalMatch, {
        word: globalMatch.word || globalMatch.term || word,
        isGlobal: true,
        relatedReadings: globalMatch.relatedReadings || []
      });
    }
  }

  return null;
}

// ==========================================================================
// NAVEGACIÓ WIKI I TARGETA FLOTANT (BAFARADA) DEL GLOSSARI
// ==========================================================================

let glossaryHistoryStack = [];
let activeGlossaryCardData = null;

function getWordFlexions(w) {
  if (!w) return [];
  const res = new Set();
  res.add(w);

  if (/[ae]$/i.test(w)) {
    res.add(w.slice(0, -1) + 'es');
    res.add(w.slice(0, -1) + 'a');
    res.add(w + 's');
  } else if (/[uo]$/i.test(w)) {
    res.add(w + 's');
    res.add(w + 'os');
  } else if (/[óí]$/i.test(w)) {
    res.add(w.slice(0, -1) + 'ons');
    res.add(w + 's');
  } else if (/[bcdfgjklmnprstvz]$/i.test(w)) {
    res.add(w + 's');
    res.add(w + 'es');
    res.add(w + 'os');
  } else if (/s$/i.test(w)) {
    res.add(w.slice(0, -1));
    if (/es$/i.test(w)) {
      res.add(w.slice(0, -2));
      res.add(w.slice(0, -2) + 'a');
      res.add(w.slice(0, -2) + 'e');
    }
    if (/os$/i.test(w)) {
      res.add(w.slice(0, -2));
      res.add(w.slice(0, -2) + 'o');
    }
  }

  const expanded = [];
  res.forEach(function(item) {
    if (!item) return;
    expanded.push(item);
    if (item.includes('·') || item.includes('•')) {
      expanded.push(item.replace(/[·•]/g, ''));
      expanded.push(item.replace(/l[·•]l/gi, 'll'));
    } else if (/ll/i.test(item)) {
      expanded.push(item.replace(/ll/gi, 'l·l'));
    }
  });

  return expanded;
}

function getTermVariants(term) {
  if (!term) return [];
  const trimmed = term.trim();
  const words = trimmed.split(/\s+/);
  if (words.length === 1) {
    return getWordFlexions(words[0]);
  }

  // Terme compost (p. ex. "nau espacial")
  const wordVariants = words.map(getWordFlexions);

  let combos = [''];
  wordVariants.forEach(function(vars) {
    const next = [];
    combos.forEach(function(prefix) {
      vars.forEach(function(v) {
        next.push(prefix ? (prefix + ' ' + v) : v);
      });
    });
    combos = next;
  });

  if (!combos.includes(trimmed)) combos.unshift(trimmed);
  return combos;
}

function renderDefinitionWithWikiLinks(defText, currentWord) {
  if (!defText) return '';
  const curNorm = normalizeTerm(currentWord || '');

  const allItems = (typeof getGlobalGlossaryList === 'function' ? getGlobalGlossaryList() : []).concat(
    typeof getCurrentGlossaryList === 'function' ? getCurrentGlossaryList() : []
  );

  const variantToCanonical = new Map();

  allItems.forEach(function(item) {
    const rawWord = (item.word || item.term || '').trim();
    if (!rawWord || rawWord.length < 3) return;
    const itemNorm = normalizeTerm(rawWord);
    // Excloure el terme actual que s'està consultant a la bafarada
    if (itemNorm === curNorm) return;
    if (Math.abs(itemNorm.length - curNorm.length) <= 2 && (itemNorm.startsWith(curNorm) || curNorm.startsWith(itemNorm))) return;

    // Generar totes les variants (singular, plural, compostos com "nau espacial" / "naus espacials")
    const variants = getTermVariants(rawWord);
    variants.forEach(function(v) {
      if (!v || v.length < 3) return;
      const vNorm = normalizeTerm(v);
      if (vNorm === curNorm) return;
      if (!variantToCanonical.has(vNorm)) {
        variantToCanonical.set(vNorm, {
          pattern: v,
          canonical: rawWord,
          length: v.length,
          wordCount: v.split(/\s+/).length
        });
      }
    });
  });

  // Ordenar els termes del Glossari Global de MÉS LLARG A MÉS CURT (b.length - a.length)
  // Així expressions compostes de diverses paraules ("nau espacial", "naus espacials") es detecten abans que paraules soltes ("nau", "espacial")
  const sortedVariants = Array.from(variantToCanonical.values()).sort(function(a, b) {
    if (b.length !== a.length) {
      return b.length - a.length;
    }
    return b.wordCount - a.wordCount;
  });

  if (sortedVariants.length === 0) {
    return escapeHtmlAttr(defText);
  }

  const canonicalLookup = {};
  sortedVariants.forEach(function(item) {
    canonicalLookup[normalizeTerm(item.pattern)] = item.canonical;
  });

  // Expressió regular que admet espais (\s+), flexions i caràcters catalans
  const patternParts = sortedVariants.map(function(item) {
    return item.pattern.split(/\s+/).map(function(w) {
      return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('\\s+');
  });

  let wikiRegex = null;
  try {
    wikiRegex = new RegExp('(?:^|(?<=[^a-zA-Z0-9À-ÿ·]))(' + patternParts.join('|') + ')(?=[^a-zA-Z0-9À-ÿ·]|$)', 'gi');
  } catch (e) {
    try {
      wikiRegex = new RegExp('(?:^|[^a-zA-Z0-9À-ÿ·])(' + patternParts.join('|') + ')(?=[^a-zA-Z0-9À-ÿ·]|$)', 'gi');
    } catch (e2) {
      wikiRegex = null;
    }
  }

  // Execució segura sobre text escapat SENSE trencar etiquetes HTML ja generades
  const safeText = escapeHtmlAttr(defText);
  if (!wikiRegex) return safeText;

  // Separem per etiquetes HTML per actuar només sobre contingut de text pla
  const tokens = safeText.split(/(<[^>]+>)/g);
  const processedTokens = tokens.map(function(token) {
    if (token.startsWith('<') && token.endsWith('>')) {
      return token;
    }
    return token.replace(wikiRegex, function(fullMatch, matchedWord) {
      const normMatch = normalizeTerm(matchedWord);
      const canonical = canonicalLookup[normMatch] || matchedWord;
      const linkHTML = '<a href="javascript:void(0)" onclick="navigateToWikiGlossaryTerm(event, \'' + canonical.replace(/'/g, "\\'") + '\')" class="text-teal-700 font-bold underline decoration-teal-400 decoration-2 underline-offset-2 hover:bg-teal-50 hover:text-teal-900 px-0.5 rounded transition cursor-pointer" title="' + (typeof isEn === 'function' && isEn() ? 'View definition: ' : 'Veure definició: ') + escapeHtmlAttr(canonical) + '">' + matchedWord + '</a>';
      return linkHTML;
    });
  });

  return processedTokens.join('');
}

function openGlossaryCard(e, target, isFromWikiNav) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }

  if (!isFromWikiNav) {
    glossaryHistoryStack = [];
    activeGlossaryCardData = null;
  }

  let word = '';
  let def = '';
  let img = '';
  let isGlobal = false;
  let relatedReadings = [];

  if (target && typeof target === 'object' && target.nodeType === 1) {
    word = target.getAttribute('data-gloss-word') || target.textContent || '';
    def = target.getAttribute('data-gloss-def') || '';
    img = target.getAttribute('data-gloss-img') || '';
    isGlobal = target.getAttribute('data-gloss-source') === 'global';

    const entry = findGlossaryEntry(word);
    if (entry) {
      word = entry.word || entry.term || word;
      def = entry.definition || def;
      img = entry.image || img;
      if (entry.isGlobal) isGlobal = true;
      relatedReadings = entry.relatedReadings || [];
    }
  } else if (typeof target === 'string') {
    word = target;
    const entry = findGlossaryEntry(word);
    if (entry) {
      word = entry.word || entry.term || word;
      def = entry.definition || '';
      img = entry.image || '';
      isGlobal = !!entry.isGlobal;
      relatedReadings = entry.relatedReadings || [];
    }
  } else if (target && typeof target === 'object') {
    word = target.word || target.term || '';
    def = target.def || target.definition || '';
    img = target.img || target.image || '';
    isGlobal = !!target.isGlobal;
    relatedReadings = target.relatedReadings || [];
  }

  if (!def && !img && word) {
    const entry = findGlossaryEntry(word);
    if (entry) {
      word = entry.word || entry.term || word;
      def = entry.definition || '';
      img = entry.image || '';
      isGlobal = !!entry.isGlobal;
      relatedReadings = entry.relatedReadings || [];
    }
  }

  if (!def && !img) {
    const targetEl = document.getElementById('glossary-section') || document.getElementById('glossari-section');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    def = typeof isEn === 'function' && isEn() ? 'Definition not found in glossary.' : 'Definició no trobada al glossari.';
  }

  activeGlossaryCardData = {
    word: word,
    def: def,
    img: img,
    isGlobal: isGlobal,
    relatedReadings: relatedReadings
  };

  let overlay = document.getElementById('glossary-card-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'glossary-card-overlay';
    overlay.className = 'fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.addEventListener('click', function(ev) {
      if (ev.target === overlay) closeGlossaryCard();
    });
    document.body.appendChild(overlay);
  }

  let historyButtonHTML = '';
  if (glossaryHistoryStack.length > 0) {
    const prevEntry = glossaryHistoryStack[glossaryHistoryStack.length - 1];
    const prevName = prevEntry ? (prevEntry.word || prevEntry.term || '') : '';
    historyButtonHTML = `
      <div class="pt-0.5 pb-1">
        <button type="button" onclick="navigateBackInGlossaryCard(event)" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 active:bg-teal-200 border border-teal-200 transition cursor-pointer shadow-2xs">
          <i class="fa-solid fa-arrow-left text-[10px]"></i>
          <span>${typeof isEn === 'function' && isEn() ? '← Back to ' : '← Tornar a '}${escapeHtmlAttr(prevName)}</span>
        </button>
      </div>
    `;
  }

  const safeImg = (typeof normalizeGlossaryImageSrc === 'function') ? normalizeGlossaryImageSrc(img) : (img || '').trim();
  const inlineSvgMarkup = (typeof decodeGlossarySvgMarkup === 'function') ? decodeGlossarySvgMarkup(safeImg) : '';
  const imgHTML = inlineSvgMarkup
    ? `<div class="w-full overflow-hidden rounded-xl mb-3 bg-slate-100 border border-teal-200/60 max-h-48 p-2 flex items-center justify-center [&_svg]:max-h-44 [&_svg]:max-w-full [&_svg]:w-auto [&_svg]:h-auto">${inlineSvgMarkup}</div>`
    : (safeImg
        ? `<div class="w-full overflow-hidden rounded-xl mb-3 bg-slate-100 border border-teal-200/60 max-h-48 flex items-center justify-center cursor-pointer" onclick="window.open('${safeImg.replace(/'/g, "\\'")}', '_blank')">
        <img src="${escapeHtmlAttr(safeImg)}" alt="${escapeHtmlAttr(word)}" class="max-h-48 w-auto object-contain rounded-xl" onerror="this.parentNode.style.display='none'">
       </div>`
        : '');

  const linkedDef = renderDefinitionWithWikiLinks(def, word);

  const curDocId = window.readerCurrentDocId || (typeof readerCurrentDocId !== 'undefined' ? readerCurrentDocId : '');
  const otherReadings = (relatedReadings || []).filter(function(r) {
    return r && r.id && r.id !== curDocId;
  });

  let relatedReadingsHTML = '';
  if (otherReadings.length > 0) {
    relatedReadingsHTML = `
      <div class="pt-3 border-t border-slate-100">
        <div class="flex items-center gap-1.5 mb-2">
          <span class="text-xs">📖</span>
          <span class="text-xs font-bold text-slate-700">${typeof isEn === 'function' && isEn() ? 'Related readings' : 'Lectures relacionades'}</span>
          <span class="text-[10px] bg-indigo-100 text-indigo-800 font-extrabold px-1.5 py-0.2 rounded-full border border-indigo-200">${otherReadings.length}</span>
        </div>
        <div class="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
          ${otherReadings.map(function(r) {
            const code = r.readingNumber ? ('#' + (typeof formatReadingCode === 'function' ? formatReadingCode(r.readingNumber) : ('CL' + String(r.readingNumber).padStart(5, '0'))) + ' ') : '';
            const label = code + (r.title || (typeof isEn === 'function' && isEn() ? 'Reading' : 'Lectura'));
            return `<button type="button" onclick="openRelatedReadingFromGlossary('${r.id}')" class="text-xs bg-indigo-50 hover:bg-indigo-100 active:bg-indigo-200 text-indigo-900 font-medium px-2.5 py-1 rounded-lg border border-indigo-200 transition flex items-center gap-1 cursor-pointer text-left shadow-2xs" title="${typeof isEn === 'function' && isEn() ? 'Open reading: ' : 'Obrir lectura: '}${escapeHtmlAttr(r.title || '')}">
              <i class="fa-solid fa-book-open text-[10px] text-indigo-500 shrink-0"></i>
              <span class="truncate max-w-[210px]">${escapeHtmlAttr(label)}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  const hasLocalGlossarySection = !!(document.getElementById('glossary-section') || document.getElementById('glossari-section'));

  overlay.innerHTML = `
    <div class="relative bg-white rounded-2xl shadow-2xl max-w-sm sm:max-w-md w-full p-5 space-y-3 border border-teal-200 max-h-[90vh] overflow-y-auto">
      <button onclick="closeGlossaryCard()" class="absolute top-3 right-3 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center text-sm font-bold transition cursor-pointer" aria-label="Tancar">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <div class="flex items-center gap-2 pb-2 border-b border-teal-100 pr-8 flex-wrap">
        <i class="fa-solid fa-book-open text-teal-600 shrink-0"></i>
        <h3 class="font-black text-teal-900 text-base leading-tight">${escapeHtmlAttr(word)}</h3>
        ${isGlobal ? `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 border border-teal-200 shadow-2xs shrink-0" title="${typeof isEn === 'function' && isEn() ? 'This term belongs to the Global Glossary network' : 'Aquest terme prové de la xarxa del Glossari Global'}">
            <i class="fa-solid fa-globe text-[10px]"></i>
            <span>${typeof isEn === 'function' && isEn() ? 'Global glossary' : 'Glossari global'}</span>
          </span>
        ` : ''}
      </div>

      ${historyButtonHTML}
      ${imgHTML}

      <div class="text-slate-700 text-sm leading-relaxed">${linkedDef}</div>

      ${relatedReadingsHTML}

      <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
        <button type="button" onclick="closeGlossaryCard()" class="font-bold text-teal-700 hover:text-teal-900 hover:underline cursor-pointer">
          ${typeof isEn === 'function' && isEn() ? '← Back to reading' : '← Tornar a la lectura'}
        </button>
        ${hasLocalGlossarySection ? `
          <button type="button" onclick="closeGlossaryCard();var t=document.getElementById('glossary-section')||document.getElementById('glossari-section');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})" class="font-bold text-indigo-700 hover:underline cursor-pointer">
            ${typeof isEn === 'function' && isEn() ? 'Full glossary ↓' : 'Glossari complet ↓'}
          </button>
        ` : '<div></div>'}
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  document.addEventListener('keydown', _glossaryCardEscHandler);
}

function navigateToWikiGlossaryTerm(e, targetWord) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  if (!targetWord) return;
  if (activeGlossaryCardData) {
    glossaryHistoryStack.push(activeGlossaryCardData);
  }
  openGlossaryCard(null, targetWord, true);
}

function navigateBackInGlossaryCard(e) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  if (!glossaryHistoryStack || glossaryHistoryStack.length === 0) return;
  const prevEntry = glossaryHistoryStack.pop();
  openGlossaryCard(null, prevEntry, true);
}

function openRelatedReadingFromGlossary(readingId) {
  closeGlossaryCard();
  if (typeof renderReader === 'function') {
    renderReader(readingId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const app = document.getElementById('app');
    if (app) app.scrollTop = 0;
  }
}

function closeGlossaryCard() {
  const overlay = document.getElementById('glossary-card-overlay');
  if (overlay) overlay.classList.add('hidden');
  glossaryHistoryStack = [];
  activeGlossaryCardData = null;
  document.removeEventListener('keydown', _glossaryCardEscHandler);
}

function _glossaryCardEscHandler(e) {
  if (e.key === 'Escape') closeGlossaryCard();
}

window.buildGlobalGlossaryIndex = buildGlobalGlossaryIndex;
window.getGlobalGlossaryList = getGlobalGlossaryList;
window.findGlossaryEntry = findGlossaryEntry;
window.openGlossaryCard = openGlossaryCard;
window.openGlossaryCardExtended = openGlossaryCard;
window.closeGlossaryCard = closeGlossaryCard;
window.closeGlossaryCardExtended = closeGlossaryCard;
window.navigateToWikiGlossaryTerm = navigateToWikiGlossaryTerm;
window.navigateBackInGlossaryCard = navigateBackInGlossaryCard;
window.openRelatedReadingFromGlossary = openRelatedReadingFromGlossary;


function selectionIntersectsHighlight(range) {
  if (!range) return false;
  const container = document.getElementById('reading-text-box');
  if (!container) return false;
  const marks = container.querySelectorAll('mark.user-highlight');
  for (let i = 0; i < marks.length; i++) {
    const mark = marks[i];
    const markRange = document.createRange();
    markRange.selectNodeContents(mark);
    const startsBeforeRangeEnds = range.compareBoundaryPoints(Range.END_TO_START, markRange) < 0;
    const endsAfterRangeStarts = range.compareBoundaryPoints(Range.START_TO_END, markRange) > 0;
    if (startsBeforeRangeEnds && endsAfterRangeStarts) {
      return true;
    }
  }
  return false;
}

function showHighlighterPopoverForRange(range) {
  if (!range || range.collapsed) return;
  const container = document.getElementById('reading-text-box');
  if (!container) return;
  if (!container.contains(range.startContainer) && !container.contains(range.endContainer)) return;

  activeHighlightRange = range.cloneRange();
  activeHighlightMark = null;

  ensureHighlighterPopoverInDOM();
  const popover = document.getElementById('highlighter-popover');
  if (!popover) return;

  const hasExisting = selectionIntersectsHighlight(range);
  const sep = popover.querySelector('#hl-remove-separator');
  const remBtn = popover.querySelector('#hl-remove-btn');
  if (sep && remBtn) {
    if (hasExisting) {
      sep.classList.remove('hidden');
      remBtn.classList.remove('hidden');
    } else {
      sep.classList.add('hidden');
      remBtn.classList.add('hidden');
    }
  }

  popover.querySelectorAll('.hl-color-btn').forEach(function(b) {
    b.classList.remove('ring-2', 'ring-white/70', 'bg-slate-800');
  });

  const rect = range.getBoundingClientRect();
  positionHighlighterPopover(popover, rect);
}

function showHighlighterPopoverForMark(mark) {
  if (!mark) return;
  activeHighlightMark = mark;
  activeHighlightRange = null;

  ensureHighlighterPopoverInDOM();
  const popover = document.getElementById('highlighter-popover');
  if (!popover) return;

  const sep = popover.querySelector('#hl-remove-separator');
  const remBtn = popover.querySelector('#hl-remove-btn');
  if (sep && remBtn) {
    sep.classList.remove('hidden');
    remBtn.classList.remove('hidden');
  }

  const currentColor = mark.getAttribute('data-color') || 'yellow';
  popover.querySelectorAll('.hl-color-btn').forEach(function(b) {
    const btnCol = b.getAttribute('data-hl-color');
    if (btnCol === currentColor || currentColor.includes(btnCol)) {
      b.classList.add('ring-2', 'ring-white/70', 'bg-slate-800');
    } else {
      b.classList.remove('ring-2', 'ring-white/70', 'bg-slate-800');
    }
  });

  const rect = mark.getBoundingClientRect();
  positionHighlighterPopover(popover, rect);
}

function applyChosenColor(color) {
  if (activeHighlightMark) {
    activeHighlightMark.setAttribute('data-color', color);
    activeHighlightMark = null;
    activeHighlightRange = null;
    saveHighlightsToSession();
    if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
    return;
  }

  if (activeHighlightRange && !activeHighlightRange.collapsed) {
    applyHighlightToRange(activeHighlightRange, color);
    if (window.getSelection) {
      window.getSelection().removeAllRanges();
    }
    activeHighlightRange = null;
    activeHighlightMark = null;
    saveHighlightsToSession();
    if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
  }
}

function removeActiveHighlight() {
  if (activeHighlightMark) {
    unwrapMark(activeHighlightMark);
    activeHighlightMark = null;
    activeHighlightRange = null;
    const container = document.getElementById('reading-text-box');
    if (container) {
      mergeAdjacentMarks(container);
      container.normalize();
    }
    saveHighlightsToSession();
    if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
    return;
  }

  if (activeHighlightRange) {
    removeHighlightFromRange(activeHighlightRange);
    if (window.getSelection) {
      window.getSelection().removeAllRanges();
    }
    activeHighlightRange = null;
    activeHighlightMark = null;
    saveHighlightsToSession();
    if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
  }
}

function applyHighlightToRange(range, color) {
  if (!range || range.collapsed) return;
  const container = document.getElementById('reading-text-box');
  if (!container) return;

  const walker = document.createTreeWalker(
    container,
    NodeFilter.SHOW_TEXT,
    null
  );

  const intersectingNodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.nodeValue) continue;

    const nodeRange = document.createRange();
    nodeRange.selectNodeContents(node);
    const startsBeforeRangeEnds = range.compareBoundaryPoints(Range.END_TO_START, nodeRange) < 0;
    const endsAfterRangeStarts = range.compareBoundaryPoints(Range.START_TO_END, nodeRange) > 0;
    if (startsBeforeRangeEnds && endsAfterRangeStarts) {
      intersectingNodes.push(node);
    }
  }

  if (intersectingNodes.length === 0) return;

  const startContainer = range.startContainer;
  const startOffset = range.startOffset;
  const endContainer = range.endContainer;
  const endOffset = range.endOffset;

  intersectingNodes.forEach(function(node) {
    const parentMark = node.parentNode && node.parentNode.closest ? node.parentNode.closest('mark.user-highlight') : null;
    if (parentMark) {
      parentMark.setAttribute('data-color', color);
      return;
    }

    let thisStart = (node === startContainer) ? startOffset : 0;
    let thisEnd = (node === endContainer) ? endOffset : node.nodeValue.length;

    if (thisStart >= thisEnd) return;

    let targetNode = node;
    if (thisEnd < targetNode.nodeValue.length) {
      targetNode.splitText(thisEnd);
    }
    if (thisStart > 0) {
      targetNode = targetNode.splitText(thisStart);
    }

    if (targetNode.nodeValue && targetNode.nodeValue.length > 0) {
      const mark = document.createElement('mark');
      mark.className = 'user-highlight';
      mark.setAttribute('data-color', color);
      targetNode.parentNode.insertBefore(mark, targetNode);
      mark.appendChild(targetNode);
    }
  });

  mergeAdjacentMarks(container);
  saveHighlightsToSession();
}

function removeHighlightFromRange(range) {
  const container = document.getElementById('reading-text-box');
  if (!container) return;

  const marks = container.querySelectorAll('mark.user-highlight');
  marks.forEach(function(mark) {
    if (range) {
      const markRange = document.createRange();
      markRange.selectNodeContents(mark);
      const startsBeforeRangeEnds = range.compareBoundaryPoints(Range.END_TO_START, markRange) < 0;
      const endsAfterRangeStarts = range.compareBoundaryPoints(Range.START_TO_END, markRange) > 0;
      if (startsBeforeRangeEnds && endsAfterRangeStarts) {
        unwrapMark(mark);
      }
    } else {
      unwrapMark(mark);
    }
  });

  container.normalize();
  saveHighlightsToSession();
}

function unwrapMark(mark) {
  if (!mark || !mark.parentNode) return;
  while (mark.firstChild) {
    mark.parentNode.insertBefore(mark.firstChild, mark);
  }
  mark.parentNode.removeChild(mark);
}

function mergeAdjacentMarks(container) {
  if (!container) return;
  const marks = container.querySelectorAll('mark.user-highlight');
  marks.forEach(function(m) {
    if (!m.parentNode) return;
    const next = m.nextSibling;
    if (next && next.nodeType === Node.ELEMENT_NODE && next.tagName === 'MARK' && next.classList.contains('user-highlight')) {
      if (next.getAttribute('data-color') === m.getAttribute('data-color')) {
        while (next.firstChild) {
          m.appendChild(next.firstChild);
        }
        next.parentNode.removeChild(next);
      }
    }
  });
}

function clearUserHighlights() {
  const container = document.getElementById('reading-text-box');
  if (!container) return;
  const marks = container.querySelectorAll('mark.user-highlight');
  if (marks.length === 0) {
    showReaderToast(isEn() ? 'No highlights to clear' : 'No hi ha subratllats per netejar');
    return;
  }

  marks.forEach(function(m) {
    unwrapMark(m);
  });
  container.normalize();

  if (readerCurrentDocId && window.highlighterSessionStore) {
    delete window.highlighterSessionStore[readerCurrentDocId];
    try {
      sessionStorage.removeItem('la_highlights_' + readerCurrentDocId);
    } catch (e) {}
  }

  showReaderToast(isEn() ? 'Highlights cleared' : 'Subratllats netejats');
  if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
}

function saveHighlightsToSession() {
  if (!readerCurrentDocId) return;
  const container = document.getElementById('reading-text-box');
  if (!container) return;

  const contentDivs = container.querySelectorAll('.reader-text-content');
  if (contentDivs.length === 0) return;

  const hasAnyMarks = container.querySelector('mark.user-highlight') !== null;
  if (!hasAnyMarks) {
    if (window.highlighterSessionStore) {
      delete window.highlighterSessionStore[readerCurrentDocId];
    }
    try {
      sessionStorage.removeItem('la_highlights_' + readerCurrentDocId);
    } catch (e) {}
    return;
  }

  const savedParts = [];
  contentDivs.forEach(function(div) {
    savedParts.push(div.innerHTML);
  });

  if (!window.highlighterSessionStore) window.highlighterSessionStore = {};
  window.highlighterSessionStore[readerCurrentDocId] = savedParts;

  try {
    sessionStorage.setItem('la_highlights_' + readerCurrentDocId, JSON.stringify(savedParts));
  } catch (e) {}
}

function restoreHighlightsFromSession(docId) {
  if (!docId) return;
  let savedParts = null;
  if (window.highlighterSessionStore && window.highlighterSessionStore[docId]) {
    savedParts = window.highlighterSessionStore[docId];
  } else {
    try {
      const stored = sessionStorage.getItem('la_highlights_' + docId);
      if (stored) savedParts = JSON.parse(stored);
    } catch (e) {}
  }

  if (!savedParts || !Array.isArray(savedParts)) return;

  const container = document.getElementById('reading-text-box');
  if (!container) return;

  const contentDivs = container.querySelectorAll('.reader-text-content');
  if (contentDivs.length === savedParts.length) {
    contentDivs.forEach(function(div, idx) {
      if (savedParts[idx]) {
        div.innerHTML = savedParts[idx];
      }
    });
  }
}

function setupHighlighterListeners() {
  ensureHighlighterPopoverInDOM();
  if (highlighterListenersInitialized) return;
  highlighterListenersInitialized = true;

  // Ratolí (Desktop)
  document.addEventListener('mouseup', function(e) {
    const popover = document.getElementById('highlighter-popover');
    if (popover && popover.contains(e.target)) return;

    setTimeout(function() {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        if (!activeHighlightMark && typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
        return;
      }
      const text = sel.toString().trim();
      if (!text) {
        if (!activeHighlightMark && typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
        return;
      }
      const range = sel.getRangeAt(0);
      const container = document.getElementById('reading-text-box');
      if (container && (container.contains(range.startContainer) || container.contains(range.endContainer))) {
        showHighlighterPopoverForRange(range);
      } else {
        if (!activeHighlightMark && typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
      }
    }, 15);
  });

  // Pantalla tàctil (Chromebooks, iPads, tauletes)
  document.addEventListener('touchend', function(e) {
    const popover = document.getElementById('highlighter-popover');
    if (popover && popover.contains(e.target)) return;

    setTimeout(function() {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) return;
      const text = sel.toString().trim();
      if (!text) return;
      const range = sel.getRangeAt(0);
      const container = document.getElementById('reading-text-box');
      if (container && (container.contains(range.startContainer) || container.contains(range.endContainer))) {
        showHighlighterPopoverForRange(range);
      }
    }, 120);
  });

  // Clics per a modificar/eliminar marques existents i respectar glossari
  document.addEventListener('click', function(e) {
    const popover = document.getElementById('highlighter-popover');
    if (popover && popover.contains(e.target)) return;

    // Si és un enllaç de glossari, intentar trobar l'entrada flexible i obrir la bafarada sense saltar
    const glossaryLink = e.target.closest('a[href*="glossari"], a[href*="glossary"]');
    if (glossaryLink) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();

      const term = glossaryLink.getAttribute('data-gloss-word') || glossaryLink.textContent.trim();
      const glossaryList = getCurrentGlossaryList();
      const entry = findGlossaryEntry(term, glossaryList);

      if (entry) {
        glossaryLink.setAttribute('data-gloss-word', entry.word || entry.term || term);
        glossaryLink.setAttribute('data-gloss-def', entry.definition || '');
        if (entry.image) glossaryLink.setAttribute('data-gloss-img', (typeof normalizeGlossaryImageSrc === 'function') ? normalizeGlossaryImageSrc(entry.image) : entry.image);
      }

      if (typeof openGlossaryCard === 'function') {
        openGlossaryCard(e, glossaryLink);
      }
      return;
    }

    const mark = e.target.closest('mark.user-highlight');
    if (mark) {
      const container = document.getElementById('reading-text-box');
      if (container && container.contains(mark)) {
        showHighlighterPopoverForMark(mark);
        return;
      }
    }

    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.toString().trim()) {
      if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
    }
  });

  window.addEventListener('resize', function() {
    if (typeof hideHighlighterPopover === 'function') hideHighlighterPopover();
  });

  window.addEventListener('scroll', function() {
    const popover = document.getElementById('highlighter-popover');
    if (!popover || popover.classList.contains('hidden')) return;
    if (activeHighlightMark) {
      positionHighlighterPopover(popover, activeHighlightMark.getBoundingClientRect());
    } else if (activeHighlightRange) {
      positionHighlighterPopover(popover, activeHighlightRange.getBoundingClientRect());
    }
  }, { passive: true });
}

function toggleSpeechSynthesis() {
  if (!('speechSynthesis' in window)) {
    alert(isEn() ? "Your browser does not support speech synthesis." : "El teu navegador no suporta la síntesi de veu.");
    return;
  }
  if (isSpeaking && !isSpeechPaused) {
    window.speechSynthesis.pause();
    isSpeechPaused = true;
    updateSpeechUI();
    return;
  }
  if (isSpeaking && isSpeechPaused) {
    window.speechSynthesis.resume();
    isSpeechPaused = false;
    updateSpeechUI();
    return;
  }
  stopSpeechSynthesis();
  const textElem = document.querySelector('#reading-text-box .reader-part-panel:not(.hidden)') || document.getElementById('reading-text-box') || document.getElementById('visual-reading-transcript');
  if (!textElem) return;

  currentTextToRead = textElem.innerText.trim();
  if (!currentTextToRead) return;

  speechUtterance = new SpeechSynthesisUtterance(currentTextToRead);
  speechUtterance.lang = isEn() ? 'en-GB' : 'ca-ES';
  speechUtterance.rate = speechRate;

  const voices = window.speechSynthesis.getVoices();
  const voice = isEn()
    ? voices.find(function(v) { return v.lang.startsWith('en'); })
    : voices.find(function(v) { return v.lang.startsWith('ca'); });
  if (voice) speechUtterance.voice = voice;

  speechUtterance.onstart = function() { isSpeaking = true; isSpeechPaused = false; updateSpeechUI(); };
  speechUtterance.onend = function() { stopSpeechSynthesis(); };
  speechUtterance.onerror = function() { stopSpeechSynthesis(); };

  window.speechSynthesis.speak(speechUtterance);
}

function stopSpeechSynthesis() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  isSpeaking = false;
  isSpeechPaused = false;
  updateSpeechUI();
}

function changeSpeechRate(rate) {
  speechRate = parseFloat(rate);
  if (isSpeaking) { toggleSpeechSynthesis(); toggleSpeechSynthesis(); }
}

function updateSpeechUI() {
  const btnPlay = document.getElementById('btn-speech-play');
  const btnStop = document.getElementById('btn-speech-stop');

  if (btnPlay) {
    if (isSpeaking && !isSpeechPaused) {
      btnPlay.innerHTML = '<i class="fa-solid fa-pause text-amber-300"></i> ' + (isEn() ? 'Pause' : 'Pausa');
      btnPlay.className = "px-3 py-1 text-xs font-bold rounded-lg bg-amber-600 text-white border border-amber-700 shadow-xs flex items-center gap-1.5";
    } else if (isSpeaking && isSpeechPaused) {
      btnPlay.innerHTML = '<i class="fa-solid fa-play text-white"></i> ' + (isEn() ? 'Resume' : 'Reprendre');
      btnPlay.className = "px-3 py-1 text-xs font-bold rounded-lg bg-emerald-600 text-white border border-emerald-700 shadow-xs flex items-center gap-1.5";
    } else {
      btnPlay.innerHTML = '<i class="fa-solid fa-volume-high text-indigo-200"></i> ' + (isEn() ? 'Listen' : 'Escolta');
      btnPlay.className = "px-3 py-1 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-700 shadow-xs flex items-center gap-1.5";
    }
  }
  if (btnStop) {
    if (isSpeaking) btnStop.classList.remove('hidden');
    else btnStop.classList.add('hidden');
  }
}


function parseClozeTemplate(rawTemplate) {
  const text = rawTemplate || '';
  const regex = /\[\[([\s\S]*?)\]\]/g;
  const parts = [];
  const blanks = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    parts.push(text.slice(lastIndex, match.index));
    const rawInner = (match[1] || '').trim();
    const tokens = rawInner.split('|').map(function(s) { return s.trim(); }).filter(Boolean);
    const correct = tokens.length > 0 ? tokens[0] : '';
    const distractors = tokens.slice(1);
    blanks.push({
      raw: rawInner,
      correct: correct,
      distractors: distractors,
      allOptions: tokens
    });
    lastIndex = regex.lastIndex;
  }
  parts.push(text.slice(lastIndex));
  return { parts: parts, blanks: blanks };
}

function insertClozeBlankInEditor(btn) {
  const block = btn.closest('.q-block');
  if (!block) return;
  const textarea = block.querySelector('.q-cloze-template');
  if (!textarea) return;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selected = textarea.value.substring(start, end).trim() || 'paraula';
  const modeSelect = block.querySelector('.q-cloze-mode');
  const mode = modeSelect ? modeSelect.value : 'dropdown';
  const snippet = mode === 'dropdown'
    ? ('[[' + selected + '|distractor1|distractor2]]')
    : ('[[' + selected + ']]');
  textarea.value = textarea.value.substring(0, start) + snippet + textarea.value.substring(end);
  textarea.focus();
  updateClozeEditorPreview(textarea);
}

function updateClozeEditorPreview(elem) {
  const block = elem.closest('.q-block');
  if (!block) return;
  const textarea = block.querySelector('.q-cloze-template');
  const modeSelect = block.querySelector('.q-cloze-mode');
  const previewBox = block.querySelector('.q-cloze-preview');
  if (!textarea || !previewBox) return;

  const mode = modeSelect ? modeSelect.value : 'dropdown';
  const parsed = parseClozeTemplate(textarea.value);

  if (parsed.blanks.length === 0) {
    previewBox.innerHTML = '<span class="text-xs text-slate-400 italic">Escriu frases amb <code class="bg-slate-200 px-1 rounded text-slate-700 font-mono">[[resposta|opció2|opció3]]</code> per generar els buits interactius.</span>';
    return;
  }

  let previewHTML = '<div class="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">';
  for (let i = 0; i < parsed.parts.length; i++) {
    previewHTML += escapeHtmlAttr(parsed.parts[i]);
    if (i < parsed.blanks.length) {
      const b = parsed.blanks[i];
      if (mode === 'dropdown') {
        const optsPreview = b.allOptions.map(function(o, idx) {
          return idx === 0 ? ('✓ ' + o) : o;
        }).join(' / ');
        previewHTML += '<span class="inline-flex items-center gap-1 mx-1 px-2 py-0.5 rounded-md bg-cyan-100 text-cyan-950 border border-cyan-400 font-bold text-xs">' +
          '<i class="fa-solid fa-caret-down text-cyan-700"></i> [' + escapeHtmlAttr(optsPreview || 'buit ' + (i + 1)) + ']</span>';
      } else {
        previewHTML += '<span class="inline-flex items-center gap-1 mx-1 px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-950 border-b-2 border-cyan-600 font-mono font-bold text-xs">' +
          '___ (' + escapeHtmlAttr(b.correct || 'buit ' + (i + 1)) + ') ___</span>';
      }
    }
  }
  previewHTML += '</div><div class="mt-2 pt-1.5 border-t border-cyan-200/70 text-[11px] font-bold text-cyan-900 flex items-center justify-between">' +
    '<span><i class="fa-solid fa-puzzle-piece text-cyan-600 mr-1"></i> Buits detectats: <strong>' + parsed.blanks.length + '</strong></span>' +
    '<span>Cada buit encertat suma la part proporcional de la pregunta.</span></div>';
  previewBox.innerHTML = previewHTML;
}

// =========================================================================
// DIVISIÓ DE LECTURES LLARGUES PER CAPÍTOLS O PÀGINES (v0.42.0)
// =========================================================================
function parseContentParts(rawContent, docType) {
  const text = (rawContent || '').trim();
  if (!text) return [];
  const lines = text.split(/\r?\n/);
  const parts = [];
  let currentTitle = null;
  let currentLines = [];

  lines.forEach(function(line) {
    const match = line.trim().match(/^===\s*(.+?)\s*===$/);
    if (match) {
      if (currentTitle !== null || currentLines.join('\n').trim().length > 0) {
        parts.push({
          title: currentTitle || (docType === 'book' ? 'Capítol 1' : 'Part 1'),
          content: currentLines.join('\n').trim()
        });
      }
      currentTitle = match[1].trim();
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  });

  if (currentTitle !== null || currentLines.join('\n').trim().length > 0) {
    parts.push({
      title: currentTitle || (docType === 'book' ? ('Capítol ' + (parts.length + 1)) : ('Part ' + (parts.length + 1))),
      content: currentLines.join('\n').trim()
    });
  }

  return parts;
}

function insertChapterDividerInEditor() {
  const textarea = document.getElementById('editor-content');
  if (!textarea) return;
  const typeEl = document.getElementById('editor-type');
  const isBook = typeEl && typeEl.value === 'book';
  const existingParts = parseContentParts(textarea.value, isBook ? 'book' : 'text');
  const nextNum = existingParts.length > 0 ? existingParts.length + 1 : 2;
  const defaultLabel = isBook ? ('Capítol ' + nextNum) : ('Part ' + nextNum);
  const customLabel = prompt(
    isBook
      ? "Títol del nou capítol del llibre (ex: Capítol 2: El bosc encantat):"
      : "Títol de la nova part o pàgina (ex: Part 2, Pàgina 2):",
    defaultLabel
  );
  if (customLabel === null) return;
  const cleanLabel = customLabel.trim() || defaultLabel;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const before = textarea.value.substring(0, start);
  const after = textarea.value.substring(end);
  const prefix = before.length > 0 && !before.endsWith('\n') ? '\n\n' : (before.length > 0 ? '\n' : '');
  const suffix = after.length > 0 && !after.startsWith('\n') ? '\n\n' : '';
  const marker = prefix + '=== ' + cleanLabel + ' ===\n' + suffix;
  textarea.value = before + marker + after;
  textarea.focus();
  updateChapterButtonsInQuestions();
}

function updateChapterButtonsInQuestions() {
  const textarea = document.getElementById('editor-content');
  const typeEl = document.getElementById('editor-type');
  const isBook = typeEl && typeEl.value === 'book';
  const parts = textarea ? parseContentParts(textarea.value, isBook ? 'book' : 'text') : [];
  const hasMultipleParts = parts.length > 1;

  document.querySelectorAll('#questions-container .q-block').forEach(function(block) {
    const select = block.querySelector('.q-chapter-select');
    if (!select) return;
    const prevVal = select.value;
    let optsHTML = '<option value="all">📌 Tota la lectura / General</option>';
    if (hasMultipleParts) {
      parts.forEach(function(p, idx) {
        optsHTML += '<option value="' + idx + '">' + (isBook ? '📖 ' : '📄 ') + escapeHtmlAttr(p.title) + '</option>';
      });
    }
    select.innerHTML = optsHTML;
    if (prevVal !== 'all' && parts[parseInt(prevVal)]) {
      select.value = prevVal;
    } else {
      select.value = 'all';
    }
    if (hasMultipleParts) {
      select.classList.remove('hidden');
    } else {
      select.classList.add('hidden');
    }
  });
}

function navigateReaderPart(delta, totalParts) {
  const nextIdx = readerCurrentPartIndex + delta;
  if (nextIdx < 0 || nextIdx >= totalParts) return;
  selectReaderPart(nextIdx, totalParts);
}

function selectReaderPart(partIdx, totalParts) {
  if (partIdx < 0 || partIdx >= totalParts) return;
  stopSpeechSynthesis();
  readerCurrentPartIndex = partIdx;

  // Actualitzar panells de contingut (text o resum de capítol de llibre)
  const partPanels = document.querySelectorAll('.reader-part-panel');
  partPanels.forEach(function(panel, idx) {
    if (idx === partIdx) panel.classList.remove('hidden');
    else panel.classList.add('hidden');
  });

  // Actualitzar pestanyes / índex de capítols o parts
  const partTabs = document.querySelectorAll('.reader-part-tab');
  partTabs.forEach(function(tab, idx) {
    if (idx === partIdx) {
      tab.className = 'reader-part-tab px-3 py-1.5 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-xs border border-indigo-700 transition flex items-center gap-1.5 shrink-0';
    } else {
      tab.className = 'reader-part-tab px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-indigo-50 text-slate-700 border border-slate-200 transition flex items-center gap-1.5 shrink-0';
    }
  });

  // Actualitzar barra inferior "Anterior / Següent part"
  const prevBtns = document.querySelectorAll('.btn-reader-prev-part');
  const nextBtns = document.querySelectorAll('.btn-reader-next-part');
  const counterLabels = document.querySelectorAll('.reader-part-counter-label');

  prevBtns.forEach(function(btn) {
    btn.disabled = partIdx === 0;
  });
  nextBtns.forEach(function(btn) {
    if (partIdx >= totalParts - 1) {
      btn.classList.add('hidden');
    } else {
      btn.classList.remove('hidden');
    }
  });
  counterLabels.forEach(function(lbl) {
    lbl.innerText = 'Part ' + (partIdx + 1) + ' de ' + totalParts;
  });

  // Filtrar preguntes associades al capítol/part actual (o generals)
  const qWrappers = document.querySelectorAll('.reader-question-chapter-wrapper');
  let visibleQCount = 0;
  qWrappers.forEach(function(wrap) {
    const targetPart = wrap.getAttribute('data-chapter-index');
    if (targetPart === 'all' || targetPart === null || targetPart === '' || parseInt(targetPart) === partIdx) {
      wrap.classList.remove('hidden');
      visibleQCount++;
    } else {
      wrap.classList.add('hidden');
    }
  });

  const chapterQNotice = document.getElementById('chapter-questions-filter-notice');
  if (chapterQNotice) {
    const activeTab = partTabs[partIdx];
    const partName = activeTab ? activeTab.getAttribute('data-part-title') : ('Part ' + (partIdx + 1));
    chapterQNotice.innerHTML = '<i class="fa-solid fa-bookmark text-indigo-600 mr-1"></i> Mostrant preguntes de: <strong>' + escapeHtmlAttr(partName) + '</strong> (' + visibleQCount + ' ' + (visibleQCount === 1 ? 'pregunta' : 'preguntes') + ')';
  }

  // Avis final si encara queden parts per llegir abans d'enviar el qüestionari
  const pendingPartsWarning = document.getElementById('reader-pending-parts-warning');
  if (pendingPartsWarning) {
    if (partIdx < totalParts - 1) {
      pendingPartsWarning.classList.remove('hidden');
    } else {
      pendingPartsWarning.classList.add('hidden');
    }
  }

  const topAnchor = document.getElementById('reader-content-start-anchor') || document.getElementById('reader-top-anchor');
  if (topAnchor) {
    topAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

