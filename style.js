function order(productName) {

    let phone = "254793009575";

    let message = "Hello Herbal Shop! I want to order " + productName;

    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}
