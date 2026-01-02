function isPalindrome(elem){
    let reversed = '';
    if(typeof(elem) == 'number'){
        elem = elem.toString();
    }
    for(i = elem.length -1; i>=0; i--){
        reversed+=elem[i];
    }
    if(reversed == elem){
        return 'pallindom'
    }else{
        return 'not pallindrom'
    }
}

const result = isPalindrome(1211);

console.log(result);