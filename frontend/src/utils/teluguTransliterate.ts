// Simple English-to-Telugu Phonetic Transliteration Helper for Agricultural Queries

const PHONETIC_WORD_MAP: { [key: string]: string } = {
  'vari': 'వరి',
  'paddy': 'వరి',
  'rice': 'వరి',
  'eruvu': 'ఎరువు',
  'fertilizer': 'ఎరువు',
  'panta': 'పంట',
  'crop': 'పంట',
  'patti': 'పత్తి',
  'cotton': 'పత్తి',
  'mokkajonna': 'మొక్కజొన్న',
  'maize': 'మొక్కజొన్న',
  'verusanaga': 'వేరుశనగ',
  'groundnut': 'వేరుశనగ',
  'mirapa': 'మిరప',
  'chilli': 'మిరప',
  'tomata': 'టమాటా',
  'tomato': 'టమాటా',
  'cheraku': 'చెరకు',
  'sugarcane': 'చెరకు',
  'tegulu': 'తెగులు',
  'disease': 'తెగులు',
  'pest': 'పురుగు',
  'purugu': 'పురుగు',
  'neeru': 'నీరు',
  'niru': 'నీరు',
  'water': 'నీరు',
  'tadi': 'తడి',
  'irrigation': 'నీటి పారుదల',
  'eppudu': 'ఎప్పుడు',
  'eyyali': 'వేయాలి',
  'veyali': 'వేయాలి',
  'evaru': 'ఎవరు',
  'ela': 'ఎలా',
  'emiti': 'ఏమిటి',
  'kavali': 'కావాలి',
  'nela': 'నేల',
  'soil': 'నేల',
  'weather': 'వాతావరణం',
  'varsham': 'వర్షం',
  'rain': 'వర్షం'
};

export const transliterateToTelugu = (text: string): string => {
  if (!text) return '';

  // Split into tokens
  const words = text.split(/(\s+)/);
  const converted = words.map(token => {
    const lower = token.toLowerCase().trim();
    if (PHONETIC_WORD_MAP[lower]) {
      return PHONETIC_WORD_MAP[lower];
    }
    return token;
  });

  return converted.join('');
};
