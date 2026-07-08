import { showStockList } from "./stock.js";
import { showProductList, showProductSearch, showProductRegister} from "./product.js";
import { showUserManagement } from "./user.js";

showStockList();

//在庫一覧ボタン
const stockButton = document.getElementById("stockButton");
stockButton.addEventListener("click", () => { showStockList(); });

// 商品一覧ボタン
const allProductskButton = document.getElementById("allProductskButton");
allProductskButton.addEventListener("click", () => { showProductList(); });

// 商品検索ボタン
const serchProductskButton = document.getElementById("serchProductskButton");
serchProductskButton.addEventListener("click", () => { showProductSearch(); });
// 商品登録ボタン
const registProductskButton = document.getElementById("registProductskButton");
registProductskButton.addEventListener("click", () => { showProductRegister(); });
// ユーザー管理ボタン
const userManagementButton = document.getElementById("userManagementButton");
userManagementButton.addEventListener("click", () => { showUserManagement(); });



// データ取得（あとで実装）
function loadProducts(){};
function searchProducts(){};
function saveProduct(){};
function loadStock(){};
function loadUsers(){};