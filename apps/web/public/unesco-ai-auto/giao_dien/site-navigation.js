/* Website links mirror src/data/navigation.ts. The app's authorized menu remains separate. */
(function () {
  'use strict';
  var groups = [
  {
    "label": "Trang chủ",
    "href": "/"
  },
  {
    "label": "Sản phẩm",
    "href": "/san-pham/",
    "items": [
      {
        "label": "Tất cả sản phẩm",
        "href": "/san-pham/"
      },
      {
        "label": "UNESCO Construction AI",
        "href": "/san-pham/unesco-construction-ai/"
      },
      {
        "label": "UNESCO PROPERTY AI",
        "href": "/san-pham/unesco-property-ai/"
      },
      {
        "label": "UNESCO HOTEL & RESTAURANT AI",
        "href": "/unesco-hotel-ai/"
      },
      {
        "label": "UNESCO HĐĐT · Miễn phí",
        "href": "/san-pham/unesco-hddt/"
      },
      {
        "label": "Tính năng ưu việt",
        "href": "/tinh-nang-uu-viet/"
      },
      {
        "label": "AI Hóa đơn",
        "href": "/ai-ke-toan/ai-hoa-don/"
      },
      {
        "label": "AI Sổ phụ",
        "href": "/ai-ke-toan/ai-so-phu-ngan-hang/"
      },
      {
        "label": "AI Giá thành",
        "href": "/ai-ke-toan/ai-gia-thanh/"
      },
      {
        "label": "Hồ sơ Thuế",
        "href": "/ho-so-thue/"
      },
      {
        "label": "Tờ khai & BCTC",
        "href": "/to-khai-bctc/"
      },
      {
        "label": "An toàn & kiểm soát AI",
        "href": "/an-toan-kiem-soat-ai/"
      },
      {
        "label": "Tổng hợp tính năng AI",
        "href": "/tinh-nang-ai/"
      },
      {
        "label": "Tính năng mới 2026",
        "href": "/phan-tich-tinh-nang/"
      }
    ]
  },
  {
    "label": "Giải pháp",
    "href": "/giai-phap/",
    "items": [
      {
        "label": "Giải pháp theo ngành",
        "href": "/giai-phap/"
      },
      {
        "label": "Kế toán dịch vụ",
        "href": "/giai-phap/ke-toan-dich-vu/"
      },
      {
        "label": "Doanh nghiệp",
        "href": "/giai-phap/doanh-nghiep/"
      },
      {
        "label": "Bán lẻ",
        "href": "/giai-phap/ban-le/"
      },
      {
        "label": "Thương mại điện tử",
        "href": "/giai-phap/thuong-mai-dien-tu/"
      },
      {
        "label": "Sản xuất",
        "href": "/giai-phap/san-xuat/"
      },
      {
        "label": "Xây dựng",
        "href": "/giai-phap/xay-dung/"
      }
    ]
  },
  {
    "label": "Bảng giá",
    "href": "/bang-gia/"
  },
  {
    "label": "Tài nguyên",
    "href": "/huong-dan/",
    "items": [
      {
        "label": "Trung tâm tải về",
        "href": "/download/"
      },
      {
        "label": "UNESCO HĐĐT · Tải miễn phí",
        "href": "/san-pham/unesco-hddt/"
      },
      {
        "label": "Hướng dẫn / Kiến thức / Video",
        "href": "/huong-dan/"
      },
      {
        "label": "UNESCO XII · Hướng dẫn bằng ảnh thật",
        "href": "/unesco-xii-ai/huong-dan/"
      },
      {
        "label": "ERP UNESCO kết nối UNESCO XII",
        "href": "/ket-noi-erp-unesco-xii/"
      },
      {
        "label": "UNESCO XII AI · Dịch vụ kế toán & khách hàng",
        "href": "/unesco-xii-ai/dich-vu-ke-toan/"
      },
      {
        "label": "Video hướng dẫn",
        "href": "/video/"
      },
      {
        "label": "UNESCO Security · Video & tài liệu",
        "href": "/san-pham/unesco-security/tai-lieu/"
      },
      {
        "label": "Kiến thức kế toán",
        "href": "/kien-thuc/"
      },
      {
        "label": "AI trong doanh nghiệp",
        "href": "/kien-thuc/#ai-doanh-nghiep"
      },
      {
        "label": "Có gì mới",
        "href": "/release-notes/"
      },
      {
        "label": "Bản quyền & pháp lý",
        "href": "/ban-quyen/"
      }
    ]
  },
  {
    "label": "Liên hệ",
    "href": "/lien-he/",
    "items": [
      {
        "label": "Liên hệ & đăng ký demo",
        "href": "/lien-he/"
      },
      {
        "label": "Hỗ trợ khách hàng",
        "href": "/ho-tro/"
      },
      {
        "label": "Câu hỏi thường gặp",
        "href": "/faq/"
      },
      {
        "label": "Điều khoản & chính sách",
        "href": "/legal/terms/"
      },
      {
        "label": "Về UNESCO",
        "href": "/gioi-thieu/"
      }
    ]
  }
];
  function init() {
    var top = document.querySelector('#khung .workspace > .top');
    if (!top || document.getElementById('siteNavigation')) return;
    var nav = document.createElement('nav');
    nav.id = 'siteNavigation';
    nav.className = 'site-navigation';
    nav.setAttribute('aria-label', 'Điều hướng website UNESCO');
    var escape = function (text) { return String(text).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
    var chevron = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="m5 7.5 5 5 5-5"/></svg>';
    var download = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="M10 2v10m-4-4 4 4 4-4M3 12v5h14v-5"/></svg>';
    nav.innerHTML = '<div class="site-nav-row"><div class="site-nav-scroll"><ul class="site-nav-list">' + groups.map(function (group, index) {
      return '<li class="site-nav-item"><a class="site-nav-link" href="' + escape(group.href) + '">' + escape(group.label) + '</a>' + (group.items ? '<button class="site-nav-toggle" type="button" id="siteNavToggle' + index + '" aria-expanded="false" aria-controls="siteNavPanel' + index + '" aria-label="Mở menu ' + escape(group.label) + '" data-site-menu="' + index + '">' + chevron + '</button>' : '') + '</li>';
    }).join('') + '</ul></div><div class="site-nav-actions"><a class="site-nav-download" href="/download/">' + download + '<span>Tải phần mềm</span></a><a class="site-nav-demo" href="/lien-he/#demo"><span>Đăng ký demo</span><span aria-hidden="true">›</span></a></div></div>' + groups.map(function (group, index) {
      return group.items ? '<div class="site-nav-panel" id="siteNavPanel' + index + '" aria-label="Các trang ' + escape(group.label) + '" role="group" hidden><p class="site-nav-heading">' + escape(group.label) + '</p><ul>' + group.items.map(function (item) { return '<li><a href="' + escape(item.href) + '">' + escape(item.label) + '</a></li>'; }).join('') + '</ul></div>' : '';
    }).join('');
    top.insertAdjacentElement('afterend', nav);
    var active = null;
    var scroll = nav.querySelector('.site-nav-scroll');
    function close(returnFocus) {
      if (!active) return;
      var button = active, index = Number(button.dataset.siteMenu);
      document.getElementById(button.getAttribute('aria-controls')).hidden = true;
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Mở menu ' + groups[index].label);
      nav.classList.remove('site-nav-open');
      active = null;
      if (returnFocus) button.focus({preventScroll:true});
    }
    function open(button, focusFirst) {
      close(false);
      active = button;
      var panel = document.getElementById(button.getAttribute('aria-controls'));
      panel.hidden = false;
      panel.scrollTop = 0;
      button.setAttribute('aria-expanded', 'true');
      button.setAttribute('aria-label', 'Đóng menu ' + groups[Number(button.dataset.siteMenu)].label);
      nav.classList.add('site-nav-open');
      if (focusFirst) panel.querySelector('a').focus({preventScroll:true});
    }
    nav.addEventListener('click', function (event) {
      var button = event.target.closest('.site-nav-toggle');
      if (button) { if (active === button) close(false); else open(button, false); }
      else if (event.target.closest('a')) close(false);
    });
    nav.addEventListener('keydown', function (event) {
      var button = event.target.closest('.site-nav-toggle');
      if (event.key === 'Escape' && active) { event.preventDefault(); close(true); }
      else if (event.key === 'ArrowDown' && button) { event.preventDefault(); open(button, true); }
    });
    nav.addEventListener('focusin', function (event) {
      if (!scroll.contains(event.target)) return;
      var box = event.target.getBoundingClientRect(), viewport = scroll.getBoundingClientRect();
      if (box.left < viewport.left + 3) scroll.scrollLeft += box.left - viewport.left - 3;
      else if (box.right > viewport.right - 3) scroll.scrollLeft += box.right - viewport.right + 3;
    });
    nav.addEventListener('focusout', function () {
      requestAnimationFrame(function () { if (!nav.contains(document.activeElement)) close(false); });
    });
    document.addEventListener('pointerdown', function (event) { if (!nav.contains(event.target)) close(false); });
    window.addEventListener('hashchange', function () { close(false); });
    window.addEventListener('resize', function () { close(false); }, {passive:true});
    // This website row scrolls away; existing sticky app controls keep their own offsets.
    window.addEventListener('scroll', function () { close(false); }, {passive:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
