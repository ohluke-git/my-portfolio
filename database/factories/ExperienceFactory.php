<?php

namespace Database\Factories;

use App\Models\Experience;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Experience>
 */
class ExperienceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'type' => 'work',
            'title' => fake()->jobTitle(),
            'organization' => fake()->company(),
            'location' => fake()->city(),
            'started_at' => fake()->dateTimeBetween('-6 years', '-2 years'),
            'ended_at' => null,
            'description' => fake()->sentence(),
            'sort_order' => 0,
        ];
    }

    /**
     * Make the entry an education entry.
     */
    public function education(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'education',
        ]);
    }

    /**
     * Make the entry a leadership entry.
     */
    public function leadership(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'leadership',
        ]);
    }

    /**
     * Make the entry a training or seminar entry.
     */
    public function training(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'training',
        ]);
    }
}
