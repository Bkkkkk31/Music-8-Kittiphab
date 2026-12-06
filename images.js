// รูป SVG ภายในเครื่องแสดงก่อนเสมอ (แม้เปิดแบบออฟไลน์)
// เมื่อโหลดภาพถ่ายจาก Wikimedia Commons สำเร็จ จึงสลับภาพเท่านั้น
const picture = document.querySelector("img[data-photo]");
if (picture) {
  const photo = new Image();
  photo.onload = () => {
    picture.src = photo.src;
    const status = document.querySelector(".image-status");
    if (status) status.hidden = true;
  };
  photo.src = picture.dataset.photo;
}
