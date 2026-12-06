// Tùy chọn: nếu muốn bản online (GitHub Pages) tự gửi góp ý về Google Sheet / Formspree,
// chỉ cần dán URL nhận POST JSON vào biến dưới đây. Để trống khi chỉ dùng local + chép gửi Zalo.
export const FEEDBACK_ENDPOINT = '';
export const FEEDBACK_KEY = 'mam.feedback.v1';

const TAGS = [
  'Đề khó hiểu',
  'Quá khó',
  'Quá dễ',
  'Lỗi hiển thị / đáp án',
  'Góp ý khác'
];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function makeFeedbackRecord({ profile = 'Hồ sơ chính', grade = 4, route = 'year', tag = 'Góp ý khác', message = '', viewport = '' } = {}) {
  return {
    at: new Date().toISOString(),
    profile: String(profile || 'Hồ sơ chính').slice(0, 60),
    grade: Number(grade) || 4,
    route: String(route || 'year').slice(0, 160),
    tag: String(tag || 'Góp ý khác').slice(0, 60),
    message: String(message || '').trim().slice(0, 2000),
    viewport: String(viewport || '').slice(0, 40)
  };
}

export function formatFeedbackForChat(rec) {
  const ctx = `[Mầm · Lớp ${rec.grade} · #${rec.route}${rec.viewport ? ' · ' + rec.viewport : ''}]`;
  return `${ctx} (${rec.tag})${rec.message ? ': ' + rec.message : ''}`;
}

function loadLocal() {
  try {
    const arr = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveLocal(list) {
  try {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(list.slice(-200)));
  } catch {}
}

export function initFeedback(getContext) {
  if (typeof document === 'undefined' || document.getElementById('mam-fb-fab')) return;

  const fab = document.createElement('button');
  fab.id = 'mam-fb-fab';
  fab.type = 'button';
  fab.className = 'mam-fb-fab';
  fab.setAttribute('aria-label', 'Góp ý hoặc báo lỗi bài học');
  fab.textContent = '💬 Góp ý';
  document.body.append(fab);

  const openModal = () => {
    const existing = document.getElementById('mam-fb-overlay');
    if (existing) existing.remove();
    const ctx = getContext();
    const vp = `${window.innerWidth}x${window.innerHeight}`;
    const list = loadLocal();

    const overlay = document.createElement('div');
    overlay.id = 'mam-fb-overlay';
    overlay.className = 'mam-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="mam-fb-card">
        <div class="mam-fb-head">
          <div>
            <span class="eyebrow">GÓP Ý THỬ NGHIỆM</span>
            <h2>Báo lỗi hoặc góp ý nhanh</h2>
          </div>
          <button type="button" class="mam-lightbox-close" id="mam-fb-close" aria-label="Đóng">✕</button>
        </div>
        <p class="small" style="margin:0 0 10px">Tự đính kèm: <b>${esc(ctx.profile)}</b> · <b>Lớp ${esc(ctx.grade)}</b> · <code>#${esc(ctx.route)}</code> · ${esc(vp)}</p>
        <div class="mam-fb-tags" role="group" aria-label="Loại góp ý">
          ${TAGS.map((t, idx) => `<button type="button" class="button secondary" data-fb-tag="${esc(t)}" aria-pressed="${idx === 0}">${esc(t)}</button>`).join('')}
        </div>
        <label class="mam-fb-label" for="mam-fb-msg">Ghi chú thêm (không bắt buộc)</label>
        <textarea id="mam-fb-msg" rows="3" maxlength="2000" placeholder="Ví dụ: Câu này con đọc chưa hiểu ý, hoặc chữ hơi nhỏ..."></textarea>
        <div class="year-actions" style="margin:12px 0 8px">
          <button type="button" class="button" id="mam-fb-submit">Lưu góp ý</button>
          ${list.length ? `<button type="button" class="button secondary" id="mam-fb-download">Tải ${list.length} góp ý (.json)</button>` : ''}
        </div>
        <div id="mam-fb-status" aria-live="polite"></div>
      </div>
    `;
    document.body.append(overlay);

    let selectedTag = TAGS[0];
    const close = () => {
      overlay.remove();
      window.removeEventListener('keydown', onKey);
    };
    const onKey = e => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    overlay.onclick = e => { if (e.target === overlay) close(); };
    overlay.querySelector('#mam-fb-close').onclick = close;

    overlay.querySelectorAll('[data-fb-tag]').forEach(b => {
      b.onclick = () => {
        selectedTag = b.dataset.fbTag;
        overlay.querySelectorAll('[data-fb-tag]').forEach(x => {
          const active = x === b;
          x.setAttribute('aria-pressed', String(active));
          x.classList.toggle('secondary', !active);
        });
      };
    });
    // Mark first tag active visually
    overlay.querySelector('[data-fb-tag]')?.classList.remove('secondary');

    const bindDownload = () => {
      overlay.querySelector('#mam-fb-download')?.addEventListener('click', () => {
        const all = loadLocal();
        const url = URL.createObjectURL(new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = `mam-feedback-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    };
    bindDownload();

    overlay.querySelector('#mam-fb-submit').onclick = async () => {
      const msg = overlay.querySelector('#mam-fb-msg').value;
      const rec = makeFeedbackRecord({ profile: ctx.profile, grade: ctx.grade, route: ctx.route, tag: selectedTag, message: msg, viewport: vp });
      const all = loadLocal();
      all.push(rec);
      saveLocal(all);

      const status = overlay.querySelector('#mam-fb-status');
      const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
      let remoteSaved = '';

      if (isLocal) {
        try {
          const res = await fetch('/__mam_feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(rec)
          });
          if (res.ok) remoteSaved = 'Đã lưu thẳng vào tệp feedback/pilot-feedback.jsonl trong thư mục dự án.';
        } catch {}
      } else if (FEEDBACK_ENDPOINT) {
        try {
          const res = await fetch(FEEDBACK_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(rec)
          });
          if (res.ok) remoteSaved = 'Đã gửi góp ý thành công.';
        } catch {}
      }

      const chatText = formatFeedbackForChat(rec);
      status.innerHTML = `
        <div class="note" style="margin-top:8px">
          <p style="margin:0 0 8px"><b>✓ Đã lưu góp ý!</b> ${esc(remoteSaved || 'Đã lưu trên trình duyệt này. Ba mẹ có thể bấm chép nhanh để dán gửi Zalo/tin nhắn:')}</p>
          <p class="small" style="background:#fff;padding:8px 10px;border-radius:8px;border:1px solid #d5e0d1;margin:0 0 8px;word-break:break-word">${esc(chatText)}</p>
          <div class="year-actions" style="margin:6px 0 0">
            <button type="button" class="button" id="mam-fb-copy">📋 Chép nhanh gửi Zalo</button>
            <button type="button" class="button secondary" id="mam-fb-download">Tải ${all.length} góp ý (.json)</button>
          </div>
        </div>
      `;
      overlay.querySelector('#mam-fb-msg').value = '';
      overlay.querySelector('#mam-fb-copy').onclick = async () => {
        try {
          await navigator.clipboard.writeText(chatText);
          overlay.querySelector('#mam-fb-copy').textContent = '✓ Đã chép! Dán gửi ngay';
        } catch {
          overlay.querySelector('#mam-fb-copy').textContent = 'Hãy bôi đen đoạn trên để chép';
        }
      };
      bindDownload();
    };
  };

  fab.onclick = openModal;
}
