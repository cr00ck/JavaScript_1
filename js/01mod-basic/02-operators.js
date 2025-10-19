/*
Кратко:
операторы присвоения - задают значения переменным или константам
арифметические операторы - дают в результате вычисления число
строковые - вычисляются в строку
логические операторы - дают в результате boolean или другие типы
операторы сравнения - определяют соотношения значений
*/

/*
Переводы слов с англ.:
type of - тип
math - математика
power - степень
round - круглый
ceil - потолок
floor - пол
Not a Numberm, NaN - не число
true - истинный
false - ложный
less - меньше
more - больше
equality operator - оператор равенства
assignment operator - оператор присвоения
array - массив
in - в
*/

const name = "John";
let salary = 100000;
var isProgrammer = true;
let color = null;
console.log(name, salary, isProgrammer, color);

console.log(typeof name);
console.log(typeof salary);
console.log(typeof isProgrammer);
console.log(typeof color);

//математические
console.log(10 + 3); // 13
console.log(10 - 3); // 7
console.log(10 / 3); // 3.33
console.log(10 * 3); // 30
console.log(10 % 3); // 1

console.log(12 % 7); // 5
console.log(3 % 10); // 3
console.log(234234 % 2); //0
console.log(2342342342347 % 2); //1

console.log(10 ** 3); // 1000
console.log(Math.pow(10, 3)); //1000
console.log((2 + 2) * 2);
console.log(Math.round(36.6)); // 37
console.log(Math.ceil(36.6)); // 37
console.log(Math.floor(36.6)); // 36

//работа со строками
console.log("привет" + " " + "мир!");
console.log("5" + 3);
console.log(+"5" + 3);
console.log("5" - 3);
console.log("5кг" - 3); //NaN
console.log(typeof NaN);

//логические
let flag = false;

console.log(!true);
console.log(!false);
console.log(!!flag);

console.log(!!0);
console.log(!!"");
console.log(!!undefined);
console.log(!!null);
console.log(!!NaN);

console.log(!!10);
console.log(!!-10);
console.log(!!"мир");
console.log(!!{});
console.log(!!true);
console.log(!![]);
console.log(!!100n);

console.log(false || false); // false
console.log(false || true); // true
console.log(true || false); // true
console.log(true || true); // true

console.log(false && false); // false
console.log(false && true); // false
console.log(true && false); // false
console.log(true && true); // true

console.log(10 || "Привет!"); //10
console.log("кошелек" || "жизнь"); //'кошелек'
console.log(0 || "Привет!"); //'Привет!'
console.log(0 || ""); //''
let expression1 = 0 || "" || false || 100n || true;
console.log(expression1);

console.log(5 == 5);
console.log(5 == "5");
console.log(5 === "5");
console.log(5 > 0);
console.log(5 < 0);
console.log(5 >= 0);
console.log(5 <= 0);
console.log(5 != 0);

let i = 10;

i = i + 1; //11
i += 1; //12
i++; //13
++i; //14

var j = 0;
console.log(j); //0
console.log(j);

var j = 0;
console.log(++j); //1
console.log(j);

// Определить какой  тип данных у величины "Мир"


// Определить находится ли зарплата 120000 в диапазоне 150000 и 200000


// Есть переменные flag = true и amount = 100, определить является ли true условие, когда flag - истина И amount равен 150


// Дана функция y = x * x. Найти значение y при x = 23


// Стороны прямоугольного треугольника равны 3 и 4. Найдите гипотенузу.


// Даны две переменных from=10 и to=22. Найдите среднее значение.


// Дана строка `Java` и строка `Script`, склейте их и выведите результат


// Дана переменная arr с массивом [200,300,400]. Выведите число 300
// обратившись к элементу с индексом один: arr[1]


// Дана строковая переменная str=`JavaScript`. Выведите символ 'v'
// обратившись к символу строки с индексом два: str[2]


// Дана переменная num=144. Возведите число в степень 0.5
// (означает нахождение корня квадратного)


// Дана переменная с количеством доставленных пицц pizza=2.
// В каждой пицце 8 кусков. Дана переменная friends=5 - количество друзей
// Выведите сколько кусков пиццы останется после перекуса, если
// каждый получит одинаковое количество кусков


// Дана переменная cat={color: 'grey'}. Используя оператор in уточните, есть ли
// в объекте свойство 'color' определяющее цвет  - результат нужно вывести. Определите, есть ли
// в объекте свойство 'weight' определяющее массу


// Дана константа birds=['голубь', 'орёл', 'дрозд']. Обратитесь к свойству массива
// length (это можно сделать так birds.length) и определите при помощи этого свойства
// равно ли количество слов в массиве числу четыре (4)


// Дана функция function fn(){ return 10; }. Выведите вызов функции (это можно сделать так - fn())
// Проверьте при помощи оператора if, я является ли возвращаемое значение числом. Можно
// использовать оператор if


