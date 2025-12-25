// تعریف کلاس Person
class Person {
    // متد constructor برای مقداردهی اولیه ویژگی‌ها
    constructor(name, age) {
        this.name = name; // this به شیء ساخته شده اشاره دارد
        this.age = age;
    }

    // تعریف متد greet
    greet() {
        console.log(`سلام! من ${this.name} هستم و ${this.age} سال دارم.`);
    }
}

// ساخت یک شیء از کلاس Person
const person1 = new Person("علی", 25);

// فراخوانی متد greet
person1.greet();

function sumAll() {
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
    }
    console.log("مجموع اعداد:", sum);

    // this.name تابع را چاپ می‌کند، برای استفاده از this تابع را به شیء نسبت می‌دهیم
    console.log(`نام تابع: ${this.funcName}`);
}

// ایجاد یک شیء برای استفاده از this
const obj = {
    funcName: "sumAll",
    callFunc: sumAll
};

// فراخوانی تابع از طریق شیء
obj.callFunc(1, 2, 3, 4); // مجموع اعداد: 10، نام تابع: sumAll

function validateEmail(email) {
    // الگوی پیشنهادی برای ایمیل
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (regex.test(email)) {
        console.log("ایمیل معتبر است");
    } else {
        console.log("ایمیل نامعتبر است");
    }
}

// تست تابع
validateEmail("example@domain.com"); // ایمیل معتبر است
validateEmail("example@domain");     // ایمیل نامعتبر است
