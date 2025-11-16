const goods = [
  { name: "Alice Johnson", status: "Active", department: "Engineering" },
  { name: "Bob Smith", status: "Inactive", department: "Marketing" },
  { name: "Charlie Davis", status: "Active", department: "Finance" },
  { name: "Diana Lee", status: "Active", department: "Human Resources" },
  { name: "Ethan Clark", status: "On Leave", department: "Operations" },
  { name: "Fiona White", status: "Active", department: "Engineering" },
  { name: "George Hall", status: "Inactive", department: "Sales" },
  { name: "Hannah Lewis", status: "Active", department: "Customer Support" },
  { name: "Ian Walker", status: "Active", department: "IT" },
  { name: "Julia Roberts", status: "On Leave", department: "Finance" },
  { name: "Kevin Turner", status: "Active", department: "Marketing" },
  { name: "Laura King", status: "Inactive", department: "Operations" },
  { name: "Michael Young", status: "Active", department: "Engineering" },
  { name: "Nina Scott", status: "Active", department: "Sales" },
  { name: "Oliver Adams", status: "On Leave", department: "Human Resources" }
];

goods.forEach(element => {
    if (!document.getElementById("sort-select").innerHTML.includes(`value="${element.department}"`)){
        document.getElementById("sort-select").innerHTML += `<option value="${element.department}">${element.department}</option>`;
    }
});



function loadGoods(sortValue) {
    if (document.getElementById("name").value === ""){

        
        while(document.getElementById("goods-list").firstChild) {
            document.getElementById("goods-list").removeChild(document.getElementById("goods-list").firstChild);
        }
        if (sortValue === "none") {
        filteredgoods = [...goods];
        }
        else {
        filteredgoods = goods.filter((goods) => goods.department === sortValue);
        }
        const goodsList = document.getElementById("goods-list");
        filteredgoods.forEach((goods) => {
        const goodsItem = document.createElement("div");
        goodsItem.className = "goods-item";
        goodsItem.innerHTML = `
            <h3>${goods.name}</h3>
            <p>Status: ${goods.status}</p>
            <p>Department: ${goods.department}</p>
        `;
        goodsList.appendChild(goodsItem);
        });
    }
    else {
        while(document.getElementById("goods-list").firstChild) {
            document.getElementById("goods-list").removeChild(document.getElementById("goods-list").firstChild);
        }
        const searchValue = document.getElementById("name").value.toLowerCase();
        if (sortValue === "none") {
            filteredgoods = goods.filter((goods) => goods.name.toLowerCase().includes(searchValue));
        }
        else {
            filteredgoods = goods.filter((goods) => goods.department === sortValue && goods.name.toLowerCase().includes(searchValue));
        }
        const goodsList = document.getElementById("goods-list");
        filteredgoods.forEach((goods) => {
        const goodsItem = document.createElement("div");
        goodsItem.className = "goods-item";
        goodsItem.innerHTML = `
            <h3>${goods.name}</h3>
            <p>Status: ${goods.status}</p>
            <p>Department: ${goods.department}</p>
        `;
        goodsList.appendChild(goodsItem);
        });
    }
}

document.getElementById("name").addEventListener("input", function () {
    loadGoods(document.getElementById("sort-select").value);
});





document.getElementById("sort-select").addEventListener("change", function () {
    loadGoods(this.value);
});

