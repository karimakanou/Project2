
function palindrome(num) {
  let str = String(num);
  let len = str.length;
   for (let index = 0; index < str.length / 2; index++)
  {
    if (str.charAt(index) != str.charAt(len - 1 - index))
      return (false);
  }
  return (true);
}

const form = document.getElementById('form');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  input = form.querySelector('input[type="number"]');
  if (String(input.value) == "")
    document.getElementById("result").innerHTML = "error: empty";
  else
    document.getElementById("result").innerHTML = String(input.value) + (palindrome(input.value) ? " is" : " is not") + " a palindrome";
});
