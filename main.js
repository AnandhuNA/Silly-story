const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const story = document.querySelector('.story');
const storyText =
  "It was 94 fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then turned into a :insertz: and crawled away. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.";
const insertX = ['Willy the Goblin', 'Big Daddy', 'Father Christmas'];
const insertY = ['the soup kitchen', 'Disneyland', 'the White House'];
const insertZ = ['slug', 'beast', 'goblin'];
function randomValueFromArray(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}
randomize.addEventListener('click', generateStory);

function generateStory() {
  let newStory = storyText;
  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);
  newStory = newStory.replace(/:insertx:/g, xItem);
  newStory = newStory.replace(/:inserty:/g, yItem);
  newStory = newStory.replace(/:insertz:/g, zItem);
  const name = customName.value;
  if (name !== '') {
    newStory = newStory.replace('Bob', name);
  }
  const isUK = document.getElementById('uk').checked;
  if (isUK) {
    const weightInStone = Math.round(300 * 0.0714286) + ' stone';
    const tempInCelsius = Math.round((94 - 32) * 5 / 9) + ' centigrade';
    newStory = newStory.replace('94 fahrenheit', tempInCelsius);
    newStory = newStory.replace('300 pounds', weightInStone);
  }
  story.textContent = newStory;
  story.style.visibility = 'visible';
}
