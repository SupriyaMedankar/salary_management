# Salary Management System

A modern web application for managing employee information and salary insights built with Ruby on Rails and React.

## Features

- **Employee Management**: Create, read, update, and delete employee records with comprehensive details
- **Employee Directory**: Browse through all employees with pagination support
- **Salary Insights**: Analyze and visualize salary data with advanced analytics
- **Responsive UI**: Modern React-based frontend with Tailwind CSS styling
- **Data Validation**: Robust validation for employee information including salary thresholds
- **Docker Support**: Ready for containerized deployment with Docker

## Prerequisites

- **Ruby**: 4.0.2
- **Rails**: 8.1.3
- **Node.js**: 18+ (for JavaScript/TypeScript bundling)
- **PostgreSQL**: 12+ (or compatible SQL database)
- **Yarn** or **npm**: For managing JavaScript dependencies
- **Git**: For version control

## Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd salary_management
```

### 2. Install Dependencies
```bash
# Using the setup script (recommended)
bin/setup

# OR manually:
bundle install
yarn install
```

### 3. Database Setup
```bash
# Create and prepare the database
bin/rails db:prepare

# (Optional) Reset database
bin/rails db:reset

# (Optional) Seed sample data
bin/rails db:seed
```

### 4. Environment Configuration
Create a `.env` file if needed for local environment variables. The application uses Rails credentials for sensitive data.

## Running Tests

Execute the full test suite using:

```bash
# Run all RSpec tests
bundle exec rspec

# Run tests for specific folders
bundle exec rspec spec/models/
bundle exec rspec spec/controllers/
bundle exec rspec spec/services/

# Run tests with coverage
bundle exec rspec --coverage
```

## Running the Application

### Development Mode
```bash
# Start development server with hot reload
./bin/dev

# Or manually start Rails and Vite dev server in separate terminals
bin/rails server
./bin/vite dev
```

### Production Deployment
```bash
# Build assets
bundle exec rails assets:precompile

# Start production server
bin/rails server -e production
```

## Project Structure

- `app/controllers/` - Rails controllers for handling requests
- `app/models/` - Database models (Employee, etc.)
- `app/frontend/` - React components and frontend code
- `app/views/` - Rails view templates
- `app/services/` - Business logic services
- `app/queries/` - Database query objects
- `spec/` - RSpec test files
- `config/` - Application configuration
- `db/migrate/` - Database migration files

## Available Commands

- `bin/rails server` - Start Rails development server
- `bin/rake -T` - List all available Rake tasks
- `bin/rails console` - Interactive Rails console
- `bin/rails db:migrate` - Run pending database migrations
- `bundle exec rubocop` - Run code style checks
- `bundle exec brakeman` - Security vulnerability scanner
