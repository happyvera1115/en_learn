const BELLA_LEVELS = ['easy', 'advanced'];

function doPost(event) {
  let input;
  try {
    const body = event.postData.contents;
    if (body.length > 64000) return bellaJson({error: 'invalid-request'});
    input = JSON.parse(body);
  } catch {
    return bellaJson({error: 'invalid-request'});
  }
  const properties = PropertiesService.getScriptProperties();
  const secret = properties.getProperty('BELLA_SYNC_CODE');
  const spreadsheetId = properties.getProperty('BELLA_SPREADSHEET_ID');
  if (!secret || !spreadsheetId) return bellaJson({error: 'not-configured'});
  if (!bellaCodeMatches(input?.code, secret)) return bellaJson({error: 'invalid-code'});
  const operations = input.operations;
  if (!Array.isArray(operations) || operations.length > 100 || !operations.every(bellaValidOperation)) {
    return bellaJson({error: 'invalid-request'});
  }

  // Serialize read-modify-write across all devices.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return bellaJson({error: 'busy'});
  try {
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    let tab = spreadsheet.getSheetByName('Bella 錯題本');
    if (!tab) {
      tab = spreadsheet.insertSheet('Bella 錯題本');
      tab.getRange('A1:B4').setValues([
        ['模式', '錯題資料'],
        ['簡單版', '{}'],
        ['高階版', '{}'],
        ['同步紀錄', '[]']
      ]);
      tab.setFrozenRows(1);
    }
    const range = tab.getRange('B2:B4');
    const [easy, advanced, processed] = range.getValues().map(([value]) => JSON.parse(value));
    const state = {easy, advanced, processed};
    let changed = false;
    for (const operation of operations) changed = bellaApplyOperation(state, operation) || changed;
    if (changed) {
      range.setValues([
        [JSON.stringify(state.easy)],
        [JSON.stringify(state.advanced)],
        [JSON.stringify(state.processed.slice(-1024))]
      ]);
      SpreadsheetApp.flush();
    }
    return bellaJson({easy: state.easy, advanced: state.advanced});
  } catch {
    return bellaJson({error: 'unavailable'});
  } finally {
    lock.releaseLock();
  }
}

function bellaJson(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function bellaCodeMatches(code, expected) {
  if (typeof code !== 'string' || code.length > 128) return false;
  const algorithm = Utilities.DigestAlgorithm.SHA_256;
  const actual = Utilities.computeDigest(algorithm, code, Utilities.Charset.UTF_8);
  const secret = Utilities.computeDigest(algorithm, expected, Utilities.Charset.UTF_8);
  let difference = 0;
  for (let index = 0; index < actual.length; index++) difference |= actual[index] ^ secret[index];
  return difference === 0;
}

function bellaValidWord(word) {
  return typeof word === 'string' && /^[a-zA-Z0-9_-]{1,160}$/.test(word) &&
    !['__proto__', 'constructor', 'prototype'].includes(word);
}

function bellaValidOperation(operation) {
  if (!operation || typeof operation.id !== 'string' || !/^[a-f0-9-]{36}$/.test(operation.id)) return false;
  if (operation.type === 'import') {
    return BELLA_LEVELS.every(level => {
      const notebook = operation.notebooks?.[level];
      return notebook && typeof notebook === 'object' && !Array.isArray(notebook) &&
        Object.entries(notebook).every(([word, streak]) => bellaValidWord(word) && [0, 1, 2].includes(streak));
    });
  }
  return ['mistake', 'correct'].includes(operation.type) && BELLA_LEVELS.includes(operation.level) &&
    bellaValidWord(operation.word);
}

function bellaApplyOperation(state, operation) {
  if (state.processed.includes(operation.id)) return false;
  if (operation.type === 'import') {
    for (const level of BELLA_LEVELS) {
      for (const [word, streak] of Object.entries(operation.notebooks[level])) {
        if (!Object.hasOwn(state[level], word)) state[level][word] = streak;
      }
    }
  } else {
    const notebook = state[operation.level];
    const word = operation.word;
    if (operation.type === 'mistake') notebook[word] = 0;
    else if (Object.hasOwn(notebook, word) && ++notebook[word] >= 3) delete notebook[word];
  }
  state.processed.push(operation.id);
  return true;
}
