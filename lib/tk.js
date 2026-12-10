// Facts shared by every mock. Sources: thongkee.com.my (menu PDF, outlets), shop.thongkee.com.my.
window.TK = {
  img: 'images/',
  menu: [ // code, name, Chinese, RM, picture
    ['200', 'TK 1+1', '溏记招牌', '5.70', 'cup'], ['400', 'TK Char Kueh Teow', '炒粿条', '10.90', 'ckt'],
    ['309', 'TK Muffin Spicy Chicken', '辣香脆鸡松包', '9.90', 'muffin'], ['212', 'Teh O Lemon', '冻柠茶', '5.90', 'lemon-tea'],
    ['402', 'Claypot Lau Shu Fun', '瓦煲老鼠粉', '10.90', 'claypot'], ['312', 'XL Donut 3 in 1', '三合一牛车轮', '8.90', 'bagel'],
    ['307', 'Croissant Kaya Butter', '雪油牛角包', '7.90', 'croissant'],
  ].map(([code, name, zh, price, pic]) => ({ code, name, zh, price, pic })),
  packs: [ // id, name, kind, RM, colour, text
    ['classic', 'White Coffee Classic', '3 in 1', '15.90', '#93701f', 'Arabica, Robusta and Liberica. Creamy and smooth.'],
    ['kosong', 'White Coffee Kosong', '2 in 1', '15.90', '#1c4a9c', 'The same three beans, with no sugar.'],
    ['mk', 'MK Coffee', '3 in 1', '16.90', '#4f2a7d', 'Kaw kaw coco with a shot of Hainan espresso.'],
    ['kopio', 'Kopi O', 'Black coffee', '10.90', '#ad1f29', 'Roasted Robusta, brewed strong and smooth.'],
  ].map(([id, name, kind, price, color, text]) => ({ id, name, kind, price, color, text })),
  outlets: [
    ['Bentong', 'Pahang', 'goo.gl/maps/bJVGCz212t2n76W48'], ['SeaPark', 'Petaling Jaya', 'goo.gl/maps/QE2FpDnwV81AdDv29'],
    ['Kee Corner', 'Paramount Garden', 'maps.app.goo.gl/4Mgzwe32szvDqVNU9'], ['Ara Damansara', 'Petaling Jaya', 'maps.app.goo.gl/kju46uq2A3i3Xoiz8'],
    ['Glenmarie', 'Shah Alam', 'goo.gl/maps/gqiNwv3bS7NwWbNj6'], ['Puchong', 'Bandar Metro', 'maps.app.goo.gl/5TkMzXhWnnR6vGSi8'],
    ['Sri Petaling', 'Kuala Lumpur', 'goo.gl/maps/RKx37FEyBbFcMXX6A'], ['Connaught', 'Kuala Lumpur', 'share.google/zx9TaA7WLkyhBpcfs'],
    ['Pandan Indah', 'Kuala Lumpur', 'goo.gl/maps/qfbFL65czeZ1aRYz5'], ['Kepong', 'Kuala Lumpur', 'goo.gl/maps/L2W6fTJ95hxQQ2Di8'],
    ['Setapak', 'Setapak Village', 'maps.app.goo.gl/HHWsoTCStXwfmAk6A'], ['Sungei Wang', 'Bukit Bintang', 'maps.app.goo.gl/qgTGrABsWM8oUgFk7'],
    ['TK Plus', 'TSLAW Tower, pork free', 'maps.app.goo.gl/rRvr3ZFbeoPi4Ai19'],
  ].map(([name, area, url]) => ({ name, area, url: 'https://' + url })),
  links: {
    web: 'https://app.thongkee.com.my/', shop: 'https://shop.thongkee.com.my/', menu: 'https://thongkee.com.my/img/docs/tk_menu.pdf',
    ios: 'https://apps.apple.com/my/app/thong-kee-cafe/id1667086922',
    android: 'https://play.google.com/store/apps/details?id=com.nextale.thongkeecafe',
    ig: 'https://www.instagram.com/thongkeecafe/', fb: 'https://www.facebook.com/thongkeecafe',
  },
  // Scans to https://app.thongkee.com.my/
  qr: '11111110100100011010001111111 10000010011011101110101000001 10111010110000111100101011101 10111010010000100110001011101 10111010001101110010001011101 10000010100100010010001000001 11111110101010101010101111111 00000000011110111011100000000 10100011011101100010100100101 10111000111001100101011100011 11101110101110010001001101101 10000001001011000000100111000 01001111000001011001101100001 10010001100010001101101000011 00101010101101101101010110001 10111000100010111010100000000 00010111011001100001101000001 01100001000011100111101100111 11001011100110010111000111001 00111000011111000011011000000 11100011100101011010111111010 00000000101000001100100011101 11111110101001101000101010001 10000010010100111011100010000 10111010010011100111111111000 10111010010001100101110111110 10111010110101010000110010011 10000010001011000100111101000 11111110111000011100110111001'.split(' '),
  qrSvg(dark = '#000', light = '#fff') {
    let d = '';
    this.qr.forEach((row, y) => [...row].forEach((c, x) => { if (c === '1') d += `M${x} ${y}h1v1h-1z`; }));
    return `<svg viewBox="-3 -3 35 35" role="img" aria-label="QR code for the Thong Kee app" shape-rendering="crispEdges"><path fill="${light}" d="M-3-3h35v35h-35z"/><path fill="${dark}" d="${d}"/></svg>`;
  },
  // The app's home screen. Sized in em, so font-size on .tk-phone scales it.
  phone() {
    return `<div class="tk-phone" role="img" aria-label="The Thong Kee app home screen, with pick up and delivery"><div>
      <div class="tk-ph-top"><img src="${this.img}logo.webp" alt=""><img class="cup" src="${this.img}cup.webp" alt=""></div>
      <div class="tk-ph-go"><span><img src="${this.img}lemon-tea.webp" alt="">Pick Up</span><span><img src="${this.img}muffin.webp" alt="">Delivery</span></div>
      <b>Best sellers</b>
      <div class="tk-ph-list">${['ckt', 'croissant'].map((p) => { const m = this.menu.find((x) => x.pic === p); return `<span><img src="${this.img}${p}.webp" alt="">${m.name}<i>RM${m.price}</i></span>`; }).join('')}</div>
      <div class="tk-ph-tab"><em>Home</em><span>Orders</span><span>Account</span></div></div></div>`;
  },
  stores() {
    const l = this.links;
    return `<a class="tk-store" target="_blank" rel="noopener" href="${l.ios}"><small>Download on the</small>App Store</a><a class="tk-store" target="_blank" rel="noopener" href="${l.android}"><small>Get it on</small>Google Play</a>`;
  },
  still: matchMedia('(prefers-reduced-motion: reduce)').matches,
};
// Fill placeholders, and add the mock switcher (for review only)
document.addEventListener('DOMContentLoaded', () => {
  const fill = (a, html) => document.querySelectorAll(`[data-${a}]`).forEach((el) => { el.innerHTML = html; });
  fill('phone', TK.phone()); fill('stores', TK.stores());
  document.querySelectorAll('[data-qr]').forEach((el) => { el.innerHTML = TK.qrSvg(el.dataset.qr || '#000'); });
  document.querySelectorAll('[data-link]').forEach((el) => { el.href = TK.links[el.dataset.link]; el.target = '_blank'; el.rel = 'noopener'; });
  const here = location.pathname;
  const bar = document.createElement('div');
  bar.className = 'tk-switch';
  bar.innerHTML = `<a href="./">Mocks</a>` + ['1-walk-in', '2-tile-code', '3-now-serving', '4-kiosk', '5-ask', '6-come-sit'].map((m, i) => `<a href="${m}.html"${here.includes(m) ? ' aria-current="page"' : ''}>${i + 1}</a>`).join('');
  document.body.append(bar);
});
