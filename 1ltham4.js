function addNumbers() {
    let firstNum = 4;
    let secondNum = 8;
    let result = firstNum + secondNum;
    return result;
}

let result = 0;
alert("result trước khi gọi: " + result); // 0

result = addNumbers();

alert("result sau khi gọi: " + result);   // 12