const content = document.getElementById("content");
const operation = document.getElementById("operation");

export function showUserManagement() {

    const content = document.getElementById("content");


    // 仮データ
    const users = [
        {
            id: 1,
            name: "管理者",
            loginId: "admin",
            role: "管理者"
        },
        {
            id: 2,
            name: "山田太郎",
            loginId: "yamada",
            role: "一般"
        },
        {
            id: 3,
            name: "佐藤花子",
            loginId: "sato",
            role: "一般"
        }
    ];


    let rows = "";


    users.forEach(user => {

        rows += `
            <tr>
                <td>${user.name}</td>
                <td>${user.loginId}</td>
                <td>${user.role}</td>
     
            </tr>
        `;

    });


    content.innerHTML = `

        <h2>ユーザー管理</h2>

        <table>

            <tr>
                <th>氏名</th>
                <th>ログインID</th>
                <th>権限</th>
            </tr>

            ${rows}

        </table>

    `;

    operation.innerHTML = `
        <h3>操作</h3>
        <div class="button-area">
            <button class="showUserRegister-button"> 新規登録 </button>
        </div>
        <div class="button-area">
            <button class="editUser-button" data-id="作成中"> 編集 </button>
        </div>
    
    
    
    `;



    document.querySelectorAll(".showUserRegister-button").forEach(button => {

        button.addEventListener("click", () => { showUserRegister(); });

    });

    document.querySelectorAll(".editUser-button").forEach(button => {

        button.addEventListener("click", () => { editUser(button.dataset.id); });

    });
}

function editUser(id) {

    showUserDetail();

}


function deleteUser(id) {

    const result = confirm(
        "ユーザーID：" + id + "を削除しますか？"
    );


    if (result) {

        alert("削除しました");

    }

}

function showUserRegister() {
    showUserDetail();
}

// ユーザー詳細
export function showUserDetail() {

    content.innerHTML = `
        <h2>ユーザー詳細</h2>

        <div class="register-area">

            <div class="form-row">
                <label for="userId">ユーザーID</label>
                <input type="text" id="userId" value="1" readonly>
            </div>

            <div class="form-row">
                <label for="userName">ユーザー名</label>
                <input type="text" id="userName" value="管理者">
            </div>

            <div class="form-row">
                <label for="loginId">ログインID</label>
                <input type="text" id="loginId" value="admin">
            </div>

            <div class="form-row">
                <label for="password">パスワード</label>
                <input type="password" id="password" value="password">
            </div>

            <div class="form-row">
                <label for="role">権限</label>
                <select id="role">
                    <option value="admin" selected>管理者</option>
                    <option value="staff">一般ユーザー</option>
                </select>
            </div>

        </div>
            
    `;

    operation.innerHTML = `
        <h3>操作</h3>
  
        <div class="button-area">
            <button id="updateUserBtn">更新</button>
            <button id="deleteUserBtn">削除</button>
        </div>
    
    
    
    `;




    
}
