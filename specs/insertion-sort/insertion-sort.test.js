/*
  Insertion sort!
  
  Be sure to call your function insertionSort!
  
  The idea here is that the beginning of your list is sorted and everything else is assumed to be an unsorted mess.
  The outer loop goes over the whole list, the index of which signifies where the "sorted" part of the list is. The inner
  loop goes over the sorted part of the list and inserts it into the correct position in the array.
  
  Like bubble sort, there's a visualization mechanism available to you. Just call snapshot(myArray) at the beginning of
  your inner loop and it should handle the rest for you!
  
  And you put xdescribe instead of describe if you want to suspend running the unit tests. 
  
  Time Complexities
  Average case: O(n^2) - you'll often have a shuffled array. Most of the time, items will need to be compared against most other items
  Worst Case: O(n^2) - everything has to shift (reverse sorted list)
  Best Case: O(n) - nothing has to shift

  Better than bubble sort because it does substantially less work, so basically O(n^2) with better coefficients
  Why learn insertion sort?
  - It's really helpful sometimes
  - Let's say you know you're getting an array from your database that's mostly sorted
  - Insertion sort is really good for when you have mostly/totally sorted lists
  - You'd use Insertion Sort over Quick or Merge sort because it has a better "best" case, but worse average case
  
  Time: O(n^2)
  Space: O(1)
  Destructive since we're working on the array itself
  Stable - as long as you program it so they stay in order during insertions

*/

function insertionSort(nums) {
  // code goes here
  for (let i = 1; i < nums.length; i++) {

    let numberToInsert = nums[i];
    let j;

    for (j = i - 1; nums[j] > numberToInsert && j >= 0; j--) {
      // Move numbers to right until we perform insert
      nums[j + 1] = nums[j];
    }

    // Perform the insert
    nums[j + 1] = numberToInsert;
  }
}

// unit tests
// do not modify the below code
test.skip("insertion sort", function () {
  const nums = [10, 5, 3, 8, 2, 6, 4, 7, 9, 1];
  insertionSort(nums);
  expect(nums).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});
