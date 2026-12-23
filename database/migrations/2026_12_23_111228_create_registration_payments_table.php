<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('registration_payments', function (Blueprint $table) {
            $table->id();

            $table->string('client_id');
            $table->string('client_name');
            $table->string('month');
            $table->date('joining_date');
            $table->string('brand_name');

            $table->string('domain_agent')->nullable();
            $table->decimal('domain_cost', 12, 2)->default(0);

            $table->string('hosting_agent')->nullable();
            $table->decimal('hosting_cost', 12, 2)->default(0);

            $table->string('validity_duration');
            $table->date('expiry_date');

            $table->decimal('total_amount', 12, 2)->default(0);
            $table->date('entry_date');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('registration_payments');
    }
};
