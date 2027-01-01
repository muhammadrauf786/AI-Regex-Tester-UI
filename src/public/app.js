document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  const promptInput = document.getElementById('promptInput');
  const errorMsg = document.getElementById('errorMsg');
  const resultSection = document.getElementById('resultSection');
  const regexCode = document.getElementById('regexCode');
  const explanationText = document.getElementById('explanationText');
  const testText = document.getElementById('testText');
  const highlights = document.getElementById('highlights');
  const btnText = document.querySelector('.btn-text');
  const loader = document.querySelector('.loader');

  let currentRegex = null;

  generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
      showError('Please enter a description.');
      return;
    }

    setLoading(true);
    hideError();
    resultSection.classList.add('hidden');

    try {
      const response = await fetch('/api/generate-regex', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate regex');
      }

      currentRegex = new RegExp(data.regex, 'g');
      
      regexCode.textContent = data.regex;
      explanationText.textContent = data.explanation;
      resultSection.classList.remove('hidden');

      applyHighlights();
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  });

  promptInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      generateBtn.click();
    }
  });

  testText.addEventListener('input', applyHighlights);
  testText.addEventListener('scroll', () => {
    highlights.scrollTop = testText.scrollTop;
    highlights.scrollLeft = testText.scrollLeft;
  });

  // Test text is untrusted: escape it before it reaches innerHTML so
  // markup typed into the tester is shown as text, never run as HTML.
  function escapeHtml(value) {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyHighlights() {
    const text = testText.value;
    if (!currentRegex || !text) {
      highlights.innerHTML = escapeHtml(text).replace(/\n/g, '<br>');
      return;
    }

    // Build the backdrop from raw-text segments, escaping every segment
    // and every match, so only the <mark> tags we add are real markup.
    currentRegex.lastIndex = 0;
    let highlightedText = '';
    let lastIndex = 0;
    let match;
    while ((match = currentRegex.exec(text)) !== null) {
      highlightedText += escapeHtml(text.slice(lastIndex, match.index));
      highlightedText += `<mark>${escapeHtml(match[0])}</mark>`;
      lastIndex = match.index + match[0].length;
      if (match[0].length === 0) {
        // Zero-width match: step over one character to avoid looping.
        if (lastIndex < text.length) {
          highlightedText += escapeHtml(text[lastIndex]);
          lastIndex += 1;
        }
        currentRegex.lastIndex = lastIndex;
      }
    }
    highlightedText += escapeHtml(text.slice(lastIndex));

    // Handle newlines correctly for the backdrop
    highlightedText = highlightedText.replace(/\n/g, '<br>');

    // Handle trailing newline cursor
    if (text[text.length - 1] === '\n') {
      highlightedText += '<br>';
    }

    highlights.innerHTML = highlightedText;
  }

  function setLoading(isLoading) {
    if (isLoading) {
      generateBtn.disabled = true;
      btnText.classList.add('hidden');
      loader.classList.remove('hidden');
    } else {
      generateBtn.disabled = false;
      btnText.classList.remove('hidden');
      loader.classList.add('hidden');
    }
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
  }

  function hideError() {
    errorMsg.textContent = '';
    errorMsg.classList.add('hidden');
  }
});
