# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture Overview

This is a **Django + React hybrid application** using the **Reactivated** framework, which bridges Django's backend with React's frontend through server-side rendering and hydration.

### Core Architecture Pattern

1. **Django Backend (Python)**:
   - Views in `apps/myapp/views.py` and `apps/accounts/views.py` create and render template instances
   - Templates are defined as `NamedTuple` classes in `apps/*/templates.py` using the `@template` decorator
   - These Python template classes define the props structure

2. **React Frontend (TypeScript)**:
   - Corresponding React components live in `client/templates/*.tsx`
   - React components receive typed props from Django via Reactivated's type generation
   - The entry point `client/index.tsx` uses `getServerData()` and `getTemplate()` to hydrate server-rendered content

3. **Reactivated Bridge**:
   - Two template backends configured in settings: Django templates + JSX backend
   - TypeScript types are auto-generated at `node_modules/_reactivated` from Django templates
   - Import path aliases: `@reactivated` for framework, `@client/*` for app code

### Key Files Structure

- `cms_project/` - Django project settings and main URL configuration
- `apps/` - Django apps directory
  - `apps/myapp/` - Main Django app containing views, templates (Python definitions), models
  - `apps/accounts/` - Authentication and user management app
- `client/` - React/TypeScript frontend code
  - `client/templates/` - React components matching Django templates
  - `client/components/` - Reusable UI components (shadcn/ui)
  - `client/index.tsx` - Frontend entry point for hydration
- `static/` - Static files directory for CSS output

## Development Commands

### Running the Application

Use process-compose to run both Django and Tailwind watchers:
```bash
process-compose up
```

Or run individually:
```bash
# Django development server
python manage.py runserver

# Tailwind CSS watcher
npx @tailwindcss/cli -i ./client/index.src.css -o ./static/index.css --watch
```

### Database Management

```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser
```

### Python Environment

This project uses `uv` for Python dependency management:
```bash
# Install dependencies
uv sync

# Add a dependency
uv add <package-name>
```

Python version: 3.12+ (see `.python-version`)

### Frontend Dependencies

```bash
# Install npm packages
npm install

# Add a new package
npm install <package-name>
```

## Adding New Templates/Views

When creating a new page:

1. Define the template in `apps/myapp/templates.py` (or the appropriate app):
```python
@template
class MyNewTemplate(NamedTuple):
    field_name: str
    # ... other fields
```

2. Create the view in `apps/myapp/views.py` (or the appropriate app):
```python
def my_new_view(request: HttpRequest) -> HttpResponse:
    return templates.MyNewTemplate(
        field_name="value"
    ).render(request)
```

3. Create the React component in `client/templates/MyNewTemplate.tsx`:
```tsx
import { templates } from "@reactivated";

export const Template = (props: templates.MyNewTemplate) => (
    // Your JSX
);
```

4. Add URL routing in the appropriate app's `urls.py` file (e.g., `apps/myapp/urls.py`)

## Tech Stack

- **Backend**: Django 5.2, Python 3.12+
- **Frontend**: React, TypeScript
- **Styling**: Tailwind CSS 4.x, shadcn/ui components
- **Bridge**: Reactivated framework
- **Database**: SQLite (development)
- **Dev Tools**: django-browser-reload for hot reloading

## Important Notes

- Tailwind source is `client/index.src.css`, output is `static/index.css`
- TypeScript paths configured: `@client/*` → `client/*`, `@reactivated` → `node_modules/_reactivated`
- The app uses React hydration, not client-side only rendering
- Django template definitions drive TypeScript types automatically
