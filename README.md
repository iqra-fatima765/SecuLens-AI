# SecuLens AI
### AI-Powered Application Security Auditor

## Project Overview

SecuLens AI is an AI-powered application security auditing platform designed to identify security vulnerabilities in source code. It combines automated static code analysis with AI-powered explanations to help developers understand security risks and improve code security.

Users can upload ZIP archives containing source code, run automated security scans, review detected vulnerabilities, and receive AI-generated explanations and remediation recommendations.

## Key Features

- **ZIP File Upload:** Upload source-code ZIP archives up to 200 MB.
- **Automated Static Analysis:** Scan source code using Semgrep.
- **Vulnerability Detection:** Identify potential security weaknesses in supported source-code files.
- **Severity Classification:** Organize security findings according to their severity.
- **AI-Powered Analysis:** Use Groq AI to explain detected vulnerabilities.
- **Remediation Guidance:** Receive recommendations for fixing security issues.
- **Security Dashboard:** Review scan results and vulnerability findings through a user-friendly interface.
- **Backend API:** Process scan requests and AI analysis through FastAPI.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Recharts

### Backend
- Python 3.13
- FastAPI
- Uvicorn
- Pydantic
- Python Multipart
- Python Dotenv

### Security Analysis
- Semgrep

### Artificial Intelligence
- Groq API
- GPT-OSS-120B

## System Requirements

- Windows 10 or Windows 11
- Node.js and npm
- Python 3.13
- Internet connection for Groq AI functionality
- Groq API key

## Project Structure

```text
SecuLens-AI/
│
├── backend/
│   ├── main.py
│   ├── .env.example
│   └── .gitignore
│
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   └── types/
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Frontend Setup

Open the project directory in a terminal.

Install the frontend dependencies:

```bash
npm install
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn python-multipart python-dotenv groq semgrep
```

### 3. Configure Groq API

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
```

Replace `your_groq_api_key` with your own Groq API key.

**Important:** Never upload your actual `.env` file or API key to a public repository.

### 4. Start the Backend

From the backend directory, run:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The FastAPI backend will start on port 8000.

Keep this terminal running.

### 5. Start the Frontend

Open another terminal in the main project directory.

Run:

```bash
npm run dev
```

Open the local development address displayed in the terminal to access SecuLens AI.

## How to Use SecuLens AI

1. Launch the application.
2. Navigate to the New Scan section.
3. Upload a ZIP archive containing source code.
4. Start the security scan.
5. Allow Semgrep to analyze the uploaded source files.
6. Review the detected security findings.
7. Open the AI Analyst section to request AI-powered vulnerability explanations.
8. Review the suggested remediation guidance.

## Supported Source Code Extensions

The backend currently supports:

- Python (`.py`)
- JavaScript (`.js`)
- JSX (`.jsx`)
- TypeScript (`.ts`)
- TSX (`.tsx`)

## Upload and Scanning Limits

- Maximum ZIP upload size: 200 MB
- Maximum extracted content size: 500 MB
- Maximum number of extracted files: 5,000
- Scan timeout: 600 seconds

## Security Considerations

- Uploaded ZIP archives are validated before extraction.
- File paths are checked to prevent directory traversal.
- Unsupported file extensions are excluded from scanning.
- File extraction limits help prevent excessive resource consumption.
- API credentials should be stored in environment variables.
- Never commit passwords, API keys, or other sensitive information to version control.

## Project Purpose

SecuLens AI aims to make application security analysis more accessible by combining automated vulnerability detection with AI-assisted explanations and remediation recommendations.

It helps developers identify potential security weaknesses, understand their impact, and take steps toward writing more secure code.

---

**Project Name:** SecuLens AI  
**Project Category:** AI and Cybersecurity  
**Project Type:** Hackathon Project  
**Primary Focus:** Automated Source Code Security Analysis
