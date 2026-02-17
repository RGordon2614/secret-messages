const { hash } = window.location;

const message = atob(hash.replace("#", ""));

if (message) {
  document.querySelector("#message-form").classList.add("hide");
  document.querySelector("#message-show").classList.remove("hide");

  document.querySelector("h1").innerHTML = message;
}

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();

  const messageInput = document.querySelector("#message-input");
  const encryptedMessage = btoa(messageInput.value);
  const linkInput = document.querySelector("#link-input");
  linkInput.value = `${window.location}#${encryptedMessage}`;
  linkInput.select();

  document.querySelector("#link-form").classList.remove("hide");
  document.querySelector("#message-form").classList.add("hide");
});
