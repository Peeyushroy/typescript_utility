# TypeScript Utility Functions

A comprehensive collection of utility functions organized by category, designed for testing AI agents and general development use.

## Project Structure

```
src/
├── math/           # Mathematical operations and calculations
├── string/         # String manipulation and validation
├── array/          # Array operations and transformations
├── object/         # Object manipulation utilities
├── date/           # Date and time utilities
├── validation/     # Type and format validation
├── conversion/     # Unit and format conversions
├── async/          # Asynchronous operation utilities
├── functional/     # Functional programming helpers
├── random/         # Random generation utilities
├── geometry/       # Geometric calculations
├── algorithms/     # Algorithm implementations
└── error-handling/ # Safe operations and error handling
```

## Installation & Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Development mode (watch for changes)
npm run dev

# Clean build artifacts
npm run clean
```

## Usage

```typescript
import { add, subtract } from 'typescript-utility-functions';
// or
import * as utils from 'typescript-utility-functions';

const result = add(2, 3); // 5
```

## Features

- **TypeScript First**: Full type safety with comprehensive type definitions
- **Well Documented**: Every function includes JSDoc documentation with examples
- **Modular Design**: Import only what you need
- **Testing Ready**: Perfect for AI agent testing scenarios
- **Progressive Complexity**: Functions range from simple to advanced

## Categories

### Math
Basic arithmetic, advanced calculations, statistical functions

### String
Text manipulation, validation, formatting utilities

### Array
Collection operations, transformations, search utilities

### Object
Deep operations, property manipulation, serialization

### Date
Formatting, calculations, validation, timezone utilities

### Validation
Type checking, format validation, constraint checking

### Conversion
Unit conversions, encoding/decoding, format transformations

### Async
Promise utilities, delays, retries, debouncing

### Functional
Higher-order functions, composition, currying

### Random
Number generation, string generation, sampling

### Geometry
Shape calculations, coordinate transformations

### Algorithms
Sorting, searching, graph algorithms

### Error Handling
Safe operations, result types, validation helpers

## Development

This project is designed to be extended with new utility functions. Each category follows a consistent pattern:

1. Functions are organized in logical files within each category
2. Each function includes comprehensive TypeScript types
3. JSDoc documentation with examples and edge cases
4. Consistent error handling patterns

## License

MIT
