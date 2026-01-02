function longestWord(arg){
    let arr = arg.split(' ');
    let longestWord = arr[0];
    for (let i of arr){
        if(i.length > longestWord.length){
            longestWord = i;
        }
    }
    return longestWord;
}

const result = longestWord('JavaScript is extremely powerful');

console.log(result);