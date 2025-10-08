function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
window.PageContent = class {
  bittyInit() {
    this.moveSub();
  }

  async moveSub() {
    const startTop = randInt(0, 40);
    const endTop = randInt(0, 40);
    const time = randInt(2000, 8000);
    const c = randInt(10, 120);
    const h = randInt(0, 360);
    document.documentElement.style.setProperty(
      "--sub-color-light",
      `lch(20% ${c} ${h})`,
    );
    document.documentElement.style.setProperty(
      "--sub-color-dark",
      `lch(85% ${c} ${h})`,
    );
    document.documentElement.style.setProperty("--time", "0ms");
    await sleep(100);
    document.documentElement.style.setProperty("--sub-top", `${startTop}vh`);
    document.documentElement.style.setProperty("--sub-left", "130vw");
    await sleep(100);
    document.documentElement.style.setProperty("--time", `${time}ms`);
    await sleep(100);
    document.documentElement.style.setProperty("--sub-top", `${endTop}vh`);
    document.documentElement.style.setProperty("--sub-left", "-50vw");
    await sleep(time + 200);
    this.moveSub();
  }
};
