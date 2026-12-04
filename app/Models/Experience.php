<?php

namespace App\Models;

use Database\Factories\ExperienceFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $type
 * @property string $title
 * @property string $organization
 * @property string|null $location
 * @property Carbon $started_at
 * @property Carbon|null $ended_at
 * @property string|null $description
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read string $period
 */
#[Fillable(['type', 'title', 'organization', 'location', 'started_at', 'ended_at', 'description', 'sort_order'])]
class Experience extends Model
{
    /** @use HasFactory<ExperienceFactory> */
    use HasFactory;

    /**
     * The accessors to append to the model's array form.
     *
     * @var list<string>
     */
    protected $appends = ['period'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'started_at' => 'date',
            'ended_at' => 'date',
        ];
    }

    /**
     * Get a readable date range, e.g. "Jan 2023 – Present", or a single
     * month such as "May 2026" when the entry starts and ends in the same month.
     */
    public function getPeriodAttribute(): string
    {
        $start = $this->started_at->format('M Y');
        $end = $this->ended_at?->format('M Y') ?? 'Present';

        return $start === $end ? $start : $start.' – '.$end;
    }

    /**
     * Order entries by sort order, most recent first.
     *
     * @param  Builder<Experience>  $query
     */
    #[Scope]
    protected function ordered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderByDesc('started_at');
    }
}
