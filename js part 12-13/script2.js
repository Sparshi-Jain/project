let btn = document.querySelector("button");

btn.addEventListener("click", async () => {

    let searchText = document.querySelector("input").value;

    let url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${searchText}&search_simple=1&action=process&json=1`;

    let products = await getfacts(url);
    show(products);
});

async function getfacts(url) {
    try {
        let res = await axios.get(url);
        return res.data.products;   // IMPORTANT: products (array)
    } catch (e) {
        console.log("error:", e);
        return null;
    }
}

function show(products) {
    let list = document.querySelector("#list");
    list.innerHTML = "";

    if (!products || products.length === 0) {
        list.innerText = "No data found";
        return;
    }

    for (let product of products) {  // show first 5
        let li = document.createElement("li");
        li.innerText = product.product_name || "No name available";
        list.appendChild(li);
    }
}
