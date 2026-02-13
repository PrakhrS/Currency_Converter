

const baseUrl = "https://latest.currency-api.pages.dev/v1/currencies"

let dropdown = document.querySelectorAll(".select-container select")

const convertBtn = document.querySelector(".convert-btn")
const swapBtn = document.querySelector(".swap-btn")

let from = document.querySelector(".from")
let to = document.querySelector(".to")

const msg = document.querySelector(".val")

const amountInput = document.querySelector(".amount")


for(let select of dropdown){
    for (let country in countryList) {
        let option = document.createElement('option')
        option.innerText = country
        option.value = country
        if(select.className === 'from' && country === 'USD'){
            option.selected = true
        } else if(select.className === 'to' && country === 'INR'){
            option.selected = true
        }
        select.append(option)
    } 
}



convertBtn.addEventListener("click", async() =>{
    
    let amt = parseFloat(amountInput.value)
    if(isNaN(amt)|| amt <= 0) amt = 1

    const fromVal = from.value
    const toVal = to.value
    
    const url = `${baseUrl}/${fromVal.toLowerCase()}.json`
    
    try {
        msg.innerText = "Converting..."
        let response = await fetch(url)
        let data = await response.json()
        let rate =(data[fromVal.toLowerCase()][toVal.toLowerCase()]);
        let finalAmount = (amt * rate).toFixed(2)
        msg.innerText = `${amt} ${fromVal} = ${finalAmount} ${toVal}`
        
    } catch (error) {
        msg.innerText = "Conversion failed. Check internet/API."
        console.error(err);
        
    }
})

swapBtn.addEventListener("click", () => {
    [from.value, to.value] = [to.value, from.value]
    convertBtn.click()
})