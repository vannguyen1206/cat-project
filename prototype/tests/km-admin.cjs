// Kiểm wireframe km-admin.html (dữ liệu giả). Không phải kiểm phần mềm CAT.
const path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PW_PATH||'playwright')}
(async()=>{const b=await pw.chromium.launch();const out=[];let fail=0;const t=(n,ok)=>{if(!ok)fail++;out.push((ok?'ĐẠT ':'LỖI ')+n)};
const p=await b.newPage();await p.goto('file://'+path.resolve(__dirname,'../km-admin.html'));
await p.click('[data-t=noidung]');
await p.click('#approve');t('Duyệt nhóm B thiếu xác nhận bị chặn, nêu lý do',(await p.textContent('#msg')).includes('thiếu xác nhận chuyên môn'));
t('Trạng thái vẫn Nháp',(await p.textContent('#st')).startsWith('Nháp'));
await p.click('#to-A');t('Đổi B→A không tự lách cổng',(await p.textContent('#msg')).includes('người khác'));
await p.click('#approve');t('Sau đổi nhóm vẫn chặn',(await p.textContent('#msg')).includes('Không duyệt được'));
await p.click('#prev');t('Xem trước: khách không thấy khi chưa công bố',(await p.textContent('#prev-box')).includes('không (chưa công bố)'));
await p.click('#cfm');await p.click('#approve');t('Có xác nhận chuyên môn thì duyệt được',(await p.textContent('#msg')).includes('Đã duyệt'));
await p.click('#prev');t('Xem trước hiện tên người duyệt và AI dùng',(await p.textContent('#prev-box')).includes('An (duyệt biên tập)'));
await p.click('[data-t=nguon]');await p.click('[data-rev=SRC-DEMO-01]');t('Thu hồi hiện danh sách tác động',(await p.textContent('#impact-box')).includes('K-DEMO-001'));
await p.click('#confirm-rev');t('Thu hồi xong báo chặn truy cập mới',(await p.textContent('#rev-done')).includes('chặn truy cập mới'));
await p.click('[data-t=noidung]');t('Bài phụ thuộc về cần rà',(await p.textContent('#st')).includes('Cần rà'));
await p.click('#approve');t('Bấm duyệt cũ kiểm lại điều kiện hiện hành và chặn',(await p.textContent('#msg')).includes('nguồn đã bị thu hồi'));
await p.selectOption('#role','user');t('Người thường bị từ chối',await p.isVisible('#denied'));
await p.selectOption('#role','admin');await p.click('#other');await p.click('[data-t=noidung]');t('Người khác đang sửa: báo xung đột',await p.isVisible('#conflict'));
await p.click('#other');await p.click('#empty');t('Danh sách rỗng hiện trạng thái rỗng',await p.isVisible('#rong')||(await p.textContent('#pane')).includes('Chưa có'));
console.log(out.join('\n'));console.log(fail?`CÓ ${fail} LỖI`:`TẤT CẢ ĐẠT ${out.length} kiểm tra wireframe`);await b.close();process.exit(fail?1:0)})();
