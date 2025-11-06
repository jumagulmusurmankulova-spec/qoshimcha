 //1-savol:// function getFirstValue(arr) {
// return arr[0];	
// }
// console.log(getFirstValue([1,2,3]));
// console.log(getFirstValue([1,5,3]));
// function makePair(num1, num2){
// }
//2-savol:
// function makePair(num1, num2) {
//   return [num1, num2];
// }
// console.log(makePair(1, 2));
// console.log(makePair(51,21));
// console.log(makePair(512124, 215));
//3-savol:
// function drop(arr, val = 1) {
//   return arr.slice(val);
// }
// console.log(drop([1, 2, 3], 1) );
// console.log(drop([1, 2, 3], 2));
// console.log(drop([1, 2, 3], 5));
// console.log(drop([1, 2, 3], 0));
//4-savol:
// function getVoteCount(votes) {
// 	return votes.upvotes - votes.downvotes;
// }

// console.log(getVoteCount({ upvotes: 13, downvotes: 0 }));
// console.log(getVoteCount({ upvotes: 2, downvotes: 33 }) );
// console.log(getVoteCount({ upvotes: 132, downvotes: 132 }) );
//5-savol:
// function reverse(arr) {
//   return arr.reverse();
// }
// console.log(reverse([1, 2, 3, 4]));
// console.log(reverse([9, 9, 2, 3, 4]));
// console.log(reverse([]));
//6-savol:
// 6)
// function incrementItems(arr) {
//   for (let i = 0; i < arr.length;i++)
//     arr[i] === arr[i] +1;
//   return arr;
// }
// console.log(incrementItems([0, 1, 2, 3]));
// console.log(incrementItems([2, 4, 6, 8]));
// console.log(incrementItems([-1, -2, -3, -4]));
//7-savol:
// const arr = [1, 2, 3, 4, 5, 6]
// let a = arr[0]
// let b = arr[1]

// console.log(a) 
// console.log(b) 
//8-savol:
// function getLastItem (arr){
// return arr[arr.length -1]
// }
// console.log(getLastItem(["cat", "dog", "duck"]) );
// console.log(getLastItem([true, false, true]) );
//9-savol:
// function arrayToString(arr) {
// return [arr.join("")]
// }
// console.log(arrayToString([1, 2, 3, 4, 5, 6]) );
//  console.log(arrayToString(["a", "b", "c", "d", "e", "f"]));
//  console.log(arrayToString([1, 2, 3, "a", "s", "dAAAA"]));
 //10-savol:
// function concat(arr1, arr2) {
// return arr1.concat(arr2);	
// }
//  console.log(concat([1, 3, 5], [2, 6, 8]) );
//  console.log(concat([7, 8], [10, 9, 1, 1, 2]) );
//  console.log(concat([4, 5, 1], [3, 3, 3, 3, 3]));
 //11-savol:
//  function findIndex(arr, str) {
// 	return [arr.indexOf(str)]
// }
// console.log(findIndex(["hi", "edabit", "fgh", "abc"], "fgh"));
// console.log(findIndex(["Red", "blue", "Blue", "Green"], "blue"));

//12-savol"
// function valueAt(arr, i) {
// 	return arr(i);
// }
// console.log(valueAt([1, 2, 3, 4, 5, 6], 10 / 2));
//14-savol:
// function sumArray(arr) {
// 	return arr.reduce(( sum,x)=>sum +x,0);
// }
// console.log(sumArray([1, 2, 3, 4, 5]));
//16-savol:
// function check(arr, el) {
// 	return arr.includes(el);
// }
// console.log(check([1, 2, 3, 4, 5], 3));
//17-savol:
// function arrBetween(num1, num2, arr) {
//   return arr.filter(n => n > num1 && n < num2);
// }
// console.log(arrBetween(3, 8, [1, 5, 95, 0, 4, 7]));

//18
// function fiftyThirtyTwenty(sarik) {
//  return [sarik * 0.5, sarik * 0.3, sarik * 0.2]; 
// }
// console.log(fiftyThirtyTwenty(1000));



// function parseArray(arr) {
//  return arr.map(x => x.toString());
// }
// console.log(parseArray([1, 2, 3, 4, 5]));


// function arrayValuesTypes(arr) {
//  return arr.map(x => typeof x);
// }
// console.log(arrayValuesTypes([1, "2", 3, "4", 5]));


// function toNumberArray(arr) {
//  return arr.map(x => Number(x));
// }
// console.log(toNumberArray(["1", "2", "3", "4", "5"]));
