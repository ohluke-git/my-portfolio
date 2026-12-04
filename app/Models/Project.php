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
 * @property string|null $role
 * @property string|null $status
 * @property list<string>|null $awards
 * @property string|null $description
 * @property array<int, string>|null $tech_stack
 * @property string|null $image_path
 * @property list<array{path: string, caption: string|null}>|null $gallery
 * @property list<array{path: string, caption: string|null}>|null $photos
 * @property string|null $event_title
 * @property string|null $event_summary
 * @property string|null $live_url
 * @property string|null $repo_url
 * @property bool $is_featured
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read string|null $image_url
 * @property-read list<array{url: string, caption: string|null}> $gallery_urls
 * @property-read list<array{url: string, caption: string|null}> $photo_urls
 */
#[Fillable(['title', 'slug', 'summary', 'role', 'status', 'awards', 'description', 'tech_stack', 'image_path', 'gallery', 'photos', 'event_title', 'event_summary', 'live_url', 'repo_url', 'is_featured', 'sort_order'])]
class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory;

    /**
     * The accessors to append to the model's array form.
     *
     * @var list<string>
     */
    protected $appends = ['image_url', 'gallery_urls', 'photo_urls'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tech_stack' => 'array',
            'gallery' => 'array',
            'photos' => 'array',
            'awards' => 'array',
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
        return $this->image_path ? $this->resolveAssetUrl($this->image_path) : null;
    }

    /**
     * Get the project's screenshots with public URLs, in display order.
     *
     * @return list<array{url: string, caption: string|null}>
     */
    public function getGalleryUrlsAttribute(): array
    {
        return $this->resolveImages($this->gallery ?? []);
    }

    /**
     * Get the project's event photos with public URLs, in display order.
     *
     * @return list<array{url: string, caption: string|null}>
     */
    public function getPhotoUrlsAttribute(): array
    {
        return $this->resolveImages($this->photos ?? []);
    }

    /**
     * Give each stored image a public URL, keeping its caption.
     *
     * @param  list<array{path: string, caption?: string|null}>  $images
     * @return list<array{url: string, caption: string|null}>
     */
    private function resolveImages(array $images): array
    {
        return array_map(fn (array $image): array => [
            'url' => $this->resolveAssetUrl($image['path']),
            'caption' => $image['caption'] ?? null,
        ], $images);
    }

    /**
     * Turn a path in public/ into a URL, leaving absolute URLs untouched.
     */
    private function resolveAssetUrl(string $path): string
    {
        return Str::startsWith($path, ['http://', 'https://']) ? $path : asset($path);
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
