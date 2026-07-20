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

// 商品登録
export async function showProductRegister() {
    
    const response = await fetch(`/categories`);
    const categories = await response.json();

    let categoryOptions = '<option value="">選択してください</option>';

    categories.forEach(category => {
        categoryOptions += `
            <option value="${category.id}"
                data-code="${category.category_code}">
                ${category.category_name}
            </option>
        `;
    });

    content.innerHTML = `
        <h2>商品登録</h2>

        <div class="register-area">

            <div class="form-row">
                <label for="category">カテゴリ</label>
                <select id="category">
                    ${categoryOptions}
                </select>
            </div>

            <div class="form-row">
                <label for="productCode">商品コード</label>
                <input type="text" id="productCode">
            </div>

            <div class="form-row">
                <label for="productName">商品名</label>
                <input type="text" id="productName">
            </div>

            <div class="form-row">
                <label for="price">単価</label>
                <input type="number" id="price">
            </div>

            <div class="form-row">
                <label for="isActive">状態</label>
                <select id="isActive">
                    <option value="1">使用中</option>
                    <option value="0">使用停止</option>
                </select>
            </div>

        </div>

        <div id="registerMessage"></div>
    `;

    const categorySelect = document.getElementById("category");
    const productCode = document.getElementById("productCode");

    categorySelect.addEventListener("change", () => {
        const selected = categorySelect.selectedOptions[0];
        const code = selected.dataset.code || "";
        productCode.value = code;
    });
    
    operation.innerHTML = `
        <h3>操作</h3>
        <div class="button-area">
            <button
                id="registerButton" 
                class="registerProduct-button"
                disabled>
                登録
            </button>
        </div>
    `;

    // 入力チェック
    document.querySelectorAll(
        "#category, #productCode, #productName, #price, #isActive"
    ).forEach(element => {

        element.addEventListener("input", checkInput);
        element.addEventListener("change", checkInput);

    });

    // 登録処理の設定
    const registerButton = document.getElementById("registerButton");
    registerButton.addEventListener("click", registerProduct);


}

//登録処理
async function registerProduct() {
    const csrfToken = document
        .querySelector('meta[name="csrf-token"]')
        .getAttribute('content');

    const product = {
        category_id: Number(document.getElementById("category").value),
        product_code: document.getElementById("productCode").value,
        product_name: document.getElementById("productName").value,
        price: Number(document.getElementById("price").value),
        is_active: Number(document.getElementById("isActive").value)
    };

    console.log(product);

    const response = await fetch('/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-CSRF-TOKEN': csrfToken
        },
        body: JSON.stringify(product)
    });

    const result = await response.json();

    console.log(result);
}

// 入力欄チェック
function checkInput() {

    const category = document.getElementById("category").value;
    const productCode = document.getElementById("productCode").value.trim();
    const productName = document.getElementById("productName").value.trim();
    const price = document.getElementById("price").value;

    const button = document.getElementById("registerButton");

    button.disabled =
        category === "" ||
        productCode === "" ||
        productName === "" ||
        price === "";
}



//ーーーーーーーーーーーーーーーーーーーー以下作成予定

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
