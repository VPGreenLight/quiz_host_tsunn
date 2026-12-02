(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fallbackMathToHtml(tex) {
    let s = escapeHtml(tex.trim());
    const replacements = [
      [/\\equiv/g, '≡'],
      [/\\pmod\{([^}]+)\}/g, '(mod $1)'],
      [/\\bmod/g, 'mod'],
      [/\\phi/g, 'φ'],
      [/\\varphi/g, 'φ'],
      [/\\alpha/g, 'α'],
      [/\\beta/g, 'β'],
      [/\\lambda/g, 'λ'],
      [/\\sigma/g, 'σ'],
      [/\\pi/g, 'π'],
      [/\\le(?![a-z])/g, '≤'],
      [/\\ge(?![a-z])/g, '≥'],
      [/\\neq/g, '≠'],
      [/\\times/g, '×'],
      [/\\cdot/g, '·'],
      [/\\pm/g, '±'],
      [/\\infty/g, '∞'],
      [/\\in(?![a-z])/g, '∈'],
      [/\\notin/g, '∉'],
      [/\\subset/g, '⊂'],
      [/\\subseteq/g, '⊆'],
      [/\\cup/g, '∪'],
      [/\\cap/g, '∩'],
      [/\\forall/g, '∀'],
      [/\\exists/g, '∃'],
      [/\\rightarrow|\\to/g, '→'],
      [/\\Rightarrow/g, '⇒'],
      [/\\leftrightarrow/g, '↔'],
      [/\\bowtie/g, '⋈'],
      [/\\land/g, '∧'],
      [/\\lor/g, '∨'],
      [/\\ne(?![a-z])/g, '≠'],
      [/\\_/g, '_'],
      [/\\sum/g, '∑'],
      [/\\prod/g, '∏'],
      [/\\sqrt\{([^}]+)\}/g, '√($1)'],
      [/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)'],
    ];
    for (const [pattern, rep] of replacements) {
      s = s.replace(pattern, rep);
    }
    s = s.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
    s = s.replace(/\^([A-Za-z0-9]+)/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
    s = s.replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
    return s;
  }

  function renderMath(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
        });
      } catch {
        // fallback below
      }
    }
    const html = fallbackMathToHtml(tex);
    return displayMode
      ? `<div class="math-block">${html}</div>`
      : `<span class="math-inline">${html}</span>`;
  }

  function formatInline(text, codeTokens, mathTokens, imgTokens) {
    let s = escapeHtml(text);

    // Bold & italic
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

    // Restore math tokens
    s = s.replace(/\u0001MATH(\d+)\u0001/g, (_, idx) => mathTokens[Number(idx)] || '');
    // Restore inline code tokens
    s = s.replace(/\u0001CODE(\d+)\u0001/g, (_, idx) => codeTokens[Number(idx)] || '');
    // Restore image tokens
    s = s.replace(/\u0001IMG(\d+)\u0001/g, (_, idx) => (imgTokens && imgTokens[Number(idx)]) || '');
    return s;
  }

  function renderMarkdown(mdText) {
    if (!mdText) return '';
    let src = String(mdText).replace(/\r\n/g, '\n');

    const blockTokens = [];
    const codeTokens = [];
    const mathTokens = [];
    const imgTokens = [];

    // 1. Protect fenced code blocks first
    src = src.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = blockTokens.length;
      const langBadge = lang
        ? `<span class="code-lang">${escapeHtml(lang)}</span>`
        : '';
      blockTokens.push(
        `<div class="code-wrap">${langBadge}<pre><code>${escapeHtml(
          code.replace(/\n$/, '')
        )}</code></pre></div>`
      );
      return `\n\u0001BLOCK${idx}\u0001\n`;
    });

    // 2. Protect inline code so $ inside `...` is not treated as LaTeX
    src = src.replace(/`([^`\n]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code class="inline-code">${escapeHtml(code)}</code>`);
      return `\u0001CODE${idx}\u0001`;
    });

    // 2b. Protect Markdown images ![alt](url) with strict URL allowlist
    src = src.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (full, alt, url) => {
      const trimmedUrl = url.trim();
      const isSafeUrl =
        (trimmedUrl.startsWith('/') && !trimmedUrl.startsWith('//')) ||
        trimmedUrl.startsWith('./') ||
        /^https?:\/\//i.test(trimmedUrl);
      if (!isSafeUrl) {
        return full;
      }
      const idx = imgTokens.length;
      imgTokens.push(
        `<img class="md-img" src="${escapeHtml(trimmedUrl)}" alt="${escapeHtml(
          alt.trim()
        )}" loading="lazy" decoding="async" />`
      );
      return `\u0001IMG${idx}\u0001`;
    });

    // 3. Protect display math $$...$$
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = blockTokens.length;
      blockTokens.push(renderMath(tex, true));
      return `\n\u0001BLOCK${idx}\u0001\n`;
    });

    // 4. Protect inline math $...$
    src = src.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g, (_, tex) => {
      const idx = mathTokens.length;
      mathTokens.push(renderMath(tex, false));
      return `\u0001MATH${idx}\u0001`;
    });

    const lines = src.split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      const blockMatch = trimmed.match(/^\u0001BLOCK(\d+)\u0001$/);
      if (blockMatch) {
        out.push(blockTokens[Number(blockMatch[1])] || '');
        i += 1;
        continue;
      }

      // Markdown table detection
      if (
        trimmed.includes('|') &&
        i + 1 < lines.length &&
        /^\s*\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$/.test(lines[i + 1])
      ) {
        const parseRow = (rowLine) =>
          rowLine
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => formatInline(c.trim(), codeTokens, mathTokens, imgTokens));

        const headers = parseRow(trimmed);
        i += 2;
        const bodyRows = [];
        while (i < lines.length && lines[i].trim().includes('|')) {
          bodyRows.push(parseRow(lines[i]));
          i += 1;
        }
        out.push(
          `<div class="table-wrap"><table><thead><tr>${headers
            .map((h) => `<th>${h}</th>`)
            .join('')}</tr></thead><tbody>${bodyRows
            .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
            .join('')}</tbody></table></div>`
        );
        continue;
      }

      // Unordered list
      if (/^[-*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(
            `<li>${formatInline(
              lines[i].replace(/^\s*[-*]\s+/, ''),
              codeTokens,
              mathTokens,
              imgTokens
            )}</li>`
          );
          i += 1;
        }
        out.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      // Paragraph lines
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !/^\u0001BLOCK\d+\u0001$/.test(lines[i].trim()) &&
        !/^\s*[-*]\s+/.test(lines[i])
      ) {
        paraLines.push(formatInline(lines[i].trim(), codeTokens, mathTokens, imgTokens));
        i += 1;
      }
      out.push(`<p>${paraLines.join('<br>')}</p>`);
    }

    return out.join('');
  }

  window.QuizMarkdown = {
    escapeHtml,
    renderMarkdown,
  };
})();
