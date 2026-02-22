<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->
- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements
	<!-- Ask for project type, language, and frameworks if not specified. Skip if already provided. -->

- [x] Scaffold the Project
	<!--
	Ensure that the previous step has been marked as completed.
	Call project setup tool with projectType parameter.
	Run scaffolding command to create project files and folders.
	Use '.' as the working directory.
	If no appropriate projectType is available, search documentation using available tools.
	Otherwise, create the project structure manually using available tools.
	-->

- [x] Customize the Project
	<!--
	Verify that all previous steps have been completed successfully and you have marked the step as completed.
	Develop a plan to modify codebase according to user requirements.
	Apply modifications using appropriate tools and user-provided references.
	Skip this step for "Hello World" projects.
	-->

- [x] Install Required Extensions
	<!-- ONLY install extensions provided mentioned in the get_project_setup_info. Skip this step otherwise and mark as completed. -->

- [x] Compile the Project
	<!--
	Verify that all previous steps have been completed.
	Install any missing dependencies.
	Run diagnostics and resolve any issues.
	Check for markdown files in project folder for relevant instructions on how to do this.
	-->

- [x] Create and Run Task
	<!--
	Verify that all previous steps have been completed.
	Check https://code.visualstudio.com/docs/debugtest/tasks to determine if the project needs a task. If so, use the create_and_run_task to create and launch a task based on package.json, README.md, and project structure.
	Skip this step otherwise.
	 -->

- [x] Launch the Project
	<!--
	Verify that all previous steps have been completed.
	Prompt user for debug mode, launch only if confirmed.
	 -->

- [x] Ensure Documentation is Complete
	<!--
	Verify that all previous steps have been completed.
	Verify that README.md and the copilot-instructions.md file in the .github directory exists and contains current project information.
	Clean up the copilot-instructions.md file in the .github directory by removing all HTML comments.
	 -->

- [x] Work through each checklist item systematically.
- [x] Keep communication concise and focused.
- [x] Follow development best practices.

## WolfWeft E-Commerce Website

This is a complete e-commerce website for WolfWeft, built with Next.js, TypeScript, and Tailwind CSS. The website includes:

- Home page with hero section and featured products
- Shop page with product filtering and search
- Product detail pages
- Shopping cart and checkout
- User authentication and profiles
- Admin dashboard for product and order management
- Order tracking system
- Customer support pages
- Dark/light mode support
- Responsive design

### Tech Stack
- Frontend: Next.js 14 with App Router
- Styling: Tailwind CSS
- Database: MongoDB with Mongoose
- Authentication: NextAuth.js
- TypeScript for type safety

### Getting Started
1. Install dependencies: `npm install`
2. Set up MongoDB and update `.env.local`
3. Run development server: `npm run dev`
4. Access at http://localhost:3000

### Key Features Implemented
- Product catalog with categories (newborn, boys, girls, men)
- User registration and login
- Shopping cart functionality
- Order placement and tracking
- Admin panel for managing products and orders
- Payment method selection (COD, Easypaisa, JazzCash, Bank Transfer)
- Responsive design for all devices
- SEO optimization

The website is ready for deployment and can be extended with additional features like reviews, wishlist, and advanced payment integrations.