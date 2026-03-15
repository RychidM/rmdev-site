# RmdevSite

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Code Standards

This project follows strict TypeScript and code quality standards:

### TypeScript Standards
- **Strict Mode**: TypeScript strict mode is enabled in `tsconfig.json`
- **Explicit Return Types**: All functions and methods must have explicit return type annotations
- **No Implicit Any**: Avoid using `any` type; use proper type annotations
- **Type Safety**: Properly type all variables, parameters, and return values

### Code Formatting
- **Spacing**: Use consistent spacing (no space before colons in type annotations)
- **Quotes**: Use single quotes for strings (except in HTML templates)
- **Imports**: Organize imports with proper grouping and spacing
- **Semicolons**: Always use semicolons to terminate statements

### Code Organization
- **Models**: Place interface definitions in `src/app/shared/models/`
- **Services**: Place services in appropriate feature or shared directories
- **Constants**: Extract magic numbers to named constants
- **Comments**: Add JSDoc comments for complex functions

### Best Practices
- **Cleanup**: Implement proper cleanup in services (remove event listeners, clear intervals)
- **Lifecycle Hooks**: Always specify return types for Angular lifecycle hooks
- **DRY Principle**: Avoid code duplication by extracting reusable logic

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
