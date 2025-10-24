document.getElementById("result").innerHTML = "result";

function reverse(str)
{
  return (str.split("").reverse().join(""));
}

const form = document.getElementById('form');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  input = form.querySelector('input[type="text"]');
  let str = input.value;
  if (str == "")
    document.getElementById("result").innerHTML = "error: empty";
  else
    document.getElementById("result").innerHTML = str + " reversed: \"" +  reverse(str) + "\"";

})
