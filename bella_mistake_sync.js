/* Set this to the Apps Script web app deployment URL ending in /exec. */
const bellaMistakeSyncUrl = 'https://script.google.com/macros/s/AKfycby6Ls1YRSO0z2ZJ85VCJoW4nbNzpDQyZLoVEH5YSkQNKmWechdy0TmCq6YgDU7VE7aqIQ/exec';

class BellaMistakeSync {
  constructor(url, onChange) {
    this.url = url;
    this.onChange = onChange;
    this.key = 'bella_sheets_sync_v1';
    this.state = JSON.parse(localStorage.getItem(this.key) || 'null');
    this.status = '';
  }

  get connected() {
    return Boolean(this.state);
  }

  notebook(level) {
    const notebook = {...this.state.notebooks[level]};
    for (const operation of this.state.pending) {
      if (operation.type === 'import') {
        for (const [word, streak] of Object.entries(operation.notebooks[level])) {
          if (!Object.hasOwn(notebook, word)) notebook[word] = streak;
        }
      } else if (operation.level === level) {
        if (operation.type === 'mistake') notebook[operation.word] = 0;
        else if (Object.hasOwn(notebook, operation.word) && ++notebook[operation.word] >= 3) {
          delete notebook[operation.word];
        }
      }
    }
    return notebook;
  }

  async request(code, operations = []) {
    // A plain-text POST avoids a cross-origin preflight and keeps the code out of the URL.
    const response = await fetch(this.url, {
      method: 'POST',
      headers: {'Content-Type': 'text/plain;charset=UTF-8'},
      body: JSON.stringify({code, operations}),
      credentials: 'omit',
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error('目前無法連線到 Google 錯題本，請稍後再試。');
    const result = await response.json();
    if (result.error === 'invalid-code') throw new Error('同步碼不正確。');
    if (result.error || !result.easy || !result.advanced) {
      throw new Error('目前無法連線到 Google 錯題本，請稍後再試。');
    }
    return {easy: result.easy, advanced: result.advanced};
  }

  async connect(code) {
    if (this.connected) return;
    const notebooks = await this.request(code);
    this.state = {code, notebooks, pending: [], imported: false};
    this.persist();
    this.status = '已連線到家庭錯題本。';
    this.onChange();
  }

  persist() {
    localStorage.setItem(this.key, JSON.stringify(this.state));
  }

  enqueue(operation) {
    this.state.pending.push({...operation, id: crypto.randomUUID()});
    this.persist();
    void this.refresh();
  }

  importLocal(notebooks) {
    if (this.state.imported) return;
    this.state.imported = true;
    this.enqueue({type: 'import', notebooks});
  }

  async refresh() {
    if (!this.connected || this.syncing) return;
    this.syncing = true;
    try {
      do {
        const batch = this.state.pending.slice(0, 100);
        this.state.notebooks = await this.request(this.state.code, batch);
        this.state.pending.splice(0, batch.length);
        this.persist();
      } while (this.state.pending.length);
      this.status = '錯題本已同步。';
    } catch (error) {
      this.status = this.state.pending.length
        ? '有錯題變更尚未同步，已保留在此瀏覽器。'
        : (error.message === '同步碼不正確。' ? error.message : '目前離線，顯示上次同步的錯題。');
    } finally {
      this.syncing = false;
      this.onChange();
    }
  }
}
