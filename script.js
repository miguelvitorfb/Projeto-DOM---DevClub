const convertButton = document.getElementById("btConverter")
const currencySelect = document.getElementById("currency-select")

async function convertValues () {
    const inCurrency = document.getElementById("inCurrency").value;
    const outReal = document.getElementById("outReal")
    const outDolar = document.getElementById("outDolar")

    const data = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL,GBP-BRL").then( res => res.json())
    console.log(data)

    const dolarToday = data.USDBRL.high
    const euroToday = data.EURBRL.high
    const btcToday = data.BTCBRL.high
    const libraToday = data.GBPBRL.high

    outReal.innerHTML = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(inCurrency)

    if (currencySelect.value == "dolar") {
        outDolar.innerHTML = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(inCurrency / dolarToday)
    }
    if (currencySelect.value == "euro") {
        outDolar.innerHTML = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(inCurrency / euroToday)
    }
    if (currencySelect.value == "btc") {
        outDolar.innerHTML = `R$ ${(inCurrency / btcToday).toFixed(8)}`
    }
    if (currencySelect.value == "libra") {
        outDolar.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inCurrency / libraToday);
    }
}

function changeCurrency() {

    const outCurrencyName = document.getElementById("out-currency-name")
    const outImgCurrency = document.getElementById("outImgCurrency")

    if (currencySelect.value == "dolar") {
        outCurrencyName.innerHTML = "Dólar Americano"
        outImgCurrency.src = "./assets/usa.png"
    }
    if (currencySelect.value == "euro") {
        outCurrencyName.innerHTML = "Euro"
        outImgCurrency.src = "./assets/euro.png"
    }
    if (currencySelect.value == "btc") {
        outCurrencyName.innerHTML = "Bitcoin"
        outImgCurrency.src = "./assets/btc.png"
    }
     if (currencySelect.value == "libra") {
        outCurrencyName.innerHTML = "Libra"
        outImgCurrency.src = "./assets/libra2.png"
    }

    convertValues()
}
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)