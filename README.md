# ClarityKit Frontend

Visual interface for ClarityKit built with Next.js! This tool is designed to offer a user-friendly platform for comprehensive image enhancements, integrating various features to manipulate and refine digital images effortlessly.

<img src="https://fronty.com/static/uploads/01.22-02.22/image%20tag/no_code.png" alt="Happy Face" width=1000 height=500>

## Key Features

- **Image Angle Correction**: Easily adjust your images to align them perfectly.
- **Cropping**: Cut out unnecessary parts to focus on what's important.
- **Image Flipping**: Flip your images horizontally or vertically to achieve the desired orientation.
- **Image Magnification**: Zoom into details without losing quality.
- **Background Removal**: Strip away backgrounds with precision for standout images.
- **Noise Reduction**: Clear up digital noise, making your images crisper.
- **Quality Enhancement**: Upgrade the visual quality of your images using sophisticated enhancement tools.
- **Color Enhancement**: Make your images pop with vivid colors.
- **Multi-Format Support**: Accepts a wide range of image file formats, ensuring versatility.

## Getting Started

This is a [Next.js](https://nextjs.org/) project bootstrapped with
[`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js: [Download and install Node.js](https://nodejs.org/)

## Installation

#### Clone the repository:

```bash
git clone https://github.com/zeidzen/ClarityKit-Frontend-V2.git
cd ClarityKit-Frontend-V2
```

#### Select the desired Node.js version:

```bash
nvm use
```

- nvm: [Installing and Updating](https://github.com/nvm-sh/nvm#installing-and-updating)

### Environment Variables

The following environment variables are required for the proper functioning of the project.\
Create a `.env` file in the root directory and add the following values:

#### `NEXT_PUBLIC_VERCEL_URL`

- The base URL for the Vercel deployment of your application.
- Example: `NEXT_PUBLIC_VERCEL_URL=https://your-vercel-app.vercel.app`

#### Install dependencies:

```bash
npm ci
```

#### Run the project:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

In the project directory, you can run:

#### Build for Production:

```bash
npm run build
```

Builds the app for production to the `.next` folder.\
It correctly bundles Next in production mode and optimizes the build for the best performance.

note: make sure to create a `.env` file in the root directory before running this command

#### Run in Production Mode:

```bash
npm run start
```

Execute this script to run the Next.js app in production mode. Once the app is running,\
you can access it in the browser at [http://localhost:3000](http://localhost:3000)\
This command is typically used after running the `npm run build` script.

#### Format Code with Prettier:

```bash
npm run format
```

Prettier is used for code formatting. To ensure consistent formatting throughout the project.\
This command will automatically format the code based on the rules defined in the `.prettierrc.js`\
configuration file.

#### Run Linter:

```bash
npm run lint
```

Run the linter to analyze the code for potential errors.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your
feedback and contributions are welcome!
