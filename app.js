const input = document.querySelector("#input-article");
const resultDiv = document.querySelector("#result");
const copyBtn = document.querySelector("#copyBtn");
input.value = "";
input.focus();

resultDiv.textContent = "HTML will appear here ...";

input.addEventListener("input", function (event) {
  resultDiv.innerHTML = "";
  const chars = [...input.value];
  const articleHTML = converter(chars);
  resultDiv.appendChild(articleHTML);
  if (input.value == "") {
    articleHTML.textContent = "HTML will appear here ...";
  }
});

copyBtn.addEventListener("click", () => {
  copyToClipboard(resultDiv.textContent);
});

function converter(chars = [""]) {
  const article = document.createElement("article");
  const articleEntryPara = document.createElement("p");
  articleEntryPara.textContent = "<article>";
  article.appendChild(articleEntryPara);

  let str = "";
  let i = 0;

  while (i < chars.length) {
    str = "";

    for (; ; i++) {
      if (i >= chars.length) {
        // if end of article reached
        const para = document.createElement("p");
        para.textContent = `<p>${str}</p>`;
        article.appendChild(para);
        break;
      }

      if (chars[i] != "\n") {
        str += chars[i];
      } else {
        if (chars[i + 1] == "\n") {
          const para = document.createElement("p");
          para.textContent = `<p>${str}</p>`;
          article.appendChild(para);
          str = "";

          while (chars[i + 1] == "\n" && i < chars.length) i++;
        } else {
          str += `<br>`;
        }
      }
    }
  }

  const articleExitPara = document.createElement("p");
  articleExitPara.textContent = "</article>";
  article.appendChild(articleExitPara);

  return article;
}

function copyToClipboard(str = [""]) {
  let newStr = "";
  for (let i = 0; i < str.length; i++) {
    newStr += str[i];
    if (str[i] + str[i + 1] == "><") newStr += "\n";
  }

  navigator.clipboard.writeText(newStr);
  copyBtn.style.backgroundColor = "transparent";
  copyBtn.style.color = "black";
  copyBtn.style.border = "none";
  copyBtn.textContent = "Copied";
  setTimeout(() => {
    copyBtn.style.backgroundColor = "#2a7cce";
    copyBtn.style.color = "white";
    copyBtn.style.border = "1px solid rgb(0, 80, 109)";
    copyBtn.textContent = "Copy HTML";
  }, 2000);
}
