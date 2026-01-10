 # Angular Bacis Configurations
Routing: YES
Stylesheet: SCSS
SSR: NO
Prerendering: NO
Strict mode: YES
Zoneless: NO


# ng build --configuration production

# NetlifyApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.3.

# Backend NestJS
create backend 
npx @nestjs/cli new backend

Install Neon + Prisma (BEST CHOICE)
npm install prisma @prisma/client
npm install @neondatabase/serverless
npx prisma init

# Config Neon Database
backend/.env:
DATABASE_URL="postgresql://USER:PASSWORD@ep-xxx.neon.tech/dbname?sslmode=require"

# Make NestJS Serverless-Compatible

npm install serverless-http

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

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

To initialize a new git repo follow the steps below.

1. Initialize a new repo:

   git init

2. Add your files

   git add .

3. Commit your files

   git commit -m 'initial commit'

4. Create a new repo in GitHub https://github.com/new

5. Link the remote repo with this local directory

   git remote add origin git@github.com:YourGithubName/your-repo-slug.git

6. Push up your files

   git push -u origin main

7. Initialize your Netlify Site

   netlify init