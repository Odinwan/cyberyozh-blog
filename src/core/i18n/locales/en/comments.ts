export const comments = {
  page: {
    title: "Comments",
    subtitle: "on “{{title}}”",
    metaTitle: "Comments · {{title}}",
    metaDescription_one: "{{count}} comment on “{{title}}”, and a form to add yours.",
    metaDescription_other: "{{count}} comments on “{{title}}”, and a form to add yours.",
    back: "← Back to the post",
  },
  list: {
    count_one: "{{count}} comment",
    count_other: "{{count}} comments",
  },
  item: {
    yours: "Yours",
    sending: "Sending…",
  },
  form: {
    title: "Leave a comment",
    name: "Name",
    email: "Email",
    body: "Comment",
    submit: "Post comment",
    failed: "The comment was not posted",
  },
  validation: {
    nameTooShort: "At least {{nameMin}} characters",
    nameTooLong: "At most {{nameMax}} characters",
    emailInvalid: "Enter a valid email",
    emailTooLong: "At most {{emailMax}} characters",
    bodyTooShort: "At least {{bodyMin}} characters",
    bodyTooLong: "At most {{bodyMax}} characters",
  },
};
