const content = document.getElementById("content");
const operation = document.getElementById("operation");
let selectedId = null;


// 商品一覧表示
export async function showProductList() {

    const response = await fetch("/products");
    const products = await response.json();


    let rows = "";

    products.forEach(product => {

        rows += `
            <tr class="product-row" data-id="${product.id}">
                <td>${product.product_code}</td>
                <td>${product.product_name}</td>
            </tr>
        `;

    });

    content.innerHTML = `
        <h2>商品一覧</h2>

        <table>
            <tr>
                <th>商品コード</th>
                <th>商品名</th>
            </tr>

        ${rows}

        </table>
    `;

    operation.innerHTML = `
        <h3>操作</h3>
    `;

    // 一覧クリック時の処理
    document.querySelectorAll(".product-row").forEach(row => {

        row.addEventListener("click", () => {

            selectedId = row.dataset.id;

            // 選択状態を解除
            document.querySelectorAll(".product-row").forEach(r => {
                r.classList.remove("selected");
            });

            // 選択状態にする
            row.classList.add("selected");

            operation.innerHTML = `
                <h3>操作</h3>
                <div class="button-area">
                    <button class="detail-button">詳細表示</button>
                </div>
            `;

            document.querySelectorAll(".detail-button").forEach(button => {

                button.addEventListener("click", () => {
                    showProductDetail(selectedId);
                });

            });

        });

    });

}

// 商品詳細
export async function showProductDetail(id) {

    
    const response = await fetch(`/products/${id}`);
    const product = await response.json();

    content.innerHTML = `
        <h2>商品詳細</h2>

        <div class="register-area">

            <div class="form-row">
                <label for="productCode">商品コード</label>
                <input type="text" id="productCode" value="${product.product_code}" readonly>
            </div>

            <div class="form-row">
                <label for="productName">商品名</label>
                <input type="text" id="productName" value="${product.product_name}" readonly>
            </div>

            <div class="form-row">
                <label for="category">カテゴリ</label>
                <input type="text" id="category" value="${product.category.category_name}" readonly>
            </div>

            <div class="form-row">
                <label for="price">単価</label>
                <input type="number" id="price" value="${product.price}" readonly>
            </div>

            <div class="form-row">
                <label for="stock">使用フラグ</label>
                <input type="number" id="stock" value="${product.is_active}" readonly>
            </div>

        </div>
    `;

    operation.innerHTML = `
        <h3>操作</h3>

        <div class="form-row">
            <label for="quantity">数量</label>
            <input type="number"
                id="quantity"
                value="1"
                min="1"
                step="1">
        </div>

        <div class="button-area">
            <button id="stockInBtn">入庫</button>
            <button id="stockOutBtn">出庫</button>
        </div>
    `;
}

//　商品検索
export function showProductSearch() {

    content.innerHTML = `
        <h2>商品検索</h2>

        <div class="search-area">

            <div class="form-row">
                <label for="searchCode">商品コード</label>
                <input type="text" id="searchCode">
            </div>

            <div class="form-row">
                <label for="searchName">商品名</label>
                <input type="text" id="searchName">
            </div>

            <div class="form-row">
                <label for="searchCategory">カテゴリ</label>
                <select id="searchCategory">
                    <option value="">すべて</option>
                    <option>食品</option>
                    <option>飲料</option>
                    <option>日用品</option>
                </select>
            </div>



        </div>

        <div id="searchResult"></div>
    `;

    operation.innerHTML = `
        <h3>操作</h3>
        <div class="button-area">
            <button class="searchProduct-button">検索</button>
        </div>
    `;
    document.querySelectorAll(".searchProduct-button").forEach(button => {

        button.addEventListener("click", () => { searchProduct(); });

    });

}

function searchProduct() {

    document.getElementById("searchResult").innerHTML = `
        <table>
            <tr>
                <th>商品コード</th>
                <th>商品名</th>
                <th>在庫数</th>
            </tr>

            <tr>
                <td>P001</td>
                <td>りんご</td>
                <td>10</td>
            </tr>

            <tr>
                <td>P002</td>
                <td>みかん</td>
                <td>20</td>
            </tr>
        </table>
    `;
}

// 商品登録
export function showProductRegister() {

    content.innerHTML = `
        <h2>商品登録</h2>

        <div class="register-area">

            <div class="form-row">
                <label for="productCode">商品コード</label>
                <input type="text" id="productCode">
            </div>

            <div class="form-row">
                <label for="productName">商品名</label>
                <input type="text" id="productName">
            </div>

            <div class="form-row">
                <label for="category">カテゴリ</label>
                <select id="category">
                    <option value="">選択してください</option>
                    <option value="food">食品</option>
                    <option value="drink">飲料</option>
                    <option value="daily">日用品</option>
                </select>
            </div>

            <div class="form-row">
                <label for="price">単価</label>
                <input type="number" id="price">
            </div>

            <div class="form-row">
                <label for="stock">初期在庫</label>
                <input type="number" id="stock">
            </div>


        </div>

        <div id="registerMessage"></div>
    `;

    operation.innerHTML = `
        <h3>操作</h3>
        <div class="button-area">
            <button class="registerProduct-button">登録</button>
        </div>
    `;

    document.querySelectorAll(".registerProduct-button").forEach(button => {

        button.addEventListener("click", () => { registerProduct(); });

    });

}


function registerProduct() {

    const code = document.getElementById("productCode").value;
    const name = document.getElementById("productName").value;
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;
    const stock = document.getElementById("stock").value;


    if (code === "" || name === "") {

        document.getElementById("registerMessage").innerHTML =
            "<p>商品コードと商品名は必須です</p>";

        return;
    }


    document.getElementById("registerMessage").innerHTML =
        `
        <p>商品を登録しました</p>
        <p>
            商品コード：${code}<br>
            商品名：${name}<br>
            カテゴリ：${category}<br>
            単価：${price}円<br>
            在庫：${stock}
        </p>
        `;
    showProductDetail();
}

