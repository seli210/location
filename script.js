// استيراد الدوال اللازمة
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-analytics.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// 👇👇👇 منطقة الأرقام السرية (Config) 👇👇👇
// (امسحي القوس الفاضي ده وحطي الكود بتاعك اللي جبتيه من الموقع)
const firebaseConfig = {
  apiKey: "AIzaSyA2ryOJsQPaDZ_5FFieirZcd1VZiZD6CH8",
  authDomain: "bbbm-9e249.firebaseapp.com",
  projectId: "bbbm-9e249",
  storageBucket: "bbbm-9e249.firebasestorage.app",
  messagingSenderId: "151849200374",
  appId: "1:151849200374:web:c28bcb52a1b4402a989ad7",
  measurementId: "G-9GQEKSFSF1"
};
// 👆👆👆 لحد هنا 👆👆👆

// تشغيل الفايربيس
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// 1️⃣ إعداد الخريطة
// بنبدأ الخريطة بتركيز عام (مصر كمثال)
const map = L.map('map').setView([26.8206, 30.8025], 5); 

// شكل الخريطة (الرسمة)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// 2️⃣ الاستماع للتحديثات (أي حد يضيف مكانه يظهر فوراً)
const usersCollection = collection(db, "users");

onSnapshot(usersCollection, (snapshot) => {
    snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
            const data = change.doc.data();
            // التأكد إن فيه بيانات صحيحة
            if (data.location && data.location.lat && data.location.lng) {
                // رسم الدبوس
                L.marker([data.location.lat, data.location.lng])
                    .addTo(map)
                    .bindPopup(`
                        <div style="text-align: center;">
                            <b style="color: #D4AF37; font-size: 16px;">${data.name}</b>
                            <br>متواجد هنا
                        </div>
                    `)
            }
        }
    });
});

// 3️⃣ دالة الزرار (لما تضغطي عليه)
window.shareMyLocation = function() {
    // نجيب الاسم من الخانة
    const nameInput = document.getElementById("username").value;

    // لو الاسم فاضي، نرفض
    if (nameInput.trim() === "") {
        alert("⚠️ من فضلك اكتب اسمك الأول!");
        return;
    }

    if (!navigator.geolocation) {
        alert("المتصفح لا يدعم تحديد الموقع");
        return;
    }

    // نجيب الموقع
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            try {
                // الحفظ في قاعدة البيانات
                await addDoc(collection(db, "users"), {
                    name: nameInput,
                    location: { lat: lat, lng: lng },
                    timestamp: new Date()
                });
                
                alert("✅ تم يا " + nameInput + "! موقعك ظهر على الخريطة.");
                
                // نفضي الخانة ونركز الخريطة عليك
                document.getElementById("username").value = ""; 
                map.setView([lat, lng], 15);

            } catch (e) {
                console.error("Error: ", e);
                alert("حصل خطأ: " + e.message);
            }
        },
        (error) => {
            alert("⚠️ لازم توافق على صلاحية الموقع عشان نقدر نحدد مكانك");
        }
    );
}