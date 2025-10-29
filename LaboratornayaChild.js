import { DomashneeZadanie } from './DomashneeZadanieParent.js';

class Laboratornaya extends DomashneeZadanie {
  #nomer;

  constructor(tema = "Лабораторная", srokSdachi = "Не указано", isSdan = false, nomer = 1) {
    super(tema, srokSdachi, isSdan);
    this.#nomer = nomer;
  }

  get nomer() {
    return this.#nomer;
  }

  set nomer(value) {
    this.#nomer = value;
  }

  show() {
    console.log("Лабораторная работа:");
    console.log("Номер: " + this.#nomer);
    console.log("Тема: " + this.tema);
    console.log("Срок сдачи: " + this.srokSdachi);
    console.log("Сдано: " + (this.isSdan ? "Да" : "Нет"));
  }
  delete() {
    this.#nomer = null;
    super.delete();
  }
  copy() {
    return this;
  }
  static clone(lab) {
    return new Laboratornaya(lab.tema, lab.srokSdachi, lab.isSdan, lab.nomer);
  }
}

export { Laboratornaya };
