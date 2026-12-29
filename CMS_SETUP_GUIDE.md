# CMS Setup Guide

## Current status

The site includes disabled Decap CMS scaffolding in:

```text
public/admin/
```

Files:

```text
public/admin/index.html
public/admin/config.yml
```

Configured collections:

- Site Settings
- Teaching Videos
- Photography
- Music Releases

`/admin` currently returns 404. The directly addressable `/admin/index.html` shows an inert noindex notice, with no login or editing capability. `public/admin/config.yml` is only a placeholder configuration; the site builds from local JSON files. No credentials or publishing permissions should be assumed to exist.

## Recommended Setup

One possible future admin path is Decap CMS with a GitHub backend after authentication and access controls are reviewed.

Do not expose a live CMS script or admin login until the repository, OAuth flow, CMS permissions, and publishing process have been tested in a preview environment.

## What You Need To Do

1. Confirm the intended GitHub repository and minimum necessary editor permissions.
2. Update `public/admin/config.yml`:

```yaml
backend:
  name: github
  repo: your-github-username/your-repo-name
  branch: main
```

3. Configure and test a Decap-compatible login method in preview.
4. Pin and review the Decap CMS package before replacing the disabled `/admin` page. Update CSP only for the exact hosts required.

Common options:

- Netlify Identity plus Git Gateway
- A GitHub OAuth app
- A hosting provider integration that supports Decap CMS auth

5. In preview, visit:

```text
https://yourdomain.com/admin
```

6. Log in with a test editor and verify that a draft can be created, reviewed, and published without exposing secrets or bypassing the local content validators.

## Photo Uploads

CMS photo entries are saved to:

```text
content/cms/photos/
```

Uploaded photo files are saved to:

```text
public/uploads/photos/
```

Photography fields include title, description, image, alt text, location, year, category, tags, availability, price, print sizes, purchase URL, license inquiry URL, and featured status.

## Teaching Video Uploads

CMS video entries are saved to:

```text
content/cms/videos/
```

Uploaded local videos are saved to:

```text
public/uploads/videos/
```

Thumbnails are saved to:

```text
public/uploads/thumbnails/
```

Video fields include title, description, video URL, external video URL, thumbnail, date, category, tags, duration, featured status, and visibility.

## Large Video Recommendation

Use Decap CMS for video metadata, but use YouTube, Vimeo, or Cloudinary for large video hosting.

Recommended workflow:

1. Upload the large video to YouTube, Vimeo, or Cloudinary.
2. Copy the public/unlisted video URL.
3. Paste it into the Teaching Video entry in `/admin`.
4. Publish the CMS entry.

This keeps the website repository fast and avoids storing very large video files in Git.

## Music Releases

CMS music release entries are saved to:

```text
content/cms/music/
```

Uploaded cover art is saved to:

```text
public/uploads/music/
```

Music fields include release title, release type, release date, description, cover art, Spotify URL, Apple Music URL, featured status, and order.

The current live source is:

```text
content/music.json
```

Use `content/music.json` to update the Music by Saul page until a CMS backend and publishing workflow are fully connected and tested.

## Sanity Alternative

Sanity is a stronger hosted CMS if you want a dedicated media library and login without storing content in Git.

To use Sanity later:

1. Create a Sanity account.
2. Create a new Sanity project.
3. Copy the project ID.
4. Choose a dataset, usually `production`.
5. Add environment variables such as:

```text
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=optional-read-token
```

6. Create schemas for `teachingVideo`, `photo`, `musicRelease`, `book`, and `siteSettings`.
7. Update the Next.js content helpers to fetch from Sanity with a timeout and local fallback.

Sanity is not required for the current build.
