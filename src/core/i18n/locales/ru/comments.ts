export const comments = {
  page: {
    title: "Комментарии",
    subtitle: "к посту «{{title}}»",
    metaTitle: "Комментарии · {{title}}",
    metaDescription_one: "{{count}} комментарий к посту «{{title}}» и форма, чтобы добавить свой.",
    metaDescription_few: "{{count}} комментария к посту «{{title}}» и форма, чтобы добавить свой.",
    metaDescription_many:
      "{{count}} комментариев к посту «{{title}}» и форма, чтобы добавить свой.",
    metaDescription_other:
      "{{count}} комментария к посту «{{title}}» и форма, чтобы добавить свой.",
    back: "← Вернуться к посту",
  },
  list: {
    count_one: "{{count}} комментарий",
    count_few: "{{count}} комментария",
    count_many: "{{count}} комментариев",
    count_other: "{{count}} комментария",
  },
  item: {
    yours: "Ваш",
    sending: "Отправляется…",
  },
  form: {
    title: "Оставить комментарий",
    name: "Имя",
    email: "Email",
    body: "Комментарий",
    submit: "Отправить",
    failed: "Комментарий не отправлен",
  },
  validation: {
    nameTooShort: "Не короче {{nameMin}} символов",
    nameTooLong: "Не длиннее {{nameMax}} символов",
    emailInvalid: "Введите корректный email",
    emailTooLong: "Не длиннее {{emailMax}} символов",
    bodyTooShort: "Не короче {{bodyMin}} символов",
    bodyTooLong: "Не длиннее {{bodyMax}} символов",
  },
};
