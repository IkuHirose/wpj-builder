//----------------------------------------------------------------------
//  インタラクティブ機能
//----------------------------------------------------------------------

// マップのピンの画像切替
document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.map__list_item a img');

    items.forEach(item => {
        const originalSrc = item.src;
        const hoverSrc = originalSrc.replace('_off', '_on');
        const parentLink = item.closest('a');

        // 初期状態でis-activeクラスがある場合の処理
        if (parentLink.classList.contains('is-active')) {
            item.src = hoverSrc;
        }

        parentLink.addEventListener('mouseover', function () {
            item.src = hoverSrc;
        });

        parentLink.addEventListener('mouseout', function () {
            // is-activeクラスがない場合にのみ元の画像に戻す
            if (!parentLink.classList.contains('is-active')) {
                item.src = originalSrc;
            }
        });

        // クリックイベントの追加
        parentLink.addEventListener('click', function (e) {
            // e.preventDefault(); // デフォルトのリンク動作を無効化

            scroll_top();

            // すべてのリンクからis-activeクラスを外す
            items.forEach(innerItem => {
                const innerParentLink = innerItem.closest('a');
                innerParentLink.classList.remove('is-active');
                innerItem.src = innerItem.src.replace('_on', '_off'); // 元の画像に戻す
            });

            // クリックしたリンクにis-activeクラスを付与
            parentLink.classList.add('is-active');
            item.src = hoverSrc; // 画像を切り替え
        });
    });
});

// タブの切替
document.addEventListener("DOMContentLoaded", function () {
    // タブセットごとに処理を行う
    document.querySelectorAll(".tab__set").forEach(function (tabSet) {
        let tabItems = tabSet.querySelectorAll(".tab__item a");

        tabItems.forEach(function (tabItem) {
            tabItem.addEventListener("click", function (event) {
                event.preventDefault(); // デフォルトのリンク動作を無効化

                // 現在のアクティブなタブから is-active クラスを削除
                let activeTab = tabSet.querySelector(".tab__item a.is-active");
                if (activeTab) {
                    activeTab.classList.remove("is-active");
                }

                // クリックされたタブに is-active クラスを追加
                tabItem.classList.add("is-active");

                // 現在表示されているコンテンツから show クラスを削除
                let activeContent = tabSet.querySelector(".tab__infobox.show");
                if (activeContent) {
                    activeContent.classList.remove("show");
                }

                // クリックされたタブに対応するコンテンツに show クラスを追加
                let tabContent = tabSet.querySelector(`.tab__infobox[data-tab="${tabItem.getAttribute("data-tab")}"]`);
                if (tabContent) {
                    tabContent.classList.add("show");
                }
            });
        });
    });
});

// マップのタブ切替連動
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('.map__list_item a').forEach(link => {
        link.addEventListener('click', function(event) {
            //event.preventDefault();//リンク無効
            document.querySelectorAll('.tab__set').forEach(tab => {
                tab.classList.remove('is-active');
            });

            const scene = this.getAttribute('data-scene');

            if (scene) {
                const targetTab = document.querySelector(`.tab__set[data-tabset="${scene}"]`);
                if (targetTab) {
                    targetTab.classList.add('is-active');
                }
            }
        });
    });
});

// PAGETOP
document.addEventListener('DOMContentLoaded', function () {
    const pagetop_btn = document.querySelector(".pagetop");

    if (pagetop_btn) {
        pagetop_btn.addEventListener("click", scroll_top);
    }
});

function scroll_top() {
    window.scroll({ top: 0, behavior: "smooth" });
}
