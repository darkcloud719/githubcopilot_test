// 系所/學程資料
const departments = [
    {
        name: '中文系',
        img: 'assets/dep_chinese.png',
        desc: '培養中文文學與語言專業人才。',
        detail: '中文系提供文學、語言學、文化研究等多元課程，強調理論與實務並重。'
    },
    {
        name: '商學院',
        img: 'assets/dep_business.png',
        desc: '商業管理、行銷與財務專業。',
        detail: '商學院設有管理、行銷、財務、國際企業等學程，培育企業領袖。'
    },
    {
        name: '資訊工程學系',
        img: 'assets/dep_cs.png',
        desc: '軟體、硬體與人工智慧領域。',
        detail: '資訊工程學系強調程式設計、AI、物聯網等前沿技術，與產業緊密結合。'
    }
];

// 師資/教職員資料
const faculty = [
    {
        name: '王大明 教授',
        img: 'assets/prof_wang.png',
        title: '中文系主任',
        detail: '王教授專長於古典文學與現代詩，著作豐富。'
    },
    {
        name: '李美麗 教授',
        img: 'assets/prof_li.png',
        title: '商學院院長',
        detail: '李教授專精於行銷管理與國際企業策略。'
    },
    {
        name: '陳建志 教授',
        img: 'assets/prof_chen.png',
        title: '資訊工程學系教授',
        detail: '陳教授研究領域涵蓋人工智慧與物聯網。'
    }
];

// 新聞與活動資料
const news = [
    {
        title: '校慶運動會即將舉辦',
        img: 'assets/news_sports.png',
        desc: '歡迎全校師生踴躍參加校慶運動會。',
        detail: '校慶運動會將於10月15日舉行，活動包含田徑賽、趣味競賽及表演。'
    },
    {
        title: '新圖書館落成啟用',
        img: 'assets/news_library.png',
        desc: '現代化圖書館正式啟用，歡迎參觀。',
        detail: '新圖書館設有自習室、數位資源區及舒適閱讀空間，提升學習環境。'
    },
    {
        title: 'AI技術研討會',
        img: 'assets/news_ai.png',
        desc: '邀請業界專家分享AI最新發展。',
        detail: '研討會將於11月5日舉行，主題涵蓋AI應用、產業趨勢與未來展望。'
    }
];

// 動態生成卡片
function renderCards(data, containerId, type) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    data.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name || item.title}">
            <h3>${item.name || item.title || item.title}</h3>
            <p>${item.desc || item.title}</p>
        `;
        card.addEventListener('click', () => {
            showModal(type, item);
        });
        container.appendChild(card);
    });
}

// 彈出視窗顯示詳細資訊
function showModal(type, item) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    let html = '';
    if (type === 'department') {
        html = `<h2>${item.name}</h2><img src='${item.img}' style='width:120px;border-radius:8px;'><p>${item.detail}</p>`;
    } else if (type === 'faculty') {
        html = `<h2>${item.name}</h2><img src='${item.img}' style='width:120px;border-radius:50%;'><p>${item.title}</p><p>${item.detail}</p>`;
    } else if (type === 'news') {
        html = `<h2>${item.title}</h2><img src='${item.img}' style='width:120px;border-radius:8px;'><p>${item.detail}</p>`;
    }
    modalBody.innerHTML = html;
    modal.style.display = 'flex';
}

// 關閉彈出視窗
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}
document.querySelector('.close-btn').onclick = closeModal;
window.onclick = function(e) {
    if (e.target === document.getElementById('modal')) closeModal();
};

// 初始化渲染
renderCards(departments, 'departments-list', 'department');
renderCards(faculty, 'faculty-list', 'faculty');
renderCards(news, 'news-list', 'news');
