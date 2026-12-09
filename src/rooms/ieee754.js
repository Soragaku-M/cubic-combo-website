
function calculateIEEE754(){
  
  var a = document.getElementById("ieee754").value;
  var out = "";

  var u = -1023;
  var mantissa;

  if(isNaN(a)) {out = "That is not a number dum dum!"; return;}
  else if(Math.abs(a)==Infinity) {out = "That is "+a+"."; return;}
  else if(Math.abs(a)<2**-1023) mantissa = (a/2**-1023);
  else {
    while(u<1024 && Math.abs(a)>=2**u) {u++;}
    u--;

    mantissa = (a/2**u);
  }

  mantissa = mantissa.toPrecision(100).replace(/0/g," ").trim().replace(/\s/g,"0");
  if(mantissa[0]=='.') mantissa = "0"+mantissa;
  if(mantissa[mantissa.length-1]=='.') mantissa = mantissa.substr(0,mantissa.length-1);
  out = "Number as power of 2: "+mantissa+" * 2^"+u;

  document.getElementById("ieee754_result").innerText = out;
  
}
