document.addEventListener('DOMContentLoaded', () => {
    const birthday = new Date("September 21, 2025 00:00:00").getTime();
  
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = birthday - now;
  
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
      document.getElementById("days").innerText = days.toString().padStart(2, '0');
      document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
      document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
      document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
  
      if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "<h2>Happy Birthday My Love ❤️</h2>";
        confettiExplosion();
      }
    }, 1000);
  
    function confettiExplosion() {
      confetti({
        particleCount: 200,
        spread: 180,
        origin: { y: 0.6 }
      });
    }
  });
  