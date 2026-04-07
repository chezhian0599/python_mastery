// Toggle section expand/collapse
function toggleSection(btn) {
  const body = btn.nextElementSibling;
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !expanded);
  body.classList.toggle('collapsed', expanded);
}

// Toggle sidebar on mobile
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('visible');
}

// Highlight active sidebar link
document.addEventListener('DOMContentLoaded', () => {
  // Add overlay div
  const overlay = document.createElement('div');
  overlay.id = 'overlay';
  overlay.className = 'overlay';
  overlay.onclick = toggleSidebar;
  document.body.appendChild(overlay);

  // All sections start expanded by default; no action needed.
  // Apply basic Python syntax highlighting to code blocks
  document.querySelectorAll('code.language-python').forEach(block => {
    highlightPython(block);
  });
});

function highlightPython(el) {
  let code = el.innerHTML; // already HTML-escaped by Python

  // Order matters: process comments first, then strings, then keywords
  const rules = [
    // Single-line comments
    [/(#[^\n<]*)/g, '<span style="color:#546E7A;font-style:italic">$1</span>'],
    // Triple-quoted strings (simple approximation)
    [/(&#34;&#34;&#34;[\s\S]*?&#34;&#34;&#34;|&#39;&#39;&#39;[\s\S]*?&#39;&#39;&#39;)/g, '<span style="color:#C3E88D">$1</span>'],
    // Single/double quoted strings
    [/(&#34;[^&#34;\n]*&#34;|&#39;[^&#39;\n]*&#39;)/g, '<span style="color:#C3E88D">$1</span>'],
    // Numbers
    [/\b(\d+\.?\d*)\b/g, '<span style="color:#F78C6C">$1</span>'],
    // Keywords
    [/\b(def|class|return|import|from|as|if|elif|else|for|while|in|not|and|or|is|None|True|False|try|except|finally|raise|with|pass|break|continue|lambda|yield|del|global|nonlocal|assert|async|await)\b/g,
      '<span style="color:#C792EA;font-weight:500">$1</span>'],
    // Built-ins
    [/\b(print|len|range|type|int|float|str|list|dict|set|tuple|bool|input|open|zip|map|filter|enumerate|sorted|reversed|sum|max|min|abs|round|format|hasattr|getattr|setattr|isinstance|issubclass|super|property|staticmethod|classmethod)\b/g,
      '<span style="color:#82AAFF">$1</span>'],
    // Decorators
    [/(@\w+)/g, '<span style="color:#FFCB6B">$1</span>'],
    // self
    [/\bself\b/g, '<span style="color:#FF9CAC">self</span>'],
  ];

  rules.forEach(([pattern, replacement]) => {
    code = code.replace(pattern, replacement);
  });

  el.innerHTML = code;
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
