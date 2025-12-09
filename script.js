let btn = document.getElementById("button");
async function dataImport() {
  try {
    let data = await fetch("https://fakestoreapi.com/products");
    let response = await data.json();
    let filtered = response.map((products) => ({
      title: products.title,
      price: products.price,
    }));
    btn.addEventListener("click", () => {
      //   let index = filtered;
      //   click = index++;
      filtered.forEach((products) => {
        let span = document.createElement("span");
        let p = document.createElement("p");
        document.body.appendChild(span);
        document.body.appendChild(p);
        span.textContent = products.title;
        p.textContent = products.price;
      });
    });
  } catch (error) {
    console.log("error");
  }
}
// ${number}

dataImport();
