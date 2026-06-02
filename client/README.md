# AI Learning Platform - Mini MVP

This is my full-stack project for the Practec programming task.
It is a platform where users can choose a category, ask a question, and get a lesson from AI.

## Technologies I used:

- **Frontend:** React.js, Redux Toolkit, Material UI (MUI).
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB.
- **AI:** OpenAI API (GPT-3.5).

---


## How to run the project locally:

### 1. Backend (Server)

First, open your terminal and go to the server folder:


cd server
Install all the packages:

npm install

## Setup your environment variables:

- Create a file named .env in the server folder.
- Copy the content from .env.example into your new .env file.
- Put your OpenAI API key in the OPENAI_API_KEY line.

Start the server:

npm run dev

### 2. Frontend (Client)

Open a new terminal and go to the client folder:

cd client

Install all the packages:

npm install

Start the React application:

npm start

## Features in the app:
 - Register / Login: Users enter their name and phone.
 - Select Category: Choose what you want to learn.
 - AI Lesson: Get a smart lesson from GPT.
 - History: See all your old lessons.
 - Admin: A special dashboard to see all users and their questions.

Admin Login:

To see the admin panel, use this phone number: 0500000000

## My Assumptions:
 - I used MongoDB locally.
 - I used Redux Toolkit to manage the data in the frontend.
 - I used Material UI for a clean "Studio AI" dark design.
 - The Admin is identified by his phone number (role: admin).
