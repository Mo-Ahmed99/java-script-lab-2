//  q1
function capitalizeWords (){
    let arr1=["mohamed","ahmed","helmy","shaheen"];
    for (let i=0;i<arr1.length;i++){
        arr1[i]=arr1[i][0].toUpperCase()+arr1[i].slice(1)
    }
    return arr1;
}
console.log(capitalizeWords());

// q2
function mergeSortArrays (){
    let arr1=[1,3,5];
    let arr2=[2,4,6];
    let newArr=arr1.concat(arr2).sort();
    return newArr;
}
console.log(mergeSortArrays());

// q3
function sumOfSquares(){
    let arr=[1,0,2,3,4,5,6,7];
    let result = arr.reduce(function(acc,curr){
        return acc + (curr * curr);
    },0)
    return result;
}
console.log(sumOfSquares())

// q4
function filterArray(arr,cF){
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(cF(arr[i])){
            result.push(arr[i])
        }
    }
    return result;
}
function cF(el){
    return el % 2 === 1 ;
}
console.log(filterArray([0,1,2,3,4,5,6],cF));

// q5
function mapArray(arr, cF) {
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    res.push(cF(arr[i]));
  }

  return res;
}
function cF(el) {
return el;
}
console.log(mapArray([1,2,3,4],cF));



// q6
function reduceArray(arr,cF,ini){
    let acc = ini;
    for(let i=0;i<arr.length;i++){
        acc=cF(arr[i])+acc;
    }
    return acc
}
function cF(el){
        return el;
}
console.log(reduceArray([1,2,3,4,5,6,7],cF,5));


// q7
function forEachArray(arr, cF){
    
    for(let i = 0; i < arr.length; i++){
        cF(arr[i]);
    } 
}
function cFF(el){
    console.log(el);
}

forEachArray([1,2,3,4,5], cFF);



// q8
function findMax(arr){
    let max=arr[0];
    for(let i=0;i<arr.length;i++){
        if(arr[i] > max){
            max=arr[i];
        }
    }
    return max;
}
console.log(findMax([0,1,2,3,6,7,58,99,10]));


// q9
// function mergeObjects(obj1,obj2){
//     let obj3=Object.assign(obj1,obj2);
//     return obj3;
    
// }
// console.log(mergeObjects({name:"mohamed",id:1},{name:"ahmed",id:2}));


// q10
function invertObject(obj){
    let inv={};
    for(let key in obj){
        inv[obj[key]]=key;
    }
    return inv;
}
console.log(invertObject({a:1,b:2,c:3}));



// q11
function omiKeys(obj){
    let omi={};
    for(let key in obj){
        if(obj[key] % 2 !==0){
            omi[key]=obj[key];
        }
    }
        return omi;
}
console.log(omiKeys({a: 1, b: 2, c: 3, d: 4}));


// q12
function pickKeys(obj){
    let omi={};
    for(let key in obj){
        if(obj[key] % 2 ===0){
            omi[key]=obj[key];
        }
    }
        return omi;
}
console.log(pickKeys({a: 1, b: 2, c: 3, d: 4}));


// q13
function reverseArray(arr){
    let neww = [];
    neww=arr.reverse();
    return neww;
}
console.log(reverseArray([1,2,3,4,5,6,7,8,9,10]));

// q14
function countOccurrences(arr,val){
    let count=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]===val){
            count++;
        }
    }
    return count;
}
console.log(countOccurrences([1,2,3,4,2,5,2,6,2,7,2,8,2,9,2],2));
console.log(new Date);
 