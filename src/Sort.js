import { range, shuffle } from "lodash";
import { App, clear, done, snapshot } from "./sort-visualizer";

import "./sort.css";

function sort(nums) {
  // do cool stuff here

  // call snapshot any time you do anything to the array
  // it's okay if you call it with duplicate value array,
  // it will deduplicate for you
  let swapped = false;
  let lastIndex = nums.length - 1;
  do {
    swapped = false;
    for (let i = 0; i < lastIndex; i++) {
      if (nums[i] > nums[i + 1]) {
        snapshot(nums);
        const temp = nums[i];
        nums[i] = nums[i + 1];
        nums[i + 1] = temp;

        swapped = true;
      }
    }
    lastIndex--;
  } while (swapped)
  snapshot(nums);
}

export default function SortComponent() {
  clear();
  sort(shuffle(range(100)));
  done();
  return <App />;
}
