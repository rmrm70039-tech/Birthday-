const text = `عارف إن الدنيا خدتنا والمسافات بعدت بينا شوية...
بس عمري ما نسيت إنك صديقي من سنتين، وشيلت معايا حاجات كتير حلوة ووحشة.
المشاكل بتعدي، بس الصحاب الحقيقيين بيفضلوا.
كل سنة وأنت طيب، وكل سنة وأنت في بالي حتى لو مبنتكلمش كل يوم 💙
يمكن مش بنتكلم زي الأول، بس مكانك محفوظ وغلاوتك زي ما هي.
العمر كله لك`;

const animatedText = document.getElementById("animatedText");
const words = text.split(/(\s+|\n)/); // بيقسم الكلام بس بيحتفظ بالمسافات والـ enter
let i = 0;

function showWords() {
    if (i < words.length) {
        if (words[i] === '\n') {
            animatedText.appendChild(document.createElement('br'));
        } else if (words[i].trim() !== '') {
            const span = document.createElement('span');
            span.className = 'word';
            span.style.animationDelay = `${i * 0.08}s`;
            span.textContent = words[i];
            animatedText.appendChild(span);
        } else {
            // دي المسافة العادية
            animatedText.appendChild(document.createTextNode(' '));
        }
        i++;
        setTimeout(showWords, 80); // سرعة ظهور الكلمات
    }
}

window.addEventListener('load', showWords);