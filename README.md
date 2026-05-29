# 🎬 AI Script Breakdown Tool

## Overview

AI Script Breakdown Tool is a GenAI-powered web application that helps filmmakers, production teams, and content creators automatically analyze screenplay and script PDFs.

Instead of manually reviewing scripts and identifying production requirements, users can upload a PDF script and receive an AI-generated breakdown containing key production insights such as characters, locations, props, VFX requirements, dubbing notes, and scene information.

The application uses Google Gemini AI to process uploaded scripts and generate structured production data that can assist during pre-production planning.

---

## Problem Statement

Script breakdown is one of the most time-consuming tasks in film and video production.

Production teams often spend hours manually reviewing scripts to identify:

* Characters
* Locations
* Props
* Visual Effects (VFX)
* Dubbing Requirements
* Production Notes

This project automates that workflow using Generative AI.

---

## Features

### Authentication

* Secure user login
* Google Sign-In support
* Firebase Authentication integration

### PDF Upload

* Upload screenplay and script PDFs
* Fast and user-friendly interface

### AI-Powered Analysis

* Character extraction
* Location identification
* Prop detection
* VFX requirement detection
* Dubbing note generation
* Production insights

### Production Dashboard

* Clean breakdown display
* Structured output for production teams
* Easy-to-read analysis results

### Cloud Deployment

* Frontend deployed on Render
* Backend deployed on Render
* Publicly accessible application

---

## Tech Stack

### Frontend

* React
* Vite
* JavaScript
* CSS

### Backend

* FastAPI
* Python

### AI

* Google Gemini API

### Authentication

* Firebase Authentication

### Deployment

* Render

### Version Control

* Git
* GitHub

---

## Project Architecture

User Uploads PDF

↓

React Frontend

↓

FastAPI Backend

↓

Google Gemini AI

↓

Structured Script Breakdown

↓

Results Dashboard

---

## Live Demo

Frontend:
https://ai-script-breakdown-tool-1.onrender.com

Backend API:
https://ai-script-breakdown-tool.onrender.com

API Documentation:
https://ai-script-breakdown-tool.onrender.com/docs

---

## Installation

### Clone Repository

```bash
git clone https://github.com/namratanagaraj75-prog/AI-Script-Breakdown-Tool-.git
```

### Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Backend:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Frontend:

```env
VITE_API_BASE_URL=https://ai-script-breakdown-tool.onrender.com
```

---

## Future Improvements

* Scene-by-scene breakdown generation
* Shot list generation
* Budget estimation
* Export to Excel
* Production scheduling
* Crew assignment recommendations
* Advanced screenplay analytics

---

## Learning Outcomes

Through this project I learned:

* Full-stack web development
* React and FastAPI integration
* Firebase Authentication
* Google Gemini AI integration
* API development
* Cloud deployment using Render
* Git and GitHub workflows
* End-to-end application deployment

---

## Author

Namrata N. S.

Computer Science Engineering Student



GitHub:
https://github.com/namratanagaraj75-prog
