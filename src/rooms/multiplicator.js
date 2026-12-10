function multiplicator_calculate(){
  
var a1 = document.getElementById("multiplicator_1").value.split("");
var a2 = document.getElementById("multiplicator_2").value.split("");
var out = new Array(a1.length+a2.length).fill(0);

for(let i=a2.length-1; i>-1; i--) for(let j=0; j<a1.length; j++) {console.log(i+";"+j+";"+out[i+j]); out[i+j+1] += Number(a1[j])*Number(a2[i]);}

for(let i=out.length-1; i>0; i--) if(out[i]>9) {out[i-1] += Math.floor(out[i]/10); out[i] = out[i]%10;}
if(out[0]==0) out.shift();
  
document.getElementById("multiplicator_result").innerText = out.join("");
  
}
