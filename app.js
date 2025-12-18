let btn = document.getElementById("submitbutton");

btn.addEventListener("click", function () {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let description = document.getElementById("description").value;
    let category = document.getElementById("category").value;
    let rating = document.getElementById("rating").value;
    let warranty = document.getElementById("warranty").value;
    let company = document.getElementById("company").value;
    let policy = document.getElementById("policy").value;

    document.getElementById("productname").innerText = name || "Product Name";
    document.getElementById("productprice").innerText = price || "Product Price";
    document.getElementById("productdescription").innerText = description || "Product Description";
    document.getElementById("productcategory").innerText = category || "Product Category";
    document.getElementById("productrating").innerText = rating || "Product Rating";
    document.getElementById("productwarranty").innerText = warranty || "Product Warranty";
    document.getElementById("productcompany").innerText = company || "Product Company";
    document.getElementById("productpolicy").innerText = policy || "Product Return Policy";

    const photoInput = document.getElementById("image");
    const productImage = document.getElementById("productimage");

    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            productImage.src = e.target.result;
        };
        reader.readAsDataURL(photoInput.files[0]);
    }
});
