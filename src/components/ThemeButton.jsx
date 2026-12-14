"use client"; 

export default function ThemeButton() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.theme = dark ? "dark" : "light";
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Cambiar entre claro y oscuro"
      className="size-11 cursor-pointer rounded-full border-2 text-xl"
    >
      ◐
    </button>
  );
}