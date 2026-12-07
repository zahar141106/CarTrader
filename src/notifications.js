export function showNotice(text) {
    const old = document.querySelector('.notice');

    if (old) {
        old.remove();
    }

    const notice = document.createElement('div');

    notice.className = 'notice';
    notice.textContent = text;

    document.body.appendChild(notice);

    setTimeout(() => {
        notice.remove();
    }, 2500);
}
