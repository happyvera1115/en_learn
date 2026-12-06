const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const test = require('node:test');

test('Apps Script gates access by sync code and stores each mode independently', () => {
  let rows;
  let locked = false;
  const context = vm.createContext({
    PropertiesService: {getScriptProperties: () => ({getProperty: key =>
      ({BELLA_SYNC_CODE: 'family-secret', BELLA_SPREADSHEET_ID: 'test-sheet'})[key]
    })},
    Utilities: {DigestAlgorithm: {SHA_256: 'sha256'}, Charset: {UTF_8: 'utf8'},
      computeDigest: (algorithm, value, encoding) => createHash(algorithm).update(value, encoding).digest()
    },
    LockService: {getScriptLock: () => ({
      tryLock: () => !locked && (locked = true),
      releaseLock: () => {locked = false;}
    })},
    SpreadsheetApp: {openById: id => {
      assert.equal(id, 'test-sheet');
      assert.ok(locked);
      const tab = {
        setFrozenRows: () => {},
        getRange: range => range === 'A1:B4'
          ? {setValues: values => {rows = values.slice(1).map(([,value]) => [value]);}}
          : {getValues: () => rows, setValues: values => {rows = values;}}
      };
      return {getSheetByName: () => rows ? tab : null, insertSheet: () => tab};
    }, flush: () => assert.ok(locked)},
    ContentService: {MimeType: {JSON: 'json'}, createTextOutput: text =>
      ({setMimeType: () => text})
    }
  });
  vm.runInContext(fs.readFileSync(require.resolve('../sync/apps-script/Code.gs'), 'utf8'), context);
  const request = (code, operations = []) => JSON.parse(context.doPost({
    postData: {contents: JSON.stringify({code, operations})}
  }));
  const send = operations => request('family-secret', operations);
  assert.deepEqual(request('wrong'), {error: 'invalid-code'});
  assert.equal(rows, undefined);
  const importOp = {id:'11111111-1111-4111-a111-111111111111', type:'import',
    notebooks:{easy:{apple:1}, advanced:{apple:2}}};
  assert.deepEqual(send([importOp]), {easy:{apple:1}, advanced:{apple:2}});
  const correct = {id:'22222222-2222-4222-a222-222222222222', type:'correct', level:'advanced', word:'apple'};
  assert.deepEqual(send([correct, correct]), {easy:{apple:1}, advanced:{}});
  assert.deepEqual(send([importOp]), {easy:{apple:1}, advanced:{}});
  assert.equal(locked, false);
});
