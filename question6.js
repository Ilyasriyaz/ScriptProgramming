for (let i = 1; i<= 10; i++){
    if (i === 5){
        continue;
    }
    if (i === 8){
        break;
    }
    console.log(i)
}

// continue skips the current iteration and moves to the next one
// break completely terminate the loop