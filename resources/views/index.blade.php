<!DOCTYPE html>
<html lang="ja">

<head>
    <meta charset="UTF-8">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>商品・在庫管理システム</title>

    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>

<body>
    <div class="app">
        <div class="container">

            <!-- ===== ヘッダー ===== -->
            <header class="header">

                <div class="user-info">
                    <div>ユーザーID：123456789</div>
                    <div>ユーザー名：テストユーザー01</div>
                </div>
                <div class="title"> <div>商品・在庫管理システム</div> </div>

                <div class="role"> 権限：管理者 </div>

                <div class="logout"> <button>ログアウト</button> </div>
            </header>


            <!-- ===== メインエリア ===== -->
            <div class="main">

                <!-- 左メニュー -->
                <nav class="menu">
                    <button id="stockButton">在庫一覧</button>
                    <button id="allProductskButton">商品一覧</button>
                    <button id="serchProductskButton">商品検索</button>
                    <button id="registProductskButton">商品登録</button>
                    <button id="userManagementButton">ユーザー管理</button>
                </nav>


                <!-- 中央 -->
                <main class="content" id="content">

                    <h2>メイン画面</h2>

                    <p> ここに選択された画面を表示 </p>

                </main>


                <!-- 右操作 -->
                <aside class="operation" id="operation">

                    <h3>操作</h3>

                    <p>でふぉると</p>

                </aside>

            </div>

        </div>
    </div>
<script type="module" src="{{ asset('js/main.js') }}"></script>
</body>

</html>