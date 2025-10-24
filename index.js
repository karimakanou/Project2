document.getElementById("result").innerHTML = "result";

function calculate_total(bill, tip_percent)
{
  return (Number(bill) + (bill * tip_percent / 100));
}

const form = document.getElementById('input');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  bill = form.querySelector('input[name="bill"]');
  tip_percentage = form.querySelector('input[name="tip"]');
 
  document.getElementById("result").innerHTML = "total bill = " + calculate_total(bill.value, tip_percentage.value);
});
