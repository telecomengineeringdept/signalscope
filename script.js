function getSignal() {
    return Math.floor(Math.random() * (-60 + 110) - 110);
  }
  
  function getLatency() {
    return Math.floor(Math.random() * (30 - 80) + 80);
  }
  
  function getStatus(value) {
    if (value > -70) return "Excellent";
    if (value > -90) return "Good";
    return "Weak";
  }
  
  function getColor(value) {
    if (value > -70) return "lime";
    if (value > -90) return "yellow";
    return "red";
  }
  
  /* CREATE BARS */
  function createBars(id) {
    let container = document.getElementById(id);
    container.innerHTML = "";
  
    for (let i = 0; i < 5; i++) {
      let bar = document.createElement("div");
      bar.classList.add("bar");
      container.appendChild(bar);
    }
  }
  
  /* UPDATE BARS */
  function updateBars(id, signal) {
    let bars = document.getElementById(id).children;
  
    let strength = Math.floor((signal + 110) / 10); // convert to 0–5
  
    for (let i = 0; i < bars.length; i++) {
      if (i < strength) {
        bars[i].classList.add("active");
      } else {
        bars[i].classList.remove("active");
      }
    }
  }
  
  /* INIT BARS */
  createBars("bars-mtn");
  createBars("bars-airtel");
  createBars("bars-glo");
  
  function update() {
    let mtn = getSignal();
    let airtel = getSignal();
    let glo = getSignal();
  
    let mtnMs = getLatency();
    let airtelMs = getLatency();
    let gloMs = getLatency();
  
    document.getElementById("mtn").innerText =
      mtn + " dBm (" + getStatus(mtn) + ")";
    document.getElementById("airtel").innerText =
      airtel + " dBm (" + getStatus(airtel) + ")";
    document.getElementById("glo").innerText =
      glo + " dBm (" + getStatus(glo) + ")";
  
    document.getElementById("mtn-ms").innerText = mtnMs + " ms";
    document.getElementById("airtel-ms").innerText = airtelMs + " ms";
    document.getElementById("glo-ms").innerText = gloMs + " ms";
  
    updateBars("bars-mtn", mtn);
    updateBars("bars-airtel", airtel);
    updateBars("bars-glo", glo);
  
    let best = Math.max(mtn, airtel, glo);
  
    let name = "MTN";
    if (best === airtel) name = "Airtel";
    if (best === glo) name = "Glo";
  
    document.getElementById("bestNetwork").innerText = "Best: " + name;
    document.getElementById("signalValue").innerText = best + " dBm";
  
    let circle = document.getElementById("signalCircle");
  
    let percent = (best + 110) / 60;
    let degrees = percent * 360;
  
    let color = getColor(best);
  
    circle.style.background =
      `conic-gradient(${color} ${degrees}deg, #222 ${degrees}deg)`;
  
    circle.style.boxShadow = `0 0 20px ${color}`;
  }
  
  setInterval(update, 2000);