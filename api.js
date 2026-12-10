// Kết nối tới Apps Script "Chấm công GPS AIAC" (chạy ẩn danh, không phụ thuộc tài khoản Google đang đăng nhập)
var AIAC_API = 'https://script.google.com/macros/s/AKfycbzPqTRKoM4a9WSmB1kZ3qMt73gxuBRtwEbt2v9wvyw72qdheCCoOUeFvvF_vMRxNgbH/exec';
var AIAC_FORM_NGHI = 'https://forms.gle/hLuK9a5vGH8rYv1f8';

function aiacApi(fn, p) {
  return fetch(AIAC_API, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn: fn, p: p || {} }),
    credentials: 'omit',
    redirect: 'follow'
  }).then(function (r) {
    if (!r.ok) throw new Error('Máy chủ báo lỗi ' + r.status);
    return r.json();
  });
}

function esc(t) {
  return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}
function $(i) { return document.getElementById(i); }
function luuMa(ma) { try { localStorage.setItem('aiac_ma', ma); } catch (e) {} }
function docMa() { try { return localStorage.getItem('aiac_ma') || ''; } catch (e) { return ''; } }
