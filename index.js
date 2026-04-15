 window.onload = function () {
        var $ = function (e) {
          return document.querySelector(e);
        };

        var setSubColor = function (c) {
          $("#human-head").style.fill = c;
          $("#human-body").style.stroke = c;
        };

        var setColor = function (e, c) {
          e.style.backgroundColor = c;
        };

        var redLamp = $("#red");
        var oraLamp = $("#orange");
        var greLamp = $("#green");
        var timerNum = $("#timer-num");
        var carImage = $(".car-image");

        var green = "#00ff00";
        var orange = " #ffc400";
        var red = "#ff0000";
        var gDim = "#0c350c";
        var oDim = "#36361a";
        var rDim = "#330f0f";

        var gOn = new isOn();
        var oOn = new isOn();
        var rOn = new isOn();

        var controlCar = function(canMove) {
          if (canMove) {
            carImage.classList.add("moving");
          } else {
            carImage.classList.remove("moving");
          }
        };

        function check(n) {
          n = parseInt(n);
          while (isNaN(n)) {
            n = parseInt(prompt("enter a valid number!"));
          }
          return Math.floor(n);
        }

        var redTimer = check(8);
        var oraTimer = check(4);
        var greTimer = check(8);

        var totalTime = greTimer + oraTimer + redTimer;
        var timeCount = greTimer;

        if (greTimer && oraTimer && redTimer) {
          var i = 1;
          var intr = setInterval(function () {
            if (i <= greTimer) {
              if (rOn.getOn()) {
                timeCount = greTimer;
              }
              oOn.setOn(false);
              rOn.setOn(false);
              gOn.setOn(true);
              timerNum.innerHTML = timeCount--;

              setColor(oraLamp, oDim);
              setColor(redLamp, rDim);
              setColor(greLamp, green);
              setSubColor("red");
              controlCar(true);
            } else if (i > greTimer && i <= greTimer + oraTimer) {
              if (gOn.getOn()) {
                timeCount = oraTimer;
              }

              gOn.setOn(false);
              rOn.setOn(false);
              oOn.setOn(true);

              timerNum.innerHTML = timeCount--;

              setColor(greLamp, gDim);
              setColor(redLamp, rDim);
              setColor(oraLamp, orange);
              setSubColor("red");
              controlCar(false);
            } else {
              if (oOn.getOn()) {
                timeCount = redTimer;
              }

              gOn.setOn(false);
              oOn.setOn(false);
              rOn.setOn(true);

              timerNum.innerHTML = timeCount--;

              setColor(oraLamp, oDim);
              setColor(greLamp, gDim);
              setColor(redLamp, red);
              setSubColor("green");
              controlCar(false);
            }
            i++;
            if (i - 1 >= totalTime) i = 0;
          }, 1000);
        } else {
          alert("error, don't input 0");
        }
      };

      var isOn = function () {
        this.on = false;
        this.setOn = function (b) {
          this.on = b;
        };
        this.getOn = function () {
          return this.on;
        };
      };