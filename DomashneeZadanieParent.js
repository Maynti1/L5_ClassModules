class DomashneeZadanie {
  #tema;
  #srokSdachi;
  #isSdan;

  constructor(tema = "Без темы", srokSdachi = "Не указано", isSdan = false) {
    this.#tema = tema;
    this.#srokSdachi = srokSdachi;
    this.#isSdan = isSdan;
  }

  get tema() {
    return this.#tema;
  }

  set tema(value) {
    if (value && value.trim() !== "") {
      this.#tema = value;
    }
  }

  get srokSdachi() {
    return this.#srokSdachi;
  }

  set srokSdachi(value) {
    if (value && value.trim() !== "") {
      this.#srokSdachi = value;
    }
  }

  get isSdan() {
    return this.#isSdan;
  }

  set isSdan(value) {
    this.#isSdan = value;
  }

  show() {
    console.log("Домашнее задание:");
    console.log("Тема: " + this.#tema);
    console.log("Срок сдачи: " + this.#srokSdachi);
    console.log("Сдано: " + (this.#isSdan ? "Да" : "Нет"));
  }

  delete() {
    this.#tema = "удалено";
    this.#srokSdachi = "удалено";
    this.#isSdan = false;
    console.log("Домашнее задание удалено");
  }

  copy() {
    return this;
  }

  #otmetitKakSdan() {
    this.#isSdan = true;
  }

  increaseDeadline(days) {
    this.#prolongDeadline(days);
  }

  #prolongDeadline(days) {
    this.#srokSdachi += ` +${days} дней`;
  }

  static clone(zadanie) {
    return new DomashneeZadanie(zadanie.tema, zadanie.srokSdachi, zadanie.isSdan);
  }
}
export { DomashneeZadanie };
