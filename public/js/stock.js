const content = document.getElementById("content");
const operation = document.getElementById("operation");
import { showProductDetail } from "./product.js";

export function showStockList() {

    // 仮データ
    const stocks = [
        {
            code: "P001",
            name: "りんご",
            category: "食品",
            stock: 50
        },
        {
            code: "P002",
            name: "ミネラルウォーター",
            category: "飲料",
            stock: 120
        },
        {
            code: "P003",
            name: "洗剤",
            category: "日用品",
            stock: 8
        }
    ];


    let rows = "";

    stocks.forEach(stock => {

        rows += `
            <tr>
                <td>${stock.code}</td>
                <td>${stock.name}</td>
                <td>${stock.category}</td>
                <td>${stock.stock}</td>
            </tr>
        `;

    });


    content.innerHTML = `

        <h2>在庫一覧</h2>

        <table>

            <tr>
                <th>商品コード</th>
                <th>商品名</th>
                <th>カテゴリ</th>
                <th>在庫数</th>
            </tr>

            ${rows}

        </table>

    `;

    operation.innerHTML = `
        <h3>操作</h3>
    
        <div class="search-area">
            <input type="text" placeholder="商品名で検索">
            <button> 検索 </button>
        </div>
    
        <div class="button-area">
            <button id="stock-update-btn">入出庫</button>
        </div>
    `;


    document.getElementById("stock-update-btn").addEventListener("click", () => { showStockUpdate(/*button.dataset.code*/ 0); });

}

function showStockUpdate(code) {

    showProductDetail();

}
