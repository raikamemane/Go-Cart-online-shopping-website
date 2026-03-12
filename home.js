let products = [];

function fetchData() {
    fetch("https://dummyjson.com/products")
        .then((res) => {
            return res.json();
        })
        .then((val) => {
            products = val.products;
            console.log(products);
            localStorage.setItem("products", JSON.stringify(products));
            fetchProduct(products);
        });
}

// Fetch products
function fetchProduct(product) {
    let output = "";
    product.map((v) => {
        let fullStars = Math.floor(v.rating);
        let halfStar = v.rating % 1 >= 0.5 ? 1 : 0;
        let stars = "⭐".repeat(fullStars);
        if (halfStar) stars += "⭐";

        output += `
        <div class="container">
            <img src="${v.images[0]}" />
            <h2><i>${v.title}</i></h2>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap: wrap;">
                <h3><b>🏷️ Price: ${v.price}</b></h3>
                <h4><b>Discount %: ${v.discountPercentage}</b></h4>
                <h5><b>Rating:</b> 
                    <span style="font-size:22px; color:gold;">${stars}</span>
                </h5>
                <div>
                    <button class="view" onclick="viewMore(${v.id})">View more</button>
                </div>
            </div>
        </div>
        `;
    });
    document.getElementById("containerBox").innerHTML = output;
}

// Search functionality
document.getElementById("searchProduct").addEventListener("input", function (e) {
    let searchTerm = e.target.value.toLowerCase();
    
    let filteredProduct = products.filter((val) => {
        return (
            val.title.toLowerCase().includes(searchTerm) ||
            val.category.toLowerCase().includes(searchTerm)
        );
    });
    fetchProduct(filteredProduct);
});

// View more function
function viewMore(productId) {
    console.log(productId);
    localStorage.setItem("productId", productId);
    window.location.href = "viewmore.html";
}

// Initialize
fetchData();
