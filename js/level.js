// レベルページのカテゴリタブ切り替え
document.addEventListener('DOMContentLoaded', function() {
    // カテゴリタブの処理
    const categoryTabs = document.querySelectorAll('.category-tab');
    const categoryPanels = document.querySelectorAll('.category-panel');

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetCategory = this.getAttribute('data-category');

            // タブのアクティブ状態を切り替え
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // パネルの表示を切り替え
            categoryPanels.forEach(panel => {
                if (panel.id === targetCategory) {
                    panel.classList.add('active');
                    // アニメーション効果
                    panel.style.animation = 'fadeIn 0.3s ease-in-out';
                } else {
                    panel.classList.remove('active');
                }
            });

            // URLハッシュを更新
            history.replaceState(null, null, `#${targetCategory}`);

            // スムーズスクロール
            smoothScrollToElement('.category-content');
        });
    });

    // URLハッシュから初期表示を決定
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetTab = document.querySelector(`.category-tab[data-category="${hash}"]`);
        if (targetTab) {
            targetTab.click();
        }
    }

    // 問題リンクのホバーエフェクト
    const problemLinks = document.querySelectorAll('.problem-link');
    problemLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// スムーズスクロール関数
function smoothScrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        const offset = 100; // ヘッダーの高さ分のオフセット
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// フェードインアニメーション用のCSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);