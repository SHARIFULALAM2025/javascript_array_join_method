// 1. Given an array fruits = ["apple", "banana", "cherry"].Create a string by concatenating the elements of this array with commas(,).

const fruits = ['apple', 'banana', 'cherry'];
const result1 = fruits.join(',');
console.log(result1);
// 2. Given an array words = ["hello", "world"].Create a string by joining them with spaces().

const words = ['Hello', 'World'];
const joinWord = words.join(' ');
console.log(joinWord);
// 3. Given an array numbers = [1, 2, 3, 4, 5].Create a string by joining them without any separators.

const numbers1 = [1, 2, 3, 4, 5];
const result2 = numbers1.join("");
console.log(result2)
// 4. Given an array letters = ["a", "b", "c"].Create a string by joining them with a dash(-).

const array1 = ["a", "b", "c"];
const array2 = array1.join('-');
console.log(array2);
// 5. Given an array colors = ["red", "green", "blue"].Create a string by joining them with a _.

const colors = ['red', 'green', 'blue'];
const printColors = colors.join('_');
console.log(printColors);
// 6. Given an empty array[].Convert it to a string using the join() method.What will be the result ?

const array3 = [];
console.log(array3.join(' '));
//this result return a string 
//when use typeof operator
// 7. Given an array single = ["singleItem"].Convert it to a string using the join() method.

const single = ["singleitem"];
console.log(single.join(''));
// 8. Given an array data = ["Name", "Age", "City"].Join them with a semicolon(;).

const data1 = ['Name', 'Age', 'City'];
console.log(data1.join(';'));
// 9. Given an array sentence = ["This", "is", "a", "sentence."], join them with spaces to form a complete sentence.

const sentence = ['this', 'is', 'a', 'sentence'];
console.log(sentence.join(" "));
// 10. Given an array urlParts = ["www", "example", "com"], join them with a dot(.) to form a URL.

const urlPath = ['WWW', 'exmple', 'com'];
console.log(urlPath.join('.'));
// 11. Given an array digits = [9, 8, 7], join them without any separators.

const array = [9, 8, 7];
console.log(array.join(''));
// 12. Given an array emptyStrings = ["", " ", ""], join them with a dash.

const emptyStrings = ['', '', '', '', '', '', ''];
console.log(emptyStrings.join('-'));
//13. Given an array mixed = [1, "two", 3.0], join them with commas.

const mixed = [1, "two", 3.0];
console.log(mixed.join(','));
// 14. Write a function that takes an array and a delimiter string and returns a string by concatenating the elements of the array with that separator.

function fullSentence(arr, sentence) {
    return arr.join(' ') + ' ' + sentence;
    // return [sentence, ...arr.reverse()].join(' ');
};
console.log(fullSentence(['i', 'am'], 'developer'))
// 15. Given an array items = ["item1", "item2", "item3"], join them as HTML<li> tags to form a string. (Example: <li>item1</li><li>item2</li>...)

const items = ['item1', 'item2', 'item3', 'item4', 'item5', 'item6', 'item7', 'item8', 'item9', 'item10'];
const addItem = items.map(item => `<li>${item}</li>`).join('');
console.log(addItem);
// 16. Given an array path = ["usr", "local", "bin"], create a file path by joining them with slashes(/).

const path = ['user', 'path', 'bin'];
const result3 = path.join('/');
console.log(result3);
// 17. Given an array time = ["10", "30", "45"], create a time string by joining them with colons(: ).

const time = ['10', '30', '45'];
const result4 = time.join(':');
console.log(result4);
// 18. Given an array csvData = ["John", "Doe", "30", "New York"], create a CSV line by joining them with commas.

const csvData = ["John", "Doe", "30", "New York"];
const result5 = csvData.join(',');
console.log(result5);
// 19. Given an array phone = ["123", "456", "7890"], create a phone number by joining them with dashes.

const arrayPhone = ["123", "456", "7890"];
console.log(arrayPhone.join('-'));

// 20. Given an array initials = ["J", "D", "S"], create a dot.

const data = ['j', 'D', 'S'];
console.log(data.join('.'));
// 21. Given an array parts = ["PartA", "PartB"].Join them with &.

const arr = ['PathA', 'PathB'];
console.log(arr.join('&'));
// 22. Given an array list = ["apple", "banana"].Join them with " and ".

const list = ["apple", "banana"];
console.log(list.join('and'));
// 23. Given an array numbers = [1, 2, 3].Create a string by joining them with a newline(\n) character.

const numbers = [1, 2, 3];
console.log(numbers.join('\n'));
// 24. Given an array values = ["value1", "value2", "value3"].Join them with a pipe(|) character.

const values = ["value1", "value2", "value3"];
console.log(values.join('|'));
// 25. Given an array coords = ["100", "200"].Create a coordinate string by joining them with commas and spaces(,).

const coords = ["100", "200"];
console.log(coords.join(', '));
// 26.Given two arrays arr1 and arr2.Create a new array by adding these two arrays.

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [6, 7, 8, 9, 10];
const result6 = [...arr1, ...arr2];
console.log(result);
//diffrent way
const result = arr1.concat(arr2);
console.log(result);
