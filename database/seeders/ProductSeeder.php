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
                'product_code' => 'P001',
                'product_name' => 'キーボード',
                    'category' => 'PC周辺機器',
                'price' => 3980,
                'is_active' => true,
            ],
            [
                'product_code' => 'P002',
                'product_name' => 'マウス',
                'category' => 'PC周辺機器',
                'price' => 1980,
                'is_active' => true,
            ],
            [
                'product_code' => 'P003',
                'product_name' => 'ディスプレイ',
                'category' => 'PC周辺機器',
                'price' => 29800,
                'is_active' => true,
            ],
        ]);
    }
}
