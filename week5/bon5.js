const input = document.querySelector(`#favchap`);
const button = document.querySelector(`button`);
const list = document.querySelector("list");

let chaptersArray = document.createElement(`li`);

chaptersArray. array.forEach(chapter => {
    displayList(chapter);

});

button.addEventListener('click', () => {
  if (input.value != '') {  
    displayList(input.value); 
    chaptersArray.push(input.value);  
    setChapterList(); 
    input.value = ''; 
    input.focus(); 
  }
});