# **App Name**: SkillSetGo

## Core Features:

- AI Skill Gap Analysis: Analyze resume text against a job description using the Gemini API to identify skill gaps.
- Structured AI Output: Enforce a JSON schema for reliable parsing of the Gemini API response, including job title, user skills, required skills, gap skills, and a learning path. The prompt sent to the LLM incorporates the use of a tool that will select content for incorporation.
- Secure API Endpoint: Implement a Next.js API route (/api/analyze) to securely access the Gemini API with necessary environment variables.
- Multi-Page Navigation: Implement client-side routing with persistent header navigation for home, input (analysis), analysis results, and progress tracking pages.
- Firestore Integration: Store AI analysis objects in a private Firestore collection (artifacts/{appId}/users/{userId}/analyses) upon successful analysis.
- Real-time Progress Tracking: Display the latest analysis records as clickable cards fetched from Firestore using onSnapshot listener.
- Firebase Authentication: Authenticate users with Firebase Auth upon page load to secure data access and personalization.

## Style Guidelines:

- Primary color: Dark indigo (#4B0082) to evoke trust, intelligence, and professionalism.
- Background color: Very light indigo (#F0F8FF) to maintain consistency while providing a softer contrast.
- Accent color: Teal (#008080) to provide a modern, clean contrast for call to actions and highlights.
- Body text: 'Inter', sans-serif, for a clean, neutral, and readable interface.
- Headline text: 'Space Grotesk', sans-serif, for headlines, giving a modern and techy feel.
- Use clean, outlined icons to represent skills, gaps, and learning paths.
- Use a grid-based layout to ensure responsiveness and clear content organization.
- Subtle animations when loading AI analysis or transitioning between pages to improve UX.