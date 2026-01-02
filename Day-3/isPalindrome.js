function isPalindrome(elem){
    if(typeof(elem) == 'number'){
        elem = elem.toString();
    }
    if(elem == elem.split('').reverse().join('')){
        return 'pallindom'
    }else{
        return 'not pallindrom'
    }
}

const result = isPalindrome(121);

console.log(result);