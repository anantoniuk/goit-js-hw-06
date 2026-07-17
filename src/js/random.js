const randomNumber = (min, max) => {
  const num = Math.round(Math.random() * (max - min) + min);
  return num;
};

const randomColorRGB = () => {
  let colorArr = [];
  for (let i = 0; i < 3; i++) {
    const num = randomNumber(0, 255);
    colorArr.push(num);
  }
  return `rgb(${colorArr[0]} ${colorArr[1]} ${colorArr[2]})`;
};

const randomItem = (arr) => {
  const randomItemIndex = randomNumber(0, arr.length - 1);
  return arr[randomItemIndex];
};

export { randomNumber, randomColorRGB, randomItem };
