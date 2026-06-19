let userinput = document.getElementById('inputuser')
let setbtn = document.getElementById('setbtn')
let userlist = document.getElementById('userlist')
console.log(userinput);


setbtn.addEventListener('click',function () {
    console.log(userinput.value);

    if(!userinput.value) return alert('Please enter your value')


    let list = ` <div class="line">
    <li>${userinput.value}</li>
    
    <button onclick="updateTodo(this)" class="edit"><i class="fa-regular fa-pen-to-square"></i></button>
    <button onclick="deleteTodo(this)" class="bin " ><i class="fa-regular fa-trash-can"></i></button>
    
    </div>
    `
    userlist.innerHTML += list

    userinput.value = ""
    
})

function deleteTodo(abc) {
    // 2 سیکنڈ (2000ms) کے بعد ڈیلیٹ کرے گا
        abc.parentElement.remove();

    setTimeout(() => {
        alert('Item deleted successfully!');
    }, 100);
}


// function deleteTodo(abc) {
//     abc.parentElement.remove()
//     alert('value deleted')
// }

function updateTodo(ele) {
    let nextvalue = ele.previousElementSibling.innerText
    let editvalue = prompt('Enter your eddition' , nextvalue )
    ele.previousElementSibling.innerText = editvalue
}