// Canned output from a synthetic fixture. All state stays in this page.
const fixture = {
  context: 'Nhóm bốn người gồm Lan (nhóm trưởng), bạn, An và Bình chuẩn bị nộp Gate 3 sau ba ngày.',
  task: 'Hãy dùng phương án này để chốt phần việc bạn sẽ bắt đầu làm, thể hiện rõ phạm vi, hạn và phụ thuộc với đồng đội; giữ lại những chi tiết còn cần xác nhận.',
  transcript: [
    ['Lan', 'Nhóm bốn người mình nộp Gate 3 sau ba ngày. {ME} nhận tối ưu luồng AI và tốc độ phản hồi chatbot nhé.', 'a_v1'],
    ['ME', 'Mình nhận phần luồng AI và tốc độ phản hồi. Luồng AI phải xong trước khi An kiểm thử chatbot.', 'a_accept'],
    ['Lan', '{ME} làm mượt giao diện nhé. An cũng đang sửa giao diện, phạm vi cụ thể hai bạn cần chốt lại.', 'a_v2'],
    ['An', 'Mình kiểm thử chatbot sau khi có luồng AI. Bình ghép báo cáo để nộp cùng hạn Gate 3.', 'a_dependency']
  ]
};
const source = fixture.transcript.map(([speaker, text], index) =>
  `[Câu ${index + 1}] ${speaker === 'ME' ? 'Bạn' : speaker}: ${text.replaceAll('{ME}', 'Bạn')}`);
const initial = [
  {scope:'Tối ưu luồng AI và tốc độ phản hồi chatbot',owner:'Bạn',deadline:'Nộp Gate 3 sau 3 ngày',dependency:'Hoàn thành luồng AI trước bước An kiểm thử chatbot',question:'',source:[0,1], decision:'pending'},
  {scope:'Làm mượt giao diện',owner:'',deadline:'Nộp Gate 3 sau 3 ngày',dependency:'Đối chiếu phần giao diện với An',question:'Phạm vi giữa bạn và An chưa chốt; có thể làm trùng.',source:[0,2],decision:'pending'},
  {scope:'Kiểm thử chatbot',owner:'An',deadline:'Nộp Gate 3 sau 3 ngày',dependency:'Chờ bạn hoàn thành luồng AI',question:'',source:[0,1,3],decision:'pending'},
  {scope:'Ghép báo cáo',owner:'Bình',deadline:'Nộp Gate 3 sau 3 ngày',dependency:'Chưa nêu chi tiết trong lời họp',question:'',source:[0,3],decision:'pending'}
];
let rows = structuredClone(initial);
let history = [];
let editing = null;
let confirmed = false;
const $ = id => document.getElementById(id);
function escape(value) {
  const span = document.createElement('span');
  span.textContent = value;
  return span.innerHTML;
}
function show(id) {
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('active', el.id === id));
  const heading = $(id).querySelector('h2');
  heading.tabIndex = -1;
  heading.focus();
}
function save() {
  history.push(structuredClone(rows));
  confirmed = false;
}
function details(row) {
  return `<p><strong>${escape(row.scope)}</strong></p><p>Người nhận: ${escape(row.owner || 'Chưa chốt')}<br>Hạn: ${escape(row.deadline || 'Chưa chốt')}<br>Phụ thuộc: ${escape(row.dependency)}</p>${row.question ? `<p class="notice">Cần xác nhận: ${escape(row.question)}</p>` : ''}`;
}
function render() {
  $('cards').innerHTML = rows.map((row, i) => `<article class="proposal-item ${row.question ? 'uncertainty' : ''}">${details(row)}<p>Trạng thái: ${escape({pending:'Chờ bạn xem',approved:'Bạn đã duyệt',rejected:'Bạn đã từ chối',waiting:'Giữ để xác nhận'}[row.decision])}</p><button class="source-button" data-action="source" data-index="${i}">Xem nguồn trích dẫn</button><div class="proposal-actions">${['edit','approve','wait','reject'].map((action,j)=>`<button class="button ghost" data-action="${action}" data-index="${i}">${['Sửa','Duyệt','Giữ để xác nhận','Từ chối'][j]}</button>`).join('')}</div></article>`).join('');
  $('undo').disabled = history.length === 0;
}
$('fixture').innerHTML = '<h3>Trích đoạn họp</h3>' + source.map(s=>`<p>${escape(s)}</p>`).join('');
$('start').onclick = () => {render(); show('proposals');};
$('cards').onclick = event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const index = Number(button.dataset.index);
  const row = rows[index];
  const action = button.dataset.action;
  $('message').textContent = '';
  if (action === 'source') {
    $('evidence').innerHTML = row.source.length ? row.source.map(i=>`<p>${escape(source[i])}</p>`).join('') : '<p>Việc do bạn tự nhập, chưa gắn lời họp làm căn cứ.</p>';
    return;
  }
  if (action === 'edit') { openEditor(index); return; }
  if (action === 'approve' && (!row.owner.trim() || !row.deadline.trim() || row.question.trim())) {
    $('message').textContent = 'Mục này còn thiếu người, hạn hoặc có câu hỏi. Bạn có thể sửa theo thông tin đã thống nhất, hoặc giữ để xác nhận.';
    return;
  }
  save();
  row.decision = {approve:'approved',wait:'waiting',reject:'rejected'}[action];
  render();
};
function openEditor(index) {
  editing = index;
  const row = index === null ? {scope:'',owner:'',deadline:'',dependency:'',question:''} : rows[index];
  for (const field of ['scope','owner','deadline','dependency','question']) $(field).value = row[field];
  $('editor').showModal();
}
$('manual').onclick = () => openEditor(null);
$('cancel').onclick = () => $('editor').close();
$('editForm').onsubmit = event => {
  event.preventDefault();
  if (!$('scope').value.trim()) return;
  save();
  const values = Object.fromEntries(['scope','owner','deadline','dependency','question'].map(field=>[field,$(field).value.trim()]));
  if (editing === null) rows.push({...values,source:[],decision:'pending'});
  else rows[editing] = {...rows[editing],...values,decision:'pending'};
  $('editor').close();
  render();
};
$('undo').onclick = () => {if(history.length) {rows = history.pop(); confirmed = false; render();}};
function summary() {
  $('summary').innerHTML = rows.map(row=>`<article class="proposal-item">${details(row)}<p>${escape({pending:'Chưa duyệt',approved:'Đưa vào phân công',waiting:'Chờ xác nhận thêm',rejected:'Đã loại khỏi phân công'}[row.decision])}</p></article>`).join('');
  $('status').textContent = confirmed ? 'Đã xác nhận trong phiên này. Các mục chờ vẫn giữ nguyên để hỏi lại.' : 'Chưa xác nhận. Chỉ các mục bạn duyệt được đưa vào bản phân công.';
  $('confirm').disabled = confirmed;
  $('revoke').hidden = !confirmed;
}
$('review').onclick = () => {summary(); show('result');};
$('back').onclick = () => {render(); show('proposals');};
$('confirm').onclick = () => {
  if (rows.some(row=>row.decision === 'pending')) {
    $('status').textContent = 'Còn mục chưa có quyết định. Quay lại để duyệt, từ chối hoặc giữ mục đó để xác nhận.';
    return;
  }
  confirmed = true;
  summary();
};
$('revoke').onclick = () => {confirmed = false; summary();};
$('reset').onclick = () => {
  rows = structuredClone(initial); history = []; confirmed = false;
  $('editor').close(); $('message').textContent = '';
  $('evidence').textContent = 'Mở nguồn trên một đề xuất để đối chiếu.';
  render(); show('context');
};
