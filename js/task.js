let a = 10;
let b = 5;

let sum = a + b;
let difference = a - b;

console.log(sum);
console.log(difference);

let title = 'Название задачи';

if (title === '') {
    console.log('Названия задачи не указано');
} else {
    console.log('Название задачи:', title);
}

let tasks = 3;

if (tasks === 0) {
    console.log('Список пуст');
} else if (tasks <= 3) {
    console.log('Немного задач');
} else {
    console.log('Много задач');
}