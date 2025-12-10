let btn = document.getElementById("button");
async function dataImport() {
  try {
    let data = await fetch("https://fakestoreapi.com/products");
    let response = await data.json();
    let filtered = response.map((products) => ({
      title: products.title,
      price: products.price,
    }));
    let index = 0;
    btn.addEventListener("click", () => {
      let span = document.createElement("span");
      let p = document.createElement("p");
      document.body.appendChild(span);
      document.body.appendChild(p);
      span.textContent = filtered[index].title;
      p.textContent = filtered[index].price;
      if (index > 20) {
        index = 1;
      } else {
        index++;
      }
    });
  } catch (error) {
    console.log("error");
  }
}
// ${number}
dataImport();
