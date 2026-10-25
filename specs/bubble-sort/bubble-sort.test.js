/*
  Write a bubble sort here
  Name the function bubbleSort
  Return the sorted array at the end
  
  To run the tests, change the `test.skip(…)` below to `test(…)`
  
  Bubble sort works by comparing two adjacent numbers next to each other and then
  swapping their places if the smaller index's value is larger than the larger
  index's. Continue looping through until all values are in ascending order
*/

// Time: O(n^2)
// Space: O(1)
// Stable - guarantees that equal items will come back in the relative order they were in
// Destructive - overwrites the existing array
// What does stable mean? 
//    The sort must guarantee that if two things are equal,
//    they stay in the same order.
function bubbleSort(nums) {
  // code goes here
  let swapOccurred = true;
  let lastIndex = nums.length - 1;

  while (swapOccurred) {

    swapOccurred = false;
    for (let i = 0; i < (lastIndex); i++) {
      if (nums[i] > nums[i + 1]) {

        const temp = nums[i + 1];
        nums[i + 1] = nums[i];
        nums[i] = temp;

        swapOccurred = true;

      }
    }

    lastIndex--;
  }

  return nums;
}

// unit tests
// do not modify the below code
test("bubble sort", function () {
  const nums = [10, 5, 3, 8, 2, 6, 4, 7, 9, 1];
  const sortedNums = bubbleSort(nums);
  expect(sortedNums).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});
