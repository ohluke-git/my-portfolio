<?php

namespace App\Models;

use Database\Factories\ProjectFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string $summary
 * @property string|null $description
 * @property array<int, string>|null $tech_stack
 * @property string|null $image_path
 * @property string|null $live_url
 * @property string|null $repo_url
 * @property bool $is_featured
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read string|null $image_url
 */
#[Fillable(['title', 'slug', 'summary', 'description', 'tech_stack', 'image_path', 'live_url', 'repo_url', 'is_featured', 'sort_order'])]
class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory;

    /**
     * The accessors to append to the model's array form.
     *
     * @var list<string>
     */
    protected $appends = ['image_url'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tech_stack' => 'array',
            'is_featured' => 'boolean',
        ];
    }

    /**
     * Generate a URL slug from the title when none is given.
     */
    protected static function booted(): void
    {
        static::saving(function (Project $project): void {
            $project->slug = $project->slug ?: Str::slug($project->title);
        });
    }

    /**
     * Use the slug in URLs, e.g. /projects/my-project.
     */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /**
     * Get the public URL of the project's image (files in public/images).
     */
    public function getImageUrlAttribute(): ?string
    {
        if (! $this->image_path) {
            return null;
        }

        return Str::startsWith($this->image_path, ['http://', 'https://'])
            ? $this->image_path
            : asset($this->image_path);
    }

    /**
     * Order projects by their sort order, newest first.
     *
     * @param  Builder<Project>  $query
     */
    #[Scope]
    protected function ordered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderByDesc('created_at');
    }

    /**
     * Only include featured projects.
     *
     * @param  Builder<Project>  $query
     */
    #[Scope]
    protected function featured(Builder $query): void
    {
        $query->where('is_featured', true);
    }
}
