// ลงทะเบียน Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('sw.js')
            .then(reg => console.log('Service Worker: Registered'))
            .catch(err => console.log(`Service Worker: Error: ${err}`));
    });
}

// ฟังก์ชันปุ่มกด
document.getElementById('btnClick').addEventListener('click', () => {
    alert('สวัสดี! แอปของคุณทำงานได้ปกติครับ');
});
