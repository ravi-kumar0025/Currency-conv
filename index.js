const currUrl="https://currencyrateapi.com/api/convert?base_currency=";
let selects=document.querySelectorAll(".elem");
let fromImg = document.querySelector("#from img");
let toImg = document.querySelector("#to img");
let out =document.querySelector("#out");
let btn=document.querySelector("#btn");

selects.forEach((select)=>{
    for(curr in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=curr;
        newOption.value=curr;
        if(select.id=="s1" && curr=="INR")  
            newOption.selected="selected";
        if(select.id=="s2" && curr=="USD")  
            newOption.selected="selected";
        select.appendChild(newOption);
    }
    select.addEventListener("change",()=>{
        let c1=select.value;
        // console.log(c1);
        let newImg1=`https://flagsapi.com/${countryList[c1]}/flat/64.png`
        if(select.id=="s1") fromImg.src=newImg1;
        else toImg.src=newImg1;
    })
})


const updateExchangeRate = async () => {
    let amount = document.querySelector("#controls input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) { 
        amtVal = 1;
      amount.value = "1";
    }
    const URL = `${currUrl}${selects[0].value}&codes=${selects[1].value}&amount=1`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate =data.result[`${selects[1].value}`];
    let finalAmount = amtVal * rate;
    out.innerText = `${amtVal} ${selects[0].value} = ${finalAmount} ${selects[1].value}`;
  };
  
  btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
  });
