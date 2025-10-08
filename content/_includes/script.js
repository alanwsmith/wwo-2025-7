function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function setProp(key, value) {
  document.documentElement.style.setProperty(
    key,
    value,
  );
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
    setProp("--sub-color-light", `lch(20% ${c} ${h})`);
    setProp("--sub-color-dark", `lch(85% ${c} ${h})`);
    setProp("--time", "0ms");
    await sleep(100);
    setProp("--sub-top", `${startTop}vh`);
    setProp("--sub-left", "130vw");
    await sleep(100);
    setProp("--time", `${time}ms`);
    await sleep(100);
    setProp("--sub-top", `${endTop}vh`);
    setProp("--sub-left", "-50vw");
    await sleep(time + 200);
    this.moveSub();
  }
};
