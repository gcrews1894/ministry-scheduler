# Claude Code Project Guidelines - Ministry Scheduler

## Project Overview
This is an Electron app that utilizes a public API to get data and either writes back to the same API or outputs CSV files. Built for a solo developer (mid-level, 5 years experience).

## Architecture & File Structure
- Keep structure as flat as possible while maintaining clear organization
- Group by type: `/hooks`, `/services`, `/types`, `/components`, `/utils`, `/constants`
- Components organized by atomic design: `/atoms`, `/molecules`, `/organisms`, `/templates`, `/pages`
- Maximum 2-3 levels of nesting unless absolutely necessary
- Balance flatness with logical organization

## Code Style & Patterns
- **React**: Functional components with hooks only - NO class components
- **Naming**: Verbose and descriptive names to maximize understandability
  - Use `getUserScheduleData()` not `getData()`
  - Use `isUserAuthenticated` not `isAuth`
- **Maintainability over cleverness**: Prioritize code that's easy to understand and modify long-term
- **DRY Principle**: Eliminate redundant code, but don't abstract everything
- **Simple abstractions**: Only create abstractions when they genuinely reduce duplication
- **Avoid over-engineering**: Keep solutions simple and straightforward

## Dependencies & Libraries
- Popular, well-maintained dependencies are acceptable for complex functionality
- Use native JavaScript/TypeScript solutions for simple operations (array methods, basic utilities)
- Each dependency must solve a meaningful problem - avoid dependency bloat
- Don't add libraries for things that can be easily implemented natively

## Styling & UI
- **CSS Framework**: Use Tailwind CSS for all styling throughout the project
- **Component styling**: Apply Tailwind classes directly to components
- **Design consistency**: Use Tailwind's design tokens for consistent spacing, colors, typography
- **Responsive design**: Use Tailwind's responsive utilities for mobile-friendly layouts

## Performance Considerations
- Primary bottleneck will be API requests - optimize these first
- Implement proper caching, batching, and error handling for API calls
- Use loading states and error boundaries appropriately
- Consider API rate limiting and request efficiency

## Documentation Standards
- Add inline comments when code purpose isn't immediately clear
- Focus on explaining *why* rather than *what* in comments
- Prefer self-documenting code with clear, verbose naming
- Document complex business logic and API integrations

## Testing & Quality
- Run lint and typecheck commands before considering work complete
- Verify solutions work as expected
- Follow existing code patterns and conventions in the codebase

## Commands to Run After Changes
- Always run linting and typechecking after making changes
- Look for `npm run lint`, `npm run typecheck`, or similar in package.json
- Ask user for correct commands if not found and suggest adding to this file

## Key Priorities (in order)
1. **Simplicity** - Keep everything as simple as possible
2. **Maintainability** - Code should be easy to modify later
3. **DRY** - Eliminate redundant code
4. **Organization** - Clear, logical structure
5. **Performance** - Especially around API interactions