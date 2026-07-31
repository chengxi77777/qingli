from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class SentimentRequest(BaseModel):
    text: str


class SentimentResponse(BaseModel):
    sentiment: str
    confidence: float
    scores: dict[str, float]


@router.post("/sentiment", response_model=SentimentResponse)
async def analyze_sentiment(req: SentimentRequest):
    """
    情绪分析接口
    基于BERT中文模型，返回消极/中性/积极分类
    """
    # TODO: 加载BERT模型进行推理
    # MVP阶段先返回mock数据
    return SentimentResponse(
        sentiment="中性",
        confidence=0.85,
        scores={"消极": 0.05, "中性": 0.85, "积极": 0.10},
    )
