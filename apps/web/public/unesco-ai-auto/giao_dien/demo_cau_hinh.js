/* Cấu hình bản demo – chủ DN chọn nơi nhận liên hệ rồi điền vào đây. KHÔNG ghi thư/điện thoại riêng vào mã. */
window.DEMO_CAU_HINH = {
  // Địa chỉ nhận biểu mẫu liên hệ (ví dụ biểu mẫu Google, Formspree, máy chủ riêng). Để trống = chỉ lưu tạm trong trình duyệt, chưa gửi đi.
  LIEN_HE_URL: '',
  TEN_DEMO: 'UNESCO AI AUTO – bản demo',
  CHO_PHEP_3D: false,
  // 15/12/2026 ẩn menu nâng cao: dấu băm SHA-256 của mã xem demo (đặt bằng E:\ERP_ANMAI\DEMO_BOT_TONG_WEB\dat_ma_xem_demo.ps1 -TuSinh). Trống = chưa ai mở được.
  MA_XEM_SHA256: '89af43eee946bd114890dd55a3c4733b93a7c3035df93b66fabb161dcfc347d2',
  // 19/12/2026 chủ DN: «xem demo 5 phút thui» (trước 120).
  MO_PHUT: 5
};

/* 15/12/2026 chủ DN: «tạm ẩn toàn bộ menu này … chỉ cho xem demo khi có xác nhận» – «Chỉ bản demo», «Ẩn trên web», «là ở đây» (www.unescosoft.com/unesco-ai-auto).
 * Mặc định ẩn nhóm Điều phối, Khách hàng, Báo cáo và bàn giao + Trung tâm cần xử lý, Trạm và kết nối, Vai trò và quyền.
 * Còn hiện nhóm đầu (Mô hình hệ thống AI, Đội ngũ AI, Văn phòng AI, Nghiệp vụ AI, Kiểm soát chất lượng).
 * Mở: nút «Mở toàn bộ demo» → khách nhập MÃ XEM DEMO Ánh Mai gửi sau khi xác nhận → đủ menu MO_PHUT phút, chỉ thẻ trình duyệt đó.
 * Chỉ giữ dấu băm (MA_XEM_SHA256). Trang tĩnh, số liệu giả: chọn người được xem, không phải lớp bảo mật.
 * Đặt ở tệp này (không thêm tệp) vì optimize-public.mjs đòi đúng 19 script. Móc trong app.js: veNav lọc demoAn(k) + demoNavHtml(); ve() gọi demoChan().
 */
(function () {
  var AN = ['giam_doc', 'tong_quan', 'tao_dot', 'lich', 'hang_doi', 'tien_do', 'quy_trinh', 'van_ban', 'nhat_ky',
    'khach_hang', 'ho_so_khach', 'tai_lieu', 'bao_cao', 'ambctc', 'can_xu_ly', 'tram', 'vai_tro', 'duyet', 'so_phu'];
  var KHOA = 'demo_mo_toan_bo';
  var CH = function () { return window.DEMO_CAU_HINH || {}; };
  function hanMo() { try { return +(sessionStorage.getItem(KHOA) || 0); } catch (e) { return 0; } }
  function daMo() { return hanMo() > Date.now(); }
  window.demoAn = function (k) { return !daMo() && AN.indexOf(k) >= 0; };
  window.demoChan = function () {
    if (daMo() || typeof ROUTE === 'undefined' || AN.indexOf(ROUTE.man) < 0) return false;
    if (typeof toast === 'function') toast('Phần này chỉ mở khi Ánh Mai xác nhận – bấm «Mở toàn bộ demo» ở cuối menu.');
    location.hash = '#/van_phong';
    return true;
  };
  window.demoNavHtml = function () {
    if (daMo()) {
      var p = Math.max(1, Math.round((hanMo() - Date.now()) / 60000));
      return '<div class="nav-gap"></div><div class="demo-mo-con">Đang xem toàn bộ demo – còn ' + p + ' phút</div>' +
        '<button class="nav-item" type="button" data-demo-dong="1"><span>Ẩn lại phần nâng cao</span></button>';
    }
    return '<div class="nav-gap"></div><button class="nav-item demo-mo-nut" type="button" data-demo-mo="1"><span>Mở toàn bộ demo</span></button>';
  };
  function lamMoi() { if (typeof veNav === 'function') veNav(); if (typeof ve === 'function') ve(); }
  function bam(s) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s).trim())).then(function (h) {
      return Array.from(new Uint8Array(h)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function dongHop() { var d = document.getElementById('dialog'); if (d && d.open) d.close(); }
  function hopMo() {
    var coMa = /^[0-9a-f]{64}$/i.test(CH().MA_XEM_SHA256 || ''), phut = +(CH().MO_PHUT || 5);
    var than = coMa
      ? '<p>Các phần <b>Điều phối, Khách hàng, Báo cáo và bàn giao</b> chỉ mở khi Ánh Mai đã xác nhận anh/chị. Nhập <b>mã xem demo</b> nhân viên Ánh Mai gửi:</p>' +
        '<p><input id="demoMa" type="text" autocomplete="off" spellcheck="false" style="width:100%;text-transform:uppercase" aria-label="Mã xem demo" placeholder="XXXX-XXXX-XXXX"></p>' +
        '<p class="subtle">Mở trong ' + phut + ' phút, chỉ ở thẻ trình duyệt này. Chưa có mã: để lại thông tin liên hệ, Ánh Mai sẽ xác nhận và gửi mã.</p>' +
        '<div class="actions"><button class="btn" type="button" data-demo-huy="1">Đóng</button><button class="btn primary solid" type="button" id="demoXacNhan">Mở</button></div>'
      : '<p>Các phần <b>Điều phối, Khách hàng, Báo cáo và bàn giao</b> đang tạm ẩn và chỉ mở khi Ánh Mai xác nhận.</p>' +
        '<p class="subtle">Anh/chị để lại thông tin liên hệ, Ánh Mai sẽ liên hệ để mở phần này.</p>' +
        '<div class="actions"><button class="btn" type="button" data-demo-huy="1">Đóng</button></div>';
    modal('Mở toàn bộ demo', than);
    var nut = document.getElementById('demoXacNhan'); if (!nut) return;
    var o = document.getElementById('demoMa');
    var thu = function () {
      nut.disabled = true;
      bam(o.value.toUpperCase()).then(function (x) { return x === CH().MA_XEM_SHA256.toLowerCase(); }, function () { return false; }).then(function (dung) {
        nut.disabled = false;
        if (!dung) { if (typeof toast === 'function') toast('Mã chưa đúng – liên hệ Ánh Mai để nhận mã.'); o.select(); return; }
        try { sessionStorage.setItem(KHOA, String(Date.now() + phut * 60000)); } catch (e) {}
        dongHop(); lamMoi();
        if (typeof toast === 'function') toast('Đã mở toàn bộ demo trong ' + phut + ' phút.');
      });
    };
    nut.onclick = thu;
    o.onkeydown = function (e) { if (e.key === 'Enter') thu(); };
    o.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-demo-mo]')) { e.preventDefault(); hopMo(); }
    else if (t.closest('[data-demo-dong]')) { e.preventDefault(); try { sessionStorage.removeItem(KHOA); } catch (x) {} lamMoi(); }
    else if (t.closest('[data-demo-huy]')) { e.preventDefault(); dongHop(); }
  });
  var st = document.createElement('style');
  st.textContent = '.demo-mo-con{font-size:12px;opacity:.75;padding:6px 14px}.demo-mo-nut{font-weight:600}';
  (document.head || document.documentElement).appendChild(st);
  setInterval(function () {
    var h = hanMo();
    if (h && h <= Date.now()) { try { sessionStorage.removeItem(KHOA); } catch (e) {} lamMoi(); }
    else if (h && typeof veNav === 'function') veNav();   // cập nhật «còn N phút»
  }, 30000);
})();