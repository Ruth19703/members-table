# Abanyamuryango – Members Directory

## 1. Project Overview

Abanyamuryango is a responsive members directory application developed as part of Week 9, Workshop 1: Build a Paginated Data Table.

The application retrieves user information from the DummyJSON API and presents it in an interactive data table. Users can browse, search, filter, sort, and navigate through member records.

## 2. Project Objectives

- Implement server-side pagination.
- Provide server-side sorting.
- Implement debounced search.
- Filter members by gender.
- Synchronize table state with URL parameters.
- Manage API requests and caching using TanStack Query.
- Provide loading, error, and empty states.
- Build a responsive and accessible interface.

## 3. Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS v4
- TanStack Query
- TanStack Query Devtools
- DummyJSON API
- Git and GitHub

## 4. Features

### Data Table
- Displays member information.
- Supports server-side pagination.
- Allows users to select 10, 20, or 50 members per page.
- Supports sorting by member name, age, and gender.

### Search and Filtering
- Searches members using a 400ms debounce.
- Filters members by gender.
- Clears search when a gender filter is selected because the DummyJSON search and filter endpoints cannot be combined.

### Data Management
- Uses TanStack Query for data fetching and caching.
- Keeps previous data while fetching new results.
- Prefetches the next page.
- Provides loading skeletons and error handling.

### URL Synchronization
The application synchronizes table state with URL parameters, including:

- page
- pageSize
- sortBy
- order
- q
- gender

Browser Back and Forward navigation is also supported.

## 5. Responsive Design Approach

The application uses Tailwind CSS v4 utility classes to create a responsive interface.

- Flexbox layouts adapt to different screen sizes.
- Responsive spacing and typography improve readability.
- The table supports horizontal scrolling on smaller screens.
- Interactive controls are designed to remain accessible across screen sizes.

## 6. Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd members-table
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 7. API

This project uses the DummyJSON Users API:

https://dummyjson.com/users

The API provides user records used to demonstrate pagination, searching, filtering, and sorting.

## 8. Application Screenshots

### Desktop View

![Desktop View](screenshots/desktop.png)

### Mobile View

![Mobile View](screenshots/mobile.png)

### Empty State

![Empty State](screenshots/empty-state.png)

### Error State

![Error State](screenshots/error-state.png)

## 9. Team Members

- Team Member 1: [Add name]
- Team Member 2: [Add name]

## 10. Project Status

Core features are being implemented and tested. Additional improvements and final deployment will be documented as the project progresses.
