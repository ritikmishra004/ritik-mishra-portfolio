# Project data policy

`data/projects.ts` is the single project catalogue. It models project category, summary, problem, solution, architecture, technical stack, features, outcomes, visual configuration, screenshots, and external resources.

## Verified portfolio facts

| Project | Verified information |
| --- | --- |
| AI Coding Agent | Streamlit frontend, FastAPI backend (`api.py` on Render), LangGraph orchestration (`graph.py`), MCP tool discovery, and local agent required on the user’s machine for full workspace execution (`requiresLocalSetup: true`). |
| RAG Knowledge Base Assistant | Document-grounded RAG application (`enterprise-rag-knowledge-assistant`, alias `rag-chatbot`) with live Streamlit demo, GitHub repository, and verified screenshots. |
| AI Blog Writing Agent | LangGraph routing + Tavily research + parallel section fan-out/reducer app with live Streamlit demo, GitHub repository, and verified screenshots. |
| Multi-Utility AI Chatbot | Multi-tool LangGraph assistant (PDF RAG, DuckDuckGo search, Alpha Vantage stock lookup, calculator, SQLite checkpoints) with live Streamlit demo and GitHub repository. |
| ML projects | Supporting ML projects (`SMS Spam Detection`, `Customer Churn Prediction`, `Movie Recommendation System`, `Car Price Prediction`). `Car Price Prediction` currently has `links.live = null` because no live demo is deployed; its GitHub repository and serialized model artifact details remain available. |

## Data completion

Replace `null` values only with verified details. The UI deliberately omits unavailable actions and never fabricates metrics or claims.
