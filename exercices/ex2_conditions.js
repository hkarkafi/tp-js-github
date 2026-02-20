function fizzBuzz(n){
    if (n%5==0&&n%3==0){
        console.log("FizzBuzz")
    }else if(n%3 ==0){
        console.log("Fizz")
    }else if(n%5==0){
        console.log("Buzz")
    }}
fizzBuzz(20);