let productsData = [
    { id: 1, name: "redmi", desc: "this is redmi mobile", price: 20000 },
    { id: 2, name: "realme", desc: "this is realme mobile", price: 40000 },
    { id: 3, name: "nokia", desc: "this is nokia mobile", price: 10000 },
    { id: 4, name: "jio", desc: "this is jio mobile", price: 50000 },
    { id: 5, name: "oppo", desc: "this is oppo mobile", price: 34000 },
    { id: 6, name: "oneplus", desc: "this is onep mobile", price: 15000 },
]

let container = document.getElementById('container')
let cart = []

function data(products){
    container.innerHTML = ""
    let a = products.map((item)=>{
       return `
         <div id="card">
            <h1>${item.name}</h1>
            <p>${item.desc}</p>
            <mark>${item.price}</mark><br><br>
            <button onclick="add(${item.id})">addproduct</button>
        </div>
        `
    })
     container.innerHTML += a.join('')
}
data(productsData)

//filter

function filterD(){
    let search = document.getElementById('input').value.toLowerCase();
    let tempData = productsData.filter(item=>item.name.toLowerCase().includes(search))
    data(tempData)
}

function add(product){
    let tempData = productsData.find(item=>item.id == product)
    alert(`${tempData.id} is added`)
    cart.push(tempData)
    totalBill()
    document.getElementById('cart').innerHTML = cart.length
}

function totalBill(){
    let sum = cart.reduce((acc,value)=>acc+value.price,0);
    document.getElementById('tb').innerHTML = sum
}
