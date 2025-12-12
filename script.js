// تشغيل الكاميرا
function startCamera() {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      document.getElementById("video").srcObject = stream;
    })
    .catch(error => {
      alert("❌ لم يتم السماح باستخدام الكاميرا");
    });
}

// محاكاة التحقق البيومتري
function verify() {
  document.getElementById("result").innerText =
    "✅ تم التحقق البيومتري بنجاح";
}