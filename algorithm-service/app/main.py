from fastapi import FastAPI
from app.routers import recommend, sentiment, ability

app = FastAPI(
    title="青鲤算法服务",
    description="推荐引擎 · 情绪AI · 能力图谱",
    version="1.0.0",
)

app.include_router(recommend.router, prefix="/api/v1", tags=["推荐"])
app.include_router(sentiment.router, prefix="/api/v1", tags=["情绪分析"])
app.include_router(ability.router, prefix="/api/v1", tags=["能力图谱"])


@app.get("/health")
async def health():
    return {"status": "ok", "service": "algorithm-service"}
