// Print to the console
console.log("Hello, World!");

// Also ensure the page displays it (in case HTML is changed later)
const greetingEl = document.getElementById("greeting");
if (greetingEl) {
//   greetingEl.textContent = "Hello, World!";  
}

// Optional: change greeting when button is clicked
const btn = document.getElementById("changeBtn");
btn?.addEventListener("click", () => {
  const names = ["hello world"];
  const next = names[Math.floor(Math.random() * names.length)];
  greetingEl.textContent = next;
  console.log("Greeting changed to:", next);
});