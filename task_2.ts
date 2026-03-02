// Function to check whether a number reads same forward and backward
function checkSameNumber(numInput: number): boolean {

  let workingValue: number = numInput;
  let digitValue: number;
  let reversedNumber: number = 0;

  // Reverse the number using loop
  while (workingValue !== 0) {
    digitValue = workingValue % 10;
    reversedNumber = reversedNumber * 10 + digitValue;
    workingValue = Math.floor(workingValue / 10);
  }

  return reversedNumber === numInput;
}


// Display heading message
console.log("Numbers that remain same after reversing between 1 and 100:");

// Loop through 1 to 100
for (let counter: number = 1; counter <= 100; counter++) {

  if (checkSameNumber(counter)) {
    console.log("Match Found ->", counter);
  }

}