// DOMが完全に読み込まれてから実行
document.addEventListener('DOMContentLoaded', function () {
    // プレイヤーIDの入力欄でEnterキーを押したときにリンクを生成
    const playerIDInput = document.getElementById('playerID');

    if (playerIDInput) {
        playerIDInput.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                generateLink();
            }
        });

        // ページ読み込み時に入力欄にフォーカス
        playerIDInput.focus();
    }
});

function generateLink() {
    const playerID = document.getElementById('playerID').value.trim();

    // 入力チェック
    if (!playerID) {
        alert('プレイヤーIDを入力してください');
        return;
    }

    // リンクを生成
    const trackerLink = `https://fortnitetracker.com/profile/all/${playerID}/events`;

    // 結果セクションを表示
    const resultSection = document.getElementById('resultSection');
    resultSection.classList.remove('hidden');

    // 生成されたリンクを表示
    const generatedLinkInput = document.getElementById('generatedLink');
    generatedLinkInput.value = trackerLink;

    // 「新しいタブで開く」ボタンのリンクを設定
    document.getElementById('openLink').href = trackerLink;

    // コピーボタンのテキストをリセット
    document.getElementById('copyText').textContent = 'コピー';
    document.getElementById('copyBtn').classList.remove('copied');

    // 結果セクションまでスムーズにスクロール
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copyLink() {
    const generatedLinkInput = document.getElementById('generatedLink');
    const copyBtn = document.getElementById('copyBtn');
    const copyText = document.getElementById('copyText');

    // リンクをクリップボードにコピー
    generatedLinkInput.select();
    generatedLinkInput.setSelectionRange(0, 99999); // モバイル対応

    navigator.clipboard.writeText(generatedLinkInput.value).then(function () {
        // コピー成功時の視覚的フィードバック
        copyText.textContent = 'コピー完了！';
        copyBtn.classList.add('copied');

        // 2秒後に元に戻す
        setTimeout(function () {
            copyText.textContent = 'コピー';
            copyBtn.classList.remove('copied');
        }, 2000);
    }).catch(function (err) {
        console.error('コピーに失敗しました:', err);
        alert('コピーに失敗しました');
    });
}
