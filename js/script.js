let records = [];

let foodInput = document.getElementById("foodInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("list");
let count = document.getElementById("count");

window.onload = function () {
    const saved = localStorage.getItem("foodRecords");
    if (saved) {
        records = JSON.parse(saved);
    }
    render();
};

addBtn.addEventListener("click",function(){
    let food = foodInput.value.trim();

    if(food === ""){
        alert("食事内容を入力してください");
        return;
    }

let today = new Date().toISOString().split("T")[0];

let record = {
    date: today,
    food: food
};

records.push(record);
save();
render();

foodInput.value = "";
});

function render(){
    list.innerHTML = "";

    records.forEach(function(record,index){
        let li = document.createElement("li");
        li.textContent = `${record.date}：${record.food}`;

        let delBtn = document.createElement("button");
        delBtn.textContent = "削除";
        delBtn.className = "delete-btn";
        delBtn.onclick = function () {
        records.splice(index, 1);
        save();
        render();
    };
    li.appendChild(delBtn);
    list.appendChild(li);
    });

    count.textContent = `記録件数：${records.length}件`;
}

function save(){
    localStorage.setItem("foodRecords", JSON.stringify(records));
}