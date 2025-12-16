```mermaid
graph TD
    subgraph "USER'S BROWSER (FRONTEND / CLIENT)"
        User[👤 User]
        ReactApp["⚛️ React Application (Vite)"]
        Router[🔀 React Router]
        LocalStorage[("📄 Local Storage")]
        
        subgraph "Pages & Logic"
            Home[🏠 Home Dashboard]
            Create["✨ Create Trip Form"]
            View["🗺️ View Trip Details"]
        end
        
        ClerkClient["🔐 Clerk SDK (React)"]
    end

    subgraph "YOUR SERVER (BACKEND)"
        NodeServer["🟢 Node.js / Express Server"]
        AuthMiddleware["🛡️ Clerk Auth Middleware"]
        Mongoose["🍃 Mongoose ODM"]
    end

    subgraph "CLOUD SERVICES & APIs"
        MongoDB[("🍃 MongoDB Atlas Database")]
        ClerkAPI["🔐 Clerk Auth Service"]
        GeminiAPI["🤖 Google Gemini AI"]
        UnsplashAPI["📸 Unsplash Image API"]
    end

    %% --- FLOWS ---

    %% 1. Authentication Flow
    User -->|Click Sign In| ClerkClient
    ClerkClient <-->|"Authenticate & Get Token (JWT)"| ClerkAPI
    ClerkClient -->|"Provides User Info & Token"| ReactApp

    %% 2. Navigation Flow
    User -->|Navigates| Router
    Router --> Home
    Router --> Create
    Create -->|"Generates & Redirects (Temporary Data)"| View
    View -->|Reads Temporary Data| LocalStorage
    Router -->|"Loads Saved ID (/view-trip/:id)"| View

    %% 3. AI Generation Flow
    Create -->|POST: User Prompts| NodeServer
    NodeServer -->|Send Prompt + API Key| GeminiAPI
    GeminiAPI -->|Returns JSON Itinerary| NodeServer
    NodeServer -->|Returns JSON Data| Create

    %% 4. Data Saving & Security Flow
    View -->|"POST: Trip Data + JWT Token"| NodeServer
    NodeServer -->|Validate Token| AuthMiddleware
    AuthMiddleware <-->|Verify Signature| ClerkAPI
    AuthMiddleware -->|"Token Valid: Allow Save"| Mongoose
    Mongoose -->|Store Trip Document| MongoDB
    
    %% 5. Data Fetching Flow (Dashboard)
    Home -->|"GET: Trips by Email + JWT Token"| NodeServer
    NodeServer -->|Validate Token| AuthMiddleware
    Mongoose <-->|"Query User's Trips"| MongoDB
    NodeServer -->|Returns Array of Trips| Home

    %% 6. Public/Shared Link Flow
    View -->|"GET: Trip by ID (Public Route)"| NodeServer
    Mongoose <-->|Find ID| MongoDB
    NodeServer -->|Returns Trip Data| View

    %% 7. UI Enhancement Flow
    View -->|Request City/Hotel Name| UnsplashAPI
    UnsplashAPI -->|Returns Photo URL| View

    %% Styling nodes for clarity
    style ReactApp fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    style NodeServer fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    style MongoDB fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    style ClerkAPI fill:#ede7f6,stroke:#512da8,stroke-width:2px
```