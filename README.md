# Commit Message Guidelines

This project follows the **Conventional Commits** specification to maintain a clean and consistent Git history.

## Format

```bash
<type>(<scope>): <description>
```

### Examples

```bash
feat(footer): add responsive footer component
fix(auth): resolve login redirect issue
refactor(api): simplify error handling
docs(readme): update installation guide
```

## Commit Types

| Type       | Description                                           |
| ---------- | ----------------------------------------------------- |
| `feat`     | A new feature                                         |
| `fix`      | A bug fix                                             |
| `refactor` | Code changes that neither fix a bug nor add a feature |
| `docs`     | Documentation changes                                 |
| `style`    | Formatting, linting, or code style updates            |
| `test`     | Adding or updating tests                              |
| `perf`     | Performance improvements                              |
| `build`    | Build system or dependency changes                    |
| `ci`       | CI/CD configuration changes                           |
| `chore`    | Maintenance tasks                                     |

## Examples

### Features

```bash
feat(navbar): add mobile navigation menu
feat(blog): create article listing page
feat(theme): implement dark mode toggle
```

### Bug Fixes

```bash
fix(header): prevent layout shift on scroll
fix(form): validate email input correctly
fix(auth): handle token expiration
```

### Refactoring

```bash
refactor(button): extract reusable variants
refactor(api): centralize error handling
refactor(layout): simplify footer structure
```

### Documentation

```bash
docs(readme): add project setup instructions
docs(blog): add frontend architecture article
```

### Performance

```bash
perf(images): optimize image loading
perf(table): virtualize large datasets
```

## Best Practices

✅ Keep commit messages short and descriptive

✅ Use the imperative mood

```bash
feat(auth): add Google login
```

❌ Avoid vague commit messages

```bash
update
changes
fix stuff
work done
```

## Recommended Examples

```bash
feat(hero): add landing page hero section
feat(blog-card): support featured articles
fix(navbar): close mobile menu on route change
refactor(form): extract validation logic
docs(architecture): document application structure
perf(images): lazy load blog cover images
```
