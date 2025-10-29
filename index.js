import { Laboratornaya } from './LaboratornayaChild.js';

const labs = [
  new Laboratornaya("ООП и классы", "2025-10-30", false, 3),
  new Laboratornaya("Асинхронность в JS", "2025-11-05", true, 4)
];

console.log("Лабораторные работы");
labs[0].show();
console.log("");
labs[1].show();

console.log("");
console.log("Тема первой работы: " + labs[0].tema);
console.log("Сдана ли: " + labs[0].isSdan);

console.log("");
console.log("Меняем свойства первой работы:");
labs[0].tema = "Наследование и инкапсуляция";
labs[0].isSdan = true;
labs[0].show();

console.log("");
console.log("Создаем копию:");
const clonedLab = Laboratornaya.clone(labs[0]);
clonedLab.show();
console.log("Это один и тот же объект? " + (labs[0] === clonedLab));

document.getElementById('output').innerHTML = `
  <p>Создано 2 лабораторные работы:</p>
  <ul>
    <li>${labs[0].tema} (${labs[0].srokSdachi}, ${labs[0].isSdan ? "сдана" : "не сдана"})</li>
    <li>${labs[1].tema} (${labs[1].srokSdachi}, ${labs[1].isSdan ? "сдана" : "не сдана"})</li>
  </ul>
`;
