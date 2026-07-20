<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('products')->insert([
            [
                'product_code' => 'DR-001',
                'product_name' => 'コーラ',
                'category_id' => 2,
                'price' => 150,
                'is_active' => true,
            ],
            [
                'product_code' => 'FO-001',
                'product_name' => 'ピザ',
                'category_id' => 1,
                'price' => 600,
                'is_active' => true,
            ],
            [
                'product_code' => 'ST-001',
                'product_name' => 'クーゲルシュライバー',
                'category_id' => 3,
                'price' => 5000,
                'is_active' => true,
            ],
            [
                'product_code' => 'HO-001',
                'product_name' => 'トイレットペーパー',
                'category_id' => 4,
                'price' => 298,
                'is_active' => true,
            ],

        ]);
    }
}
