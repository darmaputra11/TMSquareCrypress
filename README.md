# TMSquare Test Automation

Cypress-based end-to-end (E2E) test automation suite for the TMSquare application. This project includes comprehensive test coverage for authentication, dashboard, and addons management features.

## Project Overview

TMSquare is an automated testing framework that validates the functionality of a court booking/sports facility management application. The test suite is built with Cypress and follows the Page Object Model (POM) pattern for maintainability and scalability.

### Key Features

- **Authentication Testing**: Login validation with valid/invalid credentials, email format validation, and empty field validation
- **Dashboard Testing**: Dashboard page element verification and navigation
- **Addons Management**: Complete addons CRUD operations with filter and search functionality
- **Page Object Model**: Organized test structure for easy maintenance and reusability
- **Environment Configuration**: Support for multiple environments (dev, staging, production)
- **Custom Commands**: Reusable Cypress commands for common operations
- **Test Utilities**: Random data generation for dynamic test scenarios

## Prerequisites

- **Node.js**: v14 or higher
- **npm**: v6 or higher
- **Cypress**: v14.5.4 (installed as dependency)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tmsquare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy the example environment file:
     ```bash
     cp cypress/env/dev.env.example.json cypress/env/dev.env.json
     ```
   - Update the configuration with your environment details:
     ```json
     {
       "baseUrl": "https://your-app-url.com",
       "basicAuth": {
         "enabled": true,
         "username": "your-username",
         "password": "your-password"
       },
       "credentials": {
         "validEmail": "your-valid-email@example.com",
         "validPassword": "your-valid-password"
       }
     }
     ```

## Running Tests

### Interactive Mode (Cypress UI)
```bash
npx cypress open
```
This opens the Cypress Test Runner where you can select and run individual tests with a live browser preview.

### Headless Mode (CI/CD)
```bash
npx cypress run
```
Runs all tests in headless mode and generates reports.

### Run Specific Test Suite
```bash
npx cypress run --spec "cypress/e2e/TestCase/auth/login_valid.cy.js"
```

### Run Tests with Specific Environment
```bash
npx cypress run --env ENV=dev
```

## Project Structure

```
tmsquare/
├── cypress/
│   ├── e2e/                          # Test files and page objects
│   │   ├── PageObject/               # Page Object Model files
│   │   │   ├── loginPage.js         # Login page selectors and methods
│   │   │   ├── dashboardPage.js     # Dashboard page selectors and methods
│   │   │   └── addons.js            # Addons page selectors and methods
│   │   └── TestCase/                # Test specifications
│   │       ├── auth/
│   │       │   └── login_valid.cy.js     # Authentication test cases
│   │       └── addons/
│   │           └── addons.cy.js          # Addons management test cases
│   ├── env/                          # Environment configuration files
│   │   ├── dev.env.example.json     # Example configuration
│   │   └── dev.env.json             # Development environment (gitignored)
│   ├── fixtures/                     # Test data and mock files
│   │   ├── example.json
│   │   └── images/
│   ├── screenshots/                  # Screenshot captures on test failure
│   ├── support/                      # Support files and utilities
│   │   ├── commands.js              # Custom Cypress commands
│   │   ├── e2e.js                   # E2E support configuration
│   │   ├── auth.helper.js           # Authentication helper functions
│   │   ├── commands/
│   │   │   └── auth.commands.js     # Authentication-specific commands
│   │   └── utils/
│   │       └── random.util.js       # Random data generation utilities
│   ├── downloads/                    # Downloaded files during tests
│   └── test/
├── cypress.config.js                 # Cypress configuration file
├── package.json                      # Project dependencies
├── package-lock.json                 # Dependency lock file
└── README.md                         # This file
```

## Test Cases

### Authentication Tests (`cypress/e2e/TestCase/auth/login_valid.cy.js`)

1. **Login with Valid Credentials** - Validates successful login with correct email and password
2. **Login with Invalid Credentials** - Verifies error message for incorrect credentials
3. **Login with Empty Credentials** - Ensures validation messages appear for empty fields
4. **Login with Invalid Email Format** - Tests email format validation

### Addons Tests (`cypress/e2e/TestCase/addons/addons.cy.js`)

1. **Verify Addons Page Elements** - Validates all UI elements on the addons page
2. **Select Sport Filter** - Tests the sport category filter functionality
3. Additional addon operations (create, update, delete, search)

## Custom Commands

The project includes custom Cypress commands for common operations:

- `cy.visitApp(path)` - Navigate to a specific page with base URL
- `cy.loginViaUI()` - Complete login flow using UI credentials
- `cy.OpenProtectedPage(path)` - Access protected routes after authentication

See [support/commands.js](cypress/support/commands.js) for implementation details.

## Utilities

### Random Data Generation (`cypress/support/utils/random.util.js`)

- `generateAddonName(prefix)` - Generate unique addon names
- `generateRandomPrice()` - Generate random price values for testing

## Environment Configuration

The project uses environment-specific configuration files located in `cypress/env/`:

- **dev.env.json** - Development environment settings (not tracked in git)
- **dev.env.example.json** - Template for creating environment files

Configuration includes:
- Base URL for the application
- Basic authentication credentials
- User login credentials
- Any other environment-specific variables

## CI/CD Integration

To integrate with CI/CD pipelines:

1. Set environment variables in your CI system:
   ```
   BASE_URL=https://your-staging-url.com
   VALID_EMAIL=test-user@example.com
   VALID_PASSWORD=test-password
   ```

2. Update the environment file before running tests
3. Execute `npm cypress run` in headless mode

## Best Practices

1. **Page Object Model**: Always use page objects for element selectors
2. **Data Generation**: Use utility functions for dynamic test data
3. **Reusable Commands**: Create custom commands for repeated actions
4. **Explicit Waits**: Use Cypress implicit waits and explicit cy.intercept() for API calls
5. **Selectors**: Prefer `data-testid` attributes when available
6. **Naming Conventions**: Use descriptive test case names that explain the scenario

## Troubleshooting

### Environment File Not Found
Ensure `cypress/env/dev.env.json` exists. Copy from the example file:
```bash
cp cypress/env/dev.env.example.json cypress/env/dev.env.json
```

### Tests Timing Out
- Increase timeout in cypress.config.js: `defaultCommandTimeout: 10000`
- Check if the application is running and accessible
- Verify the baseUrl in environment configuration

### Authentication Failures
- Verify credentials in `dev.env.json`
- Check if basic auth is properly configured
- Ensure the authentication endpoint is accessible

## Contributing

1. Create test cases following the existing structure
2. Use Page Object Model for new pages
3. Add helper functions to the support directory
4. Update this README with any new test suites

## Support

For issues or questions:
1. Check existing test examples
2. Review Cypress documentation: https://docs.cypress.io
3. Ensure all dependencies are up to date: `npm install`

## Version History

- **v1.0.0** - Initial test automation framework setup with auth and addons tests

## License

ISC
