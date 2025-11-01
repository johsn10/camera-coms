# TypeScript/React/Next.js Coding Standards

## Core Principles
- YAGNI, KISS, DRY - avoid over-engineering
- Single Responsibility Principle
- Fail fast with proper error boundaries and validation
- Prefer composition over inheritance
- Embrace functional programming patterns

## Naming Standards
- camelCase: Variables, functions, methods, object properties
- PascalCase: Components, types, interfaces, enums, classes
- SCREAMING_SNAKE_CASE: Constants and environment variables
- Prefix interfaces with descriptive names (User, not IUser)
- Use descriptive names that reveal intent

## Architecture Guidelines
- Use dependency injection through React context or props
- Keep components small and focused (single responsibility)
- Use async/await for data fetching, never block the main thread
- Validate props with TypeScript interfaces and runtime validation
- Use proper error boundaries for React error handling
- Manage state close to where it's used (state colocation)

## Quality Standards
- Use strict TypeScript configuration with proper type safety
- Prefer immutable data patterns (never mutate state directly)
- Keep components pure and predictable (avoid side effects in render)
- Write testable code by separating business logic from UI
- Use custom hooks to extract and reuse stateful logic

## Mandatory Implementation Checklist
Before marking any code complete, verify:
- [ ] All components have proper TypeScript prop interfaces
- [ ] Input validation with proper error handling and user feedback
- [ ] Async patterns used correctly (no blocking operations in render)
- [ ] State management follows immutability patterns
- [ ] Dependencies managed through proper hooks (useEffect deps array)
- [ ] Component and function names clearly describe their purpose
- [ ] No obvious performance issues (unnecessary re-renders, missing memoization)
- [ ] Code is testable (components can be rendered in isolation)

## Error Handling Requirements
- Use Error boundaries for catching React component errors
- Validate user input with proper error messages and UI feedback
- Handle async errors with try/catch and error states
- Use TypeScript strict mode to catch type errors at compile time
- Provide meaningful error messages in development and user-friendly ones in production

## React-Specific Standards
- Use functional components with hooks (avoid class components)
- Implement proper key props for list items
- Use useCallback and useMemo only when necessary (avoid premature optimization)
- Keep useEffect dependencies arrays accurate and minimal
- Use custom hooks for shared stateful logic

## Next.js-Specific Standards
- Choose appropriate rendering method (SSG, SSR, ISR, CSR) based on data requirements
- Use Next.js Image component for optimized images
- Implement proper SEO with metadata API
- Use dynamic imports for code splitting when appropriate
- Follow Next.js file-based routing conventions