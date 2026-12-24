<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('access_infos', function (Blueprint $table) {
            $table->id();

            $table->foreignId('master_sheet_id')
                ->unique()
                ->constrained('master_sheets')
                ->cascadeOnDelete();

            // Domain
            $table->string('domain_url')->nullable();
            $table->string('domain_email')->nullable();
            $table->text('domain_password')->nullable();

            // Hosting
            $table->string('hosting_email')->nullable();
            $table->text('hosting_password')->nullable();

            // Site Info
            $table->string('website_url')->nullable();
            $table->string('banij_login_url')->nullable();
            $table->string('email')->nullable();
            $table->text('password')->nullable();

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('access_infos');
    }
};