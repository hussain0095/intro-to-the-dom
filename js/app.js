// اختيار الـ paragraph عن طريق الكلاس
const paragraphElement = document.querySelector('.cool');
console.dir(paragraphElement);

// تغيير النص
paragraphElement.textContent = 'The placeholder text is gone!';
console.log(paragraphElement.textContent);

// اختيار الـ body
const bodyElement = document.querySelector('body');
console.dir(bodyElement);

// إنشاء عنصر h2 جديد
const h2Element = document.createElement('h2');

// كتابة نص داخله
h2Element.textContent = 'Comments section';

// إضافته للصفحة
bodyElement.appendChild(h2Element);

paragraphElement.style.color = 'blue';
paragraphElement.style.fontSize = '20px';

// اختيار كل التعليقات
const commentElements = document.querySelectorAll('#comments li');

console.log(commentElements);

// نلف عليهم واحد واحد
commentElements.forEach((commentElement) => {
  console.log(commentElement.textContent);

  // تغيير حجم الخط
  commentElement.style.fontSize = '30px';
});

// اختيار الزر
const buttonElement = document.querySelector('button');
console.dir(buttonElement);

// إذا كان الزر مقفول شيل القفل
if (buttonElement.hasAttribute('disabled') === true) {
  buttonElement.removeAttribute('disabled');
}

// نعطي الزر id
buttonElement.setAttribute('id', 'submit');
// نضيف كلاس
buttonElement.classList.add('btn');

// نشيل كلاس
buttonElement.classList.remove('btn');

// نعطيه كلاس جديد
buttonElement.classList.add('action-button');

// اختيار العنوان عن طريق الـ id
const titleElementById = document.getElementById('main-title');

// طباعة العنصر للتأكد
console.dir(titleElementById);


