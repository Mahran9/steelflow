(function () {
  'use strict';

  function series(family, values, standard) {
    return values.map(function (row) {
      return {
        id: family.toLowerCase().replace(/\s+/g, '-') + '-' + String(row[0]).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        family: family,
        name: family + ' ' + row[0],
        kgPerM: row[1],
        standard: standard,
        dimensions: row[2] || ''
      };
    });
  }

  var europeanStandard = 'EN 10365';
  var profiles = []
    .concat(series('HEA', [
      [100, 16.7], [120, 19.9], [140, 24.7], [160, 30.4], [180, 35.5],
      [200, 42.3], [220, 50.5], [240, 60.3], [260, 68.2], [280, 76.3],
      [300, 88.3], [320, 97.7], [340, 104.8], [360, 112.1], [400, 124.8],
      [450, 139.7], [500, 155.0], [550, 166.3], [600, 177.8], [650, 189.7],
      [700, 204.5], [800, 224.4], [900, 251.6], [1000, 272.2]
    ], europeanStandard))
    .concat(series('HEB', [
      [100, 20.4], [120, 26.7], [140, 33.8], [160, 42.6], [180, 51.3],
      [200, 61.3], [220, 71.4], [240, 83.2], [260, 92.6], [280, 102.8],
      [300, 117.0], [320, 126.4], [340, 134.2], [360, 142.1], [400, 155.4],
      [450, 171.1], [500, 187.6], [550, 199.4], [600, 211.9], [650, 224.5],
      [700, 240.2], [800, 262.2], [900, 291.2], [1000, 314.0]
    ], europeanStandard))
    .concat(series('IPE', [
      [80, 6.0], [100, 8.1], [120, 10.4], [140, 12.9], [160, 15.8],
      [180, 18.8], [200, 22.4], [220, 26.2], [240, 30.7], [270, 36.1],
      [300, 42.2], [330, 49.1], [360, 57.1], [400, 66.3], [450, 77.6],
      [500, 90.7], [550, 106.0], [600, 122.0]
    ], europeanStandard))
    .concat(series('IPE AA', [
      [80, 4.8], [100, 6.2], [120, 8.1], [140, 10.4], [160, 12.9],
      [180, 15.8], [200, 18.8], [220, 22.2], [240, 26.2], [270, 31.5],
      [300, 36.7], [330, 43.1], [360, 50.2], [400, 58.9], [450, 69.1],
      [500, 80.8], [550, 95.3], [600, 108.0]
    ], 'IPE AA light series'))
    .concat(series('IPN', [
      [80, 5.94], [100, 8.34], [120, 11.1], [140, 14.3], [160, 17.9],
      [180, 21.9], [200, 26.2], [220, 31.1], [240, 36.2], [260, 41.9],
      [280, 47.9], [300, 54.2], [320, 61.0], [340, 68.0], [360, 76.1],
      [380, 84.0], [400, 92.4], [450, 115.0], [500, 141.0], [550, 166.0],
      [600, 199.0]
    ], europeanStandard))
    .concat(series('UPN', [
      [50, 5.59], [65, 7.09], [80, 8.64], [100, 10.6], [120, 13.4],
      [140, 16.0], [160, 18.8], [180, 22.0], [200, 25.3], [220, 29.4],
      [240, 33.2], [260, 37.9], [280, 41.8], [300, 46.2]
    ], europeanStandard))
    .concat(series('HW', [
      ['100x100x6x8', 17.2, '100x100x6x8'], ['125x125x6.5x9', 23.8, '125x125x6.5x9'],
      ['150x150x7x10', 31.9, '150x150x7x10'], ['175x175x7.5x11', 40.4, '175x175x7.5x11'],
      ['200x200x8x12', 50.5, '200x200x8x12'], ['200x204x12x12', 56.7, '200x204x12x12'],
      ['250x250x9x14', 72.4, '250x250x9x14'], ['250x255x14x14', 82.2, '250x255x14x14'],
      ['300x300x12x12', 85.0, '294x302x12x12'], ['300x300x10x15', 94.5, '300x300x10x15'],
      ['300x305x15x15', 106.0, '300x305x15x15'], ['350x350x10x16', 115.0, '344x348x10x16'],
      ['350x350x12x19', 137.0, '350x350x12x19'], ['400x400x15x15', 141.0, '388x402x15x15'],
      ['400x400x11x18', 147.0, '394x398x11x18'], ['400x400x13x21', 172.0, '400x400x13x21'],
      ['400x408x21x21', 197.0, '400x408x21x21'], ['414x405x18x28', 233.0, '414x405x18x28']
    ], 'GB/T 11263-2017'))
    .concat(series('HM', [
      ['150x100x6x9', 21.4, '148x100x6x9'], ['200x150x6x9', 31.2, '194x150x6x9'],
      ['250x175x7x11', 44.1, '244x175x7x11'], ['300x200x8x12', 57.3, '294x200x8x12'],
      ['350x250x9x14', 79.7, '340x250x9x14'], ['400x300x10x16', 107.0, '390x300x10x16'],
      ['450x300x11x18', 124.0, '440x300x11x18'], ['500x300x11x15', 114.0, '482x300x11x15'],
      ['500x300x11x18', 129.0, '488x300x11x18'], ['600x300x12x17', 137.0, '582x300x12x17'],
      ['600x300x14x23', 175.0, '594x302x14x23']
    ], 'GB/T 11263-2017'))
    .concat(series('HN', [
      ['100x50x5x7', 9.54, '100x50x5x7'], ['125x60x6x8', 13.3, '125x60x6x8'],
      ['150x75x5x7', 14.3, '150x75x5x7'], ['175x90x5x8', 18.2, '175x90x5x8'],
      ['200x100x4.5x7', 18.5, '198x99x4.5x7'], ['200x100x5.5x8', 21.7, '200x100x5.5x8'],
      ['250x125x5x8', 25.8, '248x124x5x8'], ['250x125x6x9', 29.7, '250x125x6x9'],
      ['300x150x5.5x8', 32.6, '298x149x5.5x8'], ['300x150x6.5x9', 37.3, '300x150x6.5x9'],
      ['350x175x6x9', 41.8, '346x174x6x9'], ['350x175x7x11', 50.0, '350x175x7x11'],
      ['400x150x8x13', 55.8, '400x150x8x13'], ['400x200x7x11', 56.7, '396x199x7x11'],
      ['400x200x8x13', 66.0, '400x200x8x13'], ['450x200x8x12', 66.2, '446x199x8x12'],
      ['450x200x9x14', 76.5, '450x200x9x14'], ['500x200x9x14', 79.5, '496x199x9x14'],
      ['500x200x10x16', 89.6, '500x200x10x16'], ['600x200x10x15', 94.6, '596x199x10x15'],
      ['600x200x11x17', 106.0, '600x200x11x17'], ['700x300x13x24', 185.0, '700x300x13x24'],
      ['800x300x14x26', 210.0, '800x300x14x26'], ['900x300x16x28', 243.0, '900x300x16x28']
    ], 'GB/T 11263-2017'))
    // Japanese H sections: actual H x B x t1 x t2 (mm) and unit mass (kg/m) from the JIS G 3192 table.
    .concat(series('JIS', [
      ['100x50x5x7', 9.3, '100x50x5x7'], ['100x100x6x8', 17.2, '100x100x6x8'], ['125x60x6x8', 13.2, '125x60x6x8'],
      ['125x125x6.5x9', 23.8, '125x125x6.5x9'], ['148x100x6x9', 21.1, '148x100x6x9'], ['150x75x5x7', 14.0, '150x75x5x7'],
      ['150x150x7x10', 31.5, '150x150x7x10'], ['175x90x5x8', 18.1, '175x90x5x8'], ['175x175x7.5x11', 40.2, '175x175x7.5x11'],
      ['194x150x6x9', 30.6, '194x150x6x9'], ['198x99x4.5x7', 18.2, '198x99x4.5x7'], ['200x100x5.5x8', 21.3, '200x100x5.5x8'],
      ['200x200x8x12', 49.9, '200x200x8x12'], ['200x204x12x12', 56.2, '200x204x12x12'], ['208x202x10x16', 65.7, '208x202x10x16'],
      ['244x175x7x11', 44.1, '244x175x7x11'], ['244x252x11x11', 64.4, '244x252x11x11'], ['248x124x5x8', 25.7, '248x124x5x8'],
      ['248x249x8x13', 66.5, '248x249x8x13'], ['250x125x6x9', 29.6, '250x125x6x9'], ['250x250x9x14', 72.4, '250x250x9x14'],
      ['250x255x14x14', 82.2, '250x255x14x14'], ['294x200x8x12', 56.8, '294x200x8x12'], ['294x302x12x12', 84.5, '294x302x12x12'],
      ['298x149x5.5x8', 32.0, '298x149x5.5x8'], ['298x201x9x14', 65.4, '298x201x9x14'], ['298x299x9x14', 87.0, '298x299x9x14'],
      ['300x150x6.5x9', 36.7, '300x150x6.5x9'], ['300x300x10x15', 94.0, '300x300x10x15'], ['300x305x15x15', 106.0, '300x305x15x15'],
      ['304x301x11x17', 106.0, '304x301x11x17'], ['336x249x8x12', 69.2, '336x249x8x12'], ['338x351x13x13', 106.0, '338x351x13x13'],
      ['340x250x9x14', 79.7, '340x250x9x14'], ['344x348x10x16', 115.0, '344x348x10x16'], ['344x354x16x16', 131.0, '344x354x16x16'],
      ['346x174x6x9', 41.4, '346x174x6x9'], ['350x175x7x11', 49.6, '350x175x7x11'], ['350x350x12x19', 137.0, '350x350x12x19'],
      ['350x357x19x19', 156.0, '350x357x19x19'], ['356x352x14x22', 159.0, '356x352x14x22'], ['386x299x9x14', 94.3, '386x299x9x14'],
      ['388x402x15x15', 140.0, '388x402x15x15'], ['390x300x10x16', 107.0, '390x300x10x16'], ['394x398x11x18', 147.0, '394x398x11x18'],
      ['394x405x18x18', 168.0, '394x405x18x18'], ['396x199x7x11', 56.6, '396x199x7x11'], ['400x200x8x13', 66.0, '400x200x8x13'],
      ['400x400x13x21', 172.0, '400x400x13x21'], ['400x408x21x21', 197.0, '400x408x21x21'], ['406x403x16x24', 200.0, '406x403x16x24'],
      ['428x407x20x35', 283.0, '428x407x20x35'], ['434x299x10x15', 106.0, '434x299x10x15'], ['440x300x11x18', 124.0, '440x300x11x18'],
      ['446x199x8x12', 66.2, '446x199x8x12'], ['450x200x9x14', 76.0, '450x200x9x14'], ['482x300x11x15', 114.0, '482x300x11x15'],
      ['488x300x11x18', 128.0, '488x300x11x18'], ['496x199x9x14', 79.5, '496x199x9x14'], ['500x200x10x16', 89.6, '500x200x10x16'],
      ['506x201x11x19', 103.0, '506x201x11x19'], ['582x300x12x17', 137.0, '582x300x12x17'], ['588x300x12x20', 151.0, '588x300x12x20'],
      ['594x302x14x23', 175.0, '594x302x14x23'], ['596x199x10x15', 94.6, '596x199x10x15'], ['600x200x11x17', 106.0, '600x200x11x17'],
      ['606x201x12x20', 120.0, '606x201x12x20'], ['692x300x13x20', 166.0, '692x300x13x20'], ['700x300x13x24', 185.0, '700x300x13x24'],
      ['708x302x15x28', 215.0, '708x302x15x28'], ['792x300x14x22', 191.0, '792x300x14x22'], ['800x300x14x26', 210.0, '800x300x14x26'],
      ['808x302x16x30', 241.0, '808x302x16x30'], ['890x299x15x23', 213.0, '890x299x15x23'], ['900x300x16x28', 243.0, '900x300x16x28'],
      ['912x302x18x34', 286.0, '912x302x18x34']
    ], 'JIS G 3192'));

  [
    ['W8X10', 10.0], ['W8X13', 13.0], ['W10X12', 12.0], ['W10X15', 15.0],
    ['W12X14', 14.0], ['W12X16', 16.0], ['W12X19', 19.0], ['W12X22', 22.0],
    ['W12X26', 26.0], ['W14X22', 22.0], ['W14X26', 26.0], ['W14X30', 30.0],
    ['W16X26', 26.0], ['W16X31', 31.0], ['W18X35', 35.0], ['W18X40', 40.0],
    ['W21X44', 44.0], ['W21X50', 50.0], ['W24X55', 55.0], ['W24X62', 62.0],
    ['W24X76', 76.0], ['W30X99', 99.0]
  ].forEach(function (row) {
    profiles.push({
      id: 'w-' + row[0].toLowerCase(),
      family: 'W',
      name: row[0],
      weightLbFt: row[1],
      standard: 'AISC Shapes Database v16.0'
    });
  });

  window.STEEL_PROFILES = profiles;
  window.STEEL_PROFILE_SOURCES = {
    europe: { label: 'EN 10365:2017' },
    china: { label: 'GB/T 11263-2017' },
    aisc: {
      label: 'AISC Shapes Database v16.0',
      url: 'https://www.aisc.org/aisc/publications/steel-construction-manual/shapes-database-v160/'
    }
  };
})();

// Source / basis note of a section in the interface language. Standard numbers (EN 10365, ASTM A615 …) stay as they
// are; only the descriptive words are translated. English returns the catalogue text unchanged.
window.steelStandardLabel = function (standard, language) {
  var text = String(standard || '');
  if (language !== 'ar') return text;
  var whole = {
    'IPE AA light series': 'IPE AA · سلسلة خفيفة',
    'AISC Shapes Database v16.0': 'قاعدة بيانات مقاطع AISC v16.0',
    'AISC Shapes Database (nominal designation)': 'قاعدة بيانات مقاطع AISC (تسمية اسمية)',
    'Cold-formed purlin (theoretical)': 'مدادة مشكّلة على البارد (نظري)',
    'Cold-formed channel (theoretical)': 'مجرى مشكّل على البارد (نظري)',
    'Square bar (theoretical)': 'قضيب مربع مصمت (نظري)',
    'Hexagon bar (theoretical)': 'قضيب سداسي مصمت (نظري)',
    'Flat bar (theoretical)': 'شريحة (نظري)',
    'Steel sheet / plate (theoretical)': 'لوح / صاج حديد (نظري)',
    'Round bar (theoretical)': 'قضيب دائري مصمت (نظري)',
    'Round tube, inch sizes (theoretical)': 'أنبوب دائري بمقاسات البوصة (نظري)',
    'ASTM A615 nominal (theoretical)': 'ASTM A615 اسمي (نظري)'
  };
  if (whole[text]) return whole[text];
  var m = /^Half of (.+) \(cut tee, theoretical\)$/.exec(text);
  if (m) return 'نصف ' + m[1] + ' (مقطع T مقطوع، نظري)';
  m = /^(Aluminium|Stainless 304|Stainless 316|Cast iron|Copper|Brass|Bronze) \(theoretical, ([\d.,]+) kg\/m³\)$/.exec(text);
  if (m) {
    var metal = { 'Aluminium': 'ألمنيوم', 'Stainless 304': 'ستانلس 304', 'Stainless 316': 'ستانلس 316', 'Cast iron': 'حديد زهر', 'Copper': 'نحاس', 'Brass': 'براص', 'Bronze': 'برونز' }[m[1]];
    return metal + ' (نظري، ' + m[2] + ' كجم/م³)';
  }
  m = /^Galvanised steel sheet \(theoretical, ([\d.,]+) kg\/m³, zinc coating not included\)$/.exec(text);
  if (m) return 'صاج مجلفن (نظري، ' + m[1] + ' كجم/م³، دون وزن طبقة الزنك)';
  return text
    .replace(/\(theoretical, no fillets\)/, '(نظري، دون أنصاف أقطار الزوايا)')
    .replace(/\(nominal designation\)/, '(تسمية اسمية)')
    .replace(/\(theoretical\)/, '(نظري)')
    .replace(/\(nominal\)/, '(اسمي)');
};

// Section name in the interface language. Designations (HEA 200, SHS 50x50x3, Ø16, DN15 …) stay as they are; only the
// generic words of the theoretical families are translated. English returns the catalogue name unchanged, and the
// catalogue name stays the key used for search and saved items.
window.steelProfileName = function (name, language) {
  var text = String(name || '');
  if (language !== 'ar') return text;
  var metals = { AL: 'ألمنيوم', SS316: 'ستانلس 316', SS: 'ستانلس 304', COP: 'نحاس', BRS: 'براص', BRZ: 'برونز', CI: 'حديد زهر', GI: 'مجلفن' };
  var kinds = [['Round bar', 'سيخ دائري'], ['Square bar', 'قضيب مربع مصمت'], ['Flat bar', 'شريحة'], ['Hex bar', 'قضيب سداسي'], ['Sheet', 'لوح'], ['Tube', 'أنبوب'], ['Pipe', 'ماسورة'], ['pipe', 'ماسورة']];
  var metal = '';
  var m = /^(AL|SS316|SS|COP|BRS|BRZ|CI|GI) (.+)$/.exec(text);
  if (m) { metal = metals[m[1]]; text = m[2]; }
  for (var i = 0; i < kinds.length; i++) {
    if (text.indexOf(kinds[i][0] + ' ') === 0 || text === kinds[i][0]) {
      text = kinds[i][1] + (metal ? ' ' + metal : '') + text.slice(kinds[i][0].length);
      metal = '';
      break;
    }
  }
  if (metal) text = text + ' (' + metal + ')';
  return text.replace(/ medium$/, ' متوسط').replace(/ heavy$/, ' ثقيل').replace(/(\d) mm\b/g, '$1 مم');
};
