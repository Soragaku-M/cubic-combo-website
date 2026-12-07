// Let's have all this stuff in a closure because these names are very susceptible to collision
"use strict";
(function() {
    var zp0 = 0;
    var zp1 = 0;
    var zp2 = 0;
    var zp3 = 0;
    var prestigee = 0;

    function increment() {
        zp0++;
        document.getElementById("zipPoints0").innerHTML = zp0;
    }

    function convert() {
        if (zp0 >= 10) {
            if (zp1 >= 10) {
                if (zp2 >= 10) {
                    zp2 -= 10;
                    zp3++;
                    document.getElementById("zipPoints2").innerHTML = zp2;
                    document.getElementById("zipPoints3").innerHTML = zp3;
                } else {
                    zp1 -= 10;
                    zp2++;
                    document.getElementById("zipPoints1").innerHTML = zp1;
                    document.getElementById("zipPoints2").innerHTML = zp2;
                }
            } else {
                zp0 -= 10;
                zp1++;
                document.getElementById("zipPoints0").innerHTML = zp0;
                document.getElementById("zipPoints1").innerHTML = zp1;
            }
        }
    }

    function prestige() {
        if (zp2 > 0) {
            zp0 = 0;
            zp1 = 0;
            zp2 = 0;
            zp3 = 0;
            prestigee += 100;
            document.getElementById("zipPoints0").innerHTML = 0;
            document.getElementById("zipPoints1").innerHTML = 0;
            document.getElementById("zipPoints2").innerHTML = 0;
            document.getElementById("zipPoints3").innerHTML = 0;
        }
    }

    function tab(numbr) {
        document.getElementById("zipPointsTab0").style.display = "none";
        document.getElementById("zipPointsTab4").style.display = "none";
        document.getElementById("zipPointsTab" + numbr).style.display = "inline-block";
    }
        
    function buttoncheck() {
        if (zp2 > 0) {
            document.getElementById("zipPointsPrestige").innerHTML = "Prestige for 100 ZP";
        } else {
            document.getElementById("zipPointsPrestige").innerHTML = "You need a ^2 before you can prestige!";
        }
    }
    
    document.getElementById("zipPointsTab0").addEventListener("click", () => tab(0));
    document.getElementById("zipPointsTab4").addEventListener("click", () => tab(4));
    document.getElementById("zipPointsIncrement").addEventListener("click", increment);
    document.getElementById("zipPointsConvert").addEventListener("click", convert);
    document.getElementById("zipPointsPrestige").addEventListener("click", prestige);
    setInterval(buttoncheck, 50);
})()