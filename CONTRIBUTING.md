# Contributing to LB-Label

First off, thank you for considering contributing to LB-Label! It's people like you that make LB-Label such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Message Guidelines](#commit-message-guidelines)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- Use a clear and descriptive title
- Describe the exact steps to reproduce the problem
- Provide specific examples to demonstrate the steps
- Describe the behavior you observed and what you expected
- Include screenshots if relevant
- Note your browser and version

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- Use a clear and descriptive title
- Provide a detailed description of the proposed feature
- Explain why this enhancement would be useful
- List any alternatives you've considered

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:

- `good first issue` - Simple issues for beginners
- `help wanted` - Issues that need attention

### Pull Requests

1. Fork the repo and create your branch from `master`
2. Make your changes
3. Add tests if applicable
4. Ensure the test suite passes
5. Make sure your code lints
6. Update documentation as needed
7. Submit a pull request

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/LB-Label.git
cd LB-Label

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev         # Start dev server with Turbopack
npm run build       # Build for production
npm run start       # Start production server
npm run lint        # Run ESLint
npm test            # Run tests in watch mode
npm run test:ci     # Run tests once (CI mode)
```

## Pull Request Process

1. **Update Documentation**: Ensure README.md and other docs reflect your changes
2. **Update Tests**: Add or update tests for your changes
3. **Run Tests**: Ensure all tests pass (`npm run test:ci`)
4. **Run Linter**: Fix any linting errors (`npm run lint`)
5. **Build Check**: Verify the build succeeds (`npm run build`)
6. **Descriptive PR**: Write a clear PR description explaining your changes
7. **Link Issues**: Reference any related issues in your PR

### PR Requirements

- All tests must pass
- Code must pass linting
- No merge conflicts
- Approved by at least one maintainer
- All conversations resolved

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Provide proper type annotations
- Avoid `any` types when possible
- Use strict mode features

### Code Style

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Max line length: 100 characters
- Use meaningful variable names

### Component Guidelines

- Use functional components with hooks
- Keep components focused and small
- Extract reusable logic into custom hooks
- Use proper prop typing with TypeScript
- Document complex components with comments

### File Organization

```
src/
├── app/              # Next.js pages and layouts
├── components/       # React components
│   ├── forms/       # Form-related components
│   ├── preview/     # Preview components
│   ├── pdf/         # PDF generation
│   └── ui/          # Reusable UI components
├── context/         # React Context providers
├── hooks/           # Custom React hooks
└── lib/             # Utilities and helpers
    ├── types.ts     # TypeScript types
    ├── constants.ts # Application constants
    └── utils.ts     # Utility functions
```

## Testing Guidelines

### Writing Tests

- Write tests for all new features
- Test edge cases and error conditions
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)

### Test Structure

```typescript
describe('ComponentName', () => {
  it('should do something specific', () => {
    // Arrange - Setup test data
    // Act - Execute the code
    // Assert - Verify results
  });
});
```

### Running Tests

```bash
# Run all tests in watch mode
npm test

# Run tests once
npm run test:ci

# Run tests with coverage
npm run test:ci -- --coverage
```

## Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

### Examples

```
feat(pdf): add support for custom label dimensions

Allow users to customize label width and height in settings.
This enables support for different mailbox models.

Closes #123
```

```
fix(form): prevent duplicate labels on rapid clicks

Add debouncing to label creation button to prevent
multiple labels being created on rapid clicks.

Fixes #456
```

### Guidelines

- Use present tense ("add feature" not "added feature")
- Use imperative mood ("move cursor" not "moves cursor")
- Limit first line to 72 characters
- Reference issues and pull requests when relevant
- Provide context in the body when needed

## Style Guide

### Naming Conventions

- **Components**: PascalCase (e.g., `ResidentForm.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useLabels.ts`)
- **Utils**: camelCase (e.g., `formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_LABELS`)
- **Types/Interfaces**: PascalCase (e.g., `LabelData`)

### Comments

- Use JSDoc for functions and components
- Explain "why" not "what" in comments
- Keep comments up to date
- Remove commented-out code

## Questions?

Feel free to open an issue with the `question` label or reach out to the maintainers.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to LB-Label!
