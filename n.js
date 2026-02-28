const techCompanies = [
    {
        name: "Alibaba",
        symbol: "BABA",
        exchange: "NYSE",
        short: "ยักษ์ใหญ่ E-commerce จากจีน",
        detail: "Alibaba Group เป็นผู้นำด้านการค้าออนไลน์และเทคโนโลยีคลาวด์ระดับโลก มีฐานผู้ใช้งานมหาศาลในเอเชีย",
        logo: "ali.png" // แก้เป็นชื่อไฟล์ภาพของคุณ
    },
    {
        name: "Chewy",
        symbol: "CHWY",
        exchange: "NYSE",
        short: "ร้านค้าออนไลน์สำหรับสัตว์เลี้ยง",
        detail: "Chewy เป็นผู้นำด้าน E-commerce สำหรับสัตว์เลี้ยงในสหรัฐฯ โดดเด่นด้วยบริการสมาชิกและสินค้าครบวงจร",
        logo: "che.png" // แก้เป็นชื่อไฟล์ภาพของคุณ
    },
    {
        name: "eBay",
        symbol: "EBAY",
        exchange: "NASDAQ",
        short: "แพลตฟอร์มประมูลสินค้าออนไลน์",
        detail: "eBay เป็นหนึ่งในตลาดซื้อขายสินค้าออนไลน์ที่เก่าแก่และใหญ่ที่สุดในโลก รองรับทั้งการประมูลและซื้อทันที",
        logo: "ebay.png" // แก้เป็นชื่อไฟล์ภาพของคุณ
    },
    {
        name: "JD.com",
        symbol: "JD",
        exchange: "NASDAQ",
        short: "ผู้นำด้านโลจิสติกส์และค้าปลีกจีน",
        detail: "JD.com โดดเด่นด้วยระบบคลังสินค้าและการจัดส่งที่รวดเร็วเป็นอันดับต้นๆ ของประเทศจีน",
        logo: "jd.png" // แก้เป็นชื่อไฟล์ภาพของคุณ
    }
];

const grid = document.getElementById('companyGrid');
const overlay = document.getElementById('overlay');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalLogoBox = document.getElementById('modalLogoBox');
const btnClose = document.getElementById('btnClose');
const btnTradingView = document.getElementById('btnTradingView');

// สร้างการ์ดแสดงผล
techCompanies.forEach(company => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <div class="logo-box">
            <img src="${company.logo}" alt="${company.name}">
        </div>
        <h2>${company.name}</h2>
        <p>${company.short}</p>
        <button class="btn-open">ดูรายละเอียด</button>
    `;

    card.querySelector('.btn-open').addEventListener('click', () => {
        modalTitle.innerText = `${company.name} (${company.symbol})`;
        modalDesc.innerText = company.detail;
        modalLogoBox.innerHTML = `<img src="${company.logo}" style="max-height:100px; max-width:100%; object-fit:contain;">`;
        btnTradingView.href = `https://www.tradingview.com/symbols/${company.exchange}-${company.symbol}/`;
        overlay.classList.remove('hidden');
    });

    grid.appendChild(card);
});

// ฟังก์ชันปิด
btnClose.onclick = () => overlay.classList.add('hidden');
window.onclick = (e) => { if (e.target === overlay) overlay.classList.add('hidden'); };